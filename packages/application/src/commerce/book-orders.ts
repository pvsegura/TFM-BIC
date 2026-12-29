import {
  BOOK_LEVELS,
  BOOK_PARTS,
  bookFileKey,
  grantsOnlineAccess,
  levelOfLicence,
  shipsBooks,
  type BookLevel,
  type BookOrder,
  type BookOrderStatus,
  type BookPart,
  type PaymentMethod,
  type Product,
  type ShippingAddress,
} from "@verbysia/domain";

import type { Clock } from "../ports/clock.js";
import type { UserAccess } from "./access-policy.js";
import { CommerceNotFoundError, InvalidCommerceInputError } from "./commerce-use-cases.js";
import type { StartCheckoutUseCase } from "./payment-use-cases.js";
import type { PaymentNotifier, WebhookHeaders } from "./payments.js";
import type { AdminAuditLog, ProductRepository } from "./ports.js";

export interface PrintRequest {
  /** Our order id, so a job at the printer can always be matched to its order. */
  orderId: string;
  books: readonly { title: string; interiorUrl: string; coverUrl: string }[];
  address: ShippingAddress;
}

/** A print job as far as the shop cares. */
export interface PrintJob {
  id: string;
  state: "ordered" | "in_production" | "shipped" | "cancelled" | "rejected" | "error";
  message: string | null;
  trackingId: string | null;
  trackingUrl: string | null;
}

/** The company that prints and posts the books (Lulu). */
export interface PrintService {
  createJob(request: PrintRequest): Promise<PrintJob>;
  getJob(jobId: string): Promise<PrintJob>;
  /** The job already created for this order and still to be printed, if any. */
  findJob(orderId: string): Promise<PrintJob | null>;
  /** Rejects when the job can no longer be stopped. */
  cancelJob(jobId: string): Promise<void>;
  /** The job a genuine status notification is about; throws InvalidWebhookError otherwise. */
  jobOfWebhook(rawBody: Uint8Array, headers: WebhookHeaders): string;
  /** Asks the printer to report status changes to this address; safe to repeat. */
  subscribe(webhookUrl: string): Promise<void>;
}

/** The private storage of the books' PDFs: nothing in it has a public address. */
export interface BookFiles {
  exists(key: string): Promise<boolean>;
  /** A link that opens this one file until it expires. */
  signedUrl(key: string, expiresInSeconds: number): string;
}

export type BookOrderChanges = Partial<
  Pick<BookOrder, "status" | "purchaseId" | "printJobId" | "trackingId" | "trackingUrl" | "problem">
>;

export interface BookOrderRepository {
  create(input: {
    userId: string;
    productId: string;
    address: ShippingAddress;
    createdAt: Date;
  }): Promise<BookOrder>;
  findById(orderId: string): Promise<BookOrder | null>;
  findByPurchase(purchaseId: string): Promise<BookOrder | null>;
  findByPrintJob(printJobId: string): Promise<BookOrder | null>;
  /** Paid orders only, newest first. */
  listByUser(userId: string): Promise<readonly BookOrder[]>;
  /** Paid orders only, newest first. */
  listRecent(limit: number): Promise<readonly BookOrder[]>;
  /** Atomic: applies the changes only while the order is in one of `from`; null = it was not. */
  change(
    orderId: string,
    from: readonly BookOrderStatus[],
    changes: BookOrderChanges,
    now: Date,
  ): Promise<BookOrder | null>;
  /** Forgets orders nobody paid for (they hold an address). */
  deleteUnpaidBefore(before: Date): Promise<void>;
}

export class BooksUnavailableError extends Error {
  constructor() {
    super("Printed books are not available.");
    this.name = "BooksUnavailableError";
  }
}

export class BookOrderStateError extends Error {
  constructor() {
    super("The order cannot be sent to the printer in its current state.");
    this.name = "BookOrderStateError";
  }
}

export interface BookShopDeps {
  /** Null = printing is not configured: books are shown but cannot be bought. */
  printer: PrintService | null;
  /** Null = no storage configured: no printing and no downloads. */
  files: BookFiles | null;
  orders: BookOrderRepository;
  products: ProductRepository;
  audit: AdminAuditLog;
  clock: Clock;
  notifier?: PaymentNotifier;
}

const DAY_MS = 86_400_000;
/** Longer than any provider keeps a checkout page open. */
export const UNPAID_ORDER_DAYS = 7;
/** The printer fetches the files after accepting the job; 7 days is the most a signed link allows. */
const PRINTER_LINK_SECONDS = 7 * 24 * 3600;
const DOWNLOAD_LINK_SECONDS = 300;
/** A hand-over that has not finished by then was interrupted. */
const SENDING_TIMEOUT_MS = 10 * 60_000;
const MAX_PROBLEM_LENGTH = 300;
/** How old a status may be before the learner's page asks the printer again. */
const STALE_MS = 6 * 3_600_000;

const ACTIVE: readonly BookOrderStatus[] = ["ordered", "in_production"];

function describe(error: unknown): string {
  return (error instanceof Error ? error.message : "Unknown error").slice(0, MAX_PROBLEM_LENGTH);
}

function levelOf(product: Product): BookLevel {
  const level = levelOfLicence(product.licenceKind);
  if (!level) throw new CommerceNotFoundError("Book level");
  return level;
}

/** Starts the purchase of printed books: saves where to post them and opens the payment page. */
export class StartBookOrderUseCase {
  constructor(
    private readonly deps: BookShopDeps,
    private readonly checkout: StartCheckoutUseCase,
  ) {}

  async execute(input: {
    userId: string;
    email: string;
    productId: string;
    termsVersion: string;
    /** The digital-content consent: the pack opens the online course at once. */
    startDeliveryNow: boolean;
    address: ShippingAddress;
    method?: PaymentMethod | undefined;
  }): Promise<{ url: string }> {
    const { printer, files, orders, products, clock } = this.deps;
    if (!printer || !files) throw new BooksUnavailableError();
    const product = await products.findById(input.productId);
    if (product?.status !== "active" || !shipsBooks(product))
      throw new CommerceNotFoundError("Product");
    if (grantsOnlineAccess(product) && !input.startDeliveryNow)
      throw new InvalidCommerceInputError("The pack needs the immediate-delivery consent.");
    // Nobody pays for a book that could not be printed.
    const level = levelOf(product);
    const ready = await Promise.all(
      BOOK_PARTS.flatMap((part) =>
        (["interior", "cover"] as const).map((kind) =>
          files.exists(bookFileKey(product.courseId, level, part, kind)),
        ),
      ),
    );
    if (ready.includes(false)) throw new BooksUnavailableError();

    const now = clock.now();
    await orders.deleteUnpaidBefore(new Date(now.getTime() - UNPAID_ORDER_DAYS * DAY_MS));
    const order = await orders.create({
      userId: input.userId,
      productId: product.id,
      address: input.address,
      createdAt: now,
    });
    return this.checkout.execute({
      userId: input.userId,
      email: input.email,
      productId: product.id,
      termsVersion: input.termsVersion,
      method: input.method,
      bookOrderId: order.id,
    });
  }
}

/**
 * Everything that happens to a printed order once it is paid. A paid order is never lost: when the
 * printer refuses it, it stays `paid` with the reason, for an administrator to send again. The
 * `paid` → `sending` step is atomic, so the same order is never printed twice.
 */
export class BookFulfilment {
  constructor(private readonly deps: BookShopDeps) {}

  /** Links the verified payment to its order. False when it names no unpaid order of this buyer. */
  async markPaid(input: {
    orderId: string;
    userId: string;
    productId: string;
    purchaseId: string;
  }): Promise<boolean> {
    const order = await this.deps.orders.findById(input.orderId);
    if (order?.userId !== input.userId || order.productId !== input.productId) return false;
    const paid = await this.deps.orders.change(
      order.id,
      ["awaiting_payment"],
      { status: "paid", purchaseId: input.purchaseId },
      this.deps.clock.now(),
    );
    return paid !== null;
  }

  /** Hands a paid order to the printer. Never throws for a refusal: the order keeps the reason. */
  async print(orderId: string): Promise<BookOrder | null> {
    const { orders, clock } = this.deps;
    const order = await orders.change(
      orderId,
      ["paid"],
      { status: "sending", problem: null },
      clock.now(),
    );
    if (!order) return null;
    try {
      const job = await this.submit(order);
      return await orders.change(
        order.id,
        ["sending"],
        { status: "ordered", printJobId: job.id },
        clock.now(),
      );
    } catch (error) {
      return orders.change(
        order.id,
        ["sending"],
        { status: "paid", problem: describe(error) },
        clock.now(),
      );
    }
  }

  private async submit(order: BookOrder): Promise<PrintJob> {
    const { printer, files, products } = this.deps;
    if (!printer || !files) throw new BooksUnavailableError();
    const product = await products.findById(order.productId);
    if (!product) throw new CommerceNotFoundError("Product");
    const level = levelOf(product);
    const url = (part: BookPart, kind: "interior" | "cover") =>
      files.signedUrl(bookFileKey(product.courseId, level, part, kind), PRINTER_LINK_SECONDS);
    // An earlier attempt may have reached the printer and only its answer been lost: never print twice.
    const existing = await printer.findJob(order.id);
    if (existing) return existing;
    return printer.createJob({
      orderId: order.id,
      address: order.address,
      books: BOOK_PARTS.map((part) => ({
        title: `Verbysia ${product.courseId} ${level.toUpperCase()} ${part}`,
        interiorUrl: url(part, "interior"),
        coverUrl: url(part, "cover"),
      })),
    });
  }

  /** Reads the job's current state at the printer and records it. */
  async refresh(order: BookOrder): Promise<BookOrder> {
    const { printer, orders, clock } = this.deps;
    if (!printer || !order.printJobId || !ACTIVE.includes(order.status)) return order;
    const job = await printer.getJob(order.printJobId);
    const tracking = { trackingId: job.trackingId, trackingUrl: job.trackingUrl };
    let changes: BookOrderChanges;
    switch (job.state) {
      case "cancelled":
      case "rejected":
        // The buyer has paid and nothing will be printed: back to an administrator.
        changes = {
          status: "paid",
          printJobId: null,
          problem: `Printer: ${job.state}. ${job.message ?? ""}`
            .trim()
            .slice(0, MAX_PROBLEM_LENGTH),
        };
        break;
      case "error":
        changes = { problem: `Printer: ${job.message ?? "error"}`.slice(0, MAX_PROBLEM_LENGTH) };
        break;
      default:
        changes = { status: job.state, ...tracking, problem: null };
    }
    const updated = await orders.change(order.id, [order.status], changes, clock.now());
    if (updated?.status === "shipped") await this.announceShipped(updated);
    return updated ?? order;
  }

  /** `refresh` for a page view: only when the status is old, and never failing the page. */
  async refreshIfStale(order: BookOrder): Promise<BookOrder> {
    if (this.deps.clock.now().getTime() - order.updatedAt.getTime() < STALE_MS) return order;
    return this.refresh(order).catch(() => order);
  }

  /** A status notification from the printer. Only the job id is taken from it. */
  async handleWebhook(rawBody: Uint8Array, headers: WebhookHeaders): Promise<{ handled: boolean }> {
    const { printer, orders } = this.deps;
    if (!printer) throw new BooksUnavailableError();
    const order = await orders.findByPrintJob(printer.jobOfWebhook(rawBody, headers));
    if (!order) return { handled: false };
    await this.refresh(order);
    return { handled: true };
  }

  /** The payment was given back: stop the books if they can still be stopped. */
  async refunded(purchaseId: string): Promise<void> {
    const { printer, orders, clock } = this.deps;
    const order = await orders.findByPurchase(purchaseId);
    if (!order) return;
    // Not sent yet, as far as we know: from here on it cannot be.
    const unsent = await orders.change(
      order.id,
      ["paid"],
      { status: "cancelled", problem: null },
      clock.now(),
    );
    // Without a problem the hand-over was never tried, so there is nothing to stop.
    if (unsent && !order.problem) return;
    try {
      if (!printer) throw new BooksUnavailableError();
      const jobId = order.printJobId ?? (await printer.findJob(order.id))?.id;
      if (jobId) await printer.cancelJob(jobId);
      else if (!unsent) throw new BooksUnavailableError();
      if (!unsent)
        await orders.change(order.id, ACTIVE, { status: "cancelled", problem: null }, clock.now());
    } catch {
      await orders.change(
        order.id,
        [unsent ? "cancelled" : order.status],
        { problem: "Refunded, but the printer did not cancel the job." },
        clock.now(),
      );
    }
  }

  /** Administrator: tries again to hand over an order the printer never got. */
  async retry(actorUserId: string, orderId: string): Promise<BookOrder> {
    const { orders, audit, clock } = this.deps;
    const now = clock.now();
    const order = await orders.findById(orderId);
    if (!order) throw new CommerceNotFoundError("Order");
    if (
      order.status === "sending" &&
      now.getTime() - order.updatedAt.getTime() > SENDING_TIMEOUT_MS
    )
      await orders.change(order.id, ["sending"], { status: "paid" }, now);
    const printed = await this.print(orderId);
    if (!printed) throw new BookOrderStateError();
    await audit.record({
      actorUserId,
      action: "book_order.sent_to_printer",
      targetType: "book_order",
      targetId: orderId,
      details: { status: printed.status, printJobId: printed.printJobId },
      createdAt: now,
    });
    return printed;
  }

  /** Administrator: reads the order's state at the printer now. */
  async check(orderId: string): Promise<BookOrder> {
    const order = await this.deps.orders.findById(orderId);
    if (!order) throw new CommerceNotFoundError("Order");
    return this.refresh(order);
  }

  async subscribe(actorUserId: string, webhookUrl: string): Promise<void> {
    const { printer, audit, clock } = this.deps;
    if (!printer) throw new BooksUnavailableError();
    await printer.subscribe(webhookUrl);
    await audit.record({
      actorUserId,
      action: "books.printer_connected",
      targetType: "webhook",
      targetId: "lulu",
      details: {},
      createdAt: clock.now(),
    });
  }

  list(limit: number) {
    return this.deps.orders.listRecent(limit);
  }

  private async announceShipped(order: BookOrder): Promise<void> {
    const product = await this.deps.products.findById(order.productId);
    await this.deps.notifier
      ?.notify({
        kind: "books_shipped",
        userId: order.userId,
        productName: product?.namePl ?? order.productId,
        trackingId: order.trackingId,
      })
      .catch(() => undefined);
  }
}

/** The learner's own printed orders, and the PDFs of the levels they bought. */
export class MyBooksUseCases {
  constructor(
    private readonly deps: BookShopDeps,
    private readonly fulfilment: Pick<BookFulfilment, "refreshIfStale">,
    private readonly access: { forUser(userId: string): Promise<UserAccess> },
    private readonly courseIds: readonly string[],
  ) {}

  /** The levels whose books this learner may download; none until the files are in the storage. */
  async downloads(userId: string): Promise<{ courseId: string; levelId: BookLevel }[]> {
    if (!this.deps.files) return [];
    const access = await this.access.forUser(userId);
    return this.courseIds
      .flatMap((courseId) => BOOK_LEVELS.map((levelId) => ({ courseId, levelId })))
      .filter((level) => access.ownsLevel(level.courseId, level.levelId));
  }

  async listOrders(userId: string): Promise<{ order: BookOrder; productName: string }[]> {
    const [orders, products] = await Promise.all([
      this.deps.orders.listByUser(userId),
      this.deps.products.list(),
    ]);
    const names = new Map(products.map((p) => [p.id, p.namePl]));
    return Promise.all(
      orders.map(async (order) => ({
        order: await this.fulfilment.refreshIfStale(order),
        productName: names.get(order.productId) ?? order.productId,
      })),
    );
  }

  /** A short-lived link to one book's PDF, for whoever bought that level (Premium does not include them). */
  async downloadUrl(input: {
    userId: string;
    courseId: string;
    levelId: BookLevel;
    part: BookPart;
  }): Promise<{ url: string } | "locked"> {
    const { files } = this.deps;
    const { userId, courseId, levelId, part } = input;
    const access = await this.access.forUser(userId);
    if (!access.ownsLevel(courseId, levelId)) return "locked";
    if (!files) throw new BooksUnavailableError();
    const key = bookFileKey(courseId, levelId, part, "digital");
    if (!(await files.exists(key))) throw new BooksUnavailableError();
    return { url: files.signedUrl(key, DOWNLOAD_LINK_SECONDS) };
  }
}
