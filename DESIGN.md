---
name: InflvxDev Portafolio
description: Bento de porcelana azul y blanca con voz de terminal en JetBrains Mono, y un modo Juegos de la misma caja en píxel nocturno.
colors:
  ground: "#eef3f9"
  dot: "#cbdaee"
  porcelain: "#ffffff"
  rim: "#1d3a78"
  rim-soft: "#c3d4ec"
  ink: "#13254d"
  ink-2: "#3b5282"
  field: "#1d3a78"
  field-deep: "#12285a"
  field-ink: "#f4f8fe"
  field-ink-2: "#c9d8f1"
  wave: "#2b4b8e"
  sky: "#a9d4ee"
  accent: "#c8432b"
  accent-ink: "#ffffff"
  games-ground: "#0a1230"
  games-dot: "#18265a"
  games-porcelain: "#111d45"
  games-rim: "#5d86e8"
  games-rim-soft: "#2a3d7c"
  games-ink: "#eaf1ff"
  games-ink-2: "#b4c6ec"
  games-field: "#1a3486"
  games-field-deep: "#0e1d52"
  games-field-ink: "#f4f8ff"
  games-field-ink-2: "#c3d3f5"
  games-wave: "#2a47a3"
  games-sky: "#45d1b6"
  games-accent: "#f2c94c"
  games-accent-ink: "#0a1230"
typography:
  display:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "clamp(1.9rem, 3.3vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  card-title:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.1
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
  games-display:
    fontFamily: "DotGothic16, ui-monospace, monospace"
    fontSize: "clamp(2.25rem, 4.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0em"
rounded:
  radius: "10px"
  radius-sm: "6px"
  chip: "4px"
  games: "0px"
spacing:
  gap: "clamp(10px, 1.2vw, 16px)"
  cell: "clamp(16px, 1.8vw, 24px)"
  card: "8px"
  page-x: "clamp(14px, 3vw, 32px)"
  section: "clamp(48px, 6vw, 80px)"
  section-games: "clamp(64px, 8vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.porcelain}"
    typography: "{typography.ui}"
    rounded: "{rounded.radius-sm}"
    padding: "0.6em 1em"
    height: "42px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.radius-sm}"
    padding: "0.6em 1em"
    height: "42px"
  button-on-field:
    backgroundColor: "{colors.field-ink}"
    textColor: "{colors.field}"
    typography: "{typography.ui}"
    rounded: "{rounded.radius-sm}"
    padding: "0.6em 1em"
    height: "42px"
  button-small:
    rounded: "{rounded.radius-sm}"
    padding: "0.45em 0.8em"
    height: "36px"
  button-copied:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.porcelain}"
  button-games-primary:
    backgroundColor: "{colors.games-accent}"
    textColor: "{colors.games-accent-ink}"
    rounded: "{rounded.games}"
    padding: "0.6em 1em"
    height: "42px"
  cell:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.cell}"
  cell-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.field-ink}"
    rounded: "{rounded.radius}"
    padding: "{spacing.cell}"
  project-card:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.radius}"
    padding: "{spacing.card}"
  chip:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.45em 0.6em"
  seal:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.4em 0.6em"
  count-badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.porcelain}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.4em 0.55em"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.ui}"
    rounded: "{rounded.radius-sm}"
    padding: "0.5em 0.75em"
  mode-switch:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ink-2}"
    typography: "{typography.ui}"
    rounded: "8px"
    padding: "3px"
    height: "36px"
---

# Design System: InflvxDev Portafolio

## Overview

**Creative North Star: "Porcelana azul"**

La página es una caja bento de porcelana sometsuke escrita con voz de terminal: compartimentos blancos de esmalte con un único filete fino azul pastel, apoyados sobre un fondo azul porcelana punteado, y rotulados en JetBrains Mono. El tamaño de cada compartimento dice cuánto vale lo que contiene; lo más valioso (los sistemas en producción de la clínica OHI, el contacto) se pinta entero en cobalto, a veces con la trama de ondas seigaiha. El trabajo real (capturas, nombres de sistemas, el stack) llena los compartimentos; el adorno se queda en el filete, la trama, el punteado y el cursor que parpadea.

El modo Juegos es la misma caja metida en el horno de noche: cobalto nocturno, paneles de píxel con borde escalonado y filete interior discontinuo, DotGothic16 en titulares, turquesa y oro sacados de las propias texturas del resource pack. Los tokens se llaman igual en ambos modos; solo cambian sus valores bajo `html[data-mode="games"]`, así que cada componente se escribe una vez. El cambio entre mundos ocurre bajo una cubierta de azulejos que se extiende desde el switch.

Se rechaza la cuadrícula uniforme de tarjetas blancas con eyebrow e icono de plantilla dev, las píldoras, las sombras difusas, la caligrafía o kanji decorativos y cualquier insinuación de afiliación a Mojang/Microsoft.

**Key Characteristics:**
- Bento de 12 columnas con compartimentos de tamaño desigual según valor, también dentro del hero.
- Filete único de 1.5px `rim-soft` que se oscurece a `rim` al pasar el cursor; el filete interior doble solo existe en Juegos.
- Esquinas de cerámica pequeñas (10px, 6px, 4px); ninguna píldora.
- JetBrains Mono para titulares y toda la interfaz; Zen Kaku Gothic New solo para el texto corrido.
- Campos cobalto enteros para lo más valioso; trama de ondas como pincelada.
- Profundidad solo por solapamiento (capturas que se montan), nunca sombra difusa.
- Dos mundos con un solo juego de nombres de token; Juegos en píxel, sin radios.

## Colors

Una familia de azules pastel y cobaltos de porcelana, con un solo color cálido reservado para lo vivo.

### Primary
- **Cobalto de filete** (#1d3a78, `rim` y `field`): titulares del hero y de sección, nombres de empresa, metadatos de proyecto, enlaces en mono, borde de hover de compartimento, sellos, pulgar del switch y fondo de los campos cobalto.
- **Cobalto profundo** (#12285a, `field-deep`): reserva del campo; definido como token pero sin uso propio en Web hoy.
- **Ola** (#2b4b8e, `wave`): trazo de la trama seigaiha sobre los campos.

### Secondary
- **Azul cielo** (#a9d4ee, `sky`): selección de texto.

### Tertiary
- **Bermellón iroe** (#c8432b, `accent`): punto del sello en vivo ("En producción · Clínica OHI", "Actual"), anillo de foco, botón "Copiado" y miniatura activa de la galería.

### Neutral
- **Porcelana azulada** (#eef3f9, `ground`): fondo de página, con punteado `dot` (#cbdaee) cada 22px; fondo del marco de captura.
- **Esmalte** (#ffffff, `porcelain`): interior de compartimentos, chips, sellos y etiqueta del handle.
- **Filete fino** (#c3d4ec, `rim-soft`): borde de todo compartimento en reposo, de chips, capturas y celda fantasma; la línea discontinua sobre los detalles de trayectoria.
- **Tinta** (#13254d, `ink`) y **tinta segunda** (#3b5282, `ink-2`): texto principal y secundario; la tinta también rellena el botón primario y el contador de imágenes. Nunca se aclara texto con opacidad.
- **Tinta de campo** (#f4f8fe / #c9d8f1, `field-ink` / `field-ink-2`): texto sobre cobalto.

### Modo Juegos
Los mismos roles, revalorados: fondo #0a1230 con punteado #18265a cada 16px, paneles #111d45 con filete #5d86e8, tinta #eaf1ff / #b4c6ec, campos #1a3486, cielo turquesa #45d1b6 (borde de campos, tipo de mod, hover de tarjetas de mod, cursor del titular) y acento oro #f2c94c sobre tinta #0a1230 (cifras de hechos y botones primarios).

### Named Rules
**The Iroe Rule.** El bermellón (#c8432b) marca solo lo vivo, lo actual o lo enfocado; si un elemento rojo no indica estado, sobra. En Juegos el oro (#f2c94c) ocupa el mismo puesto y además rellena el botón primario y las cifras.

**The Same Names Rule.** Ningún componente lee un color de modo directamente: escribe `var(--rim)`, `var(--porcelain)`, etc., y el modo Juegos solo redefine esos tokens.

## Typography

**Display / UI Font:** JetBrains Mono (variable 100 a 800), con ui-monospace, Cascadia Code y monospace de respaldo; servida como `--font-display` y `--font-mono`. Monoespaciada de terminal: firme a 700 con tracking cerrado, legible a 0.75rem en etiquetas.
**Body Font:** Zen Kaku Gothic New (400, 500, 700), con system-ui de respaldo. Gótica japonesa sobria, buena en español; solo para párrafos.
**Games Display Font:** DotGothic16 (400), con monospace de respaldo; sustituye a JetBrains Mono en `--font-display` dentro de Juegos y también se usa en botones y en el switch de Juegos.

Las tres familias están autoalojadas en `public/fonts` (woff2, subconjuntos latin y latin-ext); JetBrains Mono y Zen Kaku 400 latin se precargan.

### Hierarchy
- **Display** (700, clamp(1.9rem, 3.3vw, 2.9rem), 1.12, -0.03em): solo el nombre en la celda de nombre del hero, en cobalto.
- **Headline** (700, clamp(1.6rem, 2.6vw, 2.2rem), 1.12, -0.03em): títulos de sección en Web, en cobalto; el contacto sube a clamp(1.8rem, 3.4vw, 2.8rem).
- **Title** (700, 1.2 a 1.75rem, 1.12, -0.03em): puesto de trayectoria (1.2rem), EliteCraft (1.25rem), campo OHI (clamp(1.4rem, 2vw, 1.75rem)), canales de contacto.
- **Card Title** (700, 1.05rem, 1.2, -0.02em): nombre de proyecto; 1.3rem en la tarjeta grande. Encabezado de grupo a 1rem.
- **Body** (Zen Kaku 400, 1rem, 1.6): texto corrido; en tarjetas y celdas baja a 0.875 a 0.975rem en `ink-2`; medidas de 46 a 70ch.
- **UI** (mono 600, 0.875rem, 1.1): botones; navegación a 500; botón pequeño y switch a 0.8125rem.
- **Meta** (mono 500, 0.8125rem, 1.5): lugar bajo el nombre, prompt del lema, handle de canal; enlaces de proyecto y "Logros" a 600.
- **Label** (mono 600, 0.75rem, 1): sellos, contador de imágenes, handle del avatar, minititulos de celda ("Stack principal"); chips, fechas y plataforma a 500.
- **Games Display** (DotGothic16 400, clamp(2.25rem, 4.6vw, 4rem), 1.15, sin tracking): titulares en Juegos; las cifras de hechos van en DotGothic16 oro a 1.6 a 1.75rem.

## Layout

Página centrada de 1320px máximo con margen lateral clamp(14px, 3vw, 32px). Todo se compone en `.bento`: 12 columnas con separación clamp(10px, 1.2vw, 16px) (4px más en Juegos para dejar sitio al borde de píxel); 6 columnas por debajo de 900px; una sola columna por debajo de 600px, donde todo compartimento ocupa el ancho completo.

El hero de Web es un bento interno: avatar (3 columnas, 2 filas, sin relleno) con la etiqueta del handle; nombre (5); rol con el prompt (4); stack (5); acciones (4); luego el campo OHI (7) y EliteCraft (5). A 1100px se reorganiza en 4 + 8 y los destacados pasan a ancho completo. El orden Web es hero, Trayectoria (dos celdas, la actual de 7 y la anterior de 5), Proyectos agrupados (En producción en la clínica OHI, Públicos, Académicos) y Contacto (campo de 8 columnas y dos filas más dos canales de 4).

Las secciones Web se separan con clamp(48px, 6vw, 80px) arriba; Juegos y Contacto con clamp(64px, 8vw, 112px); los grupos de proyectos, con clamp(28px, 3vw, 40px). El relleno del compartimento es clamp(16px, 1.8vw, 24px); las tarjetas de proyecto usan 8px para que la captura casi toque el filete. La cabecera es fija, translúcida sobre `ground` al 88% con desenfoque de 8px y una línea inferior de `rim` al 14%; `scroll-padding-top` de 88px.

## Elevation & Depth

Plana, sin sombras difusas. La profundidad sale del filete y del solapamiento: dos capturas ("platos") que se montan una sobre otra dentro del campo OHI, la delantera recortada por un paspartú del color del campo.

**Shadow Vocabulary** (solo estructural, sin desenfoque):
- Paspartú de plato (`0 0 0 6px var(--field)`): separa la captura delantera de la trasera en el campo OHI.
- Navegación activa (`inset 0 -2px 0 var(--rim)`): una pestaña subrayada, no una sombra.
- Borde de píxel de Juegos (`0 -4px 0 0 var(--rim), 0 4px 0 0 var(--rim), -4px 0 0 0 var(--rim), 4px 0 0 0 var(--rim)`): sustituye al borde del compartimento; en campos usa `sky`.
- Bisel de botón de Juegos (`inset -4px -4px 0 0 color-mix(in srgb, #000 30%, transparent)`): el sombreado de botón de píxel.

**The Overlap Rule.** Si algo necesita elevarse, se monta sobre otro objeto o se enmarca con filete; nunca flota sobre una sombra borrosa.

## Shapes

Web: esquinas de cerámica pequeñas. Compartimentos, diálogo y enlace de salto a 10px (`--radius`); botones, navegación, cierre y flechas de galería, capturas y platos a 6px (`--radius-sm`); chips, sellos, contador, handle y miniaturas a 4px; el switch a 8px por fuera y 5px en pulgar y botones. No hay píldoras en ningún sitio: lo único redondo es el punto del sello en vivo y el sello del wordmark. Todo compartimento lleva un único borde de 1.5px (`--rim-w`) en `rim-soft`; las capturas y chips, 1px. El filete interior (`::before`, 1px a 6px) existe en el código pero se apaga en Web.

Juegos: todo radio a 0, incluidos foco, sellos y su punto; los bordes son escalonados (box-shadow de 4px) y el filete interior se enciende discontinuo a 4px. La celda fantasma es discontinua en ambos modos (borde `rim-soft` o contorno de 3px).

## Components

### Compartimento (`.cell`)
Plato de esmalte con filete fino. Fondo `porcelain`, borde 1.5px `rim-soft`, radio 10px, relleno clamp(16px, 1.8vw, 24px). Los compartimentos que son enlace (`a.cell`, `.cell--lift`) oscurecen el borde a `rim` en 200ms. Variantes: **campo** (`.cell--field`, fondo y borde cobalto, tinta de campo), **ola** (`.cell--wave`, trama seigaiha de 56 × 28px en `wave`; en Juegos, ola de píxel de 48 × 24px), **fantasma** (`.cell--ghost`, transparente y discontinuo). En Juegos: borde de píxel, margen de 4px y filete interior discontinuo.

### Tarjeta de proyecto (`.pj`)
La captura manda; el texto es una barra corta. Relleno 8px; la captura es el botón de la galería (borde 1px `rim-soft`, radio 6px, cursor zoom-in) con un contador de imágenes en la esquina inferior derecha. Tres formas: **grande** (`.pj--big`, 6 columnas y 2 filas, captura arriba de al menos 240px, título 1.3rem), **fila** (`.pj--row`, 6 columnas, captura al 46% a la izquierda), **mosaico** (`.pj--tile`, 3 columnas, sin descripción). Debajo: título con sello "Nuevo" si aplica, metadatos en mono `rim` (plataforma · etiquetas), descripción de dos líneas y enlaces mono ("Visitar", "Código" o "Código privado" en `ink-2`). Hover: borde `rim`, captura escala 1.04 en 600ms, contador sube 4px a opacidad plena.

### Botones (`.btn`)
Bloque mono de esquinas de 6px relleno de tinta, 42px de alto mínimo, texto 600 0.875rem con icono de 1.15em. Hover sube 1px (160ms); active vuelve a 0. Variantes: **ghost** (transparente con borde 1.5px, hover al 8% del color), **on-field** (tinta de campo sobre cobalto), **small** (36px, 0.8125rem), estado **copiado** (relleno bermellón, etiqueta "Copiado" 2.2s). En Juegos: sin radio, DotGothic16, bisel inferior derecho, transición en `steps(2)` y los no ghost se rellenan de oro.

### Chips (`.chip`)
Etiqueta de tecnología: mono 500 0.75rem, radio 4px, borde 1px `rim-soft`, tinta `ink-2`; en el stack del hero y en trayectoria llevan el icono de la tecnología (12 a 14px, `currentColor`, de `src/data/technologies.js`). Sobre campo, transparente con borde al 35% de la tinta de campo. Sin estados; son información.

### Sello (`.seal`)
Insignia de estado: mono 600 0.75rem, radio 4px, borde 1px `rim`. `.seal--live` antepone el punto de acento ("En producción · Clínica OHI", "Actual"); sin `--live` marca "Nuevo". Sobre campo se invierte a fondo de tinta de campo.

### Prompt del lema
Signature component. En la celda de rol, una línea mono 500 0.8125rem en `rim` con signo `>`, el lema y un cursor de bloque (0.55em × 1.05em, `rim`) que parpadea en `steps(1)` cada 1.1s. El texto completo está en el HTML; con JS, solo en Web y sin reduced-motion, se escribe una vez (38ms por carácter, 220ms tras coma, empieza a 700ms).

### Trayectoria (`.job`)
Compartimento por puesto: fecha mono con sello "Actual", puesto, empresa en `rim` 700, descripción y chips. Los logros y herramientas se pliegan en un `<details>` tras una línea discontinua `rim-soft`; el resumen es mono `rim` con una casilla `+` / `−` de 1px y radio 3px; la lista usa guiones de 6 × 1.5px en `rim`.

### Navegación
Anclas mono 500 0.875rem `ink-2`, radio 6px; hover con fondo `rim` al 8%; la sección activa (IntersectionObserver) recibe `aria-current="true"`, fondo `porcelain` y subrayado interior de 2px `rim` como pestaña. Se oculta por debajo de 760px.

### Switch de modo (`.mode-switch`)
Dos botones de icono y texto (Web, Juegos) con `aria-pressed`, dentro de un marco de 8px con borde 1.5px `rim` y relleno 3px; un pulgar cobalto de radio 5px se desliza 420ms con `ease-out`. En Juegos el pulgar es oro, cuadrado y se mueve en `steps(4)` en 300ms. Bajo 380px quedan solo iconos.

### Galería (`dialog.gallery`)
`<dialog>` modal de hasta 1100px con borde 1.5px `rim` y radio 10px, fondo oscurecido #0a1530 al 72%, cierre de 44px con radio 6px, flechas cobalto de 48px con radio 6px, contador "n de N", miniaturas de 104px a 4px cuya activa toma el acento. Teclado con flechas; el foco vuelve al botón que la abrió. Entra en 320ms solo sin reduced-motion.

### Transición de azulejos (`.tiles`)
Signature motion. Al cambiar de modo, una rejilla de azulejos de 80px (56px en móvil) crece desde el switch en ola radial (240ms por azulejo, `steps(4, end)`, 520ms de extensión), el modo cambia debajo y los azulejos se retiran igual. Hacia Web: azulejos porcelana con filete cobalto de 3px y radio 6px; hacia Juegos: noche con filete turquesa, cuadrados. Con reduced-motion el cambio es inmediato. El modo se guarda en `localStorage` (`inflvx-mode`) y en `?modo=juegos`; sin JS se ve Web completo.

### Entrada en orden de impresión
Con JS y sin reduced-motion, cada compartimento `.print-in` se esmalta de abajo arriba (`clip-path`, 650ms, desfase de 55ms por índice `--i`) y después entra su contenido (`ink-in`, 500ms, +200ms). Los chips del stack entran escalonados (500ms, 350ms + 35ms por chip, 6px). `.rise` sube 14px ligado al scroll donde hay `animation-timeline: view()`. Los detalles abiertos despliegan su lista en 320ms. El contenido es visible por defecto.

### Modo Juegos
El hero muestra Secret-Milestones en un campo con ola: icono de píxel, la rejilla de las 24 recompensas texturizadas sobre gris de inventario (#8b8b8b) y cifras en oro; dos minicompartimentos (StatsCraft, Wearbound) y una celda fantasma hacia "Aprendiendo". Las tarjetas de mod llevan icono de 80px, tipo en turquesa, cifras oro y, cuando hay vista previa (la textura de armadura en la tarjeta de mods), una figura sobre gris de inventario con pie #c6c6c6. Toda imagen de píxel usa `image-rendering: pixelated`.

## Do's and Don'ts

### Do:
- **Do** componer toda sección en `.bento` de 12 columnas y dar más columnas a lo que más vale, también dentro del hero.
- **Do** usar un único borde de 1.5px `rim-soft` en todo compartimento de Web y oscurecerlo a `rim` solo en hover de lo clicable.
- **Do** escribir titulares, botones, navegación, etiquetas y metadatos en JetBrains Mono, y reservar Zen Kaku Gothic New para los párrafos.
- **Do** mantener los radios en 10px, 6px y 4px en Web.
- **Do** escribir componentes solo con tokens de rol (`--rim`, `--porcelain`, `--ink-2`, `--accent`) para que el modo Juegos funcione sin reglas propias.
- **Do** reservar el bermellón #c8432b a lo vivo, lo actual, el foco y la confirmación.
- **Do** usar texto secundario `ink-2` (#3b5282) o `field-ink-2` (#c9d8f1), nunca tinta con opacidad.
- **Do** hacer de la captura el botón de la galería, con su contador de imágenes.
- **Do** dejar el contenido visible sin JS y condicionar todo movimiento a `prefers-reduced-motion: no-preference`.
- **Do** en Juegos, poner radio 0 y mover en `steps()`.

### Don't:
- **Don't** usar píldoras (999px) ni radios mayores de 10px en Web.
- **Don't** volver a una serif de display ni al doble filete en Web.
- **Don't** usar kanji ni texto japonés; la identidad japonesa es solo estética (porcelana, seigaiha, gótica japonesa).
- **Don't** usar sombras difusas; la profundidad es filete y solapamiento.
- **Don't** poner eyebrows ni kickers encima de los títulos; los metadatos (plataforma, tipo de mod) van debajo del título y lo único permitido encima es un `.seal` de estado real ("En producción", "Nuevo", "Actual").
- **Don't** inventar cifras, testimonios, años o clientes; los hechos numéricos solo salen de los datos del proyecto.
- **Don't** usar logos, fuentes oficiales ni nombres que insinúen afiliación con Mojang/Microsoft.
- **Don't** usar el bermellón como decoración ni el oro de Juegos en el modo Web.
