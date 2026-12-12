# Catálogo público de RiviHub

**Fecha de creación** · 2026-12-10 22:11:49 -05:00 (America/Bogota)

## ADDED Requirements

### Requirement: Catálogo en español

El inicio SHALL mostrar RiviPlanner, RiviContext y RiviEnglish con nombre, descripción breve y acceso a su ficha.

#### Scenario: Consultar el catálogo

- **WHEN** el visitante abre Inicio y entra en Proyectos
- **THEN** encuentra las tres aplicaciones y puede abrir cada ficha por su nombre o desde su tarjeta

### Requirement: Fichas con navegación directa

Cada proyecto SHALL tener una URL propia y un enlace para regresar a la sección Proyectos.

#### Scenario: Abrir una ficha enlazada

- **WHEN** el visitante abre directamente la URL de RiviContext
- **THEN** ve la ficha de RiviContext y puede regresar al catálogo

### Requirement: Recursos de instalación verificados

La ficha SHALL mostrar las plataformas confirmadas, el enlace al repositorio de GitHub cuando esté verificado y el acceso a GitHub Releases cuando exista un instalador verificado. Para los datos faltantes SHALL mostrar el estado correspondiente.

#### Scenario: Mostrar un instalador disponible

- **WHEN** el proyecto tiene un repositorio verificado y un instalador publicado en GitHub Releases
- **THEN** la ficha ofrece el enlace al repositorio y el acceso a la publicación del instalador

#### Scenario: Mostrar datos pendientes o sin instalador

- **WHEN** faltan plataformas o un repositorio confirmado, o el instalador está pendiente de verificar o no está disponible
- **THEN** la ficha indica el estado de los datos faltantes y omite los enlaces sin destino verificado

### Requirement: Adaptación y acceso por teclado

El catálogo y las fichas SHALL ser legibles en escritorio, tablet y móvil y ofrecer navegación por teclado con foco visible.

#### Scenario: Navegar a distintos anchos

- **WHEN** el visitante abre las páginas a 390, 768 o 1440 píxeles de ancho
- **THEN** el contenido se adapta sin desplazamiento horizontal y los enlaces se pueden recorrer y activar con teclado

### Requirement: Licencia del portal

El pie de página SHALL identificar Apache License 2.0 como licencia de RiviHub y enlazar a su texto.

#### Scenario: Consultar la licencia

- **WHEN** el visitante abre el enlace de licencia desde el inicio o una ficha
- **THEN** accede al texto de Apache License 2.0
