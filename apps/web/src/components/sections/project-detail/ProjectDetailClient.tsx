'use client';

import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ProjectListItem, ProjectDetail } from '../projects/types';
import { ProjectHero } from './ProjectHero';
import { ProjectLinks } from './ProjectLinks';
import { ProjectSection } from './ProjectSection';
import { ProjectStack } from './ProjectStack';
import { ProjectGallery } from './ProjectGallery';
import { ProjectNav } from './ProjectNav';
import { ProjectTableOfContents } from './ProjectTableOfContents';
import { useEffect, useState } from 'react';

export function ProjectDetailClient({ slug }: { slug: string }) {
  const params = useParams();
  const locale = (params?.locale as string) || 'fr';
  const { t: tList, ready: listReady } = useTranslation('projects');
  const { t: tDetails, ready: detailsReady } = useTranslation('project-details');

  const details = tDetails(slug, { returnObjects: true });

  useEffect(() => {
    const check = () => {
      console.log('[DOM]', {
        url: window.location.href,
        bodyText: document.body.innerText?.length,
        h1: document.querySelector('h1')?.innerText,
        sections: document.querySelectorAll('section').length,
        sectionText: Array.from(document.querySelectorAll('section'))
          .reduce((acc, s) => acc + (s.innerText?.length || 0), 0),
      });
    };
    check();
    const id = setInterval(check, 1000);
    return () => clearInterval(id);
  }, []);

  
  

  // ✅ Garde-fou : on ne rend rien tant que les namespaces ne sont pas prêts
  if (!listReady || !detailsReady) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <span className="text-[var(--text-secondary)] font-mono text-sm opacity-50">…</span>
      </div>
    );
  }

  const items = tList('items', { returnObjects: true }) as ProjectListItem[];
  if (!Array.isArray(items)) return null;

  const project = items.find((p) => p.slug === slug);
  if (!project) {
    console.warn('[notFound triggered]', { slug, itemsCount: items?.length, items });
    notFound();
  }


  // ✅ Si returnObjects renvoie une string, le namespace n'est pas chargé
  if (typeof details !== 'object' || details === null) {

      console.warn('[ProjectDetailClient] details non chargé pour', slug, '→', details);
    
    return (
      <div className="min-h-screen pt-24 text-center text-[var(--text-secondary)] font-mono text-sm">
        Chargement du projet…
      </div>
    );
  }

  const idx = items.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? items[idx - 1] : null;
  const next = idx < items.length - 1 ? items[idx + 1] : null;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <div >
          <Link
            href={`/${locale}#projects`}
            className="inline-flex items-center gap-2 text-sm text-(--text-secondary) hover:text-[var(--accent)] transition-colors font-mono mb-6"
          >
            ← {tList('back_to_list')}
          </Link>

          <ProjectHero project={project} />
          <ProjectLinks links={(details as ProjectDetail).links} t={tList} />

          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-12">
            <ProjectTableOfContents />

            <div className="min-w-0">
              <ProjectSection id="problem" title={tList('sections.problem')} content={(details as ProjectDetail).problem} />
              <ProjectSection id="built" title={tList('sections.built')} items={(details as ProjectDetail).built} />
              <ProjectStack id="stack" stack={(details as ProjectDetail).stack} title={tList('sections.stack')} />
              <ProjectSection id="result" title={tList('sections.result')} content={(details as ProjectDetail).result} />
              <ProjectGallery id="gallery" screenshots={(details as ProjectDetail).screenshots} title={tList('sections.gallery')} />
            </div>
          </div>

          <ProjectNav prev={prev} next={next} locale={locale} t={tList} />
        </div>
      </div>
    </div>
  );
}