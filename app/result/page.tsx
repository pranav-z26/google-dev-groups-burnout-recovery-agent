"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult, HistoryEntry } from "@/lib/types";
import ScoreCard from "@/components/ScoreCard";
import RecoveryPlan from "@/components/RecoveryPlan";
import RecoveryTimeline from "@/components/RecoveryTimeline";
import HistoryCard from "@/components/HistoryCard";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("burnout-result");
    if (stored) {
      setResult(JSON.parse(stored));
    }

    const hist = JSON.parse(localStorage.getItem("burnout-history") || "[]");
    setHistory(hist);

    setLoading(false);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("burnout-history");
    setHistory([]);
  };

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--muted)] text-sm">Loading results...</p>
        </div>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center glass-card p-8 max-w-sm animate-fade-in">
          <div className="text-5xl mb-4">🤔</div>
          <h2 className="text-xl font-semibold mb-2">No Results Found</h2>
          <p className="text-[var(--muted)] text-sm mb-6">
            Complete the burnout assessment first to see your results.
          </p>
          <button
            onClick={() => router.push("/")}
            className="btn-primary"
            id="go-home"
          >
            Take Assessment
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <header className="pt-10 pb-6 px-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => router.push("/")}
            id="back-btn"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-6"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            New Assessment
          </button>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Your <span className="gradient-text">Results</span>
          </h1>
          <p className="text-[var(--muted)] text-sm mt-2">
            Assessment from{" "}
            {new Date(result.timestamp).toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </header>

      {/* Results Grid */}
      <section className="flex-1 w-full max-w-2xl mx-auto px-4 pb-12">
        <div className="space-y-6">
          <ScoreCard result={result} />
          <RecoveryPlan
            recoveryPlan={result.recoveryPlan}
            tomorrowActions={result.tomorrowActions}
          />
          <RecoveryTimeline
            timeline={result.timeline}
            timelineExplanation={result.timelineExplanation}
            riskLevel={result.riskLevel}
          />
          <HistoryCard entries={history} onClear={clearHistory} />

          {/* Share / Retake */}
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/")}
              className="btn-primary flex-1"
              id="retake-btn"
            >
              🔄 Retake Assessment
            </button>
            <button
              onClick={() => {
                const text = `My burnout score: ${result.score}/100 (${result.riskLevel} Risk) — Checked with Burnout Detector 🧠`;
                navigator.clipboard.writeText(text);
              }}
              className="btn-secondary"
              id="share-btn"
            >
              📋 Copy
            </button>
          </div>

          {/* Disclaimer */}
          <div className="glass-card p-4 animate-fade-in-up stagger-5" style={{ opacity: 0 }}>
            <p className="text-xs text-[var(--muted)] leading-relaxed text-center">
              ⚕️ <strong>Medical Disclaimer:</strong> This tool uses AI to provide general wellness insights.
              It is not a diagnostic tool and should not replace professional medical advice,
              diagnosis, or treatment. If you are experiencing severe burnout symptoms, please
              consult a qualified healthcare provider.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-[var(--muted)]">
        Built with 💜 for Health & Wellness Hackathon
      </footer>
    </main>
  );
}
