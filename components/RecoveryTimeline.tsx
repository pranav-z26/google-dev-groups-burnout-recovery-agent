"use client";

import { TimelineBlock, RiskLevel } from "@/lib/types";

const PERIOD_CONFIG: Record<
  string,
  {
    dot: string;
    glow: string;
    badge: string;
    cardBorder: string;
    cardGlow: string;
    connectorColor: string;
    numberBg: string;
  }
> = {
  "Next 2 Hours": {
    dot: "bg-gradient-to-br from-amber-400 to-orange-500",
    glow: "shadow-[0_0_20px_rgba(251,191,36,0.25)]",
    badge: "text-amber-300 bg-amber-500/10 border-amber-400/25",
    cardBorder: "border-amber-500/10 hover:border-amber-400/25",
    cardGlow: "hover:shadow-[0_0_24px_rgba(251,191,36,0.06)]",
    connectorColor: "bg-gradient-to-b from-amber-500/30 via-amber-500/10 to-transparent",
    numberBg: "bg-amber-500/15 text-amber-300 border-amber-400/20",
  },
  Tonight: {
    dot: "bg-gradient-to-br from-indigo-400 to-violet-500",
    glow: "shadow-[0_0_20px_rgba(129,140,248,0.25)]",
    badge: "text-indigo-300 bg-indigo-500/10 border-indigo-400/25",
    cardBorder: "border-indigo-500/10 hover:border-indigo-400/25",
    cardGlow: "hover:shadow-[0_0_24px_rgba(129,140,248,0.06)]",
    connectorColor: "bg-gradient-to-b from-indigo-500/30 via-indigo-500/10 to-transparent",
    numberBg: "bg-indigo-500/15 text-indigo-300 border-indigo-400/20",
  },
  "Tomorrow Morning": {
    dot: "bg-gradient-to-br from-emerald-400 to-teal-500",
    glow: "shadow-[0_0_20px_rgba(52,211,153,0.25)]",
    badge: "text-emerald-300 bg-emerald-500/10 border-emerald-400/25",
    cardBorder: "border-emerald-500/10 hover:border-emerald-400/25",
    cardGlow: "hover:shadow-[0_0_24px_rgba(52,211,153,0.06)]",
    connectorColor: "bg-gradient-to-b from-emerald-500/30 via-emerald-500/10 to-transparent",
    numberBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
  },
};

const URGENCY_CONFIG: Record<RiskLevel, { text: string; icon: string; badge: string }> = {
  High: {
    text: "Urgent Recovery",
    icon: "🔴",
    badge: "text-red-300 bg-red-500/10 border-red-400/25 shadow-[0_0_12px_rgba(239,68,68,0.1)]",
  },
  Moderate: {
    text: "Preventive Care",
    icon: "🟡",
    badge: "text-amber-300 bg-amber-500/10 border-amber-400/25 shadow-[0_0_12px_rgba(245,158,11,0.1)]",
  },
  Low: {
    text: "Maintenance Mode",
    icon: "🟢",
    badge: "text-emerald-300 bg-emerald-500/10 border-emerald-400/25 shadow-[0_0_12px_rgba(16,185,129,0.1)]",
  },
};

interface RecoveryTimelineProps {
  timeline: TimelineBlock[];
  timelineExplanation: string;
  riskLevel: RiskLevel;
}

export default function RecoveryTimeline({
  timeline,
  timelineExplanation,
  riskLevel,
}: RecoveryTimelineProps) {
  if (!timeline || timeline.length === 0) return null;

  const urgency = URGENCY_CONFIG[riskLevel];

  return (
    <div className="space-y-6">
      {/* ── Timeline Card ── */}
      <div
        className="timeline-container glass-card p-0 overflow-hidden animate-fade-in-up stagger-3"
        style={{ opacity: 0 }}
      >
        {/* Header with subtle gradient strip */}
        <div className="timeline-header relative px-6 pt-6 pb-4">
          <div className="timeline-header-glow" />
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="text-lg font-bold text-[var(--foreground)] flex items-center gap-2.5 tracking-tight">
              <span className="text-2xl">⏳</span>
              Recovery Timeline
            </h3>
            <span
              className={`text-[11px] font-semibold px-3 py-1.5 rounded-full border backdrop-blur-sm ${urgency.badge}`}
            >
              {urgency.icon} {urgency.text}
            </span>
          </div>
          <p className="text-xs text-[var(--muted)] ml-[38px]">
            Your personalized, time-based recovery journey
          </p>
        </div>

        {/* Timeline Body */}
        <div className="px-6 pb-8 pt-2">
          <div className="relative">
            {timeline.map((block, blockIdx) => {
              const config =
                PERIOD_CONFIG[block.period] || PERIOD_CONFIG["Next 2 Hours"];
              const isLast = blockIdx === timeline.length - 1;

              return (
                <div
                  key={block.period}
                  className="timeline-block relative animate-fade-in-up"
                  style={{
                    opacity: 0,
                    animationDelay: `${0.4 + blockIdx * 0.18}s`,
                  }}
                >
                  {/* Connector Line */}
                  {!isLast && (
                    <div
                      className={`timeline-connector absolute left-[23px] top-[48px] w-[2px] ${config.connectorColor}`}
                      style={{ bottom: 0 }}
                    />
                  )}

                  {/* Period Header Row */}
                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    {/* Glowing Dot */}
                    <div className="relative flex-shrink-0">
                      <div
                        className={`w-12 h-12 rounded-2xl ${config.dot} ${config.glow} flex items-center justify-center text-xl transition-transform duration-300 hover:scale-110`}
                      >
                        {block.icon}
                      </div>
                      {/* Live pulse on first block */}
                      {blockIdx === 0 && (
                        <div className="absolute -inset-1 rounded-2xl animate-timeline-pulse">
                          <div
                            className={`w-full h-full rounded-2xl ${config.dot} opacity-20`}
                          />
                        </div>
                      )}
                    </div>

                    {/* Period Badge */}
                    <div className="flex flex-col">
                      <span
                        className={`text-sm font-bold px-3.5 py-1 rounded-full border ${config.badge} w-fit`}
                      >
                        {block.period}
                      </span>
                      <span className="text-[10px] text-[var(--muted)] mt-1 ml-1">
                        {blockIdx === 0
                          ? "Start now"
                          : blockIdx === 1
                          ? "Wind-down phase"
                          : "Fresh start"}
                      </span>
                    </div>
                  </div>

                  {/* Action Cards */}
                  <div
                    className={`ml-[23px] pl-7 ${
                      isLast ? "pb-2" : "pb-10"
                    } relative`}
                  >
                    {/* Left border connector */}
                    {!isLast && (
                      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-white/[0.04] to-transparent" />
                    )}

                    <div className="space-y-3">
                      {block.actions.map((action, actionIdx) => (
                        <div
                          key={actionIdx}
                          className={`timeline-action-card group relative flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.02] border ${config.cardBorder} ${config.cardGlow} transition-all duration-300 hover:bg-white/[0.04] hover:translate-x-1`}
                        >
                          {/* Horizontal connector tick */}
                          <div className="timeline-tick" />

                          {/* Number badge */}
                          <div
                            className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-[11px] font-bold border ${config.numberBg}`}
                          >
                            {actionIdx + 1}
                          </div>

                          {/* Action text */}
                          <p className="text-[13px] text-[var(--muted)] leading-relaxed group-hover:text-[var(--foreground)] transition-colors duration-200">
                            {action}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Why This Timeline ── */}
      <div
        className="glass-card overflow-hidden animate-fade-in-up stagger-4"
        style={{ opacity: 0 }}
      >
        {/* Accent gradient top border */}
        <div className="h-[2px] bg-gradient-to-r from-indigo-500/50 via-violet-500/50 to-purple-500/50" />

        <div className="p-6">
          <h3 className="text-lg font-bold text-[var(--foreground)] mb-4 flex items-center gap-2.5 tracking-tight">
            <span className="text-2xl">🔬</span>
            Why This Timeline?
          </h3>

          {/* Explanation block */}
          <div className="relative rounded-xl bg-white/[0.02] border border-white/[0.06] p-4">
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b from-indigo-500/60 via-violet-500/40 to-purple-500/20" />
            <p className="pl-3 text-sm text-[var(--muted)] leading-[1.7]">
              {timelineExplanation}
            </p>
          </div>

          {/* Data factor tags */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <DataFactorTag icon="😴" label="Sleep" description="Recovery priority" />
            <DataFactorTag icon="🧠" label="Stress" description="Breathwork trigger" />
            <DataFactorTag icon="💧" label="Hydration" description="Immediate action" />
            <DataFactorTag icon="🏃" label="Activity" description="Tomorrow plan" />
            <DataFactorTag icon="💭" label="Mood" description="Intensity calibration" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DataFactorTag({
  icon,
  label,
  description,
}: {
  icon: string;
  label: string;
  description: string;
}) {
  return (
    <span className="data-factor-tag inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-200 cursor-default group">
      <span className="text-sm">{icon}</span>
      <span className="flex flex-col">
        <span className="text-[11px] font-semibold text-[var(--foreground)] leading-tight">
          {label}
        </span>
        <span className="text-[9px] text-[var(--muted)] group-hover:text-[var(--foreground)]/60 transition-colors leading-tight">
          {description}
        </span>
      </span>
    </span>
  );
}
