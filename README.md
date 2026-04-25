# 🧠 Burnout Detector

> **AI-powered burnout risk assessment with a personalized recovery timeline.**

An intelligent wellness app that analyzes your lifestyle habits and generates a burnout score, risk assessment, and a time-based recovery plan — powered by Google Gemini AI.

Built for the **Google Developer Groups Health & Wellness Hackathon**.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **Burnout Score** | 0–100 score with animated SVG ring and progress bar |
| ⚡ **Risk Assessment** | Low / Moderate / High classification with color-coded badges |
| 🔍 **Key Burnout Factors** | AI-identified reasons tailored to your specific inputs |
| 🛡️ **Recovery Plan** | 5-step actionable recovery strategy |
| 🌅 **Tomorrow Actions** | Checkable action items for the next day |
| ⏳ **Recovery Timeline** | Time-based recovery journey (Next 2 Hours → Tonight → Tomorrow Morning) |
| 🔬 **"Why This Timeline?"** | AI explains why each action was chosen based on your data |
| 📊 **History Tracking** | LocalStorage-backed history of past assessments |
| 📋 **Share Results** | Copy burnout score to clipboard |
| ⚕️ **Medical Disclaimer** | Responsible AI messaging |

## 🧩 Recovery Timeline — Premium Feature

The **AI Recovery Timeline** is the app's differentiator. It converts the analysis into a structured, time-based recovery journey:

- **Next 2 Hours** — Immediate interventions (hydration, breathwork, screen breaks)
- **Tonight** — Wind-down actions (work boundaries, screen limits, sleep targets)
- **Tomorrow Morning** — Fresh start plan (wake schedule, exercise, nutrition)

The timeline adapts to severity:

| Risk Level | Strategy | Example |
|---|---|---|
| 🔴 High | Urgent Recovery | "Turn off all screens 1 hour before bed" |
| 🟡 Moderate | Preventive Care | "Take a 10-minute break — walk around or stretch" |
| 🟢 Low | Maintenance Mode | "Take a 5-minute micro-break to reset focus" |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org/) | App Router, server-side API routes |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe codebase |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Google Gemini AI](https://ai.google.dev/) | Burnout analysis & timeline generation |

---

## 📁 Project Structure

```
burnout-detector/
├── app/
│   ├── layout.tsx                  # Root layout with SEO metadata
│   ├── page.tsx                    # Home page — assessment form
│   ├── globals.css                 # Design system (dark theme, glass, timeline)
│   ├── result/
│   │   └── page.tsx                # Results page
│   └── api/
│       └── analyze/
│           └── route.ts            # Gemini API integration + fallback scorer
├── components/
│   ├── BurnoutForm.tsx             # Form with validation & loading states
│   ├── ScoreCard.tsx               # Animated score circle & risk badge
│   ├── RecoveryPlan.tsx            # Recovery steps & action checkboxes
│   ├── RecoveryTimeline.tsx        # ⭐ Premium vertical timeline component
│   └── HistoryCard.tsx             # LocalStorage history display
├── lib/
│   └── types.ts                    # Shared TypeScript types & constants
├── .env.local                      # Environment config
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/pranav-z26/google-dev-groups-burnout-recovery-agent.git
cd google-dev-groups-burnout-recovery-agent

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Setup

Create a `.env.local` file in the project root:

```env
# Get your API key from https://aistudio.google.com/apikey
GEMINI_API_KEY=your_api_key_here
```

> **Note:** The app works without an API key using a smart heuristic fallback scorer. Add the Gemini key for personalized AI responses.

---

## 📸 User Inputs

| Input | Type | Range |
|---|---|---|
| Sleep Hours | Number | 0–24 |
| Work Hours | Number | 0–24 |
| Stress Level | Slider | 1–10 |
| Water Intake | Number (litres) | 0–15 |
| Mood | Selector | Happy / Tired / Anxious / Exhausted |
| Exercise | Toggle | Yes / No |

---

## 🏗️ Architecture

```
User fills form → POST /api/analyze → Gemini AI / Fallback scorer
                                         ↓
                              Returns: score, riskLevel, reasons,
                              recoveryPlan, tomorrowActions, timeline,
                              timelineExplanation
                                         ↓
                              sessionStorage → /result page renders
                              localStorage  → history tracking
```

### AI Integration

The `/api/analyze` route:
1. Validates all input fields server-side
2. If `GEMINI_API_KEY` is set → sends structured prompt to Gemini 2.0 Flash
3. If key is missing or AI fails → returns a heuristic-scored fallback result
4. Timeline is always generated — via AI or the deterministic fallback generator

---

## 🎨 Design

- **Dark theme** with glassmorphism cards
- **Gradient accents** (indigo → violet → purple)
- **Micro-animations** — staggered fade-ins, hover lifts, pulse indicators
- **Responsive** — mobile-first, works on all screen sizes
- **Premium timeline** — color-coded time blocks, glowing connectors, hover effects

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Pranav** — [@pranav-z26](https://github.com/pranav-z26)

---

<p align="center">
  Built with 💜 for the Google Developer Groups Health & Wellness Hackathon
</p>
