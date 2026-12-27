import {
  grantsOnlineAccess,
  isLicenceActive,
  needsProviderSetup,
  paymentMethodsFor,
  shipsBooks,
  type PaymentMethod,
  type Product,
  type Subscription,
} from "@verbysia/domain";

import type { Clock } from "../ports/clock.js";
import type { BookFulfilment } from "./book-orders.js";
import { CommerceNotFoundError, InvalidCommerceInputError } from "./commerce-use-cases.js";
import type {
  CheckoutConfirmation,
  PaymentEvent,
  PaymentLedger,
  PaymentNotice,
  PaymentNotifier,
  PaymentProvider,
  WebhookHeaders,
} from "./payments.js";
import type { AdminAuditLog, LicenceRepository, ProductRepository } from "./ports.js";

/** Days of access kept after a subscription period ends, so a slow renewal never locks anyone out. */
export const SUBSCRIPTION_GRACE_DAYS = 3;
const DAY_MS = 86_400_000;

export class PaymentsDisabledError extends Error {
  constructor() {
    super("Payments are not configured.");
    this.name = "PaymentsDisabledError";
  }
}

export class AlreadyOwnedError extends Error {
  constructor() {
    super("The learner already has this access.");
    this.name = "AlreadyOwnedError";
  }
}

export interface PaymentDeps {
  /** The configured providers, in the order they are offered; empty = payments are off. */
  providers: readonly PaymentProvider[];
  ledger: PaymentLedger;
  products: ProductRepository;
  licences: LicenceRepository;
  audit: AdminAuditLog;
  clock: Clock;
  appBaseUrl: string;
  /** Tells the learner about purchases and payment problems; optional (nothing is sent without it). */
  notifier?: PaymentNotifier;
  /** Printed books: paid orders are handed to it. */
  books?: Pick<BookFulfilment, "markPaid" | "print" | "refunded">;
}

function requireProvider(deps: PaymentDeps, method: PaymentMethod): PaymentProvider {
  const provider = deps.providers.find((p) => p.name === method);
  if (!provider) throw new PaymentsDisabledError();
  return provider;
}

/** Starts a checkout for a product the learner does not already own. The user comes from the session. */
export class StartCheckoutUseCase {
  constructor(private readonly deps: PaymentDeps) {}

  async execute(input: {
    userId: string;
    email: string;
    productId: string;
    /** The terms the learner accepted (with the immediate-delivery consent) before paying. */
    termsVersion: string;
    /** How the learner chose to pay; without it, the first way this product offers. */
    method?: PaymentMethod | undefined;
    /** The saved order with the shipping address: printed books cannot be bought without one. */
    bookOrderId?: string;
  }): Promise<{ url: string }> {
    if (this.deps.providers.length === 0) throw new PaymentsDisabledError();
    if (input.method) requireProvider(this.deps, input.method);
    const product = await this.deps.products.findById(input.productId);
    const methods = product
      ? paymentMethodsFor(
          product,
          this.deps.providers.map((p) => p.name),
        )
      : [];
    const method = input.method ?? methods[0];
    if (!product || !method || !methods.includes(method))
      throw new CommerceNotFoundError("Product");
    const ships = shipsBooks(product);
    if (ships !== (input.bookOrderId !== undefined)) throw new CommerceNotFoundError("Product");
    const provider = requireProvider(this.deps, method);

    const now = this.deps.clock.now();
    // Only the product's own course counts: each course has its own licences, Premium included.
    const owned = (await this.deps.licences.listByUser(input.userId)).filter(
      (l) => l.courseId === product.courseId && isLicenceActive(l, now),
    );
    const premium = owned.some((l) => l.kind === "PREMIUM_MONTHLY" || l.kind === "PREMIUM_YEARLY");
    // Printed books alone open nothing online, so they can be bought again and again.
    if (
      grantsOnlineAccess(product) &&
      (owned.some((l) => l.kind === product.licenceKind) ||
        (premium && product.billing !== "one_off"))
    ) {
      throw new AlreadyOwnedError();
    }

    const customerRef = await this.deps.ledger.findCustomerRef(input.userId, provider.name);
    const base = this.deps.appBaseUrl.replace(/\/$/, "");
    const session = await provider.createCheckout({
      product,
      userId: input.userId,
      email: input.email,
      customerRef,
      termsVersion: input.termsVersion,
      bookOrderId: input.bookOrderId ?? null,
      successUrl: `${base}/zakup/${ships ? "ksiazka" : "sukces"}`,
      // Shared pages: they send the buyer back to their own course's price list or books.
      cancelUrl: `${base}/zakup/${ships ? "ksiazka/anulowano" : "anulowano"}`,
    });
    if (!customerRef && session.customerRef)
      await this.deps.ledger.saveCustomerRef(input.userId, provider.name, session.customerRef, now);
    return { url: session.url };
  }
}

/**
 * Collects a payment the buyer has just approved, when they come back from the provider. Access is
 * still granted only by the provider's signed webhook.
 */
export class ConfirmCheckoutUseCase {
  constructor(private readonly deps: PaymentDeps) {}

  async execute(input: {
    userId: string;
    method: PaymentMethod;
    checkoutRef: string;
  }): Promise<{ status: CheckoutConfirmation }> {
    const provider = requireProvider(this.deps, input.method);
    const status = await provider.confirmCheckout?.(input.checkoutRef, input.userId);
    if (!status) throw new CommerceNotFoundError("Checkout");
    return { status };
  }
}

/** The provider's billing portal for the learner's own customer record. */
export class OpenBillingPortalUseCase {
  constructor(private readonly deps: PaymentDeps) {}

  /** Without a method: the first provider this learner has paid through. */
  async execute(userId: string, method?: PaymentMethod): Promise<{ url: string }> {
    const providers = method ? [requireProvider(this.deps, method)] : this.deps.providers;
    if (providers.length === 0) throw new PaymentsDisabledError();
    const base = this.deps.appBaseUrl.replace(/\/$/, "");
    for (const provider of providers) {
      const customerRef = await this.deps.ledger.findCustomerRef(userId, provider.name);
      if (customerRef) return { url: await provider.createPortal(customerRef, `${base}/profile`) };
    }
    throw new CommerceNotFoundError("Customer");
  }
}

/** Admin: creates the price or plan each active product still lacks at each provider, and records it. */
export class SyncProductsWithProviderUseCase {
  constructor(private readonly deps: PaymentDeps) {}

  async execute(actorUserId: string): Promise<{ synced: string[] }> {
    const { providers } = this.deps;
    if (providers.length === 0) throw new PaymentsDisabledError();
    const now = this.deps.clock.now();
    const synced: string[] = [];
    for (const product of await this.deps.products.list()) {
      if (product.status !== "active") continue;
      for (const provider of providers) {
        if (!needsProviderSetup(product, provider.name)) continue;
        const ref = await provider.ensurePrice(product);
        await this.deps.products.update(
          product.id,
          provider.name === "stripe" ? { providerPriceId: ref } : { paypalPlanId: ref },
          now,
        );
        if (!synced.includes(product.id)) synced.push(product.id);
      }
    }
    await this.deps.audit.record({
      actorUserId,
      action: "products.synced_with_provider",
      targetType: "product",
      targetId: synced.join(",") || "-",
      details: { providers: providers.map((p) => p.name), synced },
      createdAt: now,
    });
    return { synced };
  }
}

/**
 * Applies one verified provider event. Every step is idempotent (keyed by the provider's own
 * references), so a redelivered event changes nothing; processed events are recorded last.
 * Access is granted here — never by the browser returning to the success page.
 */
export class HandlePaymentEventUseCase {
  constructor(private readonly deps: PaymentDeps) {}

  async execute(
    method: PaymentMethod,
    rawBody: Uint8Array,
    headers: WebhookHeaders,
  ): Promise<{ handled: boolean }> {
    const provider = requireProvider(this.deps, method);
    const event = await provider.parseWebhook(rawBody, headers);
    const { ledger } = this.deps;
    if (await ledger.hasEvent(provider.name, event.eventId)) return { handled: false };

    const now = this.deps.clock.now();
    let notice: PaymentNotice | null = null;
    switch (event.kind) {
      case "checkout_completed":
        notice = await this.checkoutCompleted(provider.name, event, now);
        break;
      case "subscription_changed":
        notice = await this.subscriptionChanged(provider.name, event, now);
        break;
      case "refunded":
        await this.refunded(provider.name, event.paymentRef, now);
        break;
      case "ignored":
        break;
    }
    await ledger.recordEvent(
      provider.name,
      event.eventId,
      event.kind === "ignored" ? event.type : event.kind,
      now,
    );
    // Only after the event is recorded, so a redelivery neither prints nor emails twice.
    if (event.kind === "checkout_completed" && event.bookOrderId)
      await this.deps.books?.print(event.bookOrderId);
    if (notice && this.deps.notifier) {
      await this.deps.notifier.notify(notice).catch(() => undefined);
    }
    return { handled: event.kind !== "ignored" };
  }

  private async product(productId: string): Promise<Product> {
    const product = await this.deps.products.findById(productId);
    if (!product)
      throw new InvalidCommerceInputError(`Unknown product in payment event: ${productId}`);
    return product;
  }

  private async checkoutCompleted(
    providerName: string,
    event: Extract<PaymentEvent, { kind: "checkout_completed" }>,
    now: Date,
  ): Promise<PaymentNotice | null> {
    const { ledger, licences } = this.deps;
    const product = await this.product(event.productId);
    const confirmed: PaymentNotice = {
      kind: "purchase_confirmed",
      userId: event.userId,
      productName: product.namePl,
      delivery: product.delivery,
      amountMinor: event.amountMinor,
      currency: event.currency,
    };
    if (event.customerRef)
      await ledger.saveCustomerRef(event.userId, providerName, event.customerRef, now);

    if (event.subscription) {
      const subscription = await ledger.upsertSubscription(
        {
          userId: event.userId,
          productId: product.id,
          status: event.subscription.status,
          currentPeriodEnd: event.subscription.currentPeriodEnd,
          cancelAtPeriodEnd: event.subscription.cancelAtPeriodEnd,
          provider: providerName,
          providerRef: event.subscription.ref,
          updatedAt: now,
        },
        now,
      );
      const endsAt = new Date(
        event.subscription.currentPeriodEnd.getTime() + SUBSCRIPTION_GRACE_DAYS * DAY_MS,
      );
      const existing = await ledger.findLicenceBySource("subscription", subscription.id);
      if (existing) {
        await ledger.setLicenceEnd(existing.id, endsAt);
        return null;
      } else {
        await licences.grant({
          userId: event.userId,
          courseId: product.courseId,
          kind: product.licenceKind,
          startsAt: now,
          endsAt,
          source: "subscription",
          sourceId: subscription.id,
          note: null,
          createdAt: now,
        });
      }
      return confirmed;
    }

    const known = await ledger.findPurchaseByRef(providerName, event.paymentRef);
    const purchase =
      known ??
      (await ledger.createPaidPurchase({
        userId: event.userId,
        productId: product.id,
        amountMinor: event.amountMinor,
        currency: event.currency,
        provider: providerName,
        providerRef: event.paymentRef,
        createdAt: now,
        paidAt: now,
      }));
    if (shipsBooks(product)) await this.linkBookOrder(event, purchase.id, !known, now);
    if (
      grantsOnlineAccess(product) &&
      !(await ledger.findLicenceBySource("purchase", purchase.id))
    ) {
      await licences.grant({
        userId: event.userId,
        courseId: product.courseId,
        kind: product.licenceKind,
        startsAt: now,
        endsAt:
          product.accessDays === null
            ? null
            : new Date(now.getTime() + product.accessDays * DAY_MS),
        source: "purchase",
        sourceId: purchase.id,
        note: null,
        createdAt: now,
      });
    }
    return known ? null : confirmed;
  }

  /** A payment for books whose order cannot be found is never silent: an administrator sees it. */
  private async linkBookOrder(
    event: Extract<PaymentEvent, { kind: "checkout_completed" }>,
    purchaseId: string,
    firstTime: boolean,
    now: Date,
  ) {
    const linked =
      event.bookOrderId !== null &&
      (await this.deps.books?.markPaid({
        orderId: event.bookOrderId,
        userId: event.userId,
        productId: event.productId,
        purchaseId,
      }));
    if (linked || !firstTime) return;
    await this.deps.audit.record({
      actorUserId: event.userId,
      action: "book_order.paid_without_order",
      targetType: "purchase",
      targetId: purchaseId,
      details: { bookOrderId: event.bookOrderId },
      createdAt: now,
    });
  }

  private async subscriptionChanged(
    providerName: string,
    event: Extract<PaymentEvent, { kind: "subscription_changed" }>,
    now: Date,
  ): Promise<PaymentNotice | null> {
    const { ledger } = this.deps;
    const known = await ledger.findSubscriptionByRef(providerName, event.subscriptionRef);
    // A change for a subscription we never saw being bought (e.g. created by hand in the
    // provider's dashboard) has no learner to attach to: recorded and otherwise ignored.
    if (!known) return null;
    // Read before the upsert: a repository may hand back the same object it then updates.
    const previousStatus = known.status;
    const currentPeriodEnd = event.currentPeriodEnd ?? known.currentPeriodEnd;
    // Cancelled at the end of a period that is already over: nothing paid is left.
    const status =
      event.status === "active" && event.cancelAtPeriodEnd && currentPeriodEnd <= now
        ? "cancelled"
        : event.status;
    const subscription = await ledger.upsertSubscription(
      {
        userId: known.userId,
        productId: known.productId,
        status,
        currentPeriodEnd,
        cancelAtPeriodEnd: event.cancelAtPeriodEnd,
        provider: providerName,
        providerRef: event.subscriptionRef,
        updatedAt: now,
      },
      now,
    );
    const licence = await ledger.findLicenceBySource("subscription", subscription.id);
    if (!licence) return null;
    const ended = status === "cancelled" || status === "expired";
    // No grace once the learner has cancelled: there is no renewal to wait for.
    const graceDays = event.cancelAtPeriodEnd ? 0 : SUBSCRIPTION_GRACE_DAYS;
    await ledger.setLicenceEnd(
      licence.id,
      ended ? now : new Date(currentPeriodEnd.getTime() + graceDays * DAY_MS),
    );
    return this.statusNotice(previousStatus, status, known.userId, known.productId);
  }

  /** A notice only when the status actually changes into a state the learner must hear about. */
  private async statusNotice(
    before: Subscription["status"],
    after: Subscription["status"],
    userId: string,
    productId: string,
  ): Promise<PaymentNotice | null> {
    if (before === after) return null;
    const wasEnded = before === "cancelled" || before === "expired";
    const kind =
      after === "past_due"
        ? "payment_failed"
        : (after === "cancelled" || after === "expired") && !wasEnded
          ? "subscription_ended"
          : null;
    if (!kind) return null;
    const product = await this.product(productId);
    return { kind, userId, productName: product.namePl };
  }

  private async refunded(providerName: string, paymentRef: string, now: Date) {
    const { ledger, licences } = this.deps;
    const purchase = await ledger.findPurchaseByRef(providerName, paymentRef);
    if (!purchase) return;
    await ledger.markPurchaseRefunded(purchase.id, now);
    const licence = await ledger.findLicenceBySource("purchase", purchase.id);
    if (licence) await licences.revoke(licence.id, now);
    await this.deps.books?.refunded(purchase.id);
  }
}
