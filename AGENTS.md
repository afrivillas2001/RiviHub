# Instrucciones para agentes de RiviHub

**Fecha de creación** · 2026-12-10 22:11:49 -05:00 (America/Bogota)

## Contexto de trabajo

RiviHub es el portal público de los proyectos personales del ecosistema Rivi. El alcance inicial es un sitio web estático y responsive en español, con el catálogo y los recursos de instalación publicados en GitHub.

Trabaja desde la raíz de `RiviHub`. Lee [TASKS.md](TASKS.md), la [propuesta](openspec/changes/rivihub-mvp/proposal.md), el [diseño](openspec/changes/rivihub-mvp/design.md) y la [especificación](openspec/changes/rivihub-mvp/specs/catalogo-rivihub/spec.md) antes de implementar. Usa el [prototipo de Figma](https://www.figma.com/design/tLCGckC3xwwUVsmIUkCNiH) como referencia visual.

## Flujo de ejecución

1. Identifica la primera tarea pendiente dentro del alcance solicitado y sus dependencias. Si un dato falta, registra el impacto y avanza en el trabajo independiente.
2. Mantén los cambios dentro de RiviHub. Reutiliza el catálogo para generar tarjetas y fichas y valida su contrato antes de consumirlo.
3. Registra fecha y hora de Bogotá, comandos o recorridos, resultados observados y pendientes. Marca la tarea completada después de cumplir sus criterios de aceptación.
4. Conserva los requisitos propuestos en el cambio activo hasta verificar la implementación. Archiva el cambio cuando se complete y se revise.

## Reglas del producto

- El catálogo inicial contiene RiviPlanner, RiviContext y RiviEnglish. Usa metadatos confirmados y estados explícitos para los datos pendientes.
- Muestra enlaces de repositorio y descarga solo cuando correspondan al proyecto y estén verificados. Para descargar, confirma que la publicación ofrece un instalador.
- Mantén el español en la interfaz, la navegación por teclado y un diseño legible en escritorio, tablet y móvil.
- Registra la decisión de stack antes de crear el scaffold. Astro con TypeScript y CSS nativo es la propuesta actual.
- Verifica rutas bajo el subdirectorio de GitHub Pages. Trata la publicación como un paso separado del build y la validación local.
