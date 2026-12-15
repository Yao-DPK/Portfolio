'use client';

import { ProjectLinks as ProjectLinksType } from '../projects/types';

export function ProjectLinks({ links, t }: { links: ProjectLinksType; t: any }) {
  const buttons: { href: string; label: string; primary?: boolean }[] = [];
  if (links.live)        buttons.push({ href: links.live,        label: t('buttons.live'),        primary: true });
  if (links.sourceBack)  buttons.push({ href: links.sourceBack,  label: t('buttons.sourceBack') });
  if (links.sourceFront) buttons.push({ href: links.sourceFront, label: t('buttons.sourceFront') });

  if (!buttons.length && !links.proprietary) return null;

  return (
    <div className="flex flex-wrap gap-3 mb-12">
      {buttons.map((b) => (
        <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer"
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            b.primary
              ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
              : 'bg-[var(--card-border)]/30 text-[var(--foreground)] hover:bg-[var(--card-border)]/60'
          }`}>
          {b.label}
        </a>
      ))}
      {links.proprietary && !buttons.length && (
        <span className="px-4 py-2 rounded-lg text-sm italic bg-[var(--card-border)]/20 text-[var(--text-secondary)]">
          🔒 {t('buttons.proprietary')}
        </span>
      )}
    </div>
  );
}