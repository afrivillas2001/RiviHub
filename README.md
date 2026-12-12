# RiviHub

Portal público del ecosistema de aplicaciones personales **Rivi** (`RiviPlanner`, `RiviContext` y `RiviEnglish`). Sitio estático y responsive en español orientado a GitHub Pages.

## Stack confirmado

- **Framework**: Astro en modo estático (`output: 'static'`)
- **Lenguaje**: TypeScript (`strict`)
- **Estilos**: CSS nativo con variables y diseño responsive (`src/styles/global.css`)

## Comandos

Ejecutar desde la raíz de `RiviHub`:

- `npm run dev` — Inicia el servidor de desarrollo local.
- `npm test` — Ejecuta las pruebas unitarias del contrato del catálogo y utilidades.
- `npm run check` — Ejecuta la verificación de tipos con `astro check`.
- `npm run build` — Ejecuta `npm test` y genera el sitio estático en `dist/`.
- `npm run test:dist` — Valida los archivos HTML generados en `dist/`.
- `npm run preview` — Previsualiza localmente el contenido generado en `dist/`.

### Previsualización con subdirectorio de GitHub Pages

Para validar rutas y recursos bajo un subdirectorio de proyecto (por ejemplo `/RiviHub/`) en PowerShell:

```powershell
$env:SITE_BASE = '/RiviHub/'
npm run build
npm run test:dist
npm run preview
```

Para volver a la ruta base raíz (`/`), limpia la variable antes de compilar:

```powershell
Remove-Item Env:SITE_BASE -ErrorAction SilentlyContinue
npm run build
```

## Catálogo de aplicaciones

Los datos de las aplicaciones se centralizan y validan en [`src/data/projects.ts`](src/data/projects.ts) bajo el contrato tipado de [`src/data/catalog.ts`](src/data/catalog.ts).

## Licencia

El portal **RiviHub** se distribuye bajo la [Apache License 2.0](LICENSE). La licencia de cada aplicación del ecosistema se define en su propio repositorio.
