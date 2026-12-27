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
  heroImage: { name: string; alt: string };
  demoTitle: string;
  demoLead: string;
  demoQuestions: readonly {
    q: string;
    options: readonly string[];
    correct: number;
    explain: string;
  }[];
  challengeTitle: string;
  challengeLead: string;
  challengeDays: readonly string[];
  phasesTitle: string;
  phasesLead: string;
  unitsTitle: string;
  units: readonly string[];
  pricesTitle: string;
  pricesCta: string;
  pricesTo: string;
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
    "Aprende polaco con explicaciones en español: niveles A1 a C2, más de 5800 ejercicios corregidos, audio y exámenes. Empieza gratis con el reto de 7 días.",
  eyebrow: "Polaco para hispanohablantes",
  title: "Aprende polaco desde cero, con explicaciones en español",
  lead: "Un curso de polaco online, que empiezas gratis, pensado para quien habla español: cada regla se explica en español y comparándola con lo que ya conoces, con ejercicios corregidos al momento y audio de los diálogos. A tu ritmo, sin horarios ni profesor.",
  primaryCta: "Crear cuenta gratis",
  secondaryCta: "Ver el temario",
  trust: "Empieza gratis, sin tarjeta · Explicaciones en español · A tu ritmo",
  heroImage: {
    name: "b1-u12-krakow",
    alt: "Dos amigos comen un obwarzanek y hacen fotos en la plaza del Mercado de Cracovia",
  },
  demoTitle: "Pruébalo ahora, sin cuenta",
  demoLead: "Tres preguntas de nivel inicial. Cada respuesta lleva su explicación en español.",
  demoQuestions: [
    {
      q: "Entras en una tienda por la mañana. ¿Qué dices?",
      options: ["Dobranoc.", "Dzień dobry.", "Na zdrowie."],
      correct: 1,
      explain:
        "Dzień dobry sirve para «buenos días» y «buenas tardes». Dobranoc es «buenas noches» al irse a dormir y na zdrowie, «¡salud!».",
    },
    {
      q: "¿Cómo se dice «Tengo un hermano»?",
      options: ["Mam brata.", "Mam brat.", "Jestem brata."],
      correct: 0,
      explain:
        "Mieć (tener) pide acusativo, y un ser vivo masculino añade -a en ese caso: brat → brata.",
    },
    {
      q: "Una mujer dice «estuve en casa». ¿Cuál es la forma correcta?",
      options: ["Byłem w domu.", "Byłam w domu.", "Było w domu."],
      correct: 1,
      explain: "En pasado el verbo muestra el género de quien habla: byłam ella, byłem él.",
    },
  ],
  challengeTitle: "El reto gratuito de 7 días, día a día",
  challengeLead:
    "Unos 20–30 minutos al día: una lección, ejercicios y un repaso. No prometemos fluidez en una semana, sino un buen comienzo.",
  challengeDays: [
    "Cześć! Dzień dobry — saludar y presentarse",
    "Jestem, mam, chcę — construir frases",
    "Pytania — preguntar y responder",
    "W kawiarni — pedir, preguntar el precio y pagar",
    "O mnie — la familia, el trabajo, los gustos y el día",
    "Słuchanie — entender polaco de oído",
    "Pierwsza rozmowa — tu primera conversación",
  ],
  phasesTitle: "Cómo se aprende: los seis pasos del método PUENTE",
  phasesLead:
    "Cada lección sigue el mismo camino, del primer contacto con el sonido a hablar por tu cuenta.",
  unitsTitle: "Las 12 unidades del A1",
  units: [
    "Cześć! Mam na imię… — presentarse, el alfabeto, países y números",
    "To moja rodzina — la familia, los posesivos y los cumpleaños",
    "Co jest w okolicy? — el barrio y las direcciones",
    "Poproszę kawę — en la cafetería y en el restaurante",
    "Mój dzień — la rutina, la hora y la semana",
    "Co lubisz robić? — gustos, tiempo libre y planes",
    "Ile kosztuje ta kurtka? — ropa, precios y el mercado",
    "Parapetówka — la casa y la mudanza",
    "Jaka będzie pogoda? — el tiempo y las vacaciones",
    "Którym tramwajem dojadę? — el tranvía, el tren y el taxi",
    "Co panu dolega? — en el médico y en la farmacia",
    "Weekend w Gdańsku — la tarea final",
  ],
  pricesTitle: "Planes y precios",
  pricesCta: "Comparar los planes",
  pricesTo: "/es/precios",
  includesTitle: "Qué incluye el curso",
  includes: [
    "Los seis niveles completos, de A1 a C2, con 12 unidades cada uno y situaciones reales en Polonia: el tranvía de Cracovia, el tren a Varsovia, la farmacia o un fin de semana en Gdańsk.",
    "Más de 3900 ejercicios corregidos al instante, con la respuesta correcta explicada, y repasos periódicos.",
    "Un examen final en cada nivel para comprobar lo que has aprendido.",
    "41 temas de gramática explicados en español, con tablas y ejemplos, del género de las palabras a los participios.",
    "Más de 700 palabras ordenadas por temas y la conjugación de 400 verbos, para consultar cuando lo necesites.",
    "Un entrenador de memoria que te trae cada palabra cuando empiezas a olvidarla.",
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
    { level: "C1", status: "Precisión, estilo y textos exigentes: 12 unidades y examen final." },
    { level: "C2", status: "Dominio de matices y registros: 12 unidades y examen final." },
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
