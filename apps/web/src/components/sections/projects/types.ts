// components/projects/types.ts

export interface ProjectTabs {
  objectives: string[];
  techStack: string[];
  features: string[];
  metrics: string[];
}

export interface ProjectLinks {
  live?: string | null;
  demo?: string | null;
  source?: string | null;
}



export interface ProjectProps {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: string;
  visibility: 'public' | 'private';
  year: string;
  type: string;
  image?: string;                 // Image de couverture
  screenshots?: string[];         // Pour le carousel
  videos?: string[];              // Liens vidéo (Loom, YouTube, etc.)
  links?: ProjectLinks
}

export interface ProjectItemProps {
  id: string;
  title: string;
  description: string;
  descriptionLong?: string;
  tags: string[];
  frontendTags?: string[];        // Uniquement frontend (pour la carte)
  backendTags?: string[];         // Uniquement backend (pour la carte)
  status: string;
  visibility: 'public' | 'private';
  year: string;
  type: string;
  image?: string;                 // Image de couverture
  screenshots?: string[];         // Pour le carousel
  videos?: string[];              // Liens vidéo (Loom, YouTube, etc.)
  links?: ProjectLinks
  tabs?: ProjectTabs
}
export const TAB_DEFS = [
  { id: 'objectives', label: 'Objectif' },
  { id: 'techStack', label: 'Tech Stack' },
  { id: 'features', label: 'Features' },
  { id: 'metrics', label: 'Métriques' },
] as const;

export type TabId = typeof TAB_DEFS[number]['id'];

export type ProjectType = 'SaaS' | 'AI' | 'IA' | 'Mobile' | 'API' | 'Fullstack';

export interface ProjectLinks {
  sourceBack?: string | null;
  sourceFront?: string | null;
  live?: string | null;
  proprietary?: boolean;
}

export interface ProjectListItem {
  id: string;
  slug: string;
  featured: boolean;
  title: string;
  shortDescription: string;
  status: string;
  type: string;
  year: string;
  heroImage: string;
  stack: string[];
  links: ProjectLinks;
}

export interface ProjectStack {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  devops?: string[];
  tests?: string[];
  ai?: string[];
  payments?: string[];
  design?: string[];
}

export interface ProjectDetail {
  problem: string;
  built: string[];
  result: string;
  stack: ProjectStack;
  screenshots: string[];
  links: ProjectLinks;
  role?: string;
  timeline?: string;
  metrics?: { value: string; label: string }[];
  decisions?: { choice: string; reason: string }[];
  learnings?: string[];
  architecture?: ArchitectureConfig;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  tech: string;
  tier: number;
  dashed?: boolean;
  span?: boolean;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureConfig {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}