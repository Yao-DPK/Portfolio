'use client';

import { useTranslation } from 'react-i18next';

export function ProjectArchitecture() {
  const { t } = useTranslation('projects');

  return (
    <section id="architecture" className="mb-12 scroll-mt-24">
      <h2 className="text-xl font-bold text-[var(--foreground)] font-mono mb-4 flex items-center gap-2">
        <div className="h-5 w-1 bg-[var(--accent)] rounded-full" />
        {t('sections.architecture')}
      </h2>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-background)] p-6 overflow-x-auto">
        <svg
          viewBox="0 0 800 470"
          className="w-full h-auto min-w-[640px]"
          role="img"
          aria-label="Architecture OBC"
        >
          <defs>
            <marker
              id="obc-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--text-secondary)' }} />
            </marker>
          </defs>

          {/* Client */}
          <g>
            <rect
              x="270" y="30" width="260" height="64" rx="12"
              style={{ fill: 'var(--card-background)', stroke: 'var(--accent)', strokeWidth: 1.5 }}
            />
            <text x="400" y="54" textAnchor="middle" fontSize="10" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" letterSpacing="1.5">CLIENT</text>
            <text x="400" y="78" textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: 'var(--foreground)' }}>React · Next.js · Tailwind</text>
          </g>

          {/* Client → API */}
          <line x1="400" y1="94" x2="400" y2="144" style={{ stroke: 'var(--text-secondary)' }} strokeWidth="1.5" markerEnd="url(#obc-arrow)" opacity="0.6" />
          <text x="412" y="122" fontSize="11" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" opacity="0.7">HTTPS · JWT</text>

          {/* API */}
          <g>
            <rect
              x="270" y="150" width="260" height="64" rx="12"
              style={{ fill: 'var(--card-background)', stroke: 'var(--accent)', strokeWidth: 1.5 }}
            />
            <text x="400" y="174" textAnchor="middle" fontSize="10" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" letterSpacing="1.5">API · NESTJS</text>
            <text x="400" y="198" textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: 'var(--foreground)' }}>REST · JWT · Guards</text>
          </g>

          {/* API → 3 tiers */}
          <line x1="330" y1="214" x2="160" y2="244" style={{ stroke: 'var(--text-secondary)' }} strokeWidth="1.5" markerEnd="url(#obc-arrow)" opacity="0.6" />
          <line x1="400" y1="214" x2="400" y2="244" style={{ stroke: 'var(--text-secondary)' }} strokeWidth="1.5" markerEnd="url(#obc-arrow)" opacity="0.6" />
          <line x1="470" y1="214" x2="640" y2="244" style={{ stroke: 'var(--text-secondary)' }} strokeWidth="1.5" markerEnd="url(#obc-arrow)" opacity="0.6" />

          {/* PostgreSQL */}
          <g>
            <rect x="40" y="250" width="240" height="64" rx="12" style={{ fill: 'var(--card-background)', stroke: 'var(--card-border)', strokeWidth: 1 }} />
            <text x="160" y="274" textAnchor="middle" fontSize="10" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" letterSpacing="1.5">DATABASE</text>
            <text x="160" y="298" textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: 'var(--foreground)' }}>PostgreSQL · Drizzle</text>
          </g>

          {/* S3 */}
          <g>
            <rect x="290" y="250" width="220" height="64" rx="12" style={{ fill: 'var(--card-background)', stroke: 'var(--card-border)', strokeWidth: 1 }} />
            <text x="400" y="274" textAnchor="middle" fontSize="10" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" letterSpacing="1.5">STORAGE</text>
            <text x="400" y="298" textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: 'var(--foreground)' }}>AWS S3 · URLs signées</text>
          </g>

          {/* Payments */}
          <g>
            <rect x="520" y="250" width="240" height="64" rx="12" style={{ fill: 'var(--card-background)', stroke: 'var(--card-border)', strokeWidth: 1 }} />
            <text x="640" y="274" textAnchor="middle" fontSize="10" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" letterSpacing="1.5">WORKFLOW</text>
            <text x="640" y="298" textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: 'var(--foreground)' }}>Paiements · Obligations</text>
          </g>

          {/* CI/CD band */}
          <g>
            <rect
              x="40" y="366" width="720" height="72" rx="12"
              style={{ fill: 'var(--card-background)', stroke: 'var(--card-border)', strokeWidth: 1 }}
              strokeDasharray="4 4"
              opacity="0.85"
            />
            <text x="400" y="392" textAnchor="middle" fontSize="10" style={{ fill: 'var(--text-secondary)' }} fontFamily="monospace" letterSpacing="1.5">CI/CD</text>
            <text x="400" y="416" textAnchor="middle" fontSize="13" style={{ fill: 'var(--foreground)' }}>Docker · GitHub Actions · Jest · Testcontainers</text>
          </g>
        </svg>
      </div>
    </section>
  );
}