import type { LicenceKind } from "./entitlement.js";

/** What the buyer receives: online access, the printed books of a level, or both. */
export const PRODUCT_DELIVERIES = ["digital", "books", "pack"] as const;
export type ProductDelivery = (typeof PRODUCT_DELIVERIES)[number];

/** Whether something has to be printed and posted, so a shipping address is needed. */
export function shipsBooks(product: { delivery: ProductDelivery }): boolean {
  return product.delivery !== "digital";
}

/** Whether buying it opens the online course (and with it the books' PDFs). */
export function grantsOnlineAccess(product: { delivery: ProductDelivery }): boolean {
  return product.delivery !== "books";
}

/** The levels with printed books: all of them, in both courses. */
export const BOOK_LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type BookLevel = (typeof BOOK_LEVELS)[number];

/** Every level has a textbook and a workbook; a printed order always ships both. */
export const BOOK_PARTS = ["podrecznik", "zeszyt"] as const;
export type BookPart = (typeof BOOK_PARTS)[number];

/** `interior` and `cover` go to the printer; `digital` is what the learner downloads. */
export type BookFileKind = "interior" | "cover" | "digital";

/** Where a book file lives in the private storage. */
export function bookFileKey(
  courseId: string,
  levelId: BookLevel,
  part: BookPart,
  kind: BookFileKind,
): string {
  return `${courseId}/${levelId}/${part}-${kind}.pdf`;
}

/** The level a course licence opens (`COURSE_A1` → `a1`); undefined for every other licence. */
export function levelOfLicence(kind: LicenceKind): BookLevel | undefined {
  return BOOK_LEVELS.find((level) => kind === `COURSE_${level.toUpperCase()}`);
}

/** Where books are posted: prices include delivery, so each country is a deliberate decision. */
export const BOOK_COUNTRIES = ["PL", "ES"] as const;
export type BookCountry = (typeof BOOK_COUNTRIES)[number];

/** In Spain the first two digits are the province's number, 01 to 52. */
const POSTCODES: Record<BookCountry, RegExp> = {
  PL: /^\d{2}-\d{3}$/,
  ES: /^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/,
};

/** The provinces' ISO 3166-2:ES codes, in the order of their official numbers (01 = Álava). */
const PROVINCES = (
  "VI AB A AL AV BA PM B BU CC CA CS CR CO C CU GI GR GU SS H HU J LE L LO " +
  "LU M MA MU NA OR O P GC PO SA TF S SG SE SO T TE TO V VA BI ZA Z CE ML"
).split(" ");

/** The ISO 3166-2 code of a Spanish postcode's province: Lulu asks for it, the buyer need not. */
export function provinceOfPostcode(postcode: string): string | undefined {
  return PROVINCES[Number(postcode.slice(0, 2)) - 1];
}

export function isPostcodeOf(country: BookCountry, postcode: string): boolean {
  return POSTCODES[country].test(postcode);
}

export interface ShippingAddress {
  name: string;
  street1: string;
  street2: string | null;
  city: string;
  postcode: string;
  country: BookCountry;
  /** The carrier needs it to arrange the delivery. */
  phone: string;
}

/**
 * - `awaiting_payment`: the address is saved, nothing has been paid.
 * - `paid`: money received, not at the printer yet (`problem` says why when it was refused).
 * - `sending`: being handed to the printer right now; nobody else may hand it over.
 * - `ordered` / `in_production` / `shipped`: what the printer reports.
 * - `cancelled`: refunded before it was printed.
 */
export const BOOK_ORDER_STATUSES = [
  "awaiting_payment",
  "paid",
  "sending",
  "ordered",
  "in_production",
  "shipped",
  "cancelled",
] as const;
export type BookOrderStatus = (typeof BOOK_ORDER_STATUSES)[number];

export interface BookOrder {
  id: string;
  userId: string;
  productId: string;
  purchaseId: string | null;
  status: BookOrderStatus;
  address: ShippingAddress;
  /** The printer's job id. */
  printJobId: string | null;
  trackingId: string | null;
  trackingUrl: string | null;
  /** What an administrator has to look at; null = nothing. */
  problem: string | null;
  createdAt: Date;
  updatedAt: Date;
}
