import type { PortfolioLocale, PortfolioSurface } from "./portfolio-locale";

// Local draft based on the existing public privacy notice, not publication/legal approval.
export const portfolioPrivacyCopy = {
  es: {
    title: "Privacidad",
    draft: "Borrador local · pendiente de revisión para publicación",
    back: "Volver", backLabel: "Volver a contacto",
    introduction: "Este es el portafolio personal de Julio Vela. No incluye cuentas de usuario, formularios de contacto, suscripciones a newsletters ni pagos.",
    sections: [
      { title: "Lo que compartes por correo", paragraphs: ["Si escribes a Julio Vela, la información que decidas enviar puede utilizarse para leer, responder y gestionar esa conversación."] },
      { title: "Medición del sitio", paragraphs: ["Este borrador local no carga Vercel Web Analytics. La web pública tiene integrada esta herramienta para conocer visitas, páginas consultadas, procedencia y tendencias de dispositivos y navegadores.", "La medición está orientada a entender el uso del sitio, no a identificar visitantes, crear perfiles publicitarios ni seguir a personas entre sitios. Los eventos de apertura de proyectos, contacto y cambio de idioma están propuestos, pero todavía no se han activado."] },
      { title: "Herramientas que no utilizamos", paragraphs: ["No hemos integrado Google Analytics, píxeles publicitarios, retargeting ni seguimiento de afiliados en este portafolio."] },
      { title: "Cambios futuros", paragraphs: ["La información de privacidad deberá revisarse antes de publicar este portafolio o añadir formularios, cuentas, suscripciones, pagos u otras funciones que recopilen datos."] },
    ],
    contact: "Para consultas sobre privacidad, escribe a",
  },
  en: {
    title: "Privacy",
    draft: "Local draft · pending review for publication",
    back: "Back", backLabel: "Back to contact",
    introduction: "This is Julio Vela’s personal portfolio. It does not include user accounts, contact forms, newsletter subscriptions or payments.",
    sections: [
      { title: "What you share by email", paragraphs: ["If you email Julio Vela, the information you choose to send may be used to read, respond to and manage that conversation."] },
      { title: "Website measurement", paragraphs: ["This local draft does not load Vercel Web Analytics. The public website has this tool integrated to understand visits, page views, traffic sources and device/browser trends.", "Measurement is intended to understand how the site is used, not to identify visitors, create advertising profiles or track people across websites. Events for opening projects, clicking contact and switching languages are proposed but have not yet been enabled."] },
      { title: "Tools we do not use", paragraphs: ["We have not integrated Google Analytics, advertising pixels, retargeting or affiliate tracking into this portfolio."] },
      { title: "Future changes", paragraphs: ["Privacy information will need review before this portfolio is published or forms, accounts, subscriptions, payments or other data-collection features are added."] },
    ],
    contact: "For privacy questions, email",
  },
} as const;

// Release-candidate wording; deployment and final privacy approval are separate.
export function getPortfolioPrivacyCopy(locale: PortfolioLocale, surface: PortfolioSurface = "draft") {
  const copy = portfolioPrivacyCopy[locale];
  if (surface === "draft") return copy;
  return {
    ...copy,
    sections: copy.sections.map((section, index) => {
      if (index === 1) return { ...section, paragraphs: locale === "es" ? [
        "Este sitio puede utilizar Vercel Web Analytics para entender las visitas, las páginas consultadas, la procedencia y las tendencias de dispositivos y navegadores.",
        "La medición está orientada a entender el uso del sitio, no a identificar visitantes, crear perfiles publicitarios ni seguir a personas entre sitios.",
      ] : [
        "This site may use Vercel Web Analytics to understand visits, page views, traffic sources and device/browser trends.",
        "Measurement is intended to understand how the site is used, not to identify visitors, create advertising profiles or track people across websites.",
      ] };
      if (index === 3) return { ...section, paragraphs: [locale === "es"
        ? "La información de privacidad deberá revisarse antes de añadir formularios, cuentas, suscripciones, pagos u otras funciones que recopilen datos."
        : "Privacy information will need review before forms, accounts, subscriptions, payments or other data-collection features are added."] };
      return section;
    }),
  };
}
