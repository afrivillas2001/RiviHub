# Tareas del MVP de RiviHub

**Fecha de creación** · 2026-12-10 22:11:49 -05:00 (America/Bogota)

Ejecutar en orden de dependencia. Registrar evidencia observada junto a cada paso terminado. Los datos de terceros pendientes pueden representarse con los estados del contrato.

## 1. RIVI-001 · Base del sitio

- [x] 1.1 Registrar el stack definitivo y los comandos de desarrollo, build y previsualización.
- [x] 1.2 Crear el scaffold estático e incorporar la licencia Apache 2.0 para el portal.
- [x] 1.3 Comprobar el build local y registrar el comando y el resultado.

## 2. RIVI-002 · Datos de proyectos

- [x] 2.1 Definir y validar el contrato del catálogo, incluidos slugs únicos y coherencia entre el estado de descarga y la URL.
- [x] 2.2 Incorporar las tres aplicaciones con las descripciones acordadas en el prototipo.
- [x] 2.3 Verificar repositorios, plataformas y publicaciones disponibles. Registrar la fuente de los datos confirmados y los campos pendientes.

## 3. RIVI-003 · Catálogo y fichas

- [x] 3.1 Implementar el inicio, el índice, las tarjetas y el pie de página.
- [x] 3.2 Generar una ficha por proyecto con enlaces y estados según el catálogo, y regreso a la sección Proyectos.
- [x] 3.3 Ajustar las tres composiciones responsive y comprobar navegación por teclado y foco visible.

## 4. RIVI-004 · Validación y preparación de entrega

- [x] 4.1 Probar en navegador inicio, fichas directas y regreso al catálogo a 390, 768 y 1440 px. Registrar la evidencia y cualquier desviación de Figma.
- [x] 4.2 Comprobar repositorio, descarga verificada, estados pendientes, estado sin instalador y enlace de licencia. Usar datos de prueba para estados que todavía no existan en el catálogo publicado.
- [x] 4.3 Verificar que el build sirve recursos y rutas con la base de GitHub Pages. Documentar el estado de publicación.
- [ ] 4.4 Ejecutar la validación estricta de OpenSpec y revisar los requisitos y la evidencia antes de archivar el cambio.

## Registro de evidencia

| Fecha y hora de Bogotá | Tarea | Comando o recorrido | Resultado |
| --- | --- | --- | --- |
| 2026-12-10 22:39:31 -05:00 | 1.1, 1.2 | `git init -b main`, creación de `.gitignore`, `LICENSE` (Apache 2.0), `package.json`, `tsconfig.json`, `astro.config.mjs` y `README.md` | Repositorio local inicializado en rama `main` con `.gitignore`; stack confirmado (Astro estático + TypeScript + CSS nativo) y comandos documentados. |
| 2026-12-10 22:39:31 -05:00 | 1.3 | `npm run check`, `npm run build` (`npm test && astro build`), `npm run test:dist` | `astro check`: 0 errores, 0 advertencias (16 archivos). `astro build`: 5 páginas estáticas generadas (`/index.html`, `/proyectos/riviplanner/index.html`, `/proyectos/rivicontext/index.html`, `/proyectos/rivienglish/index.html`, `/licencia/index.html`). |
| 2026-12-10 22:39:31 -05:00 | 2.1, 2.2, 2.3 | `node --test tests/catalog.test.ts`; inspección del prototipo de Figma y carpetas locales `RiviPlanner`, `RiviContext`, `RiviEnglish` | 5/5 pruebas de contrato aprobadas. Nombres, categorías y descripciones confirmados desde Figma; las carpetas locales no tenían `.git` ni metadatos públicos, por lo que `repositoryUrl`, `platforms` y `releases` permanecen explícitamente como pendientes (`null` / `unknown`). |
| 2026-12-10 22:39:31 -05:00 | 3.1, 3.2, 3.3, 4.1 | Revisión en navegador sobre `http://127.0.0.1:4321/` a `1440x900`, `768x1024` y `390x844` + recorrido completo por `Tab` (16 pasos) | Cero desbordamiento horizontal en `/`, `/proyectos/rivicontext/` y `/licencia/` en los 3 anchos; flujos de índice, tarjetas, regreso a `/#proyectos`, acceso directo a ficha y `/licencia/` operativos; `:focus-visible` lima visible (`2px solid #cdf55c`). Fidelidad visual respecto a Figma; se usa tipografía del sistema (`Inter`/`Segoe UI` y `JetBrains Mono`/`Cascadia Mono` sin fuentes externas) y los estados pendientes muestran texto plano. |
| 2026-12-10 22:39:31 -05:00 | 4.2 | `npm test` (`tests/catalog.test.ts`), `npm run test:dist` (`tests/build-output.test.ts`) y verificación DOM en `/proyectos/rivicontext/` y `/licencia/` | Probados con datos sintéticos los estados `verified` (repo + releases + plataformas), `unavailable` (`Sin instalador publicado` sin enlace) y `unknown`/`null` (`Enlace por confirmar`, `Disponibilidad por confirmar`, `Por confirmar` sin `<a>`); enlace de licencia abre el texto completo de Apache License 2.0. |
| 2026-12-10 22:39:31 -05:00 | 4.3 | `$env:SITE_BASE='/RiviHub/'; npm run build; npm run test:dist` + `astro preview` en puerto `4322` | HTTP 200 en `/RiviHub/`, `/RiviHub/proyectos/riviplanner/`, `/RiviHub/proyectos/rivicontext/`, `/RiviHub/proyectos/rivienglish/`, `/RiviHub/licencia/`, `/RiviHub/favicon.svg` y `/RiviHub/_astro/BaseLayout.15A9pYIv.css`. La publicación real en GitHub Pages queda separada y pendiente de definir repositorio remoto. |
| 2026-12-10 22:39:31 -05:00 | 4.4 | `Get-Command openspec` | CLI `openspec` no instalada en el entorno; validación manual de requisitos y evidencia completada, pero `openspec validate rivihub-mvp --strict` y el archivado del cambio permanecen pendientes. |
