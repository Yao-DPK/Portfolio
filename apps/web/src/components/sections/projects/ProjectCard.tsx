'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ProjectListItem } from './types';

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  'En production':  { label: 'PRODUCTION', color: 'text-emerald-400 border-emerald-500/40' },
  'In production':  { label: 'PRODUCTION', color: 'text-emerald-400 border-emerald-500/40' },
  'Terminé':        { label: 'COMPLETED',  color: 'text-blue-400 border-blue-500/40' },
  'Completed':      { label: 'COMPLETED',  color: 'text-blue-400 border-blue-500/40' },
};

export function ProjectCard({ project }: { project: ProjectListItem }) {
  const params = useParams();
  const locale = (params?.locale as string) || 'fr';
  const [loaded, setLoaded] = useState(false);

  const {
    slug,
    title,
    shortDescription,
    heroImage,
    stack = [],            // ✅ fallback
    status = '',
    type = '',
    year = '',
    featured = false,
  } = project ?? {};

  // Garde-fou : si le projet est invalide, on n'affiche rien plutôt que de crasher
  if (!slug || !title) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[ProjectCard] projet invalide (slug/title manquant)', project);
    }
    return null;
  }

  const displayStack = stack.slice(0, featured ? 6 : 4);
  const remaining = stack.length - displayStack.length;
  const badge = STATUS_MAP[status] ?? { label: status.toUpperCase() || '—', color: 'text-slate-400 border-slate-500/40' };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="h-full"
    >
      <Link
        href={`/${locale}/projects/${slug}`}
        className="group flex flex-col bg-[var(--card-background)] rounded-xl border border-[var(--card-border)] shadow-sm hover:shadow-xl hover:border-[var(--accent)]/30 transition-all duration-500 overflow-hidden h-full"
      >
        <div className={`relative w-full bg-[var(--card-border)]/20 overflow-hidden ${featured ? 'aspect-[21/9]' : 'aspect-video'}`}>
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-[var(--accent)]/30 border-t-[var(--accent)] rounded-full animate-spin" />
            </div>
          )}
          {heroImage ? (
            <Image
              src={heroImage}
              alt={title}
              fill
              className={`object-cover group-hover:scale-105 transition-all duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setLoaded(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20">📁</div>
          )}
          <span className={`absolute top-3 left-3 px-2 py-0.5 border rounded text-[10px] font-mono bg-black/40 backdrop-blur-sm ${badge.color}`}>
            {badge.label}
          </span>
        </div>

        <div className="flex flex-col flex-1 p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] opacity-50 font-mono mb-2">
            <span>{type}</span>
            <span className="opacity-30">·</span>
            <span>{year}</span>
          </div>

          <h3 className={`font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors mb-2 ${featured ? 'text-2xl' : 'text-lg'}`}>
            {title}
          </h3>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-4 flex-1">
            {shortDescription}
          </p>

          {displayStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--card-border)]/50 mb-4">
              {displayStack.map((tech) => (
                <span key={tech} className="px-2 py-0.5 bg-[var(--badge-bg)] text-[var(--badge-text)] text-[11px] font-mono rounded-full border border-[var(--card-border)]">
                  {tech}
                </span>
              ))}
              {remaining > 0 && (
                <span className="px-2 py-0.5 text-[11px] text-[var(--text-secondary)] opacity-40 font-mono">
                  +{remaining}
                </span>
              )}
            </div>
          )}

          <div className="text-xs font-medium text-[var(--accent)] flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
            Détails →
          </div>
        </div>
      </Link>
    </motion.div>
  );
}