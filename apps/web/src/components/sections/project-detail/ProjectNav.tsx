'use client';

import Link from 'next/link';
import { ProjectListItem } from '../projects/types';

export function ProjectNav({ prev, next, locale, t }: {
  prev: ProjectListItem | null;
  next: ProjectListItem | null;
  locale: string;
  t: any;
}) {
  return (
    <nav className="mt-16 pt-8 border-t border-[var(--card-border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
      {prev ? (
        <Link href={`/${locale}/projects/${prev.slug}`}
          className="group flex flex-col p-4 rounded-lg border border-[var(--card-border)] hover:border-[var(--accent)]/40 transition-colors">
          <span className="text-xs text-[var(--text-secondary)] opacity-60 font-mono mb-1">← {t('previous_project')}</span>
          <span className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">{prev.title}</span>
        </Link>
      ) : <div />}
      {next ? (
        <Link href={`/${locale}/projects/${next.slug}`}
          className="group flex flex-col p-4 rounded-lg border border-[var(--card-border)] hover:border-[var(--accent)]/40 transition-colors sm:text-right">
          <span className="text-xs text-[var(--text-secondary)] opacity-60 font-mono mb-1">{t('next_project')} →</span>
          <span className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">{next.title}</span>
        </Link>
      ) : <div />}
    </nav>
  );
}