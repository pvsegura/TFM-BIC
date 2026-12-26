import type { PaymentMethod } from "@verbysia/contracts";
import { useMutation, useQuery } from "@tanstack/react-query";

import { m } from "../i18n/index.js";
import { ApiError, errorMessage } from "../services/api-error.js";
import { fetchProducts, openBillingPortal } from "../services/commerce-api.js";

const t = m.marketing.payments;

/**
 * Profile section: opens the payment provider's own page (Stripe's customer portal, PayPal's
 * automatic payments) to change the card or cancel. One button per provider when both are offered.
 */
export function BillingSection() {
  const products = useQuery({ queryKey: ["products"], queryFn: fetchProducts });
  const offered = new Set((products.data ?? []).flatMap((p) => p.paymentMethods));
  // Without a choice the server picks the provider this learner has paid through.
  const choices: readonly (PaymentMethod | undefined)[] =
    offered.size > 1 ? [...offered] : [undefined];
  const portal = useMutation({
    mutationFn: (method: PaymentMethod | undefined) => openBillingPortal(method),
    onSuccess: (url) => {
      window.location.assign(url);
    },
  });
  return (
    <section aria-labelledby="billing-heading" className="mt-10">
      <h2 id="billing-heading" className="text-xl font-semibold">
        {t.manageTitle}
      </h2>
      <p className="mt-2 text-sm text-primary/80 dark:text-surface/80">{t.manageBody}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {choices.map((method) => (
          <button
            key={method ?? "any"}
            type="button"
            disabled={portal.isPending || portal.isSuccess}
            onClick={() => portal.mutate(method)}
            className="rounded-md border border-primary px-4 py-2 text-sm font-medium dark:border-surface"
          >
            {portal.isPending || portal.isSuccess
              ? t.redirecting
              : method === "paypal"
                ? t.managePayPal
                : method === "stripe"
                  ? t.manageCard
                  : t.manageCta}
          </button>
        ))}
      </div>
      {portal.isError ? (
        <p role="alert" className="mt-2 text-sm">
          {portal.error instanceof ApiError && portal.error.status === 404
            ? t.manageNone
            : portal.error instanceof ApiError && portal.error.status === 503
              ? t.unavailable
              : errorMessage(portal.error)}
        </p>
      ) : null}
    </section>
  );
}
