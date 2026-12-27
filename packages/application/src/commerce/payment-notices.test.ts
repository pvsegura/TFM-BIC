import type { User } from "@verbysia/domain";
import { describe, expect, it } from "vitest";

import { EmailPaymentNotifier } from "../email/email-payment-notifier.js";
import type {
  TransactionalEmailRequest,
  TransactionalEmailSender,
} from "../email/email-senders.js";
import { renderEmail } from "../email/templates/render-email.js";
import { HandlePaymentEventUseCase, type PaymentDeps } from "./payment-use-cases.js";
import type { PaymentEvent, PaymentNotice } from "./payments.js";
import {
  FakeCommerce,
  FakePaymentLedger,
  FakePaymentProvider,
  fakeProduct,
} from "./test-support/fakes.js";

const NOW = new Date("2026-11-20T10:00:00.000Z");
const BODY = new Uint8Array([1]);

function setup() {
  const commerce = new FakeCommerce();
  commerce.productsById.set(
    "premium-monthly",
    fakeProduct({
      id: "premium-monthly",
      licenceKind: "PREMIUM_MONTHLY",
      billing: "monthly",
      namePl: "Premium miesięczny",
    }),
  );
  const provider = new FakePaymentProvider();
  const notices: PaymentNotice[] = [];
  const deps: PaymentDeps = {
    providers: [provider],
    ledger: new FakePaymentLedger(commerce),
    products: commerce.products,
    licences: commerce.licences,
    audit: commerce.audit,
    clock: { now: () => NOW },
    appBaseUrl: "https://www.verbysia.com",
    notifier: {
      notify: (notice) => {
        notices.push(notice);
        return Promise.resolve();
      },
    },
  };
  const useCase = new HandlePaymentEventUseCase(deps);
  const send = (event: PaymentEvent) => {
    provider.nextEvent = event;
    return useCase.execute("stripe", BODY, {});
  };
  return { send, notices, deps };
}

const oneOff: PaymentEvent = {
  kind: "checkout_completed",
  eventId: "evt_1",
  userId: "user-1",
  productId: "course-a1",
  customerRef: "cus_1",
  paymentRef: "pi_1",
  amountMinor: 14900,
  currency: "pln",
  bookOrderId: null,
  subscription: null,
};

const subscribed: PaymentEvent = {
  ...oneOff,
  eventId: "evt_sub",
  productId: "premium-monthly",
  paymentRef: "cs_2",
  amountMinor: 4900,
  subscription: {
    ref: "sub_1",
    status: "active",
    currentPeriodEnd: new Date("2026-12-20T00:00:00.000Z"),
    cancelAtPeriodEnd: false,
  },
};

function changed(eventId: string, status: "active" | "past_due" | "cancelled"): PaymentEvent {
  return {
    kind: "subscription_changed",
    eventId,
    subscriptionRef: "sub_1",
    status,
    currentPeriodEnd: new Date("2026-12-20T00:00:00.000Z"),
    cancelAtPeriodEnd: false,
  };
}

describe("HandlePaymentEventUseCase — learner notices", () => {
  it("confirms a one-off purchase once, even when the provider redelivers the payment", async () => {
    const { send, notices } = setup();
    await send(oneOff);
    await send({ ...oneOff, eventId: "evt_1_again" });

    expect(notices).toEqual([
      {
        kind: "purchase_confirmed",
        userId: "user-1",
        productName: "Kurs hiszpańskiego A1",
        delivery: "digital",
        amountMinor: 14900,
        currency: "pln",
      },
    ]);
  });

  it("confirms a new subscription, then warns once about a failed renewal and once when it ends", async () => {
    const { send, notices } = setup();
    await send(subscribed);
    await send(changed("evt_a", "past_due"));
    await send(changed("evt_b", "past_due"));
    await send(changed("evt_c", "cancelled"));
    await send(changed("evt_d", "cancelled"));

    expect(notices.map((n) => n.kind)).toEqual([
      "purchase_confirmed",
      "payment_failed",
      "subscription_ended",
    ]);
  });

  it("keeps the paid period after a cancellation that does not say when it ends", async () => {
    const { send, deps, notices } = setup();
    await send(subscribed);
    const cancelled = {
      kind: "subscription_changed",
      eventId: "evt_cancel",
      subscriptionRef: "sub_1",
      status: "active",
      currentPeriodEnd: null,
      cancelAtPeriodEnd: true,
    } as const;
    await send(cancelled);
    const [licence] = await deps.licences.listByUser("user-1");
    // Exactly the period paid: no renewal to wait for, so no grace days.
    expect(licence?.endsAt).toEqual(new Date("2026-12-20T00:00:00.000Z"));
    expect(notices.map((n) => n.kind)).toEqual(["purchase_confirmed"]);
  });

  it("ends a subscription cancelled when its period was already over", async () => {
    const { send, deps, notices } = setup();
    await send(subscribed);
    await send({
      kind: "subscription_changed",
      eventId: "evt_late",
      subscriptionRef: "sub_1",
      status: "active",
      currentPeriodEnd: new Date("2026-11-19T00:00:00.000Z"),
      cancelAtPeriodEnd: true,
    });
    const [licence] = await deps.licences.listByUser("user-1");
    expect(licence?.endsAt).toEqual(NOW);
    expect(notices.map((n) => n.kind)).toEqual(["purchase_confirmed", "subscription_ended"]);
  });

  it("extends the same licence with each renewal payment, without a second receipt", async () => {
    const { send, deps, notices } = setup();
    await send(subscribed);
    await send({
      ...subscribed,
      eventId: "evt_renewal",
      paymentRef: "SALE2",
      subscription: {
        ref: "sub_1",
        status: "active",
        currentPeriodEnd: new Date("2027-01-20T00:00:00.000Z"),
        cancelAtPeriodEnd: false,
      },
    });
    const licences = await deps.licences.listByUser("user-1");
    expect(licences).toHaveLength(1);
    expect(licences[0]?.endsAt).toEqual(new Date("2027-01-23T00:00:00.000Z"));
    expect(notices).toHaveLength(1);
  });

  it("still grants access when the notifier fails", async () => {
    const { deps } = setup();
    const provider = deps.providers[0] as FakePaymentProvider;
    provider.nextEvent = oneOff;
    const useCase = new HandlePaymentEventUseCase({
      ...deps,
      notifier: { notify: () => Promise.reject(new Error("smtp down")) },
    });

    await expect(useCase.execute("stripe", BODY, {})).resolves.toEqual({ handled: true });
  });
});

describe("EmailPaymentNotifier", () => {
  const user = { id: "user-1", email: "anna@example.pl" } as User;

  it("emails the account's own address with links into the app", async () => {
    const sent: { to: string; request: TransactionalEmailRequest }[] = [];
    const sender: TransactionalEmailSender = {
      send: (to, request) => {
        sent.push({ to, request });
        return Promise.resolve();
      },
    };
    const notifier = new EmailPaymentNotifier(
      { findById: () => Promise.resolve(user) },
      sender,
      "https://www.verbysia.com/",
    );

    await notifier.notify({ kind: "payment_failed", userId: "user-1", productName: "Premium" });

    expect(sent).toEqual([
      {
        to: "anna@example.pl",
        request: {
          template: "payment-failed",
          variables: { productName: "Premium", billingUrl: "https://www.verbysia.com/profile" },
        },
      },
    ]);
  });

  it("reports a delivery failure instead of throwing", async () => {
    const errors: string[] = [];
    const notifier = new EmailPaymentNotifier(
      { findById: () => Promise.resolve(user) },
      { send: () => Promise.reject(new Error("down")) },
      "https://www.verbysia.com",
      (_error, kind) => errors.push(kind),
    );

    await expect(
      notifier.notify({ kind: "subscription_ended", userId: "user-1", productName: "Premium" }),
    ).resolves.toBeUndefined();
    expect(errors).toEqual(["subscription_ended"]);
  });
});

describe("renderEmail — commerce templates in Polish", () => {
  const context = { appBaseUrl: "https://www.verbysia.com", locale: "pl" as const };

  it("renders the purchase receipt with the product, the amount in złoty and the course link", () => {
    const email = renderEmail(
      {
        template: "purchase-confirmation",
        variables: {
          productName: "Kurs hiszpańskiego A1",
          amountMinor: 14900,
          currency: "pln",
          courseUrl: "https://www.verbysia.com/learn/lessons",
        },
      },
      context,
    );

    expect(email.subject).toBe("Dziękujemy za zakup: Kurs hiszpańskiego A1");
    expect(email.html).toContain('<html lang="pl">');
    expect(email.text).toMatch(/Kwota: 149,00\s?zł/);
    expect(email.html).toContain('href="https://www.verbysia.com/learn/lessons"');
    expect(email.html).not.toMatch(/unsubscribe|wypisz/i);
  });

  const booksOrdered = (digital: boolean) =>
    renderEmail(
      {
        template: "books-ordered",
        variables: {
          productName: "Pakiet A1",
          amountMinor: 28900,
          currency: "PLN",
          digital,
          ordersUrl: "https://www.verbysia.com/profile",
        },
      },
      context,
    ).text;

  it("confirms a book order, with the digital consents only when the course is included", () => {
    expect(booksOrdered(false)).toMatch(/Kwota: 289,00\s?zł/);
    expect(booksOrdered(false)).toContain("https://www.verbysia.com/profile");
    expect(booksOrdered(false)).not.toContain("prawo odstąpienia");
    expect(booksOrdered(true)).toContain("tracisz prawo odstąpienia");
  });

  it("gives the tracking number of a parcel when there is one", () => {
    const shipped = (trackingId: string | null) =>
      renderEmail(
        {
          template: "books-shipped",
          variables: {
            productName: "Książki A1",
            trackingId,
            ordersUrl: "https://www.verbysia.com/profile",
          },
        },
        context,
      ).text;
    expect(shipped("TR1")).toContain("Numer przesyłki: TR1");
    expect(shipped(null)).not.toContain("Numer przesyłki");
  });

  it("escapes the product name and refuses links outside the app", () => {
    const email = renderEmail(
      {
        template: "subscription-ended",
        variables: {
          productName: "<b>Premium</b>",
          pricingUrl: "https://www.verbysia.com/cennik",
        },
      },
      context,
    );
    expect(email.html).toContain("&lt;b&gt;Premium&lt;/b&gt;");
    expect(email.html).not.toContain("<b>Premium</b>");

    expect(() =>
      renderEmail(
        {
          template: "payment-failed",
          variables: { productName: "Premium", billingUrl: "https://evil.example/profile" },
        },
        context,
      ),
    ).toThrow();
  });
});
