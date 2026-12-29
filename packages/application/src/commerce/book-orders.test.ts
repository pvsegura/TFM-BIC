import type { ShippingAddress } from "@verbysia/domain";
import { describe, expect, it } from "vitest";

import { AccessPolicy } from "./access-policy.js";
import {
  BookFulfilment,
  BookOrderStateError,
  BooksUnavailableError,
  MyBooksUseCases,
  StartBookOrderUseCase,
  type BookShopDeps,
} from "./book-orders.js";
import { ListPublicProductsUseCase } from "./commerce-use-cases.js";
import {
  AlreadyOwnedError,
  HandlePaymentEventUseCase,
  StartCheckoutUseCase,
  type PaymentDeps,
} from "./payment-use-cases.js";
import type { PaymentEvent, PaymentNotice } from "./payments.js";
import {
  FakeBookFiles,
  FakeCommerce,
  FakePaymentLedger,
  FakePaymentProvider,
  FakePrintService,
  fakeProduct,
} from "./test-support/fakes.js";

const USER = "user-1";
const ADDRESS: ShippingAddress = {
  name: "Anna Nowak",
  street1: "ul. Prosta 1/2",
  street2: null,
  city: "Warszawa",
  postcode: "00-001",
  country: "PL",
  phone: "+48 500 100 200",
};
const MINUTE = 60_000;
const bytes = (text: string) => Uint8Array.from([...text].map((c) => c.charCodeAt(0)));
const DAY = 24 * 60 * MINUTE;

function setup() {
  let now = new Date("2026-12-27T10:00:00.000Z");
  const clock = { now: () => now };
  const commerce = new FakeCommerce();
  const printed = { priceMinor: 16900 };
  commerce.productsById.set(
    "books-a1",
    fakeProduct({ id: "books-a1", delivery: "books", namePl: "Książki A1", ...printed }),
  );
  commerce.productsById.set(
    "pack-a1",
    fakeProduct({ id: "pack-a1", delivery: "pack", namePl: "Pakiet A1", ...printed }),
  );
  const provider = new FakePaymentProvider();
  const printer = new FakePrintService();
  const files = new FakeBookFiles();
  const notices: PaymentNotice[] = [];
  const notifier = {
    notify: (notice: PaymentNotice) => {
      notices.push(notice);
      return Promise.resolve();
    },
  };
  const ledger = new FakePaymentLedger(commerce);
  const shop: BookShopDeps = {
    printer,
    files,
    orders: commerce.bookOrders,
    products: commerce.products,
    audit: commerce.audit,
    clock,
    notifier,
  };
  const books = new BookFulfilment(shop);
  const payments: PaymentDeps = {
    providers: [provider],
    ledger,
    products: commerce.products,
    licences: commerce.licences,
    audit: commerce.audit,
    clock,
    appBaseUrl: "https://www.verbysia.com",
    notifier,
    books,
  };
  const checkout = new StartCheckoutUseCase(payments);
  const start = (deps: BookShopDeps, productId: string, startDeliveryNow = true) =>
    new StartBookOrderUseCase(deps, checkout).execute({
      userId: USER,
      email: "anna@example.pl",
      productId,
      termsVersion: "regulamin-v8",
      startDeliveryNow,
      address: ADDRESS,
    });
  let events = 0;
  const pay = async (event: PaymentEvent) => {
    provider.nextEvent = event;
    await new HandlePaymentEventUseCase(payments).execute("paypal", new Uint8Array([1]), {});
  };
  const paid = (productId: string, bookOrderId: string | null, paymentRef = "pi_1") => {
    events += 1;
    const event: PaymentEvent = {
      kind: "checkout_completed",
      eventId: `evt_${String(events)}`,
      userId: USER,
      productId,
      customerRef: null,
      paymentRef,
      amountMinor: 16900,
      currency: "PLN",
      bookOrderId,
      subscription: null,
    };
    return pay(event);
  };
  /** Buys and pays; returns the order as it is stored. */
  const buy = async (productId = "books-a1") => {
    await start(shop, productId);
    const id = provider.checkouts.at(-1)?.bookOrderId ?? "";
    await paid(productId, id, `pi_${id}`);
    return stored(id);
  };
  const stored = (id: string) => {
    const order = commerce.bookOrderRows.find((o) => o.id === id);
    if (!order) throw new Error("No such order.");
    return order;
  };
  return {
    commerce,
    provider,
    printer,
    files,
    notices,
    shop,
    books,
    checkout,
    ledger,
    start,
    pay,
    paid,
    buy,
    stored,
    myBooks: new MyBooksUseCases(shop, books, new AccessPolicy(commerce.licences, clock), [
      "es-pl",
    ]),
    wait: (ms: number) => {
      now = new Date(now.getTime() + ms);
    },
  };
}

describe("buying printed books", () => {
  it("saves the address and opens a payment page that names the order", async () => {
    const t = setup();
    expect(await t.start(t.shop, "books-a1", false)).toEqual({
      url: "https://checkout.example/books-a1",
    });
    const [order] = t.commerce.bookOrderRows;
    expect(order).toMatchObject({ userId: USER, status: "awaiting_payment", address: ADDRESS });
    expect(t.provider.checkouts[0]).toMatchObject({
      bookOrderId: order?.id,
      successUrl: "https://www.verbysia.com/zakup/ksiazka",
      cancelUrl: "https://www.verbysia.com/zakup/ksiazka/anulowano",
    });
  });

  it("sells nothing that could not be printed", async () => {
    const t = setup();
    await expect(t.start({ ...t.shop, printer: null }, "books-a1")).rejects.toThrow(
      BooksUnavailableError,
    );
    await expect(t.start({ ...t.shop, files: null }, "books-a1")).rejects.toThrow(
      BooksUnavailableError,
    );
    t.files.missing.add("es-pl/a1/zeszyt-cover.pdf");
    await expect(t.start(t.shop, "books-a1")).rejects.toThrow(BooksUnavailableError);
    expect(t.commerce.bookOrderRows).toHaveLength(0);
  });

  it("refuses online products here, and printed ones in the ordinary checkout", async () => {
    const t = setup();
    t.commerce.productsById.set("course-a1", fakeProduct());
    await expect(t.start(t.shop, "course-a1")).rejects.toThrow("Product not found");
    await expect(
      t.checkout.execute({
        userId: USER,
        email: "anna@example.pl",
        productId: "books-a1",
        termsVersion: "regulamin-v8",
      }),
    ).rejects.toThrow("Product not found");
  });

  it("asks for the digital-content consent only when the online course is included", async () => {
    const t = setup();
    await expect(t.start(t.shop, "pack-a1", false)).rejects.toThrow("consent");
    await expect(t.start(t.shop, "books-a1", false)).resolves.toBeDefined();
  });

  it("sells paper to a learner who has the course, but not the pack", async () => {
    const t = setup();
    await t.buy("pack-a1");
    await expect(t.start(t.shop, "books-a1")).resolves.toBeDefined();
    await expect(t.start(t.shop, "pack-a1")).rejects.toThrow(AlreadyOwnedError);
  });

  it("forgets the address of an order nobody paid for after a week", async () => {
    const t = setup();
    await t.start(t.shop, "books-a1");
    t.wait(8 * DAY);
    await t.start(t.shop, "books-a1");
    expect(t.commerce.bookOrderRows).toHaveLength(1);
  });

  it("lists books only when on sale, and as purchasable only when they can be printed", async () => {
    const t = setup();
    t.commerce.productsById.set(
      "books-a2",
      fakeProduct({ id: "books-a2", delivery: "books", status: "draft" }),
    );
    const list = async (printing: boolean) =>
      (await new ListPublicProductsUseCase(t.commerce.products, ["paypal"], printing).execute())
        .filter((p) => p.delivery !== "digital")
        .map((p) => [p.id, p.purchasable]);
    expect(await list(true)).toEqual([
      ["books-a1", true],
      ["pack-a1", true],
    ]);
    expect(await list(false)).toEqual([
      ["books-a1", false],
      ["pack-a1", false],
    ]);
  });
});

describe("a paid order", () => {
  it("goes to the printer with both books and the address, without opening the course", async () => {
    const t = setup();
    const order = await t.buy();
    expect(order).toMatchObject({ status: "ordered", printJobId: "job-1", problem: null });
    expect(t.printer.jobs).toHaveLength(1);
    expect(t.printer.jobs[0]).toMatchObject({ orderId: order.id, address: ADDRESS });
    expect(t.printer.jobs[0]?.books.map((b) => b.interiorUrl)).toEqual([
      "https://files.example/es-pl/a1/podrecznik-interior.pdf?expires=604800",
      "https://files.example/es-pl/a1/zeszyt-interior.pdf?expires=604800",
    ]);
    expect(t.commerce.licenceRows).toHaveLength(0);
    expect(t.notices).toMatchObject([{ kind: "purchase_confirmed", delivery: "books" }]);
  });

  it("opens the online course too when it is the pack", async () => {
    const t = setup();
    await t.buy("pack-a1");
    expect(t.commerce.licenceRows).toMatchObject([{ userId: USER, kind: "COURSE_A1" }]);
    expect(t.printer.jobs).toHaveLength(1);
  });

  it("is printed once however many times the payment is reported", async () => {
    const t = setup();
    const order = await t.buy();
    await t.paid("books-a1", order.id, `pi_${order.id}`);
    expect(t.printer.jobs).toHaveLength(1);
    expect(t.ledger.purchaseRows).toHaveLength(1);
  });

  it("keeps the reason when the printer refuses, and can be sent again", async () => {
    const t = setup();
    t.printer.refusal = new Error("Lulu answered 400");
    const order = await t.buy();
    expect(order).toMatchObject({ status: "paid", problem: "Lulu answered 400" });
    t.printer.refusal = null;
    expect(await t.books.retry("admin-1", order.id)).toMatchObject({
      status: "ordered",
      problem: null,
    });
    await expect(t.books.retry("admin-1", order.id)).rejects.toThrow(BookOrderStateError);
    expect(t.printer.jobs).toHaveLength(1);
    expect(t.commerce.auditRows).toMatchObject([
      { actorUserId: "admin-1", action: "book_order.sent_to_printer", targetId: order.id },
    ]);
  });

  it("can be sent again after an interrupted hand-over, but not while one is under way", async () => {
    const t = setup();
    const order = await t.buy();
    Object.assign(t.stored(order.id), { status: "sending", printJobId: null });
    await expect(t.books.retry("admin-1", order.id)).rejects.toThrow(BookOrderStateError);
    t.wait(11 * MINUTE);
    expect(await t.books.retry("admin-1", order.id)).toMatchObject({ status: "ordered" });
  });

  it("is not printed twice when the printer took it but its answer was lost", async () => {
    const t = setup();
    t.printer.answerLost = true;
    const order = await t.buy();
    expect(order).toMatchObject({ status: "paid", problem: "The operation timed out" });
    t.printer.answerLost = false;
    expect(await t.books.retry("admin-1", order.id)).toMatchObject({
      status: "ordered",
      printJobId: "job-1",
    });
    expect(t.printer.jobs).toHaveLength(1);
  });

  it("never attaches a payment to somebody else's order, and leaves a trace of it", async () => {
    const t = setup();
    await t.start(t.shop, "books-a1");
    const order = t.commerce.bookOrderRows[0]!;
    order.userId = "user-2";
    await t.paid("books-a1", order.id);
    await t.paid("books-a1", null, "pi_2");
    expect(order.status).toBe("awaiting_payment");
    expect(t.printer.jobs).toHaveLength(0);
    expect(t.commerce.auditRows.map((e) => e.action)).toEqual([
      "book_order.paid_without_order",
      "book_order.paid_without_order",
    ]);
  });
});

describe("following an order", () => {
  it("tells the buyer once when the parcel leaves", async () => {
    const t = setup();
    const order = await t.buy();
    t.printer.report = {
      state: "shipped",
      message: null,
      trackingId: "TR1",
      trackingUrl: "https://carrier.example/TR1",
    };
    const body = bytes("job-1");
    expect(await t.books.handleWebhook(body, {})).toEqual({ handled: true });
    await t.books.handleWebhook(body, {});
    expect(t.stored(order.id)).toMatchObject({ status: "shipped", trackingId: "TR1" });
    expect(t.notices.filter((n) => n.kind === "books_shipped")).toEqual([
      { kind: "books_shipped", userId: USER, productName: "Książki A1", trackingId: "TR1" },
    ]);
  });

  it("ignores jobs that are not ours and refuses forged notifications", async () => {
    const t = setup();
    const send = (body: string) => t.books.handleWebhook(bytes(body), {});
    expect(await send("job-9")).toEqual({ handled: false });
    await expect(send("bad-signature")).rejects.toThrow("signature");
  });

  it("gives an order the printer rejected back to the administrator", async () => {
    const t = setup();
    const order = await t.buy();
    t.printer.report = {
      state: "rejected",
      message: "Bad cover",
      trackingId: null,
      trackingUrl: null,
    };
    expect(await t.books.check(order.id)).toMatchObject({
      status: "paid",
      printJobId: null,
      problem: "Printer: rejected. Bad cover",
    });
  });

  it("asks the printer from the learner's page only when the status is old", async () => {
    const t = setup();
    await t.buy();
    t.printer.report = { ...t.printer.report, state: "in_production" };
    const status = async () => (await t.myBooks.listOrders(USER))[0]?.order.status;
    expect(await status()).toBe("ordered");
    t.wait(7 * 60 * MINUTE);
    expect(await status()).toBe("in_production");
    expect(await t.myBooks.listOrders("user-2")).toEqual([]);
  });
});

describe("a refund", () => {
  const refund = (t: ReturnType<typeof setup>, id: string) =>
    t.pay({ kind: "refunded", eventId: "evt_refund", paymentRef: `pi_${id}` });

  it("stops the books at the printer", async () => {
    const t = setup();
    const order = await t.buy();
    await refund(t, order.id);
    expect(t.printer.cancelled).toEqual(["job-1"]);
    expect(t.stored(order.id).status).toBe("cancelled");
  });

  it("cancels an order that never reached the printer", async () => {
    const t = setup();
    t.printer.refusal = new Error("down");
    const order = await t.buy();
    await refund(t, order.id);
    expect(t.stored(order.id)).toMatchObject({ status: "cancelled", problem: null });
  });

  it("also stops books whose hand-over seemed to fail", async () => {
    const t = setup();
    t.printer.answerLost = true;
    const order = await t.buy();
    await refund(t, order.id);
    expect(t.printer.cancelled).toEqual(["job-1"]);
    expect(t.stored(order.id).status).toBe("cancelled");
  });

  it("warns the administrator when it is too late to stop them", async () => {
    const t = setup();
    const order = await t.buy();
    t.printer.cancelRefusal = new Error("in production");
    await refund(t, order.id);
    expect(t.stored(order.id)).toMatchObject({
      status: "ordered",
      problem: "Refunded, but the printer did not cancel the job.",
    });
  });
});

describe("the PDFs", () => {
  const ask = { courseId: "es-pl", levelId: "a1", part: "zeszyt" } as const;

  it("are for whoever bought that level online", async () => {
    const t = setup();
    await t.buy("books-a1");
    expect(await t.myBooks.downloads(USER)).toEqual([]);
    expect(await t.myBooks.downloadUrl({ userId: USER, ...ask })).toBe("locked");
    await t.buy("pack-a1");
    expect(await t.myBooks.downloads(USER)).toEqual([{ courseId: "es-pl", levelId: "a1" }]);
    expect(await t.myBooks.downloadUrl({ userId: USER, ...ask })).toEqual({
      url: "https://files.example/es-pl/a1/zeszyt-digital.pdf?expires=300",
    });
    expect(await t.myBooks.downloadUrl({ userId: USER, ...ask, levelId: "b1" })).toBe("locked");
  });

  it("are not part of Premium, which opens the lessons only", async () => {
    const t = setup();
    await t.commerce.licences.grant({
      userId: USER,
      courseId: "es-pl",
      kind: "PREMIUM_MONTHLY",
      source: "manual",
      startsAt: new Date("2026-12-01T00:00:00.000Z"),
      endsAt: null,
    } as never);
    expect(await t.myBooks.downloads(USER)).toEqual([]);
    expect(await t.myBooks.downloadUrl({ userId: USER, ...ask })).toBe("locked");
    await t.buy("pack-a1");
    expect(await t.myBooks.downloads(USER)).toEqual([{ courseId: "es-pl", levelId: "a1" }]);
  });
});
