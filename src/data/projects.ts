import { validateCatalog, type Project } from './catalog.ts';

const rawProjects: readonly Project[] = [
  {
    slug: 'riviplanner',
    name: 'RiviPlanner',
    description: 'Planificación y organización personal.',
    category: 'Productividad',
    accent: 'lime',
    platforms: null,
    repositoryUrl: null,
    releases: { status: 'unknown' },
  },
  {
    slug: 'rivicontext',
    name: 'RiviContext',
    description: 'Gestión de contexto para flujos de trabajo con IA.',
    category: 'Inteligencia artificial',
    accent: 'lavender',
    platforms: null,
    repositoryUrl: null,
    releases: { status: 'unknown' },
  },
  {
    slug: 'rivienglish',
    name: 'RiviEnglish',
    description: 'Aprendizaje y práctica de inglés.',
    category: 'Aprendizaje',
    accent: 'cyan',
    platforms: null,
    repositoryUrl: null,
    releases: { status: 'unknown' },
  },
];

export const projects: readonly Project[] = validateCatalog(rawProjects);

