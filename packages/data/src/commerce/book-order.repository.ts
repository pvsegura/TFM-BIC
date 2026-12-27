import type { BookOrderRepository } from "@verbysia/application";
import type { BookOrder } from "@verbysia/domain";
import { and, desc, eq, inArray, lt, ne } from "drizzle-orm";

import type { CommerceDb } from "./db/client.js";
import { bookOrders } from "./db/schema.js";

function toOrder(row: typeof bookOrders.$inferSelect): BookOrder {
  const { name, street1, street2, city, postcode, country, phone, ...order } = row;
  return { ...order, address: { name, street1, street2, city, postcode, country, phone } };
}

/** Printed-book orders in Postgres. A status only ever moves through one conditional UPDATE. */
export function createBookOrderRepository(db: CommerceDb): BookOrderRepository {
  const one = async (where: ReturnType<typeof eq>) => {
    const [row] = await db.select().from(bookOrders).where(where);
    return row ? toOrder(row) : null;
  };
  return {
    create: async ({ userId, productId, address, createdAt }) => {
      const [row] = await db
        .insert(bookOrders)
        .values({
          userId,
          productId,
          ...address,
          status: "awaiting_payment",
          createdAt,
          updatedAt: createdAt,
        })
        .returning();
      if (!row) throw new Error("Book order insert returned no row.");
      return toOrder(row);
    },
    findById: (id) => one(eq(bookOrders.id, id)),
    findByPurchase: (id) => one(eq(bookOrders.purchaseId, id)),
    findByPrintJob: (id) => one(eq(bookOrders.printJobId, id)),
    listByUser: async (userId) =>
      (
        await db
          .select()
          .from(bookOrders)
          .where(and(eq(bookOrders.userId, userId), ne(bookOrders.status, "awaiting_payment")))
          .orderBy(desc(bookOrders.createdAt))
      ).map(toOrder),
    listRecent: async (limit) =>
      (
        await db
          .select()
          .from(bookOrders)
          .where(ne(bookOrders.status, "awaiting_payment"))
          .orderBy(desc(bookOrders.createdAt))
          .limit(limit)
      ).map(toOrder),
    change: async (id, from, changes, now) => {
      const [row] = await db
        .update(bookOrders)
        .set({ ...changes, updatedAt: now })
        .where(and(eq(bookOrders.id, id), inArray(bookOrders.status, [...from])))
        .returning();
      return row ? toOrder(row) : null;
    },
    deleteUnpaidBefore: async (before) => {
      await db
        .delete(bookOrders)
        .where(and(eq(bookOrders.status, "awaiting_payment"), lt(bookOrders.createdAt, before)));
    },
  };
}
