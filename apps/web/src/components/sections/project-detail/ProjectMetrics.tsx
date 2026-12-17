'use client';

export interface ProjectMetric {
  value: string;
  label: string;
}

export function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  if (!metrics?.length) return null;

  return (
    <section className="mb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="flex flex-col items-center justify-center p-6 rounded-xl border border-[var(--card-border)] bg-[var(--card-background)] hover:border-[var(--accent)]/40 transition-colors"
          >
            <span className="text-3xl md:text-4xl font-bold text-[var(--accent)] font-mono">
              {m.value}
            </span>
            <span className="text-xs text-[var(--text-secondary)] font-mono mt-2 text-center">
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}