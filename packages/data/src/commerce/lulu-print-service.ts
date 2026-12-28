import { createHmac, timingSafeEqual } from "node:crypto";

import {
  InvalidWebhookError,
  type PrintJob,
  type PrintRequest,
  type PrintService,
  type WebhookHeaders,
} from "@verbysia/application";
import { provinceOfPostcode } from "@verbysia/domain";
import { z } from "zod";

export interface LuluSettings {
  environment: "sandbox" | "live";
  clientKey: string;
  clientSecret: string;
  /** Where Lulu writes to if a print job has a problem. */
  contactEmail: string;
}

const TIMEOUT_MS = 20_000;
const TOKEN_PATH = "/auth/realms/glasstree/protocol/openid-connect/token";
const TOPIC = "PRINT_JOB_STATUS_CHANGED";

/**
 * A4, black and white, standard quality, perfect bound, 60# uncoated white paper, matte cover:
 * what infrastructure/book/generate-books.mts lays out (32–800 pages). From Lulu's own list,
 * https://assets.lulu.com/media/specs/lulu-print-api-spec-sheet.xlsx (read 2026-12-27).
 */
export const LULU_BOOK_FORMAT = "0827X1169.BW.STD.PB.060UW444.MXX";
/** The cheapest tracked service to Poland and Spain (Lulu's shipping options, 2026-12-27). */
const SHIPPING_LEVEL = "MAIL";
/** Lulu's limits for an address line and a name. */
export const LULU_LIMITS = { name: 35, street: 30, city: 30, phone: 20 } as const;

const tracking = {
  tracking_id: z.string().nullish(),
  tracking_urls: z.array(z.string()).nullish(),
};
const jobSchema = z.object({
  id: z.union([z.number(), z.string()]).transform(String),
  status: z.object({
    name: z.string(),
    message: z.unknown().optional(),
    line_item_statuses: z
      .array(z.object({ messages: z.object(tracking).nullish().catch(null) }))
      .nullish(),
  }),
  line_items: z.array(z.object(tracking)).nullish(),
});
const webhookSchema = z.object({
  topic: z.string(),
  data: z.object({ id: z.union([z.number(), z.string()]).transform(String) }),
});
const subscriptionsSchema = z.object({
  results: z.array(z.object({ id: z.string(), url: z.string(), is_active: z.boolean() })),
});

/** What Lulu answered when it refused a request; carries its reasons, never credentials. */
export class LuluApiError extends Error {
  constructor(
    path: string,
    readonly status: number,
    reasons: string,
  ) {
    super(`Lulu answered ${String(status)} to ${path}${reasons ? `: ${reasons}` : ""}.`);
    this.name = "LuluApiError";
  }
}

const STATES: Record<string, PrintJob["state"]> = {
  CREATED: "ordered",
  UNPAID: "ordered",
  PAYMENT_IN_PROGRESS: "ordered",
  PRODUCTION_DELAYED: "ordered",
  PRODUCTION_READY: "ordered",
  IN_PRODUCTION: "in_production",
  SHIPPED: "shipped",
  DELIVERED: "shipped",
  REJECTED: "rejected",
  CANCELED: "cancelled",
  ERROR: "error",
};

/** Lulu's messages are free-form (a text or an object per field). */
function textOf(message: unknown): string | null {
  if (message === null || message === undefined || message === "") return null;
  return (typeof message === "string" ? message : JSON.stringify(message)).slice(0, 250);
}

function trackingUrlOf(url: string | undefined): string | null {
  return url && /^https:\/\/[^\s"'<>]+$/.test(url) ? url : null;
}

function jobOf(data: unknown): PrintJob {
  const job = jobSchema.parse(data);
  const parcel = [
    ...(job.line_items ?? []),
    ...(job.status.line_item_statuses ?? []).map((line) => line.messages ?? {}),
  ].find((line) => line.tracking_id ?? line.tracking_urls?.[0]);
  const state = STATES[job.status.name];
  return {
    id: job.id,
    state: state ?? "error",
    message: state ? textOf(job.status.message) : `Unknown status ${job.status.name.slice(0, 40)}`,
    trackingId: parcel?.tracking_id ?? null,
    trackingUrl: trackingUrlOf(parcel?.tracking_urls?.[0]),
  };
}

/**
 * Lulu prints one copy of each book and posts it to the buyer. API definition:
 * https://api.lulu.com/api-docs/openapi-specs/openapi_public.yml (read 2026-12-27). The print cost is
 * charged to the card saved in the seller's Lulu account; no buyer payment data is ever sent.
 */
export class LuluPrintService implements PrintService {
  private readonly api: string;
  private token: { value: string; expiresAt: number } | null = null;

  constructor(
    private readonly settings: LuluSettings,
    private readonly request: typeof fetch = fetch,
  ) {
    this.api =
      settings.environment === "live" ? "https://api.lulu.com" : "https://api.sandbox.lulu.com";
  }

  async createJob(request: PrintRequest): Promise<PrintJob> {
    const { address } = request;
    return jobOf(
      await this.call("POST", "/print-jobs/", {
        external_id: request.orderId,
        contact_email: this.settings.contactEmail,
        shipping_level: SHIPPING_LEVEL,
        shipping_address: {
          name: address.name,
          street1: address.street1,
          ...(address.street2 ? { street2: address.street2 } : {}),
          city: address.city,
          postcode: address.postcode,
          country_code: address.country,
          // Lulu requires it in Spain and not in Poland ("Countries that require valid state code").
          ...(address.country === "ES" ? { state_code: provinceOfPostcode(address.postcode) } : {}),
          phone_number: address.phone,
          // Ours, not the buyer's: the parcel's messages come from us, and Lulu gets less data.
          email: this.settings.contactEmail,
        },
        line_items: request.books.map((book, index) => ({
          external_id: `${request.orderId}-${String(index + 1)}`,
          title: book.title,
          quantity: 1,
          printable_normalization: {
            pod_package_id: LULU_BOOK_FORMAT,
            interior: { source_url: book.interiorUrl },
            cover: { source_url: book.coverUrl },
          },
        })),
      }),
    );
  }

  async getJob(jobId: string): Promise<PrintJob> {
    return jobOf(await this.call("GET", `/print-jobs/${encodeURIComponent(jobId)}/`));
  }

  /** Lulu searches several fields at once, so the order id is compared again here. */
  async findJob(orderId: string): Promise<PrintJob | null> {
    const page = z
      .object({ results: z.array(z.looseObject({ external_id: z.string().nullish() })) })
      .parse(await this.call("GET", `/print-jobs/?search=${encodeURIComponent(orderId)}`));
    const jobs = page.results.filter((job) => job.external_id === orderId).map(jobOf);
    return jobs.find((job) => job.state !== "cancelled" && job.state !== "rejected") ?? null;
  }

  async cancelJob(jobId: string): Promise<void> {
    await this.call("PUT", `/print-jobs/${encodeURIComponent(jobId)}/status/`, {
      name: "CANCELED",
    });
  }

  /**
   * The header carries an HMAC-SHA256 of the raw body keyed with the API secret. Lulu does not say
   * whether it is written in hexadecimal or base64, so either spelling of the same value is accepted.
   */
  jobOfWebhook(rawBody: Uint8Array, headers: WebhookHeaders): string {
    const signature = headers["lulu-hmac-sha256"];
    if (typeof signature !== "string") throw new InvalidWebhookError();
    const expected = createHmac("sha256", this.settings.clientSecret).update(rawBody).digest();
    const given = /^[0-9a-f]{64}$/i.test(signature)
      ? Buffer.from(signature, "hex")
      : Buffer.from(signature, "base64");
    if (given.length !== expected.length || !timingSafeEqual(given, expected))
      throw new InvalidWebhookError();
    try {
      return webhookSchema.parse(JSON.parse(new TextDecoder().decode(rawBody))).data.id;
    } catch {
      throw new InvalidWebhookError();
    }
  }

  async subscribe(webhookUrl: string): Promise<void> {
    const { results } = subscriptionsSchema.parse(await this.call("GET", "/webhooks/"));
    const existing = results.find((hook) => hook.url === webhookUrl);
    if (!existing) await this.call("POST", "/webhooks/", { topics: [TOPIC], url: webhookUrl });
    // Lulu switches a webhook off after five failed deliveries.
    else if (!existing.is_active)
      await this.call("PATCH", `/webhooks/${encodeURIComponent(existing.id)}/`, {
        is_active: true,
      });
  }

  private async call(
    method: "GET" | "POST" | "PUT" | "PATCH",
    path: string,
    body?: unknown,
  ): Promise<unknown> {
    const response = await this.request(`${this.api}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${await this.accessToken()}`,
        "Content-Type": "application/json",
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const text = await response.text();
    if (!response.ok) {
      if (response.status === 401) this.token = null;
      throw new LuluApiError(path, response.status, reasonsOf(text));
    }
    return text === "" ? null : (JSON.parse(text) as unknown);
  }

  private async accessToken(): Promise<string> {
    if (this.token && this.token.expiresAt > Date.now()) return this.token.value;
    const { clientKey, clientSecret } = this.settings;
    const response = await this.request(`${this.api}${TOKEN_PATH}`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientKey}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new LuluApiError("the sign-in", response.status, "");
    const token = z
      .object({ access_token: z.string().min(1), expires_in: z.number() })
      .parse(await response.json());
    this.token = {
      value: token.access_token,
      expiresAt: Date.now() + (token.expires_in - 60) * 1000,
    };
    return this.token.value;
  }
}

/** Lulu's validation messages, without the signed file links they may quote. */
function reasonsOf(text: string): string {
  return text
    .replace(/https?:\/\/[^\s"']+/g, "[link]")
    .replace(/\s+/g, " ")
    .slice(0, 250);
}
