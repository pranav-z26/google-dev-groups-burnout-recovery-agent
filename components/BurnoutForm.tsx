"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormData, DEFAULT_FORM_DATA, MOOD_OPTIONS, Mood } from "@/lib/types";

export default function BurnoutForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(DEFAULT_FORM_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = (): string | null => {
    if (form.sleepHours < 0 || form.sleepHours > 24) return "Sleep hours must be 0–24.";
    if (form.workHours < 0 || form.workHours > 24) return "Work hours must be 0–24.";
    if (form.stressLevel < 1 || form.stressLevel > 10) return "Stress level must be 1–10.";
    if (form.waterIntake < 0 || form.waterIntake > 15) return "Water intake must be 0–15 litres.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed");
      }

      const result = await res.json();
      sessionStorage.setItem("burnout-result", JSON.stringify(result));

      // Save to history
      const history = JSON.parse(localStorage.getItem("burnout-history") || "[]");
      history.unshift({ ...result, id: crypto.randomUUID() });
      localStorage.setItem("burnout-history", JSON.stringify(history.slice(0, 20)));

      router.push("/result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Sleep & Work Hours */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <InputGroup
          label="Sleep Hours"
          sublabel="Last night"
          icon="🌙"
        >
          <input
            type="number"
            className="input-field"
            value={form.sleepHours}
            onChange={(e) => updateField("sleepHours", parseFloat(e.target.value) || 0)}
            min={0}
            max={24}
            step={0.5}
            id="sleep-hours"
            placeholder="7"
          />
        </InputGroup>

        <InputGroup
          label="Work Hours"
          sublabel="Today / planned"
          icon="💼"
        >
          <input
            type="number"
            className="input-field"
            value={form.workHours}
            onChange={(e) => updateField("workHours", parseFloat(e.target.value) || 0)}
            min={0}
            max={24}
            step={0.5}
            id="work-hours"
            placeholder="8"
          />
        </InputGroup>
      </div>

      {/* Stress Level */}
      <InputGroup
        label="Stress Level"
        sublabel={`${form.stressLevel} / 10`}
        icon="🧠"
      >
        <div className="pt-2">
          <input
            type="range"
            min={1}
            max={10}
            value={form.stressLevel}
            onChange={(e) => updateField("stressLevel", parseInt(e.target.value))}
            id="stress-level"
            className="w-full"
          />
          <div className="flex justify-between text-xs text-[var(--muted)] mt-1">
            <span>Calm</span>
            <span>Extreme</span>
          </div>
        </div>
      </InputGroup>

      {/* Water Intake */}
      <InputGroup
        label="Water Intake"
        sublabel="Litres today"
        icon="💧"
      >
        <input
          type="number"
          className="input-field"
          value={form.waterIntake}
          onChange={(e) => updateField("waterIntake", parseFloat(e.target.value) || 0)}
          min={0}
          max={15}
          step={0.5}
          id="water-intake"
          placeholder="2"
        />
      </InputGroup>

      {/* Mood */}
      <InputGroup label="Current Mood" icon="💭">
        <div className="grid grid-cols-4 gap-3">
          {MOOD_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              id={`mood-${opt.value}`}
              className={`mood-option ${form.mood === opt.value ? "active" : ""}`}
              onClick={() => updateField("mood", opt.value as Mood)}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </InputGroup>

      {/* Exercise */}
      <InputGroup label="Exercise Today?" icon="🏃">
        <div className="flex items-center gap-4">
          <button
            type="button"
            id="exercise-toggle"
            className={`toggle-track ${form.exercise ? "active" : ""}`}
            onClick={() => updateField("exercise", !form.exercise)}
            aria-label="Toggle exercise"
          >
            <div className="toggle-thumb" />
          </button>
          <span className="text-sm text-[var(--muted)]">
            {form.exercise ? "Yes, I exercised ✓" : "No exercise today"}
          </span>
        </div>
      </InputGroup>

      {/* Error */}
      {error && (
        <div className="animate-fade-in rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        id="analyze-btn"
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-3"
      >
        {loading ? (
          <>
            <LoadingSpinner />
            Analyzing your lifestyle...
          </>
        ) : (
          <>
            <span>🔍</span>
            Analyze My Burnout Risk
          </>
        )}
      </button>

      {/* Disclaimer */}
      <p className="text-xs text-center text-[var(--muted)] leading-relaxed">
        ⚕️ This tool provides AI-generated insights for informational purposes only.
        It is <strong>not</strong> medical advice. Consult a healthcare professional for clinical guidance.
      </p>
    </form>
  );
}

function InputGroup({
  label,
  sublabel,
  icon,
  children,
}: {
  label: string;
  sublabel?: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)]">
        <span className="text-lg">{icon}</span>
        {label}
        {sublabel && (
          <span className="text-xs text-[var(--muted)] font-normal ml-auto">{sublabel}</span>
        )}
      </label>
      {children}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
