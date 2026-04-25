import BurnoutForm from "@/components/BurnoutForm";

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <header className="pt-12 pb-8 px-4 text-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse-glow" />
            AI-Powered Wellness Check
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            <span className="gradient-text">Burnout</span>{" "}
            <span className="text-[var(--foreground)]">Detector</span>
          </h1>
          <p className="text-[var(--muted)] text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            Share your daily habits and get an instant AI-powered burnout risk assessment with a personalized recovery plan.
          </p>
        </div>
      </header>

      {/* Form Section */}
      <section className="flex-1 w-full max-w-lg mx-auto px-4 pb-12">
        <div className="glass-card p-6 sm:p-8 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
          <BurnoutForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-[var(--muted)]">
        Built with 💜 for Health & Wellness Hackathon
      </footer>
    </main>
  );
}
