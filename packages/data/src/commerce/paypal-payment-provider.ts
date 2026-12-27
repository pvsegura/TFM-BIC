import {
  InvalidWebhookError,
  type CheckoutConfirmation,
  type CheckoutRequest,
  type PaymentEvent,
  type PaymentProvider,
  type WebhookHeaders,
} from "@verbysia/application";
import type { Product } from "@verbysia/domain";
import { z } from "zod";

export interface PayPalSettings {
  environment: "sandbox" | "live";
  clientId: string;
  clientSecret: string;
  /** The id PayPal gave our webhook endpoint: part of what it signs. */
  webhookId: string;
}

const TIMEOUT_MS = 20_000;
const MAX_TEXT = 127;
/** First part of our `custom_id`: the PayPal account is shared with other sites, whose events we skip. */
const OURS = "verbysia";

const money = z.object({ currency_code: z.string(), value: z.string() });
const links = z.array(z.object({ rel: z.string(), href: z.string() })).default([]);
const createdSchema = z.object({ id: z.string(), links });
const orderSchema = z.object({
  id: z.string(),
  purchase_units: z.array(z.object({ custom_id: z.string().optional() })).min(1),
});
const captureResultSchema = z.object({
  purchase_units: z.array(
    z.object({
      payments: z
        .object({ captures: z.array(z.object({ status: z.string() })).default([]) })
        .optional(),
    }),
  ),
});
const captureSchema = z.object({
  id: z.string(),
  status: z.string(),
  custom_id: z.string().optional(),
  amount: money,
});
const subscriptionSchema = z.object({
  id: z.string(),
  status: z.string(),
  plan_id: z.string(),
  custom_id: z.string().optional(),
  subscriber: z.object({ payer_id: z.string().optional() }).optional(),
  billing_info: z.object({ next_billing_time: z.string().optional() }).optional(),
});
const planSchema = z.object({
  billing_cycles: z.array(
    z.object({
      tenure_type: z.string(),
      frequency: z.object({
        interval_unit: z.enum(["DAY", "WEEK", "MONTH", "YEAR"]),
        interval_count: z.number().int().positive().default(1),
      }),
    }),
  ),
});
const saleSchema = z.object({
  id: z.string(),
  billing_agreement_id: z.string().optional(),
  create_time: z.string().optional(),
  amount: z.object({ total: z.string(), currency: z.string() }),
});
const eventSchema = z.object({
  id: z.string().min(1),
  event_type: z.string().min(1),
  create_time: z.string().optional(),
  resource: z.record(z.string(), z.unknown()),
});
const refundSchema = z.object({ links });
const errorSchema = z.object({
  details: z.array(z.object({ issue: z.string().optional() })).default([]),
});

/** What PayPal answered when it refused a request; never carries credentials or personal data. */
export class PayPalApiError extends Error {
  constructor(
    path: string,
    readonly status: number,
    readonly issues: readonly string[],
  ) {
    super(`PayPal answered ${String(status)} to ${path} (${issues.join(", ") || "no details"}).`);
    this.name = "PayPalApiError";
  }
}

/** Refusals that mean "nothing was charged, the buyer has to try again". */
const DECLINED_ISSUES = new Set([
  "INSTRUMENT_DECLINED",
  "ORDER_NOT_APPROVED",
  "PAYER_ACTION_REQUIRED",
  "TRANSACTION_REFUSED",
  "PAYER_CANNOT_PAY",
]);

/**
 * PayPal behind the application's PaymentProvider port, over its REST API. The buyer pays on
 * PayPal's own page: no card or PayPal account data ever touches Verbysia.
 *
 * One-off products are Orders: approving one does not charge it, so it is captured when the buyer
 * comes back (`confirmCheckout`) or, failing that, when PayPal reports the approval. Subscriptions
 * use a billing plan per product. In both cases access follows money received: a completed capture
 * or a completed subscription payment, each reported by a webhook PayPal itself verifies.
 */
export class PayPalPaymentProvider implements PaymentProvider {
  readonly name = "paypal";
  private readonly api: string;
  private readonly site: string;
  private token: { value: string; expiresAt: number } | null = null;

  constructor(
    private readonly settings: PayPalSettings,
    private readonly request: typeof fetch = fetch,
  ) {
    const host = settings.environment === "live" ? "paypal.com" : "sandbox.paypal.com";
    this.api = `https://api-m.${host}`;
    this.site = `https://www.${host}`;
  }

  async createCheckout(request: CheckoutRequest): Promise<{ url: string; customerRef: null }> {
    const { product } = request;
    // Evidence of the terms accepted on our site travels with the payment, as it does with Stripe.
    const customId = [
      OURS,
      request.userId,
      product.id,
      request.termsVersion,
      ...(request.bookOrderId ? [request.bookOrderId] : []),
    ].join(",");
    const page = {
      brand_name: "Verbysia",
      locale: product.courseId.startsWith("pl-") ? "es-ES" : "pl-PL",
      shipping_preference: "NO_SHIPPING",
      cancel_url: request.cancelUrl,
    };
    let created: z.infer<typeof createdSchema>;
    if (product.billing === "one_off") {
      created = createdSchema.parse(
        await this.call("POST", "/v2/checkout/orders", {
          intent: "CAPTURE",
          purchase_units: [
            {
              custom_id: customId,
              description: product.namePl.slice(0, MAX_TEXT),
              amount: amountOf(product),
            },
          ],
          payment_source: {
            paypal: {
              experience_context: {
                ...page,
                return_url: `${request.successUrl}?paypal=order`,
                user_action: "PAY_NOW",
                payment_method_preference: "IMMEDIATE_PAYMENT_REQUIRED",
              },
            },
          },
        }),
      );
    } else {
      if (!product.paypalPlanId) throw new Error(`Product ${product.id} has no PayPal plan.`);
      created = createdSchema.parse(
        await this.call("POST", "/v1/billing/subscriptions", {
          plan_id: product.paypalPlanId,
          custom_id: customId,
          application_context: {
            ...page,
            return_url: request.successUrl,
            user_action: "SUBSCRIBE_NOW",
          },
        }),
      );
    }
    const url = created.links.find((l) => l.rel === "payer-action" || l.rel === "approve")?.href;
    if (!url) throw new Error("PayPal returned a checkout without an approval link.");
    return { url, customerRef: null };
  }

  async confirmCheckout(orderId: string, userId: string): Promise<CheckoutConfirmation | null> {
    let order: z.infer<typeof orderSchema>;
    try {
      order = orderSchema.parse(
        await this.call("GET", `/v2/checkout/orders/${encodeURIComponent(orderId)}`),
      );
    } catch (error) {
      if (error instanceof PayPalApiError && error.status === 404) return null;
      throw error;
    }
    if (buyerOf(order.purchase_units[0]?.custom_id)?.userId !== userId) return null;
    return this.capture(order.id);
  }

  async cancelSubscription(subscriptionRef: string): Promise<void> {
    const path = `/v1/billing/subscriptions/${encodeURIComponent(subscriptionRef)}/cancel`;
    try {
      await this.call("POST", path, { reason: "Verbysia account deleted" });
    } catch (error) {
      if (!(error instanceof PayPalApiError)) throw error;
      if (error.status === 404) return;
      // PayPal refuses to cancel twice: only a subscription that has really ended is fine.
      if (error.status !== 422) throw error;
      const { status } = await this.subscription(subscriptionRef);
      if (status !== "CANCELLED" && status !== "EXPIRED") throw error;
    }
  }

  /** PayPal's own page for automatic payments: each buyer sees and cancels theirs there. */
  createPortal(): Promise<string> {
    return Promise.resolve(`${this.site}/myaccount/autopay/`);
  }

  async ensurePrice(product: Product): Promise<string> {
    if (product.billing === "one_off") throw new Error("One-off products need no PayPal plan.");
    const name = product.namePl.slice(0, MAX_TEXT);
    const description = product.descriptionPl.slice(0, MAX_TEXT);
    const item = createdSchema.parse(
      await this.call("POST", "/v1/catalogs/products", {
        name,
        description,
        type: "DIGITAL",
        category: "EDUCATIONAL_AND_TEXTBOOKS",
      }),
    );
    const plan = createdSchema.parse(
      await this.call("POST", "/v1/billing/plans", {
        product_id: item.id,
        name,
        description,
        status: "ACTIVE",
        billing_cycles: [
          {
            tenure_type: "REGULAR",
            sequence: 1,
            // 0 = renews until it is cancelled.
            total_cycles: 0,
            frequency: {
              interval_unit: product.billing === "monthly" ? "MONTH" : "YEAR",
              interval_count: 1,
            },
            pricing_scheme: { fixed_price: amountOf(product) },
          },
        ],
        payment_preferences: { auto_bill_outstanding: true, payment_failure_threshold: 3 },
      }),
    );
    return plan.id;
  }

  async parseWebhook(rawBody: Uint8Array, headers: WebhookHeaders): Promise<PaymentEvent> {
    const event = await this.verified(rawBody, headers);
    const ignored: PaymentEvent = { kind: "ignored", eventId: event.id, type: event.event_type };
    const { resource } = event;

    switch (event.event_type) {
      // The buyer approved the order but may never have come back to us: collect it here.
      case "CHECKOUT.ORDER.APPROVED": {
        const order = orderSchema.parse(resource);
        if (buyerOf(order.purchase_units[0]?.custom_id)) await this.capture(order.id);
        return ignored;
      }
      case "PAYMENT.CAPTURE.COMPLETED": {
        const capture = captureSchema.parse(resource);
        const buyer = buyerOf(capture.custom_id);
        if (!buyer) return ignored;
        return {
          kind: "checkout_completed",
          eventId: event.id,
          ...buyer,
          customerRef: null,
          paymentRef: capture.id,
          amountMinor: toMinor(capture.amount.value),
          currency: capture.amount.currency_code.toUpperCase(),
          subscription: null,
        };
      }
      // The first payment of a subscription and every renewal: each one buys the period it pays for.
      case "PAYMENT.SALE.COMPLETED": {
        const sale = saleSchema.parse(resource);
        if (!sale.billing_agreement_id) return ignored;
        const subscription = await this.subscription(sale.billing_agreement_id);
        const buyer = buyerOf(subscription.custom_id);
        if (!buyer) return ignored;
        const paidAt = new Date(sale.create_time ?? event.create_time ?? Date.now());
        return {
          kind: "checkout_completed",
          eventId: event.id,
          ...buyer,
          customerRef: subscription.subscriber?.payer_id ?? null,
          paymentRef: sale.id,
          amountMinor: toMinor(sale.amount.total),
          currency: sale.amount.currency.toUpperCase(),
          subscription: {
            ref: subscription.id,
            status: "active",
            currentPeriodEnd: await this.periodEnd(subscription, paidAt),
            cancelAtPeriodEnd: subscription.status === "CANCELLED",
          },
        };
      }
      // Cancelling stops the renewals at once, but the period already paid stays the learner's.
      case "BILLING.SUBSCRIPTION.CANCELLED":
        return this.changed(event.id, resource, "active", true);
      case "BILLING.SUBSCRIPTION.EXPIRED":
        return this.changed(event.id, resource, "expired", true);
      case "BILLING.SUBSCRIPTION.SUSPENDED":
      case "BILLING.SUBSCRIPTION.PAYMENT.FAILED":
        return this.changed(event.id, resource, "past_due", false);
      case "PAYMENT.CAPTURE.REFUNDED":
      case "PAYMENT.CAPTURE.REVERSED": {
        const captureId = capturedPayment(refundSchema.parse(resource).links);
        if (!captureId) return ignored;
        // Only a full refund takes the access back; a reversal means the money is gone.
        if (event.event_type === "PAYMENT.CAPTURE.REFUNDED") {
          const capture = captureSchema.parse(
            await this.call("GET", `/v2/payments/captures/${encodeURIComponent(captureId)}`),
          );
          if (capture.status !== "REFUNDED") return ignored;
        }
        return { kind: "refunded", eventId: event.id, paymentRef: captureId };
      }
      default:
        return ignored;
    }
  }

  private changed(
    eventId: string,
    resource: Record<string, unknown>,
    status: "active" | "past_due" | "expired",
    cancelAtPeriodEnd: boolean,
  ): PaymentEvent {
    return {
      kind: "subscription_changed",
      eventId,
      subscriptionRef: z.object({ id: z.string() }).parse(resource).id,
      status,
      // PayPal drops the next billing date once a subscription stops: keep the period we know.
      currentPeriodEnd: null,
      cancelAtPeriodEnd,
    };
  }

  /** Charges an approved order. Safe to repeat: PayPal captures an order once. */
  private async capture(orderId: string): Promise<CheckoutConfirmation> {
    try {
      const result = captureResultSchema.parse(
        await this.call("POST", `/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {}),
      );
      const statuses = result.purchase_units.flatMap(
        (unit) => unit.payments?.captures.map((c) => c.status) ?? [],
      );
      return statuses.some((s) => s === "DECLINED" || s === "FAILED") ? "declined" : "captured";
    } catch (error) {
      if (!(error instanceof PayPalApiError)) throw error;
      if (error.issues.includes("ORDER_ALREADY_CAPTURED")) return "captured";
      if (error.issues.some((issue) => DECLINED_ISSUES.has(issue))) return "declined";
      throw error;
    }
  }

  private async subscription(id: string) {
    return subscriptionSchema.parse(
      await this.call("GET", `/v1/billing/subscriptions/${encodeURIComponent(id)}`),
    );
  }

  /**
   * The next billing date, or one plan period after the payment when that is later: at the moment
   * of a renewal PayPal may still show the date of the payment that has just been made.
   */
  private async periodEnd(
    subscription: z.infer<typeof subscriptionSchema>,
    paidAt: Date,
  ): Promise<Date> {
    const plan = planSchema.parse(
      await this.call("GET", `/v1/billing/plans/${encodeURIComponent(subscription.plan_id)}`),
    );
    const cycle = plan.billing_cycles.find((c) => c.tenure_type === "REGULAR");
    if (!cycle) throw new Error("The PayPal plan has no regular billing cycle.");
    const end = new Date(paidAt);
    const { interval_unit: unit, interval_count: count } = cycle.frequency;
    if (unit === "YEAR") end.setUTCFullYear(end.getUTCFullYear() + count);
    else if (unit === "MONTH") end.setUTCMonth(end.getUTCMonth() + count);
    else end.setUTCDate(end.getUTCDate() + count * (unit === "WEEK" ? 7 : 1));
    const next = subscription.billing_info?.next_billing_time;
    return next && new Date(next) > end ? new Date(next) : end;
  }

  /** Asks PayPal whether it really sent this event. The body is passed on byte for byte. */
  private async verified(rawBody: Uint8Array, headers: WebhookHeaders) {
    const header = (name: string): string => {
      const value = headers[name];
      if (typeof value !== "string" || value === "") throw new InvalidWebhookError();
      return value;
    };
    const signature = {
      auth_algo: header("paypal-auth-algo"),
      cert_url: header("paypal-cert-url"),
      transmission_id: header("paypal-transmission-id"),
      transmission_sig: header("paypal-transmission-sig"),
      transmission_time: header("paypal-transmission-time"),
      webhook_id: this.settings.webhookId,
    };
    const text = new TextDecoder().decode(rawBody);
    let event: z.infer<typeof eventSchema>;
    try {
      event = eventSchema.parse(JSON.parse(text));
    } catch {
      throw new InvalidWebhookError();
    }
    // `text` is valid JSON (parsed above). Re-serialising it could change it and break the signature.
    const body = `${JSON.stringify(signature).slice(0, -1)},"webhook_event":${text}}`;
    let answer: unknown;
    try {
      answer = await this.call("POST", "/v1/notifications/verify-webhook-signature", body);
    } catch (error) {
      // PayPal calls a malformed signature a bad request; an outage must be retried instead.
      if (error instanceof PayPalApiError && (error.status === 400 || error.status === 422))
        throw new InvalidWebhookError();
      throw error;
    }
    const result = z.object({ verification_status: z.string() }).safeParse(answer);
    if (!result.success || result.data.verification_status !== "SUCCESS")
      throw new InvalidWebhookError();
    return event;
  }

  /** One API call; `body` may be an already serialised JSON text. */
  private async call(method: "GET" | "POST", path: string, body?: unknown): Promise<unknown> {
    const response = await this.request(`${this.api}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${await this.accessToken()}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      ...(body === undefined
        ? {}
        : { body: typeof body === "string" ? body : JSON.stringify(body) }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      if (response.status === 401) this.token = null;
      const parsed = errorSchema.safeParse(data);
      const issues = parsed.success ? parsed.data.details.flatMap((d) => d.issue ?? []) : [];
      throw new PayPalApiError(path, response.status, issues);
    }
    return data;
  }

  private async accessToken(): Promise<string> {
    if (this.token && this.token.expiresAt > Date.now()) return this.token.value;
    const { clientId, clientSecret } = this.settings;
    const response = await this.request(`${this.api}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new PayPalApiError("/v1/oauth2/token", response.status, []);
    const token = z
      .object({ access_token: z.string().min(1), expires_in: z.number() })
      .parse(await response.json());
    // Renewed a minute early, so a call never leaves with a token about to expire.
    this.token = {
      value: token.access_token,
      expiresAt: Date.now() + (token.expires_in - 60) * 1000,
    };
    return this.token.value;
  }
}

/** Every currency we sell in (PLN, EUR) has two decimals. */
function amountOf(product: Product) {
  return {
    currency_code: product.currency.toUpperCase(),
    value: `${String(Math.floor(product.priceMinor / 100))}.${String(product.priceMinor % 100).padStart(2, "0")}`,
  };
}

function toMinor(value: string): number {
  return Math.round(Number(value) * 100);
}

/** Who bought what, from the `custom_id` we set; null for payments that are not Verbysia's. */
function buyerOf(
  customId: string | undefined,
): { userId: string; productId: string; bookOrderId: string | null } | null {
  const [site, userId, productId, , bookOrderId = null] = customId?.split(",") ?? [];
  return site === OURS && userId && productId ? { userId, productId, bookOrderId } : null;
}

/** A refund points "up" to the capture it gives back. */
function capturedPayment(refundLinks: z.infer<typeof links>): string | null {
  const up = refundLinks.find((l) => l.rel === "up")?.href;
  return /\/v2\/payments\/captures\/([A-Z0-9]+)$/.exec(up ?? "")?.[1] ?? null;
}
