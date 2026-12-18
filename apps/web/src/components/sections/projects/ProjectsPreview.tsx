'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ProjectListItem } from './types';
import { ProjectCard } from './ProjectCard';
import { ViewTransition } from 'react';

export default function ProjectsPreview() {
  const { t } = useTranslation('projects');
  const projects = t('items', { returnObjects: true }) as ProjectListItem[];

  if (!projects?.length) return null;

  const productionCount = projects.filter((p) =>
    ['En production', 'In production'].includes(p.status)
  ).length;

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-[var(--accent)] rounded-full" />
          <h2 className="text-3xl font-bold text-[var(--foreground)] font-mono">
            📁 {t('title')}
          </h2>
          <span className="text-sm text-[var(--text-secondary)] opacity-40 font-mono">
            ({projects.length})
          </span>
        </div>
        <p className="text-sm text-[var(--text-secondary)] font-mono opacity-60 pl-1 max-w-2xl">
          {t('subtitle')}
        </p>
      </motion.div>

       <ViewTransition>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={project.featured ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </ViewTransition>

      <div className="mt-10 pt-3 border-t border-[var(--card-border)] flex items-center justify-between text-xs text-[var(--text-secondary)] font-mono opacity-40">
        <span>
          {projects.length} {t('title').toLowerCase()} · {productionCount} production
        </span>
        <span>{new Date().getFullYear()}</span>
      </div>
    </section>
  );
}