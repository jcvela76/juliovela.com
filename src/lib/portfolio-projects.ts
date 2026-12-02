import type { PortfolioLocale } from "./portfolio-locale";
export { portfolioRoot } from "./portfolio-locale";

// Approved Make v13 copy. These statements remain draft, not a new production audit.
export const portfolioProjects = [
  {
    id: "itsenjoyable", name: "ItsEnjoyable", area: "WEB · EXPERIENCIA BILINGÜE",
    status: "Publicado · en evolución", cover: "01 / Experiencia web", color: "#fffdf1",
    title: "Del diseño a una web en funcionamiento",
    contribution: "Dirigí el desarrollo técnico del sitio, trasladando el diseño y los contenidos aportados a una experiencia responsive en español e inglés. Organicé la implementación por módulos y coordiné la revisión con la clienta.",
    progress: "La web está publicada, con páginas de servicios y proyectos, un formulario con recepción de mensajes verificada y comprobaciones de indexabilidad documentadas.",
  },
  {
    id: "spool-mix", name: "SPOOL Mix", area: "iOS · EXPERIENCIA MUSICAL",
    status: "En desarrollo · pruebas en iPhone", cover: "02 / Producto móvil", color: "#29282b",
    title: "Afinar la escucha sin interrumpirla",
    contribution: "Defino el comportamiento del producto y dirijo su desarrollo y validación, convirtiendo pruebas de escucha en decisiones sobre reproducción, preferencias y control de las próximas canciones.",
    progress: "Las pruebas en iPhone han confirmado la reproducción, el ajuste de las siguientes canciones y la opción de deshacer sin interrumpir la canción actual. En paralelo, un prototipo para Mac permite evaluar la persistencia y el aislamiento de preferencias.",
  },
  {
    id: "geo-agro", name: "Geo Agro", area: "GEOESPACIAL · GESTIÓN DE PARCELAS",
    status: "Prototipo · pruebas con datos sintéticos", cover: "03 / Datos en contexto", color: "#1c2a1f",
    title: "Dar estructura a la información de campo",
    contribution: "Dirijo la definición del producto y sus prioridades técnicas, con un enfoque inicial en Perú. El trabajo se centra en organizar parcelas, conservar su historial y hacer más clara la revisión de observaciones y evidencia.",
    progress: "El prototipo cuenta con gestión de parcelas, límites geográficos versionados y registro de observaciones. Estos flujos tienen pruebas locales y ejercicios con datos sintéticos en un entorno protegido; la validación integral sigue abierta.",
  },
  {
    id: "flyve", name: "Flyve", area: "MÓVIL · COMUNIDAD DE CORREDORES",
    status: "En desarrollo · preparación de lanzamiento", cover: "04 / Producto móvil", color: "#326c49",
    title: "Conectar corredores, cuidar los detalles",
    contribution: "Dirijo y coordino la evolución técnica y la preparación de lanzamiento de una aplicación para conectar corredores. Mi aporte se concentra en revisar interacciones, resolver problemas de mensajería y establecer criterios de calidad y privacidad.",
    progress: "La mensajería tiene pruebas confirmadas en iPhone: recibir mensajes y acceder a ellos conservando el borrador y la posición de lectura. La aplicación también incorpora perfiles y exploración de eventos con puntos de encuentro.",
  },
] as const;

export type PortfolioProject = {
  id: typeof portfolioProjects[number]["id"];
  name: string; area: string; status: string; cover: string; color: string;
  title: string; contribution: string; progress: string;
};

const englishCopy: Record<PortfolioProject["id"], Pick<PortfolioProject, "area" | "status" | "cover" | "title" | "contribution" | "progress">> = {
  itsenjoyable: {
    area: "WEB · BILINGUAL EXPERIENCE", status: "Live · evolving", cover: "01 / Web experience",
    title: "From design to a working website",
    contribution: "I led the site’s technical development, turning the supplied design and content into a responsive experience in Spanish and English. I organized the implementation into modules and coordinated reviews with the client.",
    progress: "The website is live, with service and project pages, a form with verified message delivery, and documented indexability checks.",
  },
  "spool-mix": {
    area: "iOS · MUSIC EXPERIENCE", status: "In development · testing on iPhone", cover: "02 / Mobile product",
    title: "Fine-tuning the listening experience without interruptions",
    contribution: "I define how the product behaves and lead its development and validation, turning listening tests into decisions about playback, preferences and control of upcoming tracks.",
    progress: "Tests on iPhone have confirmed playback, adjustments to upcoming tracks and an undo option without interrupting the current song. In parallel, a Mac prototype lets us test whether preferences persist and remain isolated.",
  },
  "geo-agro": {
    area: "GEOSPATIAL · PARCEL MANAGEMENT", status: "Prototype · testing with synthetic data", cover: "03 / Data in context",
    title: "Bringing structure to field information",
    contribution: "I lead product definition and technical priorities, with an initial focus on Peru. The work centers on organizing parcels, preserving their history and making observations and evidence easier to review.",
    progress: "The prototype includes parcel management, versioned geographic boundaries and observation records. These workflows have local tests and exercises with synthetic data in a protected environment; end-to-end validation is not yet complete.",
  },
  flyve: {
    area: "MOBILE · RUNNING COMMUNITY", status: "In development · preparing for launch", cover: "04 / Mobile product",
    title: "Connecting runners, with attention to detail",
    contribution: "I lead and coordinate the technical development and launch preparation of an app that connects runners. My contribution focuses on reviewing interactions, resolving messaging issues and setting quality and privacy criteria.",
    progress: "iPhone tests have confirmed that messages can be received and opened while preserving the draft and reading position. The app also includes profiles and event discovery with meeting points.",
  },
};

export function getPortfolioProjects(locale: PortfolioLocale = "es"): readonly PortfolioProject[] {
  return locale === "es" ? portfolioProjects : portfolioProjects.map(project => ({ ...project, ...englishCopy[project.id] }));
}

export function findPortfolioProject(id: string, locale: PortfolioLocale = "es") {
  return getPortfolioProjects(locale).find(project => project.id === id);
}
