'use client';

import Image from 'next/image';
import { ProjectListItem } from '../projects/types';

export function ProjectHero({ project }: { project: ProjectListItem }) {
  return (
    <header className="mb-8">
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-4">
        <span className="px-2 py-0.5 border rounded border-[var(--accent)]/40 text-[var(--accent)]">
          {project.status}
        </span>
        <span className="text-[var(--text-secondary)] opacity-40">·</span>
        <span className="text-[var(--text-secondary)]">{project.type}</span>
        <span className="text-[var(--text-secondary)] opacity-40">·</span>
        <span className="text-[var(--text-secondary)]">{project.year}</span>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
        {project.title}
      </h1>

      <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
        {project.shortDescription}
      </p>

      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[var(--card-border)] bg-[var(--card-border)]/20">
        <Image src={project.heroImage} alt={project.title} fill priority className="object-cover" />
      </div>
    </header>
  );
}