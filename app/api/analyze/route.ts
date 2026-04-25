import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { FormData, AnalysisResult, RiskLevel, TimelineBlock } from "@/lib/types";

function getFallbackResult(data: FormData): AnalysisResult {
  // Heuristic scoring when Gemini is unavailable
  let score = 0;

  // Sleep (ideal: 7-9h)
  if (data.sleepHours < 5) score += 25;
  else if (data.sleepHours < 6) score += 18;
  else if (data.sleepHours < 7) score += 10;
  else if (data.sleepHours > 9) score += 5;

  // Work hours
  if (data.workHours > 12) score += 25;
  else if (data.workHours > 10) score += 18;
  else if (data.workHours > 8) score += 10;

  // Stress
  score += Math.round((data.stressLevel / 10) * 20);

  // Water (ideal: 2-3L)
  if (data.waterIntake < 1) score += 10;
  else if (data.waterIntake < 2) score += 5;

  // Mood
  const moodScores = { happy: 0, tired: 10, anxious: 15, exhausted: 20 };
  score += moodScores[data.mood];

  // Exercise
  if (!data.exercise) score += 8;

  score = Math.min(100, Math.max(0, score));

  const riskLevel: RiskLevel = score <= 35 ? "Low" : score <= 65 ? "Moderate" : "High";

  const reasons: string[] = [];
  if (data.sleepHours < 7) reasons.push("Insufficient sleep — getting less than 7 hours affects cognitive function and emotional regulation.");
  if (data.workHours > 9) reasons.push("Extended work hours — prolonged work without adequate breaks leads to chronic fatigue.");
  if (data.stressLevel >= 7) reasons.push("High stress levels — sustained stress triggers cortisol overproduction and burnout risk.");
  if (data.waterIntake < 2) reasons.push("Low hydration — dehydration impairs concentration and increases fatigue.");
  if (data.mood === "exhausted" || data.mood === "anxious") reasons.push(`Current mood (${data.mood}) indicates emotional strain that may compound over time.`);
  if (!data.exercise) reasons.push("Lack of physical activity — exercise is a key buffer against stress and burnout.");

  if (reasons.length === 0) reasons.push("Your habits look balanced! Minor optimizations can still help.");

  const recoveryPlan = [
    "Establish a consistent sleep schedule — aim for 7-8 hours at the same time daily.",
    "Implement the Pomodoro technique: 25 min focused work, 5 min break.",
    "Practice 5-minute mindfulness or deep breathing exercises twice daily.",
    "Set clear work boundaries — define a hard stop time each evening.",
    "Stay hydrated with at least 2.5 litres of water daily.",
  ];

  const tomorrowActions = [
    "Start the day with 10 minutes of stretching or light exercise.",
    "Take three 5-minute breaks during your work day.",
    "Drink a glass of water every 2 hours.",
    "Go for a 15-minute walk after lunch.",
    "Set a phone-free wind-down period 30 minutes before bed.",
  ];

  // Generate timeline based on severity
  const timeline = generateFallbackTimeline(data, riskLevel);
  const timelineExplanation = generateTimelineExplanation(data, riskLevel, score);

  return {
    score,
    riskLevel,
    reasons,
    recoveryPlan,
    tomorrowActions,
    timeline,
    timelineExplanation,
    timestamp: new Date().toISOString(),
    formData: data,
  };
}

function generateFallbackTimeline(data: FormData, riskLevel: RiskLevel): TimelineBlock[] {
  const isHigh = riskLevel === "High";
  const isMod = riskLevel === "Moderate";

  const next2Hours: TimelineBlock = {
    period: "Next 2 Hours",
    icon: "⏰",
    actions: [
      data.waterIntake < 2
        ? "Drink 500ml of water right now — you're under-hydrated."
        : "Sip on herbal tea or water to stay hydrated.",
      isHigh
        ? "Step away from all screens for 15 minutes and do a body scan meditation."
        : isMod
        ? "Take a 10-minute break — walk around or stretch."
        : "Take a 5-minute micro-break to reset focus.",
      data.stressLevel >= 7
        ? "Do 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s. Repeat 4 times."
        : "Do 3 minutes of slow, deep belly breathing.",
    ],
  };

  const tonight: TimelineBlock = {
    period: "Tonight",
    icon: "🌙",
    actions: [
      data.workHours > 9
        ? `Set a hard stop on work by ${data.workHours > 12 ? "7 PM" : "9 PM"} — no exceptions tonight.`
        : "Wind down work at a reasonable hour and transition to personal time.",
      isHigh
        ? "Turn off all screens 1 hour before bed — read a book or journal instead."
        : "Avoid screens 30 minutes before sleep — dim the lights.",
      data.sleepHours < 6
        ? "Get to bed by 10 PM tonight — sleep debt is compounding your burnout."
        : data.sleepHours < 7
        ? "Aim to be asleep by 11 PM — consistency rebuilds your rhythm."
        : "Maintain your sleep schedule — be in bed by your usual time.",
    ],
  };

  const tomorrowMorning: TimelineBlock = {
    period: "Tomorrow Morning",
    icon: "🌅",
    actions: [
      isHigh
        ? "Wake up at a consistent time — no snoozing, even if tired."
        : "Wake up naturally or at your usual time.",
      !data.exercise
        ? "Do 15 minutes of light movement — stretching, yoga, or a short walk."
        : "Continue your exercise routine — morning movement keeps momentum.",
      data.mood === "exhausted" || data.mood === "anxious"
        ? "Eat a nourishing breakfast with protein and complex carbs — skip the sugar rush."
        : "Start with a healthy breakfast — fuel your body right.",
    ],
  };

  return [next2Hours, tonight, tomorrowMorning];
}

function generateTimelineExplanation(data: FormData, riskLevel: RiskLevel, score: number): string {
  const parts: string[] = [];

  if (riskLevel === "High") {
    parts.push(`Your burnout score of ${score}/100 indicates urgent intervention is needed.`);
  } else if (riskLevel === "Moderate") {
    parts.push(`With a burnout score of ${score}/100, you're at a tipping point — small changes now prevent escalation.`);
  } else {
    parts.push(`Your score of ${score}/100 shows you're managing well, but this maintenance plan keeps you resilient.`);
  }

  if (data.sleepHours < 7) parts.push(`You only slept ${data.sleepHours} hours — the timeline prioritizes sleep recovery tonight.`);
  if (data.workHours > 9) parts.push(`Working ${data.workHours} hours is unsustainable — we've set hard boundaries for tonight.`);
  if (data.stressLevel >= 7) parts.push(`Your stress level (${data.stressLevel}/10) triggers immediate breathwork in the next 2 hours.`);
  if (data.waterIntake < 2) parts.push(`At ${data.waterIntake}L water, dehydration is adding to fatigue — hydration starts immediately.`);
  if (!data.exercise) parts.push("No exercise today means tomorrow morning includes gentle movement to rebuild your energy.");

  return parts.join(" ");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as FormData;

    // Validation
    if (
      typeof body.sleepHours !== "number" ||
      typeof body.workHours !== "number" ||
      typeof body.stressLevel !== "number" ||
      typeof body.waterIntake !== "number" ||
      !["happy", "tired", "anxious", "exhausted"].includes(body.mood) ||
      typeof body.exercise !== "boolean"
    ) {
      return NextResponse.json({ error: "Invalid input data" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Return fallback heuristic result
      console.warn("GEMINI_API_KEY not set — using fallback scoring.");
      return NextResponse.json(getFallbackResult(body));
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `You are a wellness AI analyst. Based on the following lifestyle data, provide a burnout assessment with a time-based recovery timeline.

User Data:
- Sleep: ${body.sleepHours} hours last night
- Work: ${body.workHours} hours today
- Stress level: ${body.stressLevel}/10
- Water intake: ${body.waterIntake} litres
- Current mood: ${body.mood}
- Exercised today: ${body.exercise ? "Yes" : "No"}

Respond ONLY with valid JSON (no markdown, no code fences) in this exact format:
{
  "score": <number 0-100, higher means more burnout>,
  "riskLevel": "<Low|Moderate|High>",
  "reasons": ["<reason1>", "<reason2>", "<reason3>"],
  "recoveryPlan": ["<step1>", "<step2>", "<step3>", "<step4>", "<step5>"],
  "tomorrowActions": ["<action1>", "<action2>", "<action3>", "<action4>", "<action5>"],
  "timeline": [
    { "period": "Next 2 Hours", "icon": "⏰", "actions": ["<action1>", "<action2>", "<action3>"] },
    { "period": "Tonight", "icon": "🌙", "actions": ["<action1>", "<action2>", "<action3>"] },
    { "period": "Tomorrow Morning", "icon": "🌅", "actions": ["<action1>", "<action2>", "<action3>"] }
  ],
  "timelineExplanation": "<1-3 sentences explaining WHY these specific timeline actions were chosen based on the user's data>"
}

Timeline rules:
- If burnout score is HIGH (66-100): recovery steps should be aggressive and urgent.
- If MODERATE (36-65): balanced and preventive.
- If LOW (0-35): maintenance and optimization.
- Each action must be specific, time-bound, and directly tied to the user's input data.

Be specific, actionable, and empathetic. Tailor everything to the user's actual data.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Parse — strip any accidental markdown fences
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleaned);

    // Validate parsed response
    if (
      typeof parsed.score !== "number" ||
      !["Low", "Moderate", "High"].includes(parsed.riskLevel) ||
      !Array.isArray(parsed.reasons) ||
      !Array.isArray(parsed.recoveryPlan) ||
      !Array.isArray(parsed.tomorrowActions)
    ) {
      throw new Error("Invalid AI response structure");
    }

    // Fallback timeline if AI didn't return one
    const timeline = Array.isArray(parsed.timeline) && parsed.timeline.length === 3
      ? parsed.timeline
      : generateFallbackTimeline(body, parsed.riskLevel);

    const timelineExplanation = typeof parsed.timelineExplanation === "string" && parsed.timelineExplanation.length > 0
      ? parsed.timelineExplanation
      : generateTimelineExplanation(body, parsed.riskLevel, parsed.score);

    const analysisResult: AnalysisResult = {
      score: Math.min(100, Math.max(0, Math.round(parsed.score))),
      riskLevel: parsed.riskLevel,
      reasons: parsed.reasons.slice(0, 5),
      recoveryPlan: parsed.recoveryPlan.slice(0, 5),
      tomorrowActions: parsed.tomorrowActions.slice(0, 5),
      timeline,
      timelineExplanation,
      timestamp: new Date().toISOString(),
      formData: body,
    };

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error("Analysis error:", error);

    // If Gemini fails, return fallback
    try {
      const body = await request.clone().json();
      return NextResponse.json(getFallbackResult(body));
    } catch {
      return NextResponse.json(
        { error: "Failed to analyze burnout risk. Please try again." },
        { status: 500 }
      );
    }
  }
}
