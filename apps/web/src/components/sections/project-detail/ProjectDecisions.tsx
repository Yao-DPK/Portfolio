'use client';

export interface ProjectDecision {
  choice: string;
  reason: string;
}

export function ProjectDecisions({
  decisions,
  learnings,
  title,
  learningsTitle,
}: {
  decisions: ProjectDecision[];
  learnings?: string[];
  title: string;
  learningsTitle?: string;
}) {
  if (!decisions?.length && !learnings?.length) return null;

  return (
    <section id="decisions" className="mb-12 scroll-mt-24">
      <h2 className="text-xl font-bold text-[var(--foreground)] font-mono mb-4 flex items-center gap-2">
        <div className="h-5 w-1 bg-[var(--accent)] rounded-full" />
        {title}
      </h2>

      {decisions?.length > 0 && (
        <ul className="space-y-4 mb-8">
          {decisions.map((d) => (
            <li key={d.choice} className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start">
              <span className="px-2 py-1 rounded bg-[var(--badge-bg)] text-[var(--badge-text)] text-xs font-mono border border-[var(--card-border)] shrink-0 mt-0.5 sm:min-w-[100px] text-center">
                {d.choice}
              </span>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{d.reason}</p>
            </li>
          ))}
        </ul>
      )}

      {learnings && learnings.length > 0 && learningsTitle && (
        <div className="mt-8 pt-6 border-t border-[var(--card-border)]">
          <h3 className="text-sm font-semibold text-[var(--foreground)] font-mono mb-3 opacity-80">
            💡 {learningsTitle}
          </h3>
          <ul className="space-y-2">
            {learnings.map((l, i) => (
              <li key={i} className="text-sm text-[var(--text-secondary)] flex items-start gap-3">
                <span className="text-[var(--accent)] mt-1 text-xs shrink-0">▸</span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}