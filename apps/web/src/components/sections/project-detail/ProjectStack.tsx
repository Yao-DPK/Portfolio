'use client';

import { useTranslation } from 'react-i18next';
import { ProjectStack as ProjectStackType } from '../projects/types';

export function ProjectStack({ id, stack, title }: { id: string; stack: ProjectStackType; title: string }) {
  const { t } = useTranslation('projects');
  const entries = Object.entries(stack).filter(([, v]) => v?.length);
  if (!entries.length) return null;

  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <h2 className="text-xl font-bold text-[var(--foreground)] font-mono mb-4 flex items-center gap-2">
        <div className="h-5 w-1 bg-[var(--accent)] rounded-full" />
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {entries.map(([key, values]) => (
          <div key={key} className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-4">
            <h3 className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] opacity-60 font-mono mb-2">
              {t(`sections.stackLabels.${key}`, { defaultValue: key })}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {values!.map((v:any) => (
                <span key={v} className="px-2 py-0.5 bg-[var(--badge-bg)] text-[var(--badge-text)] text-xs font-mono rounded-full border border-[var(--card-border)]">
                  {v}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}