"use client";

import { TimelineBlock, RiskLevel } from "@/lib/types";

const PERIOD_COLORS: Record<string, { dot: string; line: string; badge: string }> = {
  "Next 2 Hours": {
    dot: "bg-gradient-to-br from-amber-400 to-orange-500",
    line: "from-amber-500/40 to-transparent",
    badge: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  Tonight: {
    dot: "bg-gradient-to-br from-indigo-400 to-violet-500",
    line: "from-indigo-500/40 to-transparent",
    badge: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  "Tomorrow Morning": {
    dot: "bg-gradient-to-br from-emerald-400 to-teal-500",
    line: "from-emerald-500/40 to-transparent",
    badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
};

const URGENCY_LABELS: Record<RiskLevel, { text: string; color: string }> = {
  High: { text: "Urgent Recovery", color: "text-red-400" },
  Moderate: { text: "Preventive Care", color: "text-amber-400" },
  Low: { text: "Maintenance Mode", color: "text-emerald-400" },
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

  const urgency = URGENCY_LABELS[riskLevel];

  return (
    <div className="space-y-6">
      {/* Timeline Header */}
      <div className="glass-card p-6 animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-semibold text-[var(--foreground)] flex items-center gap-2">
            <span className="text-xl">⏳</span> Recovery Timeline
          </h3>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
            riskLevel === "High"
              ? "text-red-400 bg-red-500/10 border-red-500/20"
              : riskLevel === "Moderate"
              ? "text-amber-400 bg-amber-500/10 border-amber-500/20"
              : "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
          }`}>
            {urgency.text}
          </span>
        </div>
        <p className="text-xs text-[var(--muted)]">
          Your personalized time-based recovery journey
        </p>

        {/* Vertical Timeline */}
        <div className="mt-6 relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />

          <div className="space-y-0">
            {timeline.map((block, blockIdx) => {
              const colors = PERIOD_COLORS[block.period] || PERIOD_COLORS["Next 2 Hours"];

              return (
                <div
                  key={block.period}
                  className="timeline-block animate-fade-in-up"
                  style={{ opacity: 0, animationDelay: `${0.4 + blockIdx * 0.15}s` }}
                >
                  {/* Period Header */}
                  <div className="flex items-center gap-3 mb-3">
                    {/* Dot */}
                    <div className="relative z-10 flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full ${colors.dot} flex items-center justify-center text-lg shadow-lg`}>
                        {block.icon}
                      </div>
                      {/* Pulse ring */}
                      {blockIdx === 0 && (
                        <div className={`absolute inset-0 rounded-full ${colors.dot} opacity-30 animate-ping`} />
                      )}
                    </div>
                    {/* Period label */}
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full border ${colors.badge}`}>
                      {block.period}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="ml-[19px] pl-8 pb-8 border-l border-transparent">
                    <div className="space-y-2.5">
                      {block.actions.map((action, actionIdx) => (
                        <div
                          key={actionIdx}
                          className="timeline-action-card group flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.08] transition-all duration-200"
                        >
                          <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-[10px] font-bold ${colors.badge} border`}>
                            {actionIdx + 1}
                          </div>
                          <p className="text-sm text-[var(--muted)] leading-relaxed group-hover:text-[var(--foreground)] transition-colors">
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

      {/* Why This Timeline */}
      <div className="glass-card p-6 animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
        <h3 className="text-lg font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
          <span className="text-xl">🔬</span> Why This Timeline?
        </h3>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-indigo-500/50 via-violet-500/30 to-transparent" />
          <p className="pl-4 text-sm text-[var(--muted)] leading-relaxed">
            {timelineExplanation}
          </p>
        </div>

        {/* Data tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          <DataTag label="Sleep" value={`${timeline.length > 0 ? "Tracked" : "—"}`} icon="😴" />
          <DataTag label="Stress" value="Factored" icon="🧠" />
          <DataTag label="Hydration" value="Monitored" icon="💧" />
          <DataTag label="Activity" value="Assessed" icon="🏃" />
        </div>
      </div>
    </div>
  );
}

function DataTag({ label, icon }: { label: string; value: string; icon: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-[var(--muted)]">
      <span>{icon}</span>
      {label}
    </span>
  );
}
