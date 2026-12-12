import type { Project } from '../data/catalog.ts';

export type DistributionMetadata = Pick<Project, 'repositoryUrl' | 'releases' | 'platforms'>;

export type DistributionRow =
  | {
      readonly label: string;
      readonly kind: 'link';
      readonly text: string;
      readonly href: string;
    }
  | {
      readonly label: string;
      readonly kind: 'status';
      readonly text: string;
    }
  | {
      readonly label: string;
      readonly kind: 'platforms';
      readonly platforms: readonly string[];
      readonly text: string;
    };

/**
 * Maps a project's distribution metadata into deterministic presentation rows.
 */
export function getDistributionRows(project: DistributionMetadata): readonly DistributionRow[] {
  const repositoryRow: DistributionRow = project.repositoryUrl
    ? {
        label: 'Repositorio en GitHub',
        kind: 'link',
        text: 'Ver repositorio en GitHub',
        href: project.repositoryUrl,
      }
    : {
        label: 'Repositorio en GitHub',
        kind: 'status',
        text: 'Enlace por confirmar',
      };

  let releasesRow: DistributionRow;
  if (project.releases.status === 'verified') {
    releasesRow = {
      label: 'Descarga en GitHub Releases',
      kind: 'link',
      text: 'Ver instalador en GitHub Releases',
      href: project.releases.url,
    };
  } else if (project.releases.status === 'unavailable') {
    releasesRow = {
      label: 'Descarga en GitHub Releases',
      kind: 'status',
      text: 'Sin instalador publicado',
    };
  } else {
    releasesRow = {
      label: 'Descarga en GitHub Releases',
      kind: 'status',
      text: 'Disponibilidad por confirmar',
    };
  }

  const platformsRow: DistributionRow =
    project.platforms !== null
      ? {
          label: 'Plataformas compatibles',
          kind: 'platforms',
          platforms: project.platforms,
          text: project.platforms.join(', '),
        }
      : {
          label: 'Plataformas compatibles',
          kind: 'status',
          text: 'Por confirmar',
        };

  return [repositoryRow, releasesRow, platformsRow];
}
