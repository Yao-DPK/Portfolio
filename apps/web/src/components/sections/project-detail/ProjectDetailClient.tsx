'use client';

import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { ProjectListItem, ProjectDetail } from '../projects/types';
import { ProjectHero } from './ProjectHero';
import { ProjectLinks } from './ProjectLinks';
import { ProjectSection } from './ProjectSection';
import { ProjectStack } from './ProjectStack';
import { ProjectGallery } from './ProjectGallery';
import { ProjectNav } from './ProjectNav';
import { ProjectTableOfContents } from './ProjectTableOfContents';
import { ProjectMetrics } from './ProjectMetrics';
import { ProjectArchitecture } from './ProjectArchitecture';
import { ProjectDecisions } from './ProjectDecisions';
import { ViewTransition } from 'react';

export function ProjectDetailClient({ slug }: { slug: string }) {
  const params = useParams();
  const locale = (params?.locale as string) || 'fr';
  const { t: tList, ready: listReady } = useTranslation('projects');
  const { t: tDetails, ready: detailsReady } = useTranslation('project-details');

  if (!listReady || !detailsReady) return null;

  const items = tList('items', { returnObjects: true }) as ProjectListItem[];
  if (!Array.isArray(items)) return null;

  const project = items.find((p) => p.slug === slug);
  if (!project) notFound();

  const details = tDetails(slug, { returnObjects: true });
  if (typeof details !== 'object' || details === null) return null;

  const d = details as ProjectDetail & {
    role?: string;
    timeline?: string;
    metrics?: { value: string; label: string }[];
    decisions?: { choice: string; reason: string }[];
    learnings?: string[];
  };

  const idx = items.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? items[idx - 1] : null;
  const next = idx < items.length - 1 ? items[idx + 1] : null;
  const sections: string[] = [];
    if (d.problem) sections.push('problem');
    if (d.built?.length) sections.push('built');
    if (d.architecture?.nodes?.length) sections.push('architecture');
    if (d.stack && Object.keys(d.stack).length) sections.push('stack');
    if (d.decisions?.length) sections.push('decisions');
    if (d.result) sections.push('result');
    if (d.screenshots?.length) sections.push('gallery');

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <Link
          href={`/${locale}#projects`}
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors font-mono mb-6"
        >
          ← {tList('back_to_list')}
        </Link>

         <ViewTransition name={`project-${slug}`}>
          <ProjectHero project={project} role={d.role} timeline={d.timeline} />
        </ViewTransition>
        <ProjectLinks links={d.links} t={tList} />

        <ProjectMetrics metrics={d.metrics || []} />

        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-12">
        <ProjectTableOfContents sections={sections} />

          <div className="min-w-0">
            <ProjectSection id="problem" title={tList('sections.problem')} content={d.problem} />
            <ProjectSection id="built" title={tList('sections.built')} items={d.built} />
            {d.architecture && <ProjectArchitecture config={d.architecture} />}
            <ProjectStack id="stack" stack={d.stack} title={tList('sections.stack')} />
            <ProjectDecisions
              decisions={d.decisions || []}
              learnings={d.learnings}
              title={tList('sections.decisions')}
              learningsTitle={tList('sections.learnings')}
            />
            <ProjectSection id="result" title={tList('sections.result')} content={d.result} />
            <ProjectGallery id="gallery" screenshots={d.screenshots} title={tList('sections.gallery')} />
          </div>
        </div>

        <ProjectNav prev={prev} next={next} locale={locale} t={tList} />
      </div>
    </div>
  );
}