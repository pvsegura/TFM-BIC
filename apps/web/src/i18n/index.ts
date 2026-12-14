/**
 * Interface texts (Verbysia). Every user-facing string lives in a typed message catalog, never
 * inline in components. Each catalog has the same `Messages` shape (the compiler lists every
 * missing key). The catalog is the one of the page's course (its instruction language), fixed for
 * the page load: switching course reloads the page.
 */

import { ACTIVE_COURSE } from "../course/courses.js";
import { LEGAL_DOCUMENTS, type LegalDocuments } from "./legal/index.js";
import { es } from "./es/index.js";
import { pl, type Messages } from "./pl/index.js";

export type { Messages };

export const INTERFACE_LANGUAGES = [
  { code: "pl", label: "Polski", locale: "pl-PL" },
  { code: "es", label: "Español", locale: "es-ES" },
] as const;
export type InterfaceLanguage = (typeof INTERFACE_LANGUAGES)[number]["code"];

const CATALOGS: Record<InterfaceLanguage, Messages> = { pl, es };
const DEFAULT_LANGUAGE: InterfaceLanguage = "pl";

function isInterfaceLanguage(value: unknown): value is InterfaceLanguage {
  return INTERFACE_LANGUAGES.some((language) => language.code === value);
}

/**
 * The interface speaks the learner's language: the instruction language of the page's course
 * (see course/courses.ts). There is no separate language switch — changing course changes it.
 */
export const LANGUAGE: InterfaceLanguage = isInterfaceLanguage(ACTIVE_COURSE.instruction)
  ? ACTIVE_COURSE.instruction
  : DEFAULT_LANGUAGE;
export const LOCALE: string =
  INTERFACE_LANGUAGES.find((language) => language.code === LANGUAGE)?.locale ?? "pl-PL";
export const HTML_LANG: string = LANGUAGE;

/** The active catalog. */
export const m: Messages = CATALOGS[LANGUAGE];

/** The legal texts (terms of sale, privacy) in the active language. */
export const legal: LegalDocuments = LEGAL_DOCUMENTS[LANGUAGE];

if (typeof document !== "undefined") {
  document.documentElement.lang = HTML_LANG;
}

/**
 * Polish plural forms: 1 → `one`; 2–4 (not 12–14) → `few`; everything else → `many`.
 * `plural(5, ["słowo", "słowa", "słów"])` → "5 słów".
 */
export function plural(
  count: number,
  forms: readonly [one: string, few: string, many: string],
): string {
  const abs = Math.abs(count);
  const lastTwo = abs % 100;
  const last = abs % 10;
  let form: string;
  if (abs === 1) form = forms[0];
  else if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) form = forms[1];
  else form = forms[2];
  return `${count.toLocaleString("pl-PL")} ${form}`;
}

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const dateTimeFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDate(value: string | Date): string {
  return dateFormatter.format(typeof value === "string" ? new Date(value) : value);
}

export function formatDateTime(value: string | Date): string {
  return dateTimeFormatter.format(typeof value === "string" ? new Date(value) : value);
}

/** `formatPrice(4900, "PLN")` → "49 zł" (in Polish); minor units shown only when present. */
export function formatPrice(minor: number, currency: string): string {
  const major = minor / 100;
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(major) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(major);
}

export function formatPercent(ratio: number): string {
  return new Intl.NumberFormat(LOCALE, { style: "percent", maximumFractionDigits: 0 }).format(
    ratio,
  );
}
