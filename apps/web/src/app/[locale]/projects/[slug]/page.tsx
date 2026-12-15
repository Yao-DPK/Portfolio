import { ProjectDetailClient } from '@/components/sections/project-detail/ProjectDetailClient';

const SLUGS = ['obc-platform', 'id-protect-ai', 'amiad-feedback'];
const LOCALES = ['en', 'fr'];

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => SLUGS.map((slug) => ({ locale, slug })));
}

// ✅ On rend la fonction async et on await params
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailClient slug={slug} />;
}