import { m } from "../i18n/index.js";
import { ApiError, errorMessage } from "../services/api-error.js";

const t = m.marketing.payments;

/** Why a purchase could not start, in the learner's words. */
export function checkoutError(error: unknown): string {
  if (error instanceof ApiError && error.status === 409) return t.alreadyOwned;
  if (error instanceof ApiError && error.status === 503) return t.unavailable;
  return errorMessage(error);
}
