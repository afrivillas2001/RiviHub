/**
 * Normalizes a configured base path so it always starts and ends with `/`.
 */
export function normalizeBase(base: string): string {
  const trimmed = base.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Resolves an internal site path or hash route against the configured base URL.
 */
export function withBase(path: string, baseUrl?: string): string {
  const metaEnv = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env;
  const normalizedBase = normalizeBase(baseUrl ?? metaEnv?.BASE_URL ?? '/');

  const relativePath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${relativePath}`;
}

export const catalogSectionId = 'proyectos';

export function catalogPath(): string {
  return withBase(`/#${catalogSectionId}`);
}

export function projectPath(slug: string): string {
  return withBase(`/proyectos/${slug}/`);
}
