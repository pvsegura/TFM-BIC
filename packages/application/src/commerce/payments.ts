import type {
  PaymentMethod,
  Product,
  ProductDelivery,
  Purchase,
  Subscription,
  SubscriptionStatus,
} from "@verbysia/domain";

/**
 * The payment provider as the application sees it (Stripe and PayPal). Webhook payloads are verified
 * and translated into the few facts the business cares about; nothing else of the provider leaks
 * past this port.
 */
export interface CheckoutRequest {
  product: Product;
  userId: string;
  email: string;
  customerRef: string | null;
  /** Recorded with the payment as evidence of the consents given before checkout. */
  termsVersion: string;
  /** The printed-book order this pays for; it comes back in the payment event. */
  bookOrderId: string | null;
  successUrl: string;
  cancelUrl: string;
}

export type PaymentEvent =
  | {
      kind: "checkout_completed";
      eventId: string;
      userId: string;
      productId: string;
      /** Null when the provider has no customer to come back to (a one-off PayPal order). */
      customerRef: string | null;
      /** The provider's payment reference (one-off) or the checkout session id. */
      paymentRef: string;
      amountMinor: number;
      currency: string;
      /** The printed-book order it pays for; null for everything else. */
      bookOrderId: string | null;
      subscription: {
        ref: string;
        status: SubscriptionStatus;
        currentPeriodEnd: Date;
        cancelAtPeriodEnd: boolean;
      } | null;
    }
  | {
      kind: "subscription_changed";
      eventId: string;
      subscriptionRef: string;
      status: SubscriptionStatus;
      /** Null when the provider does not say: the period already known stays. */
      currentPeriodEnd: Date | null;
      cancelAtPeriodEnd: boolean;
    }
  | { kind: "refunded"; eventId: string; paymentRef: string }
  | { kind: "ignored"; eventId: string; type: string };

/** What the learner is told after a verified payment event (email today). */
export type PaymentNotice =
  | {
      kind: "purchase_confirmed";
      userId: string;
      productName: string;
      delivery: ProductDelivery;
      amountMinor: number;
      currency: string;
    }
  | { kind: "payment_failed"; userId: string; productName: string }
  | { kind: "subscription_ended"; userId: string; productName: string }
  | { kind: "books_shipped"; userId: string; productName: string; trackingId: string | null };

/**
 * Best effort: a notice that cannot be delivered never undoes or blocks the access change, and
 * the webhook is not retried because of it.
 */
export interface PaymentNotifier {
  notify(notice: PaymentNotice): Promise<void>;
}

export class InvalidWebhookError extends Error {
  constructor() {
    super("Invalid payment webhook signature or payload.");
    this.name = "InvalidWebhookError";
  }
}

export type WebhookHeaders = Readonly<Record<string, string | string[] | undefined>>;

/** `declined`: nothing was charged and the buyer has to try again. */
export type CheckoutConfirmation = "captured" | "declined";

export interface PaymentProvider {
  readonly name: PaymentMethod;
  /** Creates a hosted checkout page (and the customer, if the provider has them); returns where to send the buyer. */
  createCheckout(request: CheckoutRequest): Promise<{ url: string; customerRef: string | null }>;
  /**
   * For providers where an approved payment still has to be collected (PayPal orders): collects it
   * once. Null when the checkout is not this learner's. It grants nothing — the webhook does.
   */
  confirmCheckout?(checkoutRef: string, userId: string): Promise<CheckoutConfirmation | null>;
  /** Stops a subscription at once, with no further charges. Succeeds if it had already ended. */
  cancelSubscription(subscriptionRef: string): Promise<void>;
  /** The provider's self-service page (cancel, change card, invoices). */
  createPortal(customerRef: string, returnUrl: string): Promise<string>;
  /** Creates the provider's product and price (or plan) for this catalogue entry; returns its id. */
  ensurePrice(product: Product): Promise<string>;
  /** Verifies the signature and translates the event. Throws InvalidWebhookError when it is not genuine. */
  parseWebhook(rawBody: Uint8Array, headers: WebhookHeaders): Promise<PaymentEvent>;
}

/** The write side the webhook needs, kept out of the read-only commerce ports. */
export interface PaymentLedger {
  hasEvent(provider: string, eventId: string): Promise<boolean>;
  recordEvent(provider: string, eventId: string, type: string, at: Date): Promise<void>;
  findCustomerRef(userId: string, provider: string): Promise<string | null>;
  saveCustomerRef(userId: string, provider: string, customerRef: string, at: Date): Promise<void>;
  findPurchaseByRef(provider: string, providerRef: string): Promise<Purchase | null>;
  createPaidPurchase(input: Omit<Purchase, "id" | "refundedAt" | "status">): Promise<Purchase>;
  markPurchaseRefunded(purchaseId: string, at: Date): Promise<void>;
  upsertSubscription(
    input: Omit<Subscription, "id" | "createdAt">,
    at: Date,
  ): Promise<Subscription>;
  findSubscriptionByRef(provider: string, providerRef: string): Promise<Subscription | null>;
  /** The licence a purchase or subscription granted, if any. */
  findLicenceBySource(
    source: "purchase" | "subscription",
    sourceId: string,
  ): Promise<{ id: string } | null>;
  setLicenceEnd(licenceId: string, endsAt: Date | null): Promise<void>;
}
