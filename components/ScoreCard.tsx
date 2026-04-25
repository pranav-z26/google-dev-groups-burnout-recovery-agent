"use client";

import { AnalysisResult, RiskLevel } from "@/lib/types";

const RISK_CONFIG: Record<RiskLevel, { color: string; gradient: string; glow: string; bg: string }> = {
  Low: {
    color: "text-emerald-400",
    gradient: "from-emerald-500 to-green-400",
    glow: "glow-green",
    bg: "bg-emerald-500/10",
  },
  Moderate: {
    color: "text-amber-400",
    gradient: "from-amber-500 to-orange-400",
    glow: "glow-amber",
    bg: "bg-amber-500/10",
  },
  High: {
    color: "text-red-400",
    gradient: "from-red-500 to-rose-400",
    glow: "glow-red",
    bg: "bg-red-500/10",
  },
};

export default function ScoreCard({ result }: { result: AnalysisResult }) {
  const config = RISK_CONFIG[result.riskLevel];

  return (
    <div className={`glass-card p-8 ${config.glow} animate-fade-in-up`}>
      {/* Score Circle */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-40 h-40 mb-4">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(result.score / 100) * 327} 327`}
              className="transition-all duration-[1.5s] ease-out"
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={result.riskLevel === "Low" ? "#10b981" : result.riskLevel === "Moderate" ? "#f59e0b" : "#ef4444"} />
                <stop offset="100%" stopColor={result.riskLevel === "Low" ? "#34d399" : result.riskLevel === "Moderate" ? "#fb923c" : "#f87171"} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${config.color}`}>{result.score}</span>
            <span className="text-xs text-[var(--muted)]">/ 100</span>
          </div>
        </div>

        {/* Risk Badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${config.bg} border border-current/10`}>
          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${config.gradient} animate-pulse-glow`} />
          <span className={`text-sm font-semibold ${config.color}`}>{result.riskLevel} Risk</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-[var(--muted)]">
          <span>Burnout Score</span>
          <span>{result.score}%</span>
        </div>
        <div className="progress-bar-track h-3">
          <div
            className={`progress-bar-fill h-full bg-gradient-to-r ${config.gradient}`}
            style={{ width: `${result.score}%` }}
          />
        </div>
      </div>

      {/* Reasons */}
      {result.reasons.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <span>⚡</span> Key Burnout Factors
          </h3>
          <div className="space-y-2">
            {result.reasons.map((reason, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 text-sm text-[var(--muted)] animate-fade-in-up stagger-${i + 1}`}
                style={{ opacity: 0 }}
              >
                <span className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 bg-gradient-to-r ${config.gradient}`} />
                {reason}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
