export type ProjectAccent = 'lime' | 'lavender' | 'cyan';

export type ProjectReleases =
  | { readonly status: 'verified'; readonly url: string }
  | { readonly status: 'unavailable' }
  | { readonly status: 'unknown' };

export interface Project {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly category: string;
  readonly accent: ProjectAccent;
  readonly platforms: readonly string[] | null;
  readonly repositoryUrl: string | null;
  readonly releases: ProjectReleases;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_ACCENTS = new Set<ProjectAccent>(['lime', 'lavender', 'cyan']);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function githubPathSegments(rawUrl: string): string[] {
  try {
    const url = new URL(rawUrl);
    if (url.protocol === 'https:' && url.hostname === 'github.com') {
      return url.pathname.split('/').filter(Boolean);
    }
  } catch {
    return [];
  }
  return [];
}

function isValidGithubRepoUrl(rawUrl: string): boolean {
  return githubPathSegments(rawUrl).length >= 2;
}

function isValidGithubReleasesUrl(rawUrl: string): boolean {
  return githubPathSegments(rawUrl)[2] === 'releases';
}

/**
 * Validates the RiviHub project catalog contract before generating static routes.
 */
export function validateCatalog(items: readonly Project[]): readonly Project[] {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('El catálogo de RiviHub debe incluir al menos un proyecto.');
  }

  const seenSlugs = new Set<string>();

  for (const item of items) {
    if (!isNonEmptyString(item.slug) || !SLUG_PATTERN.test(item.slug)) {
      throw new Error(`Slug inválido en catálogo: "${String(item.slug)}". Debe ir en minúsculas y kebab-case.`);
    }

    if (seenSlugs.has(item.slug)) {
      throw new Error(`Slug duplicado en catálogo: "${item.slug}".`);
    }
    seenSlugs.add(item.slug);

    if (!isNonEmptyString(item.name)) {
      throw new Error(`El proyecto "${item.slug}" requiere un nombre visible.`);
    }

    if (!isNonEmptyString(item.description)) {
      throw new Error(`El proyecto "${item.slug}" requiere una descripción breve.`);
    }

    if (!isNonEmptyString(item.category)) {
      throw new Error(`El proyecto "${item.slug}" requiere una categoría visible.`);
    }

    if (!VALID_ACCENTS.has(item.accent)) {
      throw new Error(`Acento visual inválido para "${item.slug}": "${String(item.accent)}".`);
    }

    if (item.platforms !== null) {
      if (!Array.isArray(item.platforms) || item.platforms.length === 0) {
        throw new Error(`Las plataformas de "${item.slug}" deben ser null o una lista no vacía.`);
      }
      for (const platform of item.platforms) {
        if (!isNonEmptyString(platform)) {
          throw new Error(`El proyecto "${item.slug}" contiene una plataforma vacía.`);
        }
      }
    }

    if (item.repositoryUrl !== null) {
      if (!isNonEmptyString(item.repositoryUrl) || !isValidGithubRepoUrl(item.repositoryUrl)) {
        throw new Error(`La URL de repositorio de "${item.slug}" debe ser HTTPS válida de github.com.`);
      }
    }

    const releaseRecord = item.releases as { status?: unknown; url?: unknown } | undefined;
    if (!releaseRecord || typeof releaseRecord !== 'object') {
      throw new Error(`El proyecto "${item.slug}" requiere un estado de releases válido.`);
    }

    if (releaseRecord.status === 'verified') {
      if (!isNonEmptyString(releaseRecord.url) || !isValidGithubReleasesUrl(releaseRecord.url)) {
        throw new Error(
          `El estado "verified" de "${item.slug}" requiere una URL HTTPS válida de GitHub Releases.`,
        );
      }
    } else if (releaseRecord.status === 'unavailable' || releaseRecord.status === 'unknown') {
      if (releaseRecord.url !== undefined) {
        throw new Error(
          `El estado "${releaseRecord.status}" de "${item.slug}" no debe incluir URL de descarga.`,
        );
      }
    } else {
      throw new Error(`Estado de releases desconocido para "${item.slug}": "${String(releaseRecord.status)}".`);
    }
  }

  return items;
}
