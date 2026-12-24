import type { LegalDocument } from "../../legal/legal-document.js";
import { LANGUAGE } from "../index.js";
import { PRIVACY_NOTICE_ES } from "./privacy-notice-es.js";
import { PRIVACY_NOTICE_PL } from "./privacy-notice-pl.js";
import { TERMS_OF_SALE_ES } from "./terms-of-sale-es.js";
import { TERMS_OF_SALE_PL } from "./terms-of-sale.js";

export interface LegalDocuments {
  readonly terms: LegalDocument;
  readonly privacy: LegalDocument;
}

/** The legal texts per interface language. The Polish versions are binding; the others translate them. */
export const LEGAL_DOCUMENTS = {
  pl: { terms: TERMS_OF_SALE_PL, privacy: PRIVACY_NOTICE_PL },
  es: { terms: TERMS_OF_SALE_ES, privacy: PRIVACY_NOTICE_ES },
} as const satisfies Record<string, LegalDocuments>;

/**
 * The legal texts in the active language. Imported from here, not from i18n/index.ts, so that only
 * the two pages that show them download them.
 */
export const legal: LegalDocuments = LEGAL_DOCUMENTS[LANGUAGE];
