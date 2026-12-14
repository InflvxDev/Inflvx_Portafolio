// end: null significa que el puesto sigue vigente ("Presente").
// projectId enlaza cada logro con su proyecto en la sección de proyectos.
export const experience = [
  {
    company: "Organización Humana Integral (OHI)",
    position: "Ingeniero de datos y desarrollador",
    start: { year: 2025, month: "marzo" },
    end: null,
    description:
      "Desarrollo aplicaciones web para centralizar y automatizar procesos críticos de la clínica: convierto procesos manuales en sistemas que mejoran la operación y la gestión de datos médicos.",
    technologies: ["Astro", "React", "Next.js", "Flutter", "SQL Server", "PostgreSQL", "Python", "Node.js"],
    tools: ["VS Code + Copilot", "Git", "Supabase", "Excel", "Otros LLM"],
    achievements: [
      { projectId: "hokoku", text: "Desarrollé Hokoku, un aplicativo web que centraliza la recolección de datos administrativos y eliminó procesos manuales en Excel." },
      { projectId: "bloodshot", text: "Creé BloodShot para el banco de sangre y el servicio transfusional, con mejor trazabilidad y control de inventarios." },
      { projectId: "jkanshi", text: "Elaboré JKanshi, un centro de monitoreo de las automatizaciones con Python y PM2 que optimiza tareas repetitivas y el envío de reportes diarios." },
      { projectId: "kenwa", text: "Desarrollé Kenwa, un prototipo móvil para el control del tiempo y la salud mental de los trabajadores, para un concurso de bienestar laboral." },
      { projectId: "selenium", text: "Hice un chatbot prototipo con Selenium y Python para consultar y recordar citas a los pacientes de la clínica." },
    ],
  },
  {
    company: "SENA Tecnoparque",
    position: "Desarrollador móvil",
    start: { year: 2023, month: "junio" },
    end: { year: 2023, month: "diciembre" },
    description:
      "Proyecto de grado en convenio entre la universidad (UPC) y el SENA: un aplicativo móvil para la trazabilidad del café.",
    technologies: ["Flutter", "Dart", "IsarDB", "PostgreSQL"],
    tools: ["VS Code + Copilot", "Git", "Supabase", "Android Studio"],
    achievements: [
      { projectId: "asmuycava", text: "Participé en el prototipo funcional de la app de trazabilidad del café para la Asociación de Mujeres Cafeteras de Valledupar (ASMUYCAVA)." },
      { text: "Presenté el prototipo en una feria tecnológica del SENA, explicando su propuesta de valor y su alcance." },
      { text: "Expuse el proyecto como ponente en la feria de software de la universidad, como proyecto de grado." },
    ],
  },
];
