/**
 * The course chooser (/) is read before anyone has chosen a language, so it carries its texts in
 * every course's language at once instead of using the interface catalog. Keep the title and
 * description in step with apps/api/src/web/seo/seo-pages.ts ("/").
 */
export const COURSE_CHOOSER_TEXTS = {
  metaTitle: "Verbysia — hiszpański dla Polaków · polaco para hispanohablantes",
  metaDescription:
    "Verbysia: kurs hiszpańskiego dla Polaków z wyjaśnieniami po polsku · curso de polaco para hispanohablantes con explicaciones en español. Metoda PUENTE / método PUENTE.",
  title: "Verbysia",
  leads: [
    { lang: "pl", text: "Wybierz swój kurs" },
    { lang: "es", text: "Elige tu curso" },
  ],
} as const;
