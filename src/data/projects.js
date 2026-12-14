// Proyectos del modo Web.
// group: 'ohi' (en producción en OHI), 'publico' (demo o código público), 'academico'.
// platform: 'Web', 'Móvil', 'Escritorio' o 'Script'.
// coverPosition: object-position de la portada, para encuadrar la parte útil de la captura.
export const projects = [
  {
    id: "hokoku",
    title: "Hokoku",
    group: "ohi",
    platform: "Web",
    description:
      "Sistema interno que centraliza la información de las áreas administrativas y asistenciales de la clínica OHI. Reemplazó procesos manuales en Excel.",
    tags: ["Astro", "React", "Supabase", "SQL Server"],
    images: [
      { src: "/projects/hokokuwelcomeadmin.webp", alt: "Panel de administración de Hokoku con sus módulos" },
      { src: "/projects/hokokuwelcomeusers.webp", alt: "Inicio de Hokoku para usuarios" },
      { src: "/projects/hokokuwelcomeusers2.webp", alt: "Módulos disponibles para usuarios de Hokoku" },
      { src: "/projects/hokokulogin.webp", alt: "Inicio de sesión de Hokoku" },
    ],
    coverPosition: "50% 0%",
  },
  {
    id: "bloodshot",
    title: "Hokoku BloodShot",
    group: "ohi",
    platform: "Web",
    description:
      "Extensión de Hokoku para registrar y seguir los folios del banco de sangre y controlar el inventario de componentes del servicio transfusional.",
    tags: ["Astro", "React", "Supabase", "SQL Server"],
    images: [
      { src: "/projects/bloodshotfolioreg.webp", alt: "Registro de folio del banco de sangre en BloodShot" },
      { src: "/projects/bloodshotfoliohis.webp", alt: "Historial de folios en BloodShot" },
      { src: "/projects/bloodshotingcomp.webp", alt: "Ingreso de componentes sanguíneos" },
      { src: "/projects/bloodshotegrcomp.webp", alt: "Egreso de componentes sanguíneos" },
      { src: "/projects/bloodshotwelcome.webp", alt: "Inicio de BloodShot" },
      { src: "/projects/bloodshotlogin.webp", alt: "Inicio de sesión de BloodShot" },
    ],
    coverPosition: "50% 0%",
  },
  {
    id: "jkanshi",
    title: "JKanshi",
    group: "ohi",
    platform: "Web",
    description:
      "Centro de monitoreo para las automatizaciones de la clínica: scripts de Python gestionados con PM2 y envío de reportes diarios.",
    tags: ["Next.js", "React", "Supabase", "PM2", "Python", "Node.js"],
    images: [
      { src: "/projects/jkanshiscripts.webp", alt: "Lista de scripts monitoreados en JKanshi" },
      { src: "/projects/jkanshidetails.webp", alt: "Detalle de un script en JKanshi" },
      { src: "/projects/jkanshiwelcome.webp", alt: "Inicio de JKanshi" },
      { src: "/projects/jkanshilogin.webp", alt: "Inicio de sesión de JKanshi" },
    ],
    coverPosition: "50% 0%",
  },
  {
    id: "elitecraft",
    title: "EliteCraft Fan Web",
    group: "publico",
    platform: "Web",
    isNew: true,
    description:
      "Sitio no oficial, hecho por un fan, para seguir el servidor de Minecraft EliteCraft 4: miembros en directo con la API de Twitch, novedades en vídeo con la de YouTube y un contador en vivo. Mi primer proyecto con estas APIs.",
    tags: ["Astro", "Tailwind CSS", "Cloudflare D1", "Twitch API", "YouTube API"],
    images: [
      { src: "/projects/elitecraftinicio.webp", alt: "Portada de EliteCraft Fan Web con el escudo del servidor" },
      { src: "/projects/elitecraftcontador.webp", alt: "Contador de tiempo en marcha y miembros destacados" },
      { src: "/projects/elitecraftmiembros.webp", alt: "Buscador de miembros con estado en directo" },
      { src: "/projects/elitecraftnovedades.webp", alt: "Últimas novedades en vídeo del servidor" },
      { src: "/projects/elitecraftmovil.webp", alt: "EliteCraft Fan Web en un móvil" },
    ],
    coverPosition: "50% 30%",
    web: "https://elitecraft.info",
  },
  {
    id: "chusen",
    title: "Chusen",
    group: "publico",
    platform: "Web",
    description:
      "Sorteos en tiempo real: importa los participantes desde un Excel, define el premio y deja que Chusen elija al ganador.",
    tags: ["Astro", "React", "Tailwind CSS"],
    images: [
      { src: "/projects/shusenhome.webp", alt: "Pantalla principal de Chusen" },
      { src: "/projects/shusenresult.webp", alt: "Resultado de un sorteo en Chusen" },
    ],
    coverPosition: "50% 20%",
    web: "https://chusen.inflvx.org/",
    repo: "https://github.com/InflvxDev/Chusen",
  },
  {
    id: "kenwa",
    title: "Kenwa",
    group: "publico",
    platform: "Móvil",
    description:
      "App móvil para controlar el tiempo de trabajo y descanso y seguir el nivel de estrés de cada empleado.",
    tags: ["Flutter", "Dart"],
    images: [{ src: "/projects/kenwa.webp", alt: "Kenwa en un teléfono, con el temporizador de trabajo" }],
    coverPosition: "36% 55%",
    web: "https://kenwa.pages.dev/",
    repo: "https://github.com/InflvxDev/kenwa_app",
  },
  {
    id: "asmuycava",
    title: "ASMUYCAVA App",
    group: "academico",
    platform: "Móvil",
    description:
      "App móvil para la trazabilidad del café de la Asociación de Mujeres Cafeteras de Valledupar.",
    tags: ["Flutter", "Supabase", "Dart"],
    images: [
      { src: "/projects/asmuycavalist.webp", alt: "Lista de lotes de café" },
      { src: "/projects/asmuycavaapp.webp", alt: "Pantalla principal de la app" },
      { src: "/projects/asmuycavadatos.webp", alt: "Datos de trazabilidad de un lote" },
      { src: "/projects/asmuycavaperfil.webp", alt: "Perfil de la productora" },
    ],
    coverPosition: "50% 0%",
  },
  {
    id: "gneis",
    title: "Gneis AppWeb",
    group: "academico",
    platform: "Web",
    description: "Gestión de habitaciones y reservas para el Hotel Neruda.",
    tags: ["Angular", ".NET", "SQL Server"],
    images: [
      { src: "/projects/gneis.webp", alt: "Inicio de Gneis" },
      { src: "/projects/gneisadmin.webp", alt: "Panel de administración de Gneis" },
      { src: "/projects/gneisuserreg.webp", alt: "Registro de usuario" },
      { src: "/projects/gneishab.webp", alt: "Gestión de habitaciones" },
      { src: "/projects/gneisclient.webp", alt: "Vista del cliente" },
    ],
    coverPosition: "50% 0%",
    repo: "https://github.com/InflvxDev/GneisTest",
  },
  {
    id: "eotia",
    title: "Eotia Cake",
    group: "academico",
    platform: "Web",
    description: "Gestión de productos para la pastelería Eotia.",
    tags: ["Java", "Spring Boot"],
    images: [
      { src: "/projects/eotiacake.webp", alt: "Inicio de Eotia Cake" },
      { src: "/projects/eotiacakeespeciales.webp", alt: "Productos especiales" },
      { src: "/projects/eotiacakeproductos.webp", alt: "Catálogo de productos" },
    ],
    coverPosition: "50% 0%",
    repo: "https://github.com/Jmanriques/Proyecto_EOTIA_CAKE/tree/main/EOTIA_CAKE_APP",
  },
  {
    id: "selenium",
    title: "Selenium ChatBot",
    group: "academico",
    platform: "Script",
    description: "Automatiza el envío de mensajes de WhatsApp para consultar y recordar citas médicas.",
    tags: ["Python", "Selenium"],
    images: [
      { src: "/projects/seleniumbot.webp", alt: "El bot enviando recordatorios" },
      { src: "/projects/seleniumbot2.webp", alt: "Conversación automatizada" },
    ],
    coverPosition: "50% 0%",
    repo: "https://github.com/InflvxDev/Selenium-Wpp-Messages-Automatic",
  },
];

export const projectGroups = [
  { id: "ohi", title: "En producción en la clínica OHI", note: "Sistemas internos: se muestran sus pantallas, el código es privado." },
  { id: "publico", title: "Públicos", note: "Con demo o código abierto." },
  { id: "academico", title: "Académicos", note: "Universidad y primeros proyectos." },
];
