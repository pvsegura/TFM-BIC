import type { MyAccessResponse, MyBooksResponse } from "@verbysia/contracts";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import { Link } from "../components/app-link.js";
import { m } from "../i18n/index.js";
import { ACTIVE_COURSE } from "../course/courses.js";
import { confirmPayPalOrder, fetchMyAccess, fetchMyBooks } from "../services/commerce-api.js";

const t = m.marketing.payments;
const POLL_MS = 2_000;
const GIVE_UP_MS = 45_000;
/** A licence that started this recently belongs to this purchase. */
const RECENT_MS = 15 * 60_000;
/** A book order is dated when the address is sent, before the payment page. */
const RECENT_ORDER_MS = 60 * 60_000;

function hasRecentLicence(data: MyAccessResponse, since: number): boolean {
  return data.licences.some((l) => l.active && new Date(l.startsAt).getTime() >= since - RECENT_MS);
}
function hasRecentOrder(data: MyBooksResponse, since: number): boolean {
  return data.orders.some((o) => new Date(o.createdAt).getTime() >= since - RECENT_ORDER_MS);
}

interface Purchase {
  /** Whether the server already shows what was bought. */
  arrived: (since: number) => Promise<boolean>;
  ready: string;
  slow: string;
  next: { to: string; label: string };
  retry: { to: string; label: string };
}

/**
 * Where the payment provider sends the buyer back. It grants nothing: it only watches the learner's
 * own records until the server — having received the provider's verified webhook — shows the
 * purchase, or tells them it is still processing. An approved PayPal order is not charged yet, so
 * first it asks the server to collect it.
 */
function PurchaseReturn({ purchase }: { purchase: Purchase }) {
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
  const arrival = useQuery({
    queryKey: ["me", "after-purchase", purchase.next.to],
    queryFn: () => purchase.arrived(startedAt),
    refetchInterval: (query) => (slow || query.state.data ? false : POLL_MS),
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), GIVE_UP_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const done = arrival.data === true;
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
          to={purchase.retry.to}
          className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 font-display font-bold text-primary"
        >
          {purchase.retry.label}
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
        {done ? purchase.ready : slow ? purchase.slow : t.successChecking}
      </p>
      <Link
        to={purchase.next.to}
        className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 font-display font-bold text-primary"
      >
        {purchase.next.label}
      </Link>
    </section>
  );
}

/** After buying a course or Premium. */
export function PurchaseSuccessPage() {
  return (
    <PurchaseReturn
      purchase={{
        arrived: async (since) => hasRecentLicence(await fetchMyAccess(), since),
        ready: t.successReady,
        slow: t.successSlow,
        next: { to: "/dashboard", label: t.successCta },
        retry: { to: ACTIVE_COURSE.pricing, label: t.declinedCta },
      }}
    />
  );
}

/** After buying printed books or a pack. */
export function BookPurchaseSuccessPage() {
  const books = m.marketing.myBooks;
  return (
    <PurchaseReturn
      purchase={{
        arrived: async (since) => hasRecentOrder(await fetchMyBooks(), since),
        ready: books.successReady,
        slow: books.successSlow,
        next: { to: "/profile", label: books.successCta },
        retry: { to: ACTIVE_COURSE.books, label: books.declinedCta },
      }}
    />
  );
}
