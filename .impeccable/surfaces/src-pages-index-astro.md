---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: portafolio (src/pages/index.astro)

Mode: Experience (el trabajo lidera desde el primer viewport).

## Job y audiencia
Reclutadores (escanean en segundos), clientes freelance (buscan prueba de problemas resueltos) y comunidad dev. Ver PRODUCT.md.

## Alcance
Rediseño completo de la única página, con switch Web / Juegos en la cabecera. Cambia todo salvo Contacto: hero, proyectos y trayectoria (en Juegos: "aprendiendo" honesto). El modo se recuerda (localStorage) y se refleja en la URL (`?modo=juegos`); Web por defecto. Sin JS: modo Web completo y visible.

## Contenido
- Web: OHI (Hokoku + BloodShot como un sistema, JKanshi), públicos (EliteCraft — nuevo, Kenwa, Chusen), académicos (ASMUYCAVA, Gneis, Eotia Cake, Selenium ChatBot). Experiencia OHI 2025–presente y SENA 2023.
- Juegos: Secret-Milestones (+RP), StatsCraft, Wearbound, Team Forge, Balanced Villagers. Solo aprendizaje; aviso sin afiliación a Mojang/Microsoft.

## Fuera de alcance / decisiones abiertas
- Versión en inglés: pendiente (PRODUCT.md), no se construye en esta pasada.
- Años de proyectos no confirmados: no se inventan.

## Direction contract
- **THESIS:** Un bento de porcelana azul y blanca (sometsuke): compartimentos de porcelana con tamaño según su valor, pintados en cobalto sobre blanco. Rechaza la cuadrícula uniforme de tarjetas blancas con eyebrow e icono que trae toda plantilla de portafolio dev.
- **OWN-WORLD:** Fondo porcelana azulada (#eef3f9, familia del azul pastel actual), compartimentos blanco esmalte con filete cobalto grueso y esquinas de cerámica; campos enteros en cobalto profundo (#1d3a78) para lo más valioso; trama de puntos pastel (#c8d8ef) como pincelada de fondo; un único punto bermellón (iroe) reservado para lo activo. Mincho (Shippori) para titulares, Zen Kaku Gothic para texto. Modo Juegos: la misma caja de noche en el horno: cobalto nocturno (#0b1430), compartimentos como paneles de píxel con filete escalonado, DotGothic16 en titulares, acentos tomados de tus texturas (turquesa, oro). Profundidad solo por solapamiento, sin sombras difusas.
- **STORY:** El visitante entiende en segundos que Sebastian construye software real que se usa en una clínica, en cualquier plataforma; abre un sistema, ve sus pantallas y le escribe (copia el correo o abre LinkedIn). En Juegos ve, con honestidad, que está aprendiendo a crear con mods y pixel art propio.
- **FIRST VIEWPORT:** Cabecera fina: wordmark InflvxDev, anclas y el switch de dos iconos (web / mando). Bento de 12 columnas: compartimento blanco grande (7 col) con avatar, nombre en Mincho grande, frase de valor y acción primaria "Copiar correo" + enlace "Escribir"; compartimento cobalto (5 col, alto) con Hokoku/BloodShot "En producción · Clínica OHI" y su captura; fila de compartimentos menores: EliteCraft (nuevo), Kenwa en marco de móvil, y celda fantasma punteada hacia la trayectoria.
- **FORM:** Porcelana azul (bento de cerámica sometsuke), posición 1 de la lista ordenada de la tercera tirada (pick), seed:02046797b5e78e6f. Señal: transición de modo por azulejos — una rejilla de baldosas cuadradas cubre la pantalla en ola diagonal escalonada (steps), se cambia el mundo bajo la cubierta y las baldosas se retiran como píxeles; respeta reduced-motion (cambio inmediato). Gramática de movimiento: entrada de compartimentos en orden de impresión (primero el color, luego el filete), cambios de estado en pasos cortos.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
