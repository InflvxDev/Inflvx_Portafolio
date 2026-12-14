// Proyectos del modo Juegos: solo aprendizaje.
// Datapacks y resource packs para Minecraft Java 26.4 (servidores SMP).
// Datos tomados de los README de cada repositorio.
export const games = [
  {
    id: "secret-milestones",
    title: "Secret-Milestones",
    kind: "Datapack + resource pack",
    description:
      "Secretos y easter eggs para SMP: al alcanzar hitos (abrir 500 cofres, morir de las 43 formas posibles, llegar a las Farlands...) el jugador gana objetos únicos.",
    facts: [
      { value: "24", label: "recompensas con textura propia" },
      { value: "43", label: "formas de morir registradas" },
    ],
    icon: "/games/secretmilestones-icon.webp",
    previews: [
      { src: "/games/secretmilestones-texturas.webp", alt: "Las 24 recompensas: a la izquierda el objeto original y a la derecha su textura nueva", w: 1144, h: 948, caption: "Resource pack: cada objeto original junto a su recompensa." },
      { src: "/games/secretmilestones-armadura.webp", alt: "Textura de armadura hecha para Secret-Milestones, vista de frente y de lado", w: 660, h: 670, caption: "Resource pack: armadura con textura propia." },
    ],
    repo: "https://github.com/InflvxDev/Secret-Milestones",
  },
  {
    id: "statscraft",
    title: "StatsCraft",
    kind: "Datapack",
    description:
      "Rankings de estadísticas para todos los jugadores, con o sin OP. Se abre desde el menú de pausa y muestra el top 3 en oro, plata y bronce.",
    facts: [
      { value: "146", label: "estadísticas" },
      { value: "11", label: "categorías" },
    ],
    icon: "/games/statscraft-icon.webp",
    repo: "https://github.com/InflvxDev/StatsCraft",
  },
  {
    id: "wearbound",
    title: "Wearbound",
    kind: "Datapack",
    description:
      "Progresión por roturas: para usar un material primero hay que romper una pieza del anterior. Cada jugador elige al entrar si juega con Wearbound o en vanilla.",
    facts: [{ value: "5", label: "tiers por herramienta" }],
    icon: "/games/wearbound-icon.webp",
    repo: "https://github.com/InflvxDev/Wearbound",
  },
  {
    id: "team-forge",
    title: "Team Forge",
    kind: "Datapack",
    description: "Teams y títulos fáciles de crear y administrar desde un menú dentro del juego.",
    facts: [],
    icon: "/games/teamforge-icon.webp",
    repo: "https://github.com/InflvxDev/Team-Forge",
  },
  {
    id: "balanced-villagers",
    title: "Balanced Villagers",
    kind: "Datapack",
    description:
      "Rebalancea los tradeos de aldeanos y del comerciante errante para que minar, explorar y craftear vuelvan a importar.",
    facts: [{ value: "×2–6", label: "más ítems por esmeralda" }],
    icon: "/games/balancedvillagers-icon.webp",
    repo: "https://github.com/InflvxDev/Balanced-Villagers",
  },
];

export const learning = [
  {
    title: "Lógica en mcfunction",
    text: "Scoreboards, triggers y funciones por tick para que todo funcione en servidor, también para jugadores sin OP.",
  },
  {
    title: "Menús dentro del juego",
    text: "Diálogos nativos y paneles de administración: rankings, elección de progresión y gestión de teams.",
  },
  {
    title: "Generar en vez de repetir",
    text: "Scripts de Python que generan cientos de funciones y menús a partir de una lista, como las 146 estadísticas de StatsCraft.",
  },
  {
    title: "Pixel art y texturas",
    text: "Resource packs con texturas animadas y armadura propia, conservando el sombreado del objeto original.",
  },
];
