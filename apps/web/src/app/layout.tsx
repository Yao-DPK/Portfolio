// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import GridBackgroundWrapper from '@/components/GridBackgroundWrapper';
import LanguageToggle from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CommandPalette } from '@/components/CommandPallete';
import { CustomCursor } from '@/components/CustomCursor';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Yao Konan — Fullstack Engineer',
  description: 'Portfolio de Yao Konan, développeur fullstack',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <GridBackgroundWrapper />
        <CommandPalette />
        <CustomCursor />
        <ThemeProvider>
          {/* Navigation */}
                  <nav className="relative z-50 sticky top-0 left-0 right-0 bg-[var(--card-background)]/80 backdrop-blur-sm border-b border-[var(--card-border)] transition-colors duration-300">
                    <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
                      <span className="text-xl font-bold text-[var(--foreground)]">
                        <span className="text-[var(--accent)]">Y</span>ao Konan.
                      </span>
                      <div className="flex items-center gap-4">
                        <LanguageToggle />
                        <ThemeToggle />
                      </div>
                    </div>
                  </nav>
          <div  className="relative z-10">
            {children}
          </div>
          
        </ThemeProvider>
      </body>
    </html>
  );
}