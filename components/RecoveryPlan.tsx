"use client";

interface RecoveryPlanProps {
  recoveryPlan: string[];
  tomorrowActions: string[];
}

export default function RecoveryPlan({ recoveryPlan, tomorrowActions }: RecoveryPlanProps) {
  return (
    <div className="space-y-6">
      {/* Recovery Plan */}
      <div className="glass-card p-6 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
        <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
          <span className="text-xl">🛡️</span> Recovery Plan
        </h3>
        <div className="space-y-3">
          {recoveryPlan.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-1 w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-indigo-400">{i + 1}</span>
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tomorrow Actions */}
      <div className="glass-card p-6 animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
        <h3 className="text-lg font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
          <span className="text-xl">🌅</span> Tomorrow Action Plan
        </h3>
        <div className="space-y-3">
          {tomorrowActions.map((action, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-1 flex items-center justify-center shrink-0">
                <input
                  type="checkbox"
                  id={`action-${i}`}
                  className="w-4 h-4 rounded accent-indigo-500 cursor-pointer"
                />
              </div>
              <label
                htmlFor={`action-${i}`}
                className="text-sm text-[var(--muted)] leading-relaxed cursor-pointer hover:text-[var(--foreground)] transition-colors"
              >
                {action}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
