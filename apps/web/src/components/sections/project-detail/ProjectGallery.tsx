'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export function ProjectGallery({
  id, screenshots, title,
}: {
  id: string;
  screenshots: string[];
  title: string;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') setLightbox((i) => (i === null ? null : (i - 1 + screenshots.length) % screenshots.length));
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? null : (i + 1) % screenshots.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = 'unset';
    };
  }, [lightbox, screenshots.length]);

  if (!screenshots.length) return null; // ✅ déplacé APRÈS le hook

  return (
    <>
      <section id={id} className="mb-12 scroll-mt-24">
        <h2 className="text-xl font-bold text-[var(--foreground)] font-mono mb-4 flex items-center gap-2">
          <div className="h-5 w-1 bg-[var(--accent)] rounded-full" />
          {title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {screenshots.map((src, i) => (
            <button
              key={src}
              onClick={() => setLightbox(i)}
              className="group relative aspect-video rounded-lg overflow-hidden border border-[var(--card-border)] bg-[var(--card-border)]/20 hover:border-[var(--accent)]/40 transition-colors"
            >
              <Image
                src={src}
                alt={`${title} ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <Image
              src={screenshots[lightbox]}
              alt={`${title} ${lightbox + 1}`}
              fill
              className="object-contain"
            />
          </div>
          {screenshots.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i! - 1 + screenshots.length) % screenshots.length); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors text-xl"
              >
                ◄
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i! + 1) % screenshots.length); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors text-xl"
              >
                ►
              </button>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-xs font-mono">
                {lightbox + 1} / {screenshots.length}
              </span>
            </>
          )}
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}