/**
 * Landing pages written for one market, always in the language of the people they address
 * (like `courses.ts`): a Spanish speaker looking for a Polish course reads this page in Spanish
 * whatever interface language the browser had. Their URLs live under that language's prefix
 * (/es/…), which also switches the interface to it (i18n/index.ts), and the server writes the
 * matching search metadata (apps/api/src/web/seo/seo-pages.ts).
 *
 * Every claim must match the course as it is: no fluency promises, no deadlines.
 */
export interface CourseLanding {
  path: string;
  /** The course this page sells: `{language}-{instruction}` as in courses.ts. */
  language: string;
  instruction: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  trust: string;
  includesTitle: string;
  includes: readonly string[];
  hardPartsTitle: string;
  hardPartsLead: string;
  hardParts: readonly { title: string; body: string }[];
  levelsTitle: string;
  levels: readonly { level: string; status: string }[];
  audienceTitle: string;
  audience: readonly string[];
  faqTitle: string;
  faq: readonly { question: string; answer: string }[];
  finalTitle: string;
  finalLead: string;
}

export const POLISH_FOR_SPANISH_SPEAKERS: CourseLanding = {
  path: "/es/curso-de-polaco",
  language: "pl",
  instruction: "es",
  metaTitle: "Curso de polaco online desde cero, empieza gratis | Verbysia",
  metaDescription:
    "Aprende polaco con explicaciones en español: niveles A1 a B2, más de 3900 ejercicios corregidos, audio y exámenes. Empieza gratis con el reto de 7 días.",
  eyebrow: "Polaco para hispanohablantes",
  title: "Aprende polaco desde cero, con explicaciones en español",
  lead: "Un curso de polaco online, que empiezas gratis, pensado para quien habla español: cada regla se explica en español y comparándola con lo que ya conoces, con ejercicios corregidos al momento y audio de los diálogos. A tu ritmo, sin horarios ni profesor.",
  primaryCta: "Crear cuenta gratis",
  secondaryCta: "Ver el temario",
  trust: "Empieza gratis · Explicaciones en español · A tu ritmo",
  includesTitle: "Qué incluye el curso",
  includes: [
    "Un reto de 7 días para arrancar: saludar, construir frases, preguntar, pedir en una cafetería, hablar de ti y tu primera conversación.",
    "El nivel A1 completo: 12 unidades con situaciones reales en Polonia, del hotel al tranvía de Cracovia, el tren a Varsovia, la farmacia o un fin de semana en Gdańsk.",
    "Más de 3900 ejercicios corregidos al instante, con la respuesta correcta explicada, y repasos periódicos.",
    "Un examen final en cada nivel para comprobar lo que has aprendido.",
    "Referencia gramatical y vocabulario por niveles, para consultar cuando lo necesites.",
    "Los niveles A2, B1 y B2 completos, con 12 unidades cada uno, para seguir después del A1.",
  ],
  hardPartsTitle: "Lo difícil del polaco, explicado para hispanohablantes",
  hardPartsLead:
    "El polaco tiene fama de difícil. No es imposible: hay que explicarlo bien y desde el español.",
  hardParts: [
    {
      title: "Los casos",
      body: "Los sustantivos y adjetivos cambian su terminación según su función en la frase. Los presentamos uno a uno, a partir de las situaciones en que los necesitas, con tablas claras.",
    },
    {
      title: "El aspecto verbal",
      body: "Casi todos los verbos tienen dos formas, imperfectiva y perfectiva (robić / zrobić): una para la acción en curso o repetida, otra para la acción terminada. Lo practicas con ejemplos de la vida diaria.",
    },
    {
      title: "La pronunciación",
      body: "sz, cz, rz, ś, ć, ł… Cada sonido se explica a partir de los del español y lo escuchas en los diálogos grabados.",
    },
    {
      title: "El género en pasado",
      body: "En pasado el verbo dice si quien habla es hombre o mujer (byłem / byłam). Lo trabajas desde la primera unidad de A2.",
    },
  ],
  levelsTitle: "Niveles",
  levels: [
    { level: "A1", status: "Desde cero: 12 unidades, repasos y examen final." },
    { level: "A2", status: "Vida diaria, pasado y futuro: 12 unidades y examen final." },
    { level: "B1", status: "Opinar, contar y argumentar: 12 unidades y examen final." },
    { level: "B2", status: "Matices, registro y textos largos: 12 unidades y examen final." },
  ],
  audienceTitle: "¿Para quién es?",
  audience: [
    "Si vas a vivir, estudiar (Erasmus) o trabajar en Polonia.",
    "Si tu pareja o tu familia es polaca y quieres entenderte con ellos en su idioma.",
    "Si viajas a Polonia y quieres desenvolverte en el día a día.",
    "Si simplemente te apetece aprender un idioma eslavo, empezando desde cero.",
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿El curso de polaco es gratis?",
      answer:
        "Puedes empezar gratis: el reto de 7 días y las primeras lecciones no cuestan nada y solo necesitas una cuenta para guardar tu progreso. Los precios del curso completo están en la página de precios.",
    },
    {
      question: "¿Necesito saber algo de polaco para empezar?",
      answer:
        "No. El curso empieza desde cero: el alfabeto, los saludos y las primeras frases, todo explicado en español.",
    },
    {
      question: "¿Cuánto tiempo necesito?",
      answer:
        "Depende de ti. Las lecciones están pensadas para sesiones cortas y avanzas a tu ritmo. No prometemos plazos: lo que funciona es practicar a menudo y repasar.",
    },
    {
      question: "¿Hay profesor o clases en directo?",
      answer:
        "No. Verbysia es un curso para aprender por tu cuenta: explicaciones, ejercicios corregidos automáticamente, audio y repasos.",
    },
  ],
  finalTitle: "Empieza hoy con el reto de 7 días",
  finalLead: "Crea tu cuenta gratuita y empieza por el día 1: «Cześć! Dzień dobry».",
};

export const COURSE_LANDINGS: readonly CourseLanding[] = [POLISH_FOR_SPANISH_SPEAKERS];
