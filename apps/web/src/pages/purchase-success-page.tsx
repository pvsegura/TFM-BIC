import type { MyAccessResponse } from "@verbysia/contracts";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import { Link } from "../components/app-link.js";
import { m } from "../i18n/index.js";
import { ACTIVE_COURSE } from "../course/courses.js";
import { confirmPayPalOrder, fetchMyAccess } from "../services/commerce-api.js";

const t = m.marketing.payments;
const POLL_MS = 2_000;
const GIVE_UP_MS = 45_000;
/** A licence that started this recently belongs to this purchase. */
const RECENT_MS = 15 * 60_000;

function hasRecentLicence(data: MyAccessResponse | undefined, since: number): boolean {
  return (data?.licences ?? []).some(
    (l) => l.active && new Date(l.startsAt).getTime() >= since - RECENT_MS,
  );
}

/**
 * Where the payment provider sends the buyer back. It grants nothing: it only watches the learner's
 * own access (GET /me/access) until the server — having received the provider's verified webhook —
 * shows a fresh active licence, or tells them it is still processing. An approved PayPal order is
 * not charged yet, so first it asks the server to collect it.
 */
export function PurchaseSuccessPage() {
  const [startedAt] = useState(() => Date.now());
  const [slow, setSlow] = useState(false);
  const [params] = useSearchParams();
  const orderId = params.get("paypal") === "order" ? params.get("token") : null;
  // If this call fails the server still collects the order when PayPal reports the approval.
  const confirmation = useQuery({
    queryKey: ["checkout", "paypal", orderId],
    queryFn: () => confirmPayPalOrder(orderId ?? ""),
    enabled: orderId !== null,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    retry: 1,
  });
  const access = useQuery<MyAccessResponse>({
    queryKey: ["me", "access", "after-purchase"],
    queryFn: fetchMyAccess,
    refetchInterval: (query) =>
      slow || hasRecentLicence(query.state.data, startedAt) ? false : POLL_MS,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), GIVE_UP_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const done = hasRecentLicence(access.data, startedAt);
  if (confirmation.data === "declined" && !done) {
    return (
      <section aria-labelledby="purchase-declined" className="mx-auto max-w-2xl py-12">
        <h1 id="purchase-declined" className="font-display text-3xl font-bold">
          {t.declinedTitle}
        </h1>
        <p role="alert" className="mt-4 text-lg">
          {t.declinedBody}
        </p>
        <Link
          to={ACTIVE_COURSE.pricing}
          className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 font-display font-bold text-primary"
        >
          {t.declinedCta}
        </Link>
      </section>
    );
  }
  return (
    <section aria-labelledby="purchase-success" className="mx-auto max-w-2xl py-12">
      <h1 id="purchase-success" className="font-display text-3xl font-bold">
        {t.successTitle}
      </h1>
      <p role="status" className="mt-4 text-lg">
        {done ? t.successReady : slow ? t.successSlow : t.successChecking}
      </p>
      <Link
        to="/dashboard"
        className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 font-display font-bold text-primary"
      >
        {t.successCta}
      </Link>
    </section>
  );
}
