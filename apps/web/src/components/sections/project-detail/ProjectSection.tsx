'use client';

export function ProjectSection({
  id, title, content, items,
}: {
  id: string;
  title: string;
  content?: string;
  items?: string[];
}) {
  if (!content && !items?.length) return null;
  return (
    
    <section id={id} className="mb-12 scroll-mt-24">
      <h2 className="text-xl font-bold text-(--foreground) font-mono mb-4 flex items-center gap-2">
        <div />
        {title}
      </h2>
      {content && <p className="text-[var(--text-secondary)] leading-relaxed">{content}</p>}
      {items && (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="text-[var(--text-secondary)] flex items-start gap-3">
              <span className="text-[var(--accent)] mt-1 text-xs shrink-0">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}