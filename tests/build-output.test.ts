import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projects } from '../src/data/projects.ts';
import { normalizeBase, withBase } from '../src/utils/paths.ts';

const distDir = resolve(process.cwd(), 'dist');
const siteBase = normalizeBase(process.env.SITE_BASE ?? '/');

function readDist(relativePath: string): string {
  const fullPath = resolve(distDir, relativePath);
  assert.ok(existsSync(fullPath), `Falta el archivo compilado: ${fullPath}`);
  return readFileSync(fullPath, 'utf-8');
}

test('dist contains home, all project pages, and license page with expected base paths', () => {
  const homeHtml = readDist('index.html');
  assert.match(homeHtml, /<html lang="es">/);
  assert.match(homeHtml, /Aplicaciones del ecosistema Rivi\./);
  assert.match(homeHtml, /CATÁLOGO RIVI/);
  assert.match(homeHtml, new RegExp(`href="${withBase('/#proyectos', siteBase)}"`));
  assert.match(homeHtml, new RegExp(`href="${withBase('/licencia/', siteBase)}"`));

  for (const project of projects) {
    const expectedLink = withBase(`/proyectos/${project.slug}/`, siteBase);
    assert.ok(
      homeHtml.includes(`href="${expectedLink}"`),
      `La portada debe enlazar a ${expectedLink}`,
    );

    const projectHtml = readDist(`proyectos/${project.slug}/index.html`);
    assert.ok(projectHtml.includes(project.name));
    assert.ok(projectHtml.includes(project.description));
    assert.ok(projectHtml.includes('Código e instalación'));
    assert.ok(
      projectHtml.includes(`href="${withBase('/#proyectos', siteBase)}"`),
      `La ficha de ${project.slug} debe volver a ${withBase('/#proyectos', siteBase)}`,
    );

    if (project.repositoryUrl === null) {
      assert.ok(projectHtml.includes('Enlace por confirmar'));
    }
    if (project.releases.status === 'unknown') {
      assert.ok(projectHtml.includes('Disponibilidad por confirmar'));
    }
    if (project.platforms === null) {
      assert.ok(projectHtml.includes('Por confirmar'));
    }
  }

  const licenseHtml = readDist('licencia/index.html');
  assert.ok(licenseHtml.includes('Apache License'));
  assert.ok(licenseHtml.includes('Version 2.0, January 2004'));
  assert.ok(licenseHtml.includes(`href="${withBase('/', siteBase)}"`));
});
