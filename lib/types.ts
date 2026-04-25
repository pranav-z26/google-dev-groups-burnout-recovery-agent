export type Mood = "happy" | "tired" | "anxious" | "exhausted";

export interface FormData {
  sleepHours: number;
  workHours: number;
  stressLevel: number;
  waterIntake: number;
  mood: Mood;
  exercise: boolean;
}

export type RiskLevel = "Low" | "Moderate" | "High";

export interface TimelineBlock {
  period: "Next 2 Hours" | "Tonight" | "Tomorrow Morning";
  icon: string;
  actions: string[];
}

export interface AnalysisResult {
  score: number;
  riskLevel: RiskLevel;
  reasons: string[];
  recoveryPlan: string[];
  tomorrowActions: string[];
  timeline: TimelineBlock[];
  timelineExplanation: string;
  timestamp: string;
  formData: FormData;
}

export interface HistoryEntry extends AnalysisResult {
  id: string;
}

export const MOOD_OPTIONS: { value: Mood; emoji: string; label: string }[] = [
  { value: "happy", emoji: "😊", label: "Happy" },
  { value: "tired", emoji: "😴", label: "Tired" },
  { value: "anxious", emoji: "😰", label: "Anxious" },
  { value: "exhausted", emoji: "🥵", label: "Exhausted" },
];

export const DEFAULT_FORM_DATA: FormData = {
  sleepHours: 7,
  workHours: 8,
  stressLevel: 5,
  waterIntake: 2,
  mood: "happy",
  exercise: false,
};
