import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCatalog, type Project } from '../src/data/catalog.ts';
import { projects } from '../src/data/projects.ts';
import { normalizeBase, withBase } from '../src/utils/paths.ts';
import { getDistributionRows } from '../src/utils/projectView.ts';

test('catalog contains the three expected applications and passes validation', () => {
  const validated = validateCatalog(projects);
  assert.deepEqual(
    validated.map((project) => project.slug),
    ['riviplanner', 'rivicontext', 'rivienglish'],
  );
  assert.deepEqual(
    validated.map((project) => project.name),
    ['RiviPlanner', 'RiviContext', 'RiviEnglish'],
  );
});

test('validateCatalog rejects duplicate slugs, invalid slugs, and empty fields', () => {
  const duplicate: Project[] = [
    { ...projects[0] },
    { ...projects[0], name: 'Otro' },
  ];
  assert.throws(() => validateCatalog(duplicate), /Slug duplicado/);

  const uppercaseSlug: Project[] = [{ ...projects[0], slug: 'RiviPlanner' }];
  assert.throws(() => validateCatalog(uppercaseSlug), /Slug inválido/);

  const emptyDescription: Project[] = [{ ...projects[0], description: '   ' }];
  assert.throws(() => validateCatalog(emptyDescription), /descripción breve/);

  const emptyPlatforms: Project[] = [{ ...projects[0], platforms: [] }];
  assert.throws(() => validateCatalog(emptyPlatforms), /lista no vacía/);
});

test('validateCatalog enforces GitHub URLs and release state coherence', () => {
  const invalidRepo: Project[] = [
    { ...projects[0], repositoryUrl: 'https://example.com/rivi/planner' },
  ];
  assert.throws(() => validateCatalog(invalidRepo), /github\.com/);

  const verifiedMissingUrl = [
    {
      ...projects[0],
      repositoryUrl: 'https://github.com/rivi-example/riviplanner',
      releases: { status: 'verified', url: '' },
    },
  ] as unknown as Project[];
  assert.throws(() => validateCatalog(verifiedMissingUrl), /GitHub Releases/);

  const verifiedNonReleaseUrl: Project[] = [
    {
      ...projects[0],
      repositoryUrl: 'https://github.com/rivi-example/riviplanner',
      releases: {
        status: 'verified',
        url: 'https://github.com/rivi-example/riviplanner',
      },
    },
  ];
  assert.throws(() => validateCatalog(verifiedNonReleaseUrl), /GitHub Releases/);

  const unavailableWithUrl = [
    {
      ...projects[0],
      releases: {
        status: 'unavailable',
        url: 'https://github.com/rivi-example/riviplanner/releases',
      },
    },
  ] as unknown as Project[];
  assert.throws(() => validateCatalog(unavailableWithUrl), /no debe incluir URL/);

  const unknownWithUrl = [
    {
      ...projects[0],
      releases: {
        status: 'unknown',
        url: 'https://github.com/rivi-example/riviplanner/releases',
      },
    },
  ] as unknown as Project[];
  assert.throws(() => validateCatalog(unknownWithUrl), /no debe incluir URL/);
});

test('withBase and normalizeBase handle root and GitHub Pages subpaths', () => {
  assert.equal(normalizeBase('/'), '/');
  assert.equal(normalizeBase('RiviHub'), '/RiviHub/');
  assert.equal(normalizeBase('/RiviHub'), '/RiviHub/');
  assert.equal(normalizeBase('/RiviHub/'), '/RiviHub/');

  assert.equal(withBase('/', '/'), '/');
  assert.equal(withBase('/#proyectos', '/'), '/#proyectos');
  assert.equal(withBase('/proyectos/riviplanner/', '/'), '/proyectos/riviplanner/');

  assert.equal(withBase('/', '/RiviHub'), '/RiviHub/');
  assert.equal(withBase('/#proyectos', '/RiviHub'), '/RiviHub/#proyectos');
  assert.equal(
    withBase('/proyectos/rivicontext/', '/RiviHub/'),
    '/RiviHub/proyectos/rivicontext/',
  );
  assert.equal(withBase('/licencia/', '/RiviHub'), '/RiviHub/licencia/');
});

test('getDistributionRows handles verified, unavailable, and pending states', () => {
  const verifiedProject: Project = {
    slug: 'demo-verified',
    name: 'DemoVerified',
    description: 'Proyecto de prueba con instalador verificado.',
    category: 'Productividad',
    accent: 'lime',
    platforms: ['Windows', 'Linux'],
    repositoryUrl: 'https://github.com/rivi-test/demo-verified',
    releases: {
      status: 'verified',
      url: 'https://github.com/rivi-test/demo-verified/releases/latest',
    },
  };
  const verifiedRows = getDistributionRows(verifiedProject);
  assert.equal(verifiedRows[0]?.kind, 'link');
  assert.equal(
    verifiedRows[0]?.kind === 'link' && verifiedRows[0].href,
    'https://github.com/rivi-test/demo-verified',
  );
  assert.equal(verifiedRows[1]?.kind, 'link');
  assert.equal(
    verifiedRows[1]?.kind === 'link' && verifiedRows[1].href,
    'https://github.com/rivi-test/demo-verified/releases/latest',
  );
  assert.equal(verifiedRows[2]?.kind, 'platforms');
  assert.deepEqual(
    verifiedRows[2]?.kind === 'platforms' && verifiedRows[2].platforms,
    ['Windows', 'Linux'],
  );

  const unavailableProject: Project = {
    ...verifiedProject,
    slug: 'demo-unavailable',
    releases: { status: 'unavailable' },
  };
  const unavailableRows = getDistributionRows(unavailableProject);
  assert.equal(unavailableRows[0]?.kind, 'link');
  assert.equal(unavailableRows[1]?.kind, 'status');
  assert.equal(unavailableRows[1]?.text, 'Sin instalador publicado');

  const pendingRows = getDistributionRows(projects[0]);
  assert.equal(pendingRows[0]?.kind, 'status');
  assert.equal(pendingRows[0]?.text, 'Enlace por confirmar');
  assert.equal(pendingRows[1]?.kind, 'status');
  assert.equal(pendingRows[1]?.text, 'Disponibilidad por confirmar');
  assert.equal(pendingRows[2]?.kind, 'status');
  assert.equal(pendingRows[2]?.text, 'Por confirmar');
});
