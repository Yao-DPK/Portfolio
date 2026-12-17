'use client';

import { useTranslation } from 'react-i18next';
import type { ArchitectureConfig, ArchitectureNode } from '../projects/types';

const VIEWPORT_W = 800;
const PADDING_X = 24;
const NODE_H = 70;
const TIER_GAP = 80;
const NODE_GAP = 20;
const PADDING_Y = 24;

type Box = { x: number; y: number; width: number; height: number };

function computeLayout(nodes: ArchitectureNode[]) {
  const tiersMap = new Map<number, ArchitectureNode[]>();
  for (const node of nodes) {
    const arr = tiersMap.get(node.tier) ?? [];
    arr.push(node);
    tiersMap.set(node.tier, arr);
  }
  const tierKeys = [...tiersMap.keys()].sort((a, b) => a - b);
  const maxTier = tierKeys[tierKeys.length - 1] ?? 0;

  const layout = new Map<string, Box>();
  const availableW = VIEWPORT_W - 2 * PADDING_X;

  for (const tier of tierKeys) {
    const tierNodes = tiersMap.get(tier)!;
    const n = tierNodes.length;
    const y = PADDING_Y + tier * (NODE_H + TIER_GAP);

    // Nœud seul avec `span: true` → pleine largeur
    if (n === 1 && tierNodes[0].span) {
      layout.set(tierNodes[0].id, { x: PADDING_X, y, width: availableW, height: NODE_H });
      continue;
    }

    const computedW = Math.min(260, (availableW - (n - 1) * NODE_GAP) / n);
    const totalW = n * computedW + (n - 1) * NODE_GAP;
    const startX = (VIEWPORT_W - totalW) / 2;

    tierNodes.forEach((node, i) => {
      layout.set(node.id, {
        x: startX + i * (computedW + NODE_GAP),
        y,
        width: computedW,
        height: NODE_H,
      });
    });
  }

  const height = PADDING_Y * 2 + (maxTier + 1) * NODE_H + maxTier * TIER_GAP;
  return { layout, height };
}

function ArchBox({ node, box }: { node: ArchitectureNode; box: Box }) {
  const cx = box.x + box.width / 2;
  return (
    <g>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx="12"
        style={{ fill: 'var(--card-background)', stroke: 'var(--card-border)', strokeWidth: 1 }}
        strokeDasharray={node.dashed ? '4 4' : undefined}
        opacity={node.dashed ? 0.85 : 1}
      />
      <text
        x={cx}
        y={box.y + 24}
        textAnchor="middle"
        fontSize="10"
        letterSpacing="1.5"
        fontFamily="ui-monospace, monospace"
        style={{ fill: 'var(--text-secondary)' }}
      >
        {node.label}
      </text>
      <text
        x={cx}
        y={box.y + 52}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        style={{ fill: 'var(--foreground)' }}
      >
        {node.tech}
      </text>
    </g>
  );
}

export function ProjectArchitecture({ config }: { config: ArchitectureConfig }) {
  const { t } = useTranslation('projects');
  if (!config?.nodes?.length) return null;

  const { layout, height } = computeLayout(config.nodes);

  return (
    <section id="architecture" className="mb-12 scroll-mt-24">
      <h2 className="text-xl font-bold text-[var(--foreground)] font-mono mb-4 flex items-center gap-2">
        <div className="h-5 w-1 bg-[var(--accent)] rounded-full" />
        {t('sections.architecture')}
      </h2>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-background)] p-6 overflow-x-auto">
        <svg
          viewBox={`0 0 ${VIEWPORT_W} ${height}`}
          className="w-full h-auto min-w-[640px]"
          role="img"
          aria-label={t('sections.architecture')}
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

          {/* Edges (derrière les boxes) */}
          {config.edges?.map((edge, i) => {
            const from = layout.get(edge.from);
            const to = layout.get(edge.to);
            if (!from || !to) return null;

            const x1 = from.x + from.width / 2;
            const y1 = from.y + from.height;
            const x2 = to.x + to.width / 2;
            const y2 = to.y;

            return (
              <g key={`${edge.from}-${edge.to}-${i}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  style={{ stroke: 'var(--text-secondary)' }}
                  strokeWidth="1.5"
                  markerEnd="url(#obc-arrow)"
                  opacity="0.6"
                />
                {edge.label && (
                  <text
                    x={(x1 + x2) / 2 + 12}
                    y={(y1 + y2) / 2}
                    fontSize="11"
                    fontFamily="ui-monospace, monospace"
                    style={{ fill: 'var(--text-secondary)' }}
                    opacity="0.7"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {config.nodes.map((node) => {
            const box = layout.get(node.id);
            if (!box) return null;
            return <ArchBox key={node.id} node={node} box={box} />;
          })}
        </svg>
      </div>
    </section>
  );
}