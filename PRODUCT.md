# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Reclutadores y empresas** que evalúan a Sebastian para un puesto de desarrollador o ingeniero de datos. Llegan desde LinkedIn, GitHub o un CV, escanean rápido y deciden si contactarlo.
- **Clientes freelance** (negocios, clínicas, organizaciones) que necesitan una aplicación, un sistema interno o una automatización y buscan pruebas de que él ya resolvió problemas parecidos.
- **Comunidad dev**: otros desarrolladores que llegan desde GitHub o redes, por networking y curiosidad técnica.

## Product Purpose

Portafolio personal de Sebastian Ochoa Rangel (InflvxDev), ingeniero de sistemas, desarrollador y analista de datos. Muestra experiencia profesional, proyectos reales con capturas y vías de contacto. El éxito es que el visitante entienda en segundos qué construye Sebastian y lo contacte por correo, LinkedIn o GitHub.

## Positioning

- **Desarrollador adaptable a cualquier plataforma**: web, escritorio y móvil, de punta a punta. Es el mensaje principal.
- **Software real en salud**: sistemas en producción para una clínica (OHI), como la recolección de datos clínicos y administrativos (Hokoku), el banco de sangre y servicio transfusional (BloodShot) y el monitoreo de automatizaciones (JKanshi). No son proyectos de tutorial.
- **Datos y automatización**: convierte procesos manuales en Excel en sistemas (Python, PM2, SQL Server, Supabase).
- **Identidad japonesa**: sus proyectos llevan nombres japoneses (Hokoku, Kenwa, Chusen, JKanshi); es parte de su marca personal.

## Operating Context

Sitio estático en Astro con Tailwind CSS, desplegado en Cloudflare (`inflvx.org`). Una sola página con secciones Inicio, Experiencia, Proyectos y Contacto; los proyectos abren una galería modal con carrusel de capturas.

## Capabilities and Constraints

- Contenido en `src/data/` (`site.config.js`, `experience.js`, `projects.js`, `technologies.js`).
- **Pendiente: versión bilingüe ES/EN.** Hoy el sitio está solo en español; se debe añadir inglés.
- **Proyectos privados**: Hokoku, Hokoku BloodShot y JKanshi son internos de OHI. Solo se muestran capturas, sin enlaces a demo ni a código.
- **Switch Web / Videojuegos** (arriba de la página): dos iconos, web y videojuegos. Al cambiar, una animación de transición cambia por completo el estilo de la página y los proyectos que se muestran. La transición debe enlazar bien ambas versiones.
  - **Modo Web:** proyectos de software (los actuales más EliteCraft Fan Web).
  - **Modo Videojuegos:** solo proyectos de aprendizaje; Sebastian aún no tiene experiencia profesional en desarrollo de juegos y no debe presentarse como tal. Hoy se centra en modificaciones de Minecraft (datapacks y resource packs para Minecraft 26.4, SMP): Secret-Milestones (+ su resource pack), StatsCraft, Wearbound, Team Forge y Balanced Villagers. Todos son repos públicos MIT en github.com/InflvxDev.
  - Minecraft es marca de Mojang/Microsoft: estilo inspirado, sin usar sus logos ni fuentes oficiales ni insinuar afiliación.
- Debe respetar `prefers-reduced-motion`.

## Brand Commitments

- Nombre: Sebastian Ochoa Rangel; handle **InflvxDev**. Se conservan.
- Se conserva el avatar actual (`public/images/avatar.png`).
- Lema existente: "Si puedes imaginarlo, puedes programarlo".
- **Paleta preferida:** al usuario le gustan los azules pastel del sitio actual (fondo azul grisáceo claro, azul marino profundo, cian). El rediseño debe partir de esa familia de azules, aunque reasigne roles y corrija contraste.
- **Tema pedido:** estética de bento japonés (solo estética: sin kanji ni texto en japonés), con una UI menos genérica y más viva, con mejores animaciones.

## Evidence on Hand

- Capturas reales de proyectos en `public/projects/*.webp`.
- 2 experiencias: OHI (2025–actual, ingeniero de datos y desarrollador) y SENA Tecnoparque (2023, desarrollador móvil, proyecto ASMUYCAVA presentado en ferias).
- **EliteCraft Fan Web** (elitecraft.info): sitio no oficial de fans del servidor EliteCraft 4 de ElRichMC, con contador, miembros (46, estado en directo) y novedades de vídeo. Capturas en `public/projects/elitecraft*.webp`. Repo `InflvxDev/elitecraft-fan-web` no es accesible públicamente (404): enlazar solo la web salvo que el usuario diga lo contrario.
- Modo videojuegos: iconos pixel art propios de cada datapack y vistas previas de texturas del resource pack en `public/games/*.webp` (fuente: `Documentos/Minecraft Datapacks`). Secret-Milestones: 11+ hitos secretos con 24 recompensas texturizadas; StatsCraft: 146 estadísticas en 11 categorías con rankings; Wearbound: progresión por roturas de equipo; Team Forge: teams y títulos; Balanced Villagers: tradeos de aldeanos rebalanceados.
- Demos públicas: Kenwa (kenwa.pages.dev) y Chusen (chusen.inflvx.org). Repos públicos de Kenwa, Chusen, Gneis y Eotia Cake.
- No hay testimonios, métricas de impacto cuantificadas ni clientes con logo: no inventarlos.

## Product Principles

1. Los proyectos reales son la prueba: el trabajo lidera y el adorno queda en segundo plano.
2. La versatilidad multiplataforma debe verse en el propio trabajo, no solo afirmarse.
3. Contactarlo debe ser fácil desde cualquier punto del sitio.
4. Honestidad: sin cifras ni testimonios inventados; lo privado se muestra sin exponer código.

## Accessibility & Inclusion

Respetar `prefers-reduced-motion`, navegación por teclado en el modal y el carrusel, y contraste legible (WCAG AA).
