'use client';

import { useTranslation } from 'react-i18next';

const SECTIONS = ['problem', 'built', 'architecture', 'stack', 'decisions', 'result', 'gallery'] as const;

export function ProjectTableOfContents() {
  const { t } = useTranslation('projects');

  return (
    <aside className="hidden lg:block">
      <nav className="sticky top-24">
        <ul className="space-y-1 border-l border-[var(--card-border)]">
          {SECTIONS.map((key) => (
            <li key={key}>
              <a
                href={`#${key}`}
                className="block pl-3 py-1 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] border-l-2 border-transparent hover:border-[var(--accent)] -ml-px transition-all"
              >
                {t(`sections.${key}`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}