import { defineConfig } from 'astro/config';

import { normalizeBase } from './src/utils/paths.ts';

const base = normalizeBase(process.env.SITE_BASE ?? '/');
const site = process.env.SITE_URL?.trim();

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  base,
  ...(site ? { site } : {}),
});
