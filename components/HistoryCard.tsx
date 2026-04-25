"use client";

import { HistoryEntry, RiskLevel } from "@/lib/types";

const RISK_COLORS: Record<RiskLevel, string> = {
  Low: "text-emerald-400 bg-emerald-500/10",
  Moderate: "text-amber-400 bg-amber-500/10",
  High: "text-red-400 bg-red-500/10",
};

interface HistoryCardProps {
  entries: HistoryEntry[];
  onClear: () => void;
}

export default function HistoryCard({ entries, onClear }: HistoryCardProps) {
  if (entries.length === 0) return null;

  return (
    <div className="glass-card p-6 animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[var(--foreground)] flex items-center gap-2">
          <span className="text-xl">📊</span> History
        </h3>
        <button
          onClick={onClear}
          id="clear-history"
          className="text-xs text-[var(--muted)] hover:text-red-400 transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold text-[var(--foreground)] tabular-nums w-10 text-center">
                {entry.score}
              </div>
              <div>
                <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${RISK_COLORS[entry.riskLevel]}`}>
                  {entry.riskLevel}
                </span>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  {new Date(entry.timestamp).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <span>😴 {entry.formData.sleepHours}h</span>
              <span>•</span>
              <span>💼 {entry.formData.workHours}h</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
