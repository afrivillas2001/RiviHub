# Diseño técnico del MVP

**Fecha de creación** · 2026-12-10 22:11:49 -05:00 (America/Bogota)

## Context

El [prototipo de Figma](https://www.figma.com/design/tLCGckC3xwwUVsmIUkCNiH) incluye inicio y fichas en escritorio, tablet y móvil. Usa fondo oscuro, acentos lima, un índice de acceso directo y tarjetas de proyecto. La ficha concentra la información de distribución.

## Goals / Non-Goals

- Generar un sitio estático con URLs compartibles, una fuente de datos y navegación HTML.
- Mantener un catálogo fácil de actualizar y un build reproducible.
- Las cuentas de usuario, los registros de cambios propios y la descarga servida por RiviHub quedan fuera del MVP.

## Decisions

### Stack confirmado

Se confirmó Astro en modo estático (`output: 'static'`, `trailingSlash: 'always'`), TypeScript (`strict`) y CSS nativo (`src/styles/global.css`), con GitHub Pages como destino configurable mediante `SITE_BASE`. La implementación usa `src/pages/index.astro`, `src/pages/proyectos/[slug].astro`, `src/pages/licencia.astro`, el contrato tipado en `src/data/catalog.ts` y el catálogo validado en `src/data/projects.ts`. Las rutas se generan a partir del catálogo y reutilizan los componentes compartidos (`Header`, `QuickIndex`, `ProjectCard`, `ProjectDistribution` y `Footer`).

### Contrato del catálogo

| Campo | Contrato |
| --- | --- |
| `slug` | Identificador único en minúsculas utilizado en la URL |
| `name`, `description` | Nombre visible y descripción breve en español |
| `category` | Categoría visible de la aplicación |
| `platforms` | Plataformas verificadas o `null` si están por confirmar |
| `repositoryUrl` | URL HTTPS del repositorio de GitHub verificado o `null` |
| `releases` | Estado `verified`, `unavailable` o `unknown`. Solo `verified` incluye una URL de GitHub Releases |

`unavailable` representa una revisión que no encontró instalador publicado. `unknown` representa disponibilidad por confirmar. En ambos estados la ficha muestra texto de estado y omite el enlace de descarga. Valida los datos antes de generar las rutas.

### Navegación y publicación

Desde inicio, el índice y las tarjetas abren las fichas. El regreso al catálogo apunta a `/#proyectos` ajustado a la ruta base del sitio. Usa HTML semántico, estados de foco visibles, encabezados jerárquicos y estilos responsive. Comprueba el build local con la ruta base prevista para el sitio de proyecto en GitHub Pages.

## Risks / Trade-offs

- Los enlaces y las plataformas aún requieren verificación. El catálogo puede avanzar mostrando los estados pendientes.
- Una base de despliegue incorrecta rompe rutas y recursos. Previsualiza el build con un subdirectorio representativo antes de publicar.
- Los instaladores pueden retirarse de una publicación. Verifica el enlace y los archivos publicados al registrar una descarga.
