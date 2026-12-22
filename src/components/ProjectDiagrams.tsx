export function DrillCoreDiagram() {
  const steps = [
    { label: 'Core Image', sub: 'Raw lithology sample' },
    { label: 'Feature Extraction', sub: 'Pandas & NumPy' },
    { label: 'Random Forest', sub: 'Scikit-learn classifier' },
    { label: 'Lithology Class', sub: 'Matplotlib & Seaborn' },
  ];

  return (
    <div
      role="img"
      aria-label="Drill Core Lithology Classification pipeline diagram"
      className="rounded-xl border border-[var(--rule)] bg-[var(--paper-alt)] p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-center justify-between text-xs text-[var(--stone)]">
        <span>Machine Learning Pipeline</span>
        <span>April 2025</span>
      </div>
      <div className="grid sm:grid-cols-4 gap-4 items-center">
        {steps.map((step, idx) => (
          <div key={step.label} className="relative flex flex-col gap-1 p-4 rounded-lg bg-[var(--paper)] border border-[var(--rule)]">
            <span className="text-[11px] font-semibold text-[var(--ochre)]">
              Stage {idx + 1}
            </span>
            <p className="font-display text-sm font-semibold text-[var(--ink)]">{step.label}</p>
            <p className="text-xs text-[var(--stone)]">{step.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SmartDustbinDiagram() {
  const steps = [
    { label: 'Ultrasonic Proximity', sub: 'Detects hand approach' },
    { label: 'Arduino (Embedded C)', sub: 'Debounced trigger logic' },
    { label: 'Touch-Free Lid', sub: 'Automated servo open' },
    { label: 'Fill-Level Sensor', sub: 'Measures bin depth' },
  ];

  return (
    <div
      role="img"
      aria-label="AI-Based Smart Dustbin sensor flow diagram"
      className="rounded-xl border border-[var(--rule)] bg-[var(--paper-alt)] p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-center justify-between text-xs text-[var(--stone)]">
        <span>Embedded Sensor Flow</span>
        <span>March 2025</span>
      </div>
      <div className="grid sm:grid-cols-4 gap-4 items-center">
        {steps.map((step, idx) => (
          <div key={step.label} className="relative flex flex-col gap-1 p-4 rounded-lg bg-[var(--paper)] border border-[var(--rule)]">
            <span className="text-[11px] font-semibold text-[var(--clay)]">
              Node {idx + 1}
            </span>
            <p className="font-display text-sm font-semibold text-[var(--ink)]">{step.label}</p>
            <p className="text-xs text-[var(--stone)]">{step.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
