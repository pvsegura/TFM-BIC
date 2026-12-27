import type { BookOrderRepository } from "@verbysia/application";
import type { ShippingAddress } from "@verbysia/domain";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import type { PgliteTestDb } from "../db/test-support/pglite-test-db.js";
import { createVerbysiaTestDb } from "../memory/db/test-support/create-test-db.js";
import { createBookOrderRepository } from "./book-order.repository.js";
import type { CommerceDb } from "./db/client.js";
import { createPaymentLedger } from "./payment-ledger.repository.js";

const at = (day: number) => new Date(Date.UTC(2026, 11, day));
const ADDRESS: ShippingAddress = {
  name: "Anna Nowak",
  street1: "ul. Prosta 1/2",
  street2: null,
  city: "Warszawa",
  postcode: "00-001",
  country: "PL",
  phone: "+48 500 100 200",
};

let testDb: PgliteTestDb;
let orders: BookOrderRepository;
let userId: string;

beforeAll(async () => {
  testDb = await createVerbysiaTestDb();
  orders = createBookOrderRepository(testDb.as<CommerceDb>());
});
afterAll(async () => testDb.close());
beforeEach(async () => {
  await testDb.reset();
  userId = await testDb.seedUser("buyer@example.com");
});

const create = (day: number) =>
  orders.create({ userId, productId: "books-a1", address: ADDRESS, createdAt: at(day) });

describe("book orders", () => {
  it("keeps the address and lists only paid orders, newest first", async () => {
    const [first, second, unpaid] = [await create(1), await create(2), await create(3)];
    expect(await orders.findById(unpaid.id)).toMatchObject({
      status: "awaiting_payment",
      address: ADDRESS,
      purchaseId: null,
    });
    for (const { id } of [first, second])
      await orders.change(id, ["awaiting_payment"], { status: "paid" }, at(4));
    expect((await orders.listByUser(userId)).map((o) => o.id)).toEqual([second.id, first.id]);
    expect((await orders.listRecent(1)).map((o) => o.id)).toEqual([second.id]);
  });

  it("lets only one caller take an order to the printer", async () => {
    const { id } = await create(1);
    await orders.change(id, ["awaiting_payment"], { status: "paid" }, at(2));
    const taken = await Promise.all(
      [1, 2, 3].map(() => orders.change(id, ["paid"], { status: "sending" }, at(3))),
    );
    expect(taken.filter((order) => order !== null)).toHaveLength(1);
  });

  it("finds an order by its purchase and by its print job", async () => {
    const { id } = await create(1);
    const purchase = await createPaymentLedger(testDb.as<CommerceDb>()).createPaidPurchase({
      userId,
      productId: "books-a1",
      amountMinor: 16900,
      currency: "PLN",
      provider: "paypal",
      providerRef: "CAP1",
      createdAt: at(2),
      paidAt: at(2),
    });
    await orders.change(
      id,
      ["awaiting_payment"],
      { status: "ordered", purchaseId: purchase.id, printJobId: "42" },
      at(2),
    );
    expect((await orders.findByPurchase(purchase.id))?.id).toBe(id);
    expect((await orders.findByPrintJob("42"))?.id).toBe(id);
    expect(await orders.findByPrintJob("43")).toBeNull();
  });

  it("forgets old unpaid orders and nothing else", async () => {
    const [oldUnpaid, oldPaid, recent] = [await create(1), await create(1), await create(9)];
    await orders.change(oldPaid.id, ["awaiting_payment"], { status: "paid" }, at(2));
    await orders.deleteUnpaidBefore(at(5));
    expect(await orders.findById(oldUnpaid.id)).toBeNull();
    expect(await orders.findById(oldPaid.id)).not.toBeNull();
    expect(await orders.findById(recent.id)).not.toBeNull();
  });
});
