// src/components/sections/previews/HeroPreview.tsx
'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/icons';

// ─── SplitText (mot par mot, blur → net) ───
function SplitText({
  text,
  delay = 0,
  className = '',
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: delay + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ─── CTA magnétique ───
function MagneticLink({
  href,
  external = false,
  children,
  className = '',
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({
      x: (e.clientX - (r.left + r.width / 2)) * 0.15,
      y: (e.clientY - (r.top + r.height / 2)) * 0.15,
    });
  };
  const onLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

// ─── Count-up hook ───
function useCountUp(target: number, duration = 1600, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

// ─── CTA class (partagée) ───
const CTA_CLASS =
  'inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[var(--foreground)] ' +
  'bg-[var(--card-border)]/30 hover:bg-[var(--accent)]/10 rounded-full border ' +
  'border-[var(--card-border)] hover:border-[var(--accent)]/30 transition-all duration-200';

export default function HeroPreview() {
  const { t } = useTranslation('hero');
  const [inView, setInView] = useState(false);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    if (metricsRef.current) obs.observe(metricsRef.current);
    return () => obs.disconnect();
  }, []);

  const metricsConfig = t('metrics', { returnObjects: true }) as Record<
    string,
    { value: number; suffix?: string; label: string }
  >;

  const members = useCountUp(metricsConfig.members.value, 1800, inView);
  const clients = useCountUp(metricsConfig.clients.value, 1600, inView);
  const projects = useCountUp(metricsConfig.projects.value, 800, inView);

  const metrics = [
    { v: members, suffix: metricsConfig.members.suffix ?? '', label: metricsConfig.members.label },
    { v: clients, suffix: metricsConfig.clients.suffix ?? '', label: metricsConfig.clients.label },
    { v: projects, suffix: metricsConfig.projects.suffix ?? '', label: metricsConfig.projects.label },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 pt-32 pb-16">
      {/* Conteneur principal */}
      <div className="relative bg-[var(--card-background)] border border-[var(--card-border)] rounded-2xl shadow-lg shadow-[var(--card-border)]/10 transition-colors duration-300 overflow-hidden">

        {/* Effets de fond */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 via-transparent to-transparent dark:from-[var(--accent)]/10 dark:via-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,var(--accent)/3%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_20%_50%,var(--accent)/6%,transparent_70%)] pointer-events-none" />

        {/* Grille principale */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 px-6 md:px-10 py-8 md:py-12 items-center">

          {/* Photo + social */}
          <div className="flex flex-col justify-center md:justify-start">
            <div className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-[var(--accent)]/30 shadow-xl shadow-[var(--accent)]/10 transition-all duration-300 group">
              <Image
                src="/images/profile/profile.jpg"
                alt="Yao Konan"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 160px, (max-width: 1024px) 192px, 224px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/5 via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="relative mb-2 mt-2 flex justify-center items-center">
              <a
                href="mailto:yao.konan2709@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[var(--text-secondary)] hover:text-[var(--accent)] m-1 items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[var(--card-border)]/30 hover:bg-[var(--accent)]/10 rounded-full border border-[var(--card-border)] hover:border-[var(--accent)]/30 transition-all duration-300"
              >
                <EmailIcon />
              </a>
              <a
                href="https://github.com/Yao-DPK"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[var(--text-secondary)] hover:text-[var(--accent)] m-1 items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[var(--card-border)]/30 hover:bg-[var(--accent)]/10 rounded-full border border-[var(--card-border)] hover:border-[var(--accent)]/30 transition-all duration-300"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://linkedin.com/in/yaokonan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[var(--text-secondary)] hover:text-[var(--accent)] m-1 items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[var(--card-border)]/30 hover:bg-[var(--accent)]/10 rounded-full border border-[var(--card-border)] hover:border-[var(--accent)]/30 transition-all duration-300"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Bloc texte */}
          <div className="flex flex-col items-start text-center md:text-left">

            {/* Nom avec étoiles — SplitText animé */}
            <div className="flex items-center gap-3 mb-1">
              <span className="text-[var(--accent)] opacity-40 text-xl">✦</span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[var(--foreground)] font-mono tracking-tight">
                <SplitText text={t('title')} delay={0.2} />
              </h1>
              <span className="text-[var(--accent)] opacity-40 text-xl">✦</span>
            </div>

            {/* Rôle + localisation */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-base md:text-lg text-[var(--text-secondary)] font-mono mb-4"
            >
              {t('subtitle')}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl font-sans border-l-[3px] border-[var(--accent)] pl-4"
            >
              {t('description')}
            </motion.p>

            {/* Séparateur */}
            <div className="my-4 w-full h-px bg-gradient-to-r from-[var(--accent)]/20 via-[var(--accent)]/40 to-[var(--accent)]/20" />

            {/* Métriques — count-up */}
            <motion.div
              ref={metricsRef}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="grid grid-cols-3 gap-6 md:gap-8 w-full"
            >
              {metrics.map((m, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="text-2xl md:text-4xl font-bold text-[var(--accent)] font-mono tabular-nums">
                    {m.v}{m.suffix}
                  </div>
                  <div className="text-[10px] md:text-xs text-[var(--text-secondary)] font-mono mt-1 opacity-70">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Séparateur */}
            <div className="my-4 w-full h-px bg-gradient-to-r from-[var(--accent)]/20 via-[var(--accent)]/40 to-[var(--accent)]/20" />

            {/* CTAs — magnétiques */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.05 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-3"
            >
              <MagneticLink href="#projects" className={CTA_CLASS}>
                <span className="text-base">🗂️</span>
                {t('cta.projects')}
              </MagneticLink>
              <MagneticLink href="#contact" className={CTA_CLASS}>
                <span className="text-base">✉️</span>
                {t('cta.contact')}
              </MagneticLink>
              <MagneticLink href="/docs/CV_fr.pdf" external className={CTA_CLASS}>
                <span className="text-base">📄</span>
                {t('cta.resume')}
              </MagneticLink>
            </motion.div>

            {/* Séparateur */}
            <div className="my-4 w-full h-px bg-gradient-to-r from-[var(--accent)]/20 via-[var(--accent)]/40 to-[var(--accent)]/20" />

            {/* Badge "Ouvert aux opportunités" */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 bg-[var(--accent)]/5 border border-[var(--accent)]/20 rounded-full"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-[var(--foreground)] font-mono">
                {t('badge')}
              </span>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}