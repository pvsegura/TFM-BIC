/**
 * Verbysia's indexable pages, as search engines and link previews should see them before any
 * JavaScript runs. The server writes each page's own `<title>`, description, canonical URL,
 * hreflang, Open Graph tags and structured data into the SPA shell (seo-head.ts), and builds
 * /sitemap.xml from this same list, so a page is indexable exactly when it is listed here.
 *
 * The site root (/) is the course chooser, for both markets; each course has its own home page.
 *
 * Two markets, two languages:
 * - Poland (`pl`): Polish speakers learning Spanish — the main, paid course, Polish slugs.
 * - Spain (`es`): Spanish speakers learning Polish — the other paid course, Spanish slugs under /es/.
 * The two courses are different products, so their pages are not hreflang alternates of each
 * other; `alternates` lists only true translations of the same page.
 *
 * Keep titles and descriptions in step with the client's own `useDocumentMeta` texts (the
 * i18n catalogs): Google renders the page and reads the client's title too.
 */

export const SITE_ORIGIN = "https://www.verbysia.com";
export const SITE_NAME = "Verbysia";

export type SeoLanguage = "pl" | "es";

/** Which structured data (schema.org JSON-LD) the page carries besides its breadcrumb. */
export type SeoSchema =
  "home" | "course-es-for-pl" | "course-pl-for-es" | "article" | "blog-post" | "none";

export interface SeoPage {
  path: string;
  language: SeoLanguage;
  title: string;
  description: string;
  /** Short name for the breadcrumb trail (the home page has none). */
  breadcrumb?: string;
  /** The page between the market's home and this one in the breadcrumb trail. */
  parent?: { path: string; name: string };
  /** The day the content was last revised (YYYY-MM-DD). */
  updated?: string;
  /** The day a blog article was published. */
  published?: string;
  /** The page's own link-preview picture (a path); otherwise its market's. */
  image?: string;
  schema: SeoSchema;
  /** The levels a course page covers (CEFR). */
  levels?: readonly string[];
  /** The questions and answers the page shows (FAQPage structured data). */
  faq?: readonly { question: string; answer: string }[];
  /** True translations of this page, by language (hreflang). The page itself is added. */
  alternates?: Partial<Record<SeoLanguage, string>>;
  /** The page hreflang `x-default` points to, for visitors whose language has no version. */
  xDefault?: boolean;
  sitemap: { priority: number; changefreq: "weekly" | "monthly" | "yearly" };
}

export const OG_LOCALES: Readonly<Record<SeoLanguage, string>> = { pl: "pl_PL", es: "es_ES" };

/** The landing page of each market, the root of its breadcrumb trail. */
export const MARKET_HOME: Readonly<Record<SeoLanguage, { path: string; name: string }>> = {
  pl: { path: "/hiszpanski", name: "Hiszpański dla Polaków" },
  es: { path: "/es/curso-de-polaco", name: "Curso de polaco" },
};

export const SEO_PAGES: readonly SeoPage[] = [
  // ── The course chooser: both courses, each door in its learners' language ──────────────────
  // Keep in step with apps/web/src/pages/public/course-chooser-texts.ts.
  {
    path: "/",
    language: "pl",
    title: "Verbysia — hiszpański dla Polaków · polaco para hispanohablantes",
    description:
      "Verbysia: kurs hiszpańskiego dla Polaków z wyjaśnieniami po polsku · curso de polaco para hispanohablantes con explicaciones en español. Metoda PUENTE / método PUENTE.",
    schema: "home",
    xDefault: true,
    sitemap: { priority: 1, changefreq: "weekly" },
  },
  // ── Poland: Spanish for Polish speakers ────────────────────────────────────────────────────
  {
    path: "/hiszpanski",
    language: "pl",
    title: "Nauka hiszpańskiego online od podstaw dla Polaków | Verbysia",
    description:
      "Hiszpański dla Polaków metodą PUENTE: darmowe wyzwanie 7 dni, poziomy od A1 do C2 online, trener pamięci z powtórkami i wyjaśnienia po polsku.",
    schema: "course-es-for-pl",
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    sitemap: { priority: 1, changefreq: "weekly" },
  },
  {
    path: "/wyzwanie-7-dni",
    language: "pl",
    title: "Darmowe wyzwanie 7 dni — hiszpański od zera | Verbysia",
    description:
      "Darmowy, 7-dniowy program dla początkujących: powitania, ser i estar, pytania, kawiarnia, mówienie o sobie, słuchanie i pierwsza rozmowa. Wyjaśnienia po polsku.",
    breadcrumb: "Wyzwanie 7 dni",
    schema: "none",
    sitemap: { priority: 0.9, changefreq: "monthly" },
  },
  {
    path: "/kurs-a1",
    language: "pl",
    title: "Kurs hiszpańskiego A1 online dla Polaków | Verbysia",
    description:
      "Hiszpański A1 od podstaw metodą PUENTE: lekcje z wyjaśnieniami po polsku, ćwiczenia, trener pamięci i nagrania. Zacznij od darmowego wyzwania 7 dni.",
    breadcrumb: "Kurs A1",
    schema: "course-es-for-pl",
    levels: ["A1"],
    sitemap: { priority: 0.8, changefreq: "monthly" },
  },
  {
    path: "/metoda-puente",
    language: "pl",
    title: "Metoda PUENTE — jak uczymy hiszpańskiego | Verbysia",
    description:
      "Metoda PUENTE łączy powtórki w odstępach, aktywne przypominanie, skojarzenia i praktykę mówienia. Poznaj sześć kroków i to, na czym się opieramy.",
    breadcrumb: "Metoda PUENTE",
    schema: "none",
    sitemap: { priority: 0.8, changefreq: "monthly" },
  },
  {
    path: "/test-sluchu",
    language: "pl",
    title: "Darmowy test rozumienia ze słuchu — hiszpański | Verbysia",
    description:
      "Sprawdź, ile rozumiesz ze słuchu po hiszpańsku: 4 sytuacje z życia, 40 pytań po polsku i orientacyjny poziom. Bez konta.",
    breadcrumb: "Test słuchu",
    schema: "none",
    sitemap: { priority: 0.7, changefreq: "monthly" },
  },
  {
    path: "/cennik",
    language: "pl",
    title: "Cennik kursu hiszpańskiego online | Verbysia",
    description:
      "Plan darmowy, Verbysia Premium miesięcznie i rocznie oraz kurs A1 z jednorazową płatnością. Przejrzyste warunki odnowienia i anulowania.",
    breadcrumb: "Cennik",
    schema: "none",
    sitemap: { priority: 0.7, changefreq: "monthly" },
  },
  {
    path: "/ksiazka",
    language: "pl",
    title: "Książki do hiszpańskiego A1–C2 z kodami QR | Verbysia",
    description:
      "Podręcznik i zeszyt ćwiczeń do hiszpańskiego na każdym poziomie, z wyjaśnieniami po polsku i kodami QR do lekcji i nagrań. Pobierz bezpłatną próbkę.",
    breadcrumb: "Książki",
    schema: "none",
    sitemap: { priority: 0.6, changefreq: "monthly" },
  },
  {
    path: "/faq",
    language: "pl",
    title: "Nauka hiszpańskiego — najczęstsze pytania | Verbysia",
    description:
      "Odpowiedzi na pytania o naukę hiszpańskiego w Verbysii: dla kogo jest kurs, ile czasu potrzeba, ile kosztuje i jak działa trener pamięci.",
    breadcrumb: "Najczęstsze pytania",
    schema: "none",
    sitemap: { priority: 0.6, changefreq: "monthly" },
  },
  {
    path: "/kontakt",
    language: "pl",
    title: "Kontakt — Verbysia",
    description:
      "Napisz do nas przez WhatsApp lub e-mail. Odpowiadamy na pytania o kurs, ceny i dostęp.",
    breadcrumb: "Kontakt",
    schema: "none",
    sitemap: { priority: 0.4, changefreq: "yearly" },
  },
  {
    path: "/regulamin",
    language: "pl",
    title: "Regulamin — Verbysia",
    description: "Regulamin sprzedaży i korzystania z serwisu Verbysia.",
    breadcrumb: "Regulamin",
    schema: "none",
    sitemap: { priority: 0.2, changefreq: "yearly" },
  },
  {
    path: "/privacy",
    language: "pl",
    title: "Polityka prywatności — Verbysia",
    description: "Jakie dane przetwarza Verbysia, w jakim celu i jakie masz prawa.",
    breadcrumb: "Polityka prywatności",
    schema: "none",
    sitemap: { priority: 0.2, changefreq: "yearly" },
  },

  // ── Spain: Polish for Spanish speakers ─────────────────────────────────────────────────────
  {
    path: "/es/curso-de-polaco",
    language: "es",
    title: "Curso de polaco online desde cero, empieza gratis | Verbysia",
    description:
      "Aprende polaco con explicaciones en español: niveles A1 a C2, más de 5800 ejercicios corregidos, audio y exámenes. Empieza gratis con el reto de 7 días.",
    schema: "course-pl-for-es",
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    sitemap: { priority: 0.9, changefreq: "weekly" },
  },
  // Keep in step with the Spanish catalog (apps/web/src/i18n/es/index.ts, marketing.pricing/faq/contact).
  {
    path: "/es/precios",
    language: "es",
    title: "Precios del curso de polaco — Verbysia",
    description:
      "Curso de polaco para hispanohablantes: parte gratuita, Verbysia Premium mensual y anual, y cada nivel, del A1 al C2, con pago único. Precios finales en euros.",
    breadcrumb: "Precios",
    schema: "none",
    sitemap: { priority: 0.7, changefreq: "monthly" },
  },
  {
    path: "/es/libros",
    language: "es",
    title: "Libros de polaco A1–C2 con códigos QR | Verbysia",
    description:
      "Libro de texto y cuaderno de ejercicios de polaco para cada nivel, explicados en español y con códigos QR a las lecciones y los audios.",
    breadcrumb: "Libros",
    schema: "none",
    sitemap: { priority: 0.6, changefreq: "monthly" },
  },
  {
    path: "/es/preguntas-frecuentes",
    language: "es",
    title: "Preguntas frecuentes sobre el curso de polaco — Verbysia",
    description:
      "Respuestas sobre cómo aprender polaco con Verbysia: para quién es el curso, cuánto tiempo requiere, cuánto cuesta y cómo funciona el entrenador de memoria.",
    breadcrumb: "Preguntas frecuentes",
    schema: "none",
    sitemap: { priority: 0.6, changefreq: "monthly" },
  },
  {
    path: "/es/contacto",
    language: "es",
    title: "Contacto — Verbysia",
    description:
      "Escríbenos por WhatsApp o por email: respondemos dudas sobre el curso de polaco, los precios y el acceso.",
    breadcrumb: "Contacto",
    schema: "none",
    sitemap: { priority: 0.4, changefreq: "yearly" },
  },
];

/**
 * First path segments the SPA routes (apps/web/src/router.tsx). A page navigation to any other
 * path is answered with the shell *and a 404 status*, so search engines never index the SPA's
 * not-found page as a real page (no "soft 404"). Keep in step with the router.
 */
/** Pages that moved: a permanent redirect keeps their links and ranking. */
export const MOVED_PAGES: ReadonlyMap<string, string> = new Map([
  ["/inne-kursy", "/"],
  // Spanish speakers type or shorten the address to this.
  ["/es", "/es/curso-de-polaco"],
]);

/** The picture link previews show (1200×630, apps/web/public/og), per market. */
export const OG_IMAGES: Readonly<Record<SeoLanguage, string>> = {
  pl: "/og/verbysia-pl.png",
  es: "/og/verbysia-es.png",
};

export const SPA_ROUTE_SEGMENTS: ReadonlySet<string> = new Set([
  // public
  "metoda-puente",
  "wyzwanie-7-dni",
  "kurs-a1",
  "cennik",
  "hiszpanski",
  "inne-kursy",
  "test-sluchu",
  "ksiazka",
  "kontakt",
  "regulamin",
  "faq",
  "es",
  "login",
  "register",
  "verify-email",
  "forgot-password",
  "reset-password",
  "newsletter",
  "privacy",
  "account-deleted",
  "learn",
  // signed-in
  "dashboard",
  "progress",
  "achievements",
  "profile",
  "zakup",
  "settings",
  "admin",
  "teacher",
]);

/**
 * Under /es/, besides the listed Spanish pages: the Polish course's study sections (courses.json
 * `studyBase` `/es/aprender`), served like /learn.
 */
export const SPANISH_SPA_SEGMENTS: ReadonlySet<string> = new Set(["aprender"]);
