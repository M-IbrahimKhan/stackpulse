import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Background glow blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary-container opacity-20 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-secondary-container opacity-20 blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-outline-variant/40">
        <span className="text-xl font-bold gradient-text">StackPulse</span>
        <div className="hidden md:flex items-center gap-8 text-body-sm text-on-surface-variant">
          <a href="#features" className="hover:text-on-surface transition-colors">Features</a>
          <a href="#solutions" className="hover:text-on-surface transition-colors">Solutions</a>
          <a href="#pricing" className="hover:text-on-surface transition-colors">Pricing</a>
          <a href="#docs" className="hover:text-on-surface transition-colors">Docs</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors px-4 py-2">
            Log In
          </button>
          <Link
            href="/setup"
            className="gradient-btn rounded-full px-5 py-2 text-body-sm font-semibold text-white"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-container/60 px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
          </span>
          <span className="text-label-caps text-tertiary font-semibold tracking-widest">V1.4 ENGINE NOW LIVE</span>
        </div>

        <h1 className="mb-4 text-6xl font-extrabold tracking-tight text-on-surface md:text-8xl">
          StackPulse
        </h1>
        <p className="mb-5 text-2xl font-semibold gradient-text md:text-3xl">
          Your stack. Watched. Filtered. Delivered.
        </p>
        <p className="mb-10 max-w-xl text-body-lg text-on-surface-variant">
          The intelligence layer for technical co-founders. Know what changed in
          your tools before it costs you money.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/setup"
            className="gradient-btn rounded-full px-8 py-3 text-body-md font-semibold text-white shadow-lg"
          >
            Get Started
          </Link>
          <Link
            href="/dashboard"
            className="text-body-md text-secondary hover:text-primary transition-colors"
          >
            View demo dashboard →
          </Link>
        </div>

        {/* Feature cards */}
        <div id="features" className="mt-20 grid gap-6 sm:grid-cols-2 max-w-3xl w-full">
          {/* Card 1: Real-time Health Matrix */}
          <div className="glass-card rounded-2xl p-6 text-left">
            <div className="mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">monitoring</span>
              <h3 className="text-h3 font-semibold text-on-surface">Real-time Health Matrix</h3>
            </div>
            <p className="text-body-sm text-on-surface-variant mb-5">
              Live signals from every tool in your stack, ranked by business impact.
            </p>
            {/* Animated bar chart visualization */}
            <div className="flex items-end gap-2 h-16">
              {[60, 85, 45, 90, 70, 55, 80].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(to top, #9333ea, #0566d9)`,
                    opacity: 0.7 + i * 0.04,
                    animation: `pulse ${1.2 + i * 0.2}s ease-in-out infinite alternate`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Card 2: Secure Pulse */}
          <div className="glass-card rounded-2xl p-6 text-left">
            <div className="mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">shield</span>
              <h3 className="text-h3 font-semibold text-on-surface">Secure Pulse</h3>
            </div>
            <p className="text-body-sm text-on-surface-variant mb-5">
              Security advisories and deprecation alerts filtered for your exact tools.
            </p>
            <div className="flex flex-col gap-2">
              {["Scanning Firebase…", "Checking Stripe APIs…", "Vertex AI — all clear"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-body-sm">
                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ color: i === 2 ? "#4cd7f6" : "#9333ea" }}
                  >
                    {i === 2 ? "check_circle" : "radio_button_checked"}
                  </span>
                  <span className={i === 2 ? "text-tertiary" : "text-on-surface-variant"}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Fixed gradient line at bottom */}
      <div className="fixed bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-container to-transparent z-50" />
    </div>
  );
}
