'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<'default' | 'hover' | 'text'>('default');
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  // N'activer que sur desktop avec pointeur fin + sans prefers-reduced-motion
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fine && !reduce) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      // Détecte le type d'élément survolé
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const isInteractive =
        el.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hover"]');
      const isText = el.closest('p, h1, h2, h3, h4, span, li, kbd');

      if (isInteractive) setVariant('hover');
      else if (isText) setVariant('text');
      else setVariant('default');
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      // Le dot suit immédiatement, le ring avec inertie
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    // Cache le curseur natif
    document.documentElement.style.cursor = 'none';
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
      document.documentElement.style.cursor = '';
      document.body.style.cursor = '';
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const ringSize = variant === 'hover' ? 56 : variant === 'text' ? 12 : 36;
  const ringOpacity = variant === 'text' ? 0.35 : variant === 'hover' ? 0.9 : 0.5;

  return (
    <>
      {/* Ring avec inertie */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-[width,height,opacity,border-color] duration-200"
        style={{
          width: ringSize,
          height: ringSize,
          opacity: ringOpacity,
          border: '1px solid var(--accent)',
          backgroundColor:
            variant === 'hover' ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : 'transparent',
          mixBlendMode: 'difference',
        }}
      />
      {/* Dot instantané */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          width: 6,
          height: 6,
          backgroundColor: 'var(--accent)',
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}