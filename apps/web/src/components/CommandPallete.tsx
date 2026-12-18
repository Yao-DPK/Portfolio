'use client';

import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { useRouter, useParams, usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useTranslation } from 'react-i18next';
import { Locale } from '@/utils/i18n';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const locale = (params?.locale as string) || 'fr';
  const { setTheme } = useTheme();
  const { i18n } = useTranslation();
  const currentLocale = (pathname?.split('/')[1] as Locale) || 'fr';
  
    const switchLanguage = (locale: Locale) => {
      if (locale === currentLocale) return;
      const newPath = `/${locale}${pathname?.replace(/^\/[^\/]+/, '') || ''}`;
      router.push(newPath);
    };
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const run = (fn: () => void) => {
    fn();
    setOpen(false);
  };

  if (!open) return null;

  const itemCls =
    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[var(--foreground)] cursor-pointer aria-selected:bg-[var(--accent)]/15 aria-selected:text-[var(--accent)] transition-colors';

  return (
    <div
      className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[18vh]"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl mx-auto px-4"
      >
        <Command
          className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-background)] shadow-2xl overflow-hidden"
          loop
        >
          <Command.Input
            autoFocus
            placeholder="Tape une commande..."
            className="w-full px-4 py-3.5 bg-transparent border-b border-[var(--card-border)] text-[var(--foreground)] placeholder:text-[var(--text-secondary)] placeholder:opacity-40 outline-none text-sm font-mono"
          />
          <Command.List className="p-2 max-h-[320px] overflow-y-auto">
            <Command.Empty className="py-8 text-center text-sm text-[var(--text-secondary)] opacity-60">
              Aucun résultat.
            </Command.Empty>

            <Command.Group
              heading="Projets"
              className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-secondary)] [&_[cmdk-group-heading]]:opacity-50 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono"
            >
              <Command.Item
                onSelect={() => run(() => router.push(`/${locale}#projects`))}
                className={itemCls}
              >
                Tous les projets
              </Command.Item>
              <Command.Item
                onSelect={() => run(() => router.push(`/${locale}/projects/obc-platform`))}
                className={itemCls}
              >
                OBC – Plateforme sportive
              </Command.Item>
              <Command.Item
                onSelect={() => run(() => router.push(`/${locale}/projects/id-protect-ai`))}
                className={itemCls}
              >
                ID Protect – Assistant IA
              </Command.Item>
              <Command.Item
                onSelect={() => run(() => router.push(`/${locale}/projects/amiad-feedback`))}
                className={itemCls}
              >
                AMIAD – Feedback IA
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Actions"
              className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-secondary)] [&_[cmdk-group-heading]]:opacity-50 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono"
            >
              <Command.Item
                onSelect={() => run(() => router.push(`/${locale}#contact`))}
                className={itemCls}
              >
                Me contacter
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  run(() => navigator.clipboard?.writeText('contact@yaokonan.com'))
                }
                className={itemCls}
              >
                Copier l'email
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  run(() => window.open('https://github.com/Yao-DPK', '_blank'))
                }
                className={itemCls}
              >
                GitHub
              </Command.Item>
              <Command.Item
                onSelect={() => run(() => setTheme('dark'))}
                className={itemCls}
              >
                Thème sombre
              </Command.Item>
              <Command.Item
                onSelect={() => run(() => setTheme('light'))}
                className={itemCls}
              >
                Thème clair
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  run(() => switchLanguage(locale === 'fr' ? 'en' : 'fr'))
                }
                className={itemCls}
              >
                🌐 {locale === 'fr' ? 'Switch to English' : 'Passer en français'}
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="px-4 py-2 border-t border-[var(--card-border)] flex items-center justify-between text-[10px] text-[var(--text-secondary)] font-mono opacity-50">
            <span>↑↓ naviguer · ↵ sélectionner · ESC fermer</span>
            <span>⌘K</span>
          </div>
        </Command>
      </div>
    </div>
  );
}