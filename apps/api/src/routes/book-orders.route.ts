import {
  AlreadyOwnedError,
  BookOrderStateError,
  BooksUnavailableError,
  CommerceNotFoundError,
  InvalidCommerceInputError,
  InvalidWebhookError,
  PaymentsDisabledError,
  type ResolveSessionUseCase,
} from "@verbysia/application";
import type { AppEnv } from "@verbysia/config";
import {
  adminBookOrderSchema,
  adminBookOrdersResponseSchema,
  bookDownloadRequestSchema,
  bookOrderIdParamSchema,
  bookOrderRequestSchema,
  CURRENT_TERMS_VERSION,
  myBooksResponseSchema,
} from "@verbysia/contracts";
import type { BookOrder } from "@verbysia/domain";
import type { FastifyInstance } from "fastify";

import type { CommerceUseCases } from "../composition/verbysia-dependencies.js";
import { createAuthenticateHook } from "../hooks/authenticate.js";
import { createRequireRoleHook } from "../hooks/require-role.js";
import { createVerifyOriginHook } from "../hooks/verify-origin.js";
import { routeRateLimit } from "../security/rate-limits.js";
import type { MappedCatalogError } from "./catalog-error.mapper.js";
import { INVALID_REQUEST, privateResponse, sessionUserId } from "./route-helpers.js";

const WEBHOOK_BODY_LIMIT_BYTES = 512 * 1024;
const LULU_WEBHOOK = "/webhooks/lulu";

function mapBookError(error: unknown): MappedCatalogError {
  if (error instanceof BooksUnavailableError || error instanceof PaymentsDisabledError)
    return { statusCode: 503, body: { error: "Books are not available yet." } };
  if (error instanceof AlreadyOwnedError)
    return { statusCode: 409, body: { error: "Already owned." } };
  if (error instanceof BookOrderStateError)
    return { statusCode: 409, body: { error: "This order cannot be sent to the printer now." } };
  if (error instanceof CommerceNotFoundError)
    return { statusCode: 404, body: { error: "Not found." } };
  if (error instanceof InvalidCommerceInputError) return { statusCode: 400, body: INVALID_REQUEST };
  throw error;
}

const isoDates = (order: BookOrder) => ({
  ...order,
  createdAt: order.createdAt.toISOString(),
  updatedAt: order.updatedAt.toISOString(),
});
const adminView = (order: BookOrder) => adminBookOrderSchema.parse(isoDates(order));

/**
 * Printed books (Lulu prints and posts them):
 * - `POST /book-orders` — session + same origin; saves the address, returns the payment page's URL.
 * - `GET /me/books`, `POST /me/books/download` — own orders, and a short-lived link to a book's PDF.
 * - `/admin/book-orders…` — ADMIN: the orders, sending one to the printer again, reading its state,
 *   and asking the printer to notify this server.
 * - `POST /webhooks/lulu` — no session; the signature is verified, and the state is then read from
 *   the printer itself, never from the notification.
 */
export function registerBookOrderRoutes(
  app: FastifyInstance,
  deps: { useCases: CommerceUseCases; resolveSession: ResolveSessionUseCase; env: AppEnv },
): void {
  const { useCases, resolveSession, env } = deps;
  const authenticate = createAuthenticateHook(resolveSession);
  const verifyOrigin = createVerifyOriginHook(env.APP_BASE_URL);
  const requireAdmin = createRequireRoleHook(["ADMIN"]);
  const readLimit = { config: { rateLimit: routeRateLimit(env, 60, "1 minute") } };
  const writeLimit = {
    config: { rateLimit: routeRateLimit(env, 20, "1 minute") },
    bodyLimit: 4096,
  };
  const write = { ...writeLimit, preHandler: [verifyOrigin, authenticate] };
  const adminWrite = { ...writeLimit, preHandler: [verifyOrigin, authenticate, requireAdmin] };

  app.post("/book-orders", write, async (request, reply) => {
    const body = bookOrderRequestSchema.safeParse(request.body);
    if (!body.success) return reply.code(400).send(INVALID_REQUEST);
    const { productId, method, address, startDeliveryNow } = body.data;
    return privateResponse(reply, mapBookError, async () =>
      useCases.startBookOrder.execute({
        userId: sessionUserId(request),
        email: request.currentUser?.email ?? "",
        productId,
        termsVersion: CURRENT_TERMS_VERSION,
        startDeliveryNow,
        address,
        method,
      }),
    );
  });

  app.get("/me/books", { ...readLimit, preHandler: [authenticate] }, async (request, reply) =>
    privateResponse(reply, mapBookError, async () => {
      const userId = sessionUserId(request);
      const [orders, downloads] = await Promise.all([
        useCases.myBooks.listOrders(userId),
        useCases.myBooks.downloads(userId),
      ]);
      return myBooksResponseSchema.parse({
        orders: orders.map(({ order, productName }) => ({ ...isoDates(order), productName })),
        downloads,
      });
    }),
  );

  app.post("/me/books/download", write, async (request, reply) => {
    const body = bookDownloadRequestSchema.safeParse(request.body);
    if (!body.success) return reply.code(400).send(INVALID_REQUEST);
    return privateResponse(reply, mapBookError, async () => {
      const result = await useCases.myBooks.downloadUrl({
        userId: sessionUserId(request),
        ...body.data,
      });
      return result === "locked" ? reply.code(403).send({ error: "Locked." }) : result;
    });
  });

  app.get(
    "/admin/book-orders",
    { ...readLimit, preHandler: [authenticate, requireAdmin] },
    async (_request, reply) =>
      privateResponse(reply, mapBookError, async () =>
        adminBookOrdersResponseSchema.parse({
          printingEnabled: useCases.printingEnabled,
          orders: (await useCases.books.list(100)).map(isoDates),
        }),
      ),
  );

  app.post("/admin/book-orders/:orderId/print", adminWrite, async (request, reply) => {
    const params = bookOrderIdParamSchema.safeParse(request.params);
    if (!params.success) return reply.code(400).send(INVALID_REQUEST);
    return privateResponse(reply, mapBookError, async () =>
      adminView(await useCases.books.retry(sessionUserId(request), params.data.orderId)),
    );
  });

  app.post("/admin/book-orders/:orderId/check", adminWrite, async (request, reply) => {
    const params = bookOrderIdParamSchema.safeParse(request.params);
    if (!params.success) return reply.code(400).send(INVALID_REQUEST);
    return privateResponse(reply, mapBookError, async () =>
      adminView(await useCases.books.check(params.data.orderId)),
    );
  });

  app.post("/admin/book-orders/connect-printer", adminWrite, async (request, reply) =>
    privateResponse(reply, mapBookError, async () => {
      // The configured address, never the request's Host header.
      await useCases.books.subscribe(
        sessionUserId(request),
        `${env.APP_BASE_URL.replace(/\/$/, "")}${LULU_WEBHOOK}`,
      );
      return { connected: true };
    }),
  );

  // The signature covers the exact bytes, so this scope keeps the body as a raw buffer.
  void app.register((scope, _options, pluginDone) => {
    scope.addContentTypeParser(
      "application/json",
      { parseAs: "buffer" },
      (_request, body, done) => {
        done(null, body);
      },
    );
    scope.post(
      LULU_WEBHOOK,
      {
        config: { rateLimit: routeRateLimit(env, 300, "1 minute") },
        bodyLimit: WEBHOOK_BODY_LIMIT_BYTES,
      },
      async (request, reply) => {
        if (!Buffer.isBuffer(request.body)) return reply.code(400).send(INVALID_REQUEST);
        try {
          const result = await useCases.books.handleWebhook(request.body, request.headers);
          request.log.info({ handled: result.handled }, "Printer webhook");
          return reply.code(200).send({ received: true });
        } catch (error) {
          if (error instanceof InvalidWebhookError) return reply.code(400).send(INVALID_REQUEST);
          if (error instanceof BooksUnavailableError)
            return reply.code(404).send({ error: "Not found." });
          throw error;
        }
      },
    );
    pluginDone();
  });
}
