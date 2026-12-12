# Plan de trabajo de RiviHub

**Fecha de creación** · 2026-12-10 22:11:49 -05:00 (America/Bogota)

**Estado del MVP** · Implementado y verificado localmente en Astro; pendiente de metadatos externos (repositorios/plataformas/releases), validación con CLI de OpenSpec y publicación en GitHub Pages.

La [lista de tareas de OpenSpec](openspec/changes/rivihub-mvp/tasks.md) es la fuente de estado. Actualiza allí las casillas y el registro de evidencia.

| Fase | Resultado esperado | Estado actual |
| --- | --- | --- |
| RIVI-001 | Stack decidido, scaffold estático y build reproducible | Completado |
| RIVI-002 | Catálogo tipado con las tres aplicaciones y metadatos verificados o pendientes | Completado (datos externos marcados como pendientes) |
| RIVI-003 | Inicio y fichas responsive con navegación accesible | Completado |
| RIVI-004 | Verificación funcional y preparación para GitHub Pages | En progreso (verificación local, navegador y subruta `/RiviHub/` completadas; pendiente `openspec validate rivihub-mvp --strict`) |

## Decisiones y datos por confirmar

- **Stack confirmado**: Astro estático (`output: 'static'`), TypeScript y CSS nativo.
- Propietario y URL de cada repositorio (`RiviPlanner`, `RiviContext`, `RiviEnglish`), plataformas compatibles e instaladores publicados en GitHub Releases.
- Repositorio remoto y ruta base definitiva de GitHub Pages para RiviHub (probado localmente con `/RiviHub/`).

Consulta el [índice de OpenSpec](openspec/README.md) para revisar el alcance, los requisitos y el diseño.
