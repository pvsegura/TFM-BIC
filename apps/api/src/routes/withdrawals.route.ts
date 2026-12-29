import { EmailDeliveryError, type ReceiveWithdrawalUseCase } from "@verbysia/application";
import type { AppEnv } from "@verbysia/config";
import { withdrawalRequestSchema, withdrawalResponseSchema } from "@verbysia/contracts";
import type { FastifyInstance } from "fastify";

import { createVerifyOriginHook } from "../hooks/verify-origin.js";
import { routeRateLimit } from "../security/rate-limits.js";
import { INVALID_REQUEST, noStore } from "./route-helpers.js";

/**
 * `POST /withdrawals` — the online withdrawal function (Consumer Rights Directive, art. 11a). No
 * session: a consumer must not need to sign in to withdraw. Rate limited hard, because each
 * statement emails the address it gives. The log says that one arrived, never whose.
 */
export function registerWithdrawalRoutes(
  app: FastifyInstance,
  deps: { receiveWithdrawal: ReceiveWithdrawalUseCase; env: AppEnv },
): void {
  app.post(
    "/withdrawals",
    {
      preHandler: [createVerifyOriginHook(deps.env.APP_BASE_URL)],
      bodyLimit: 2048,
      config: { rateLimit: routeRateLimit(deps.env, 5, "1 hour") },
    },
    async (request, reply) => {
      noStore(reply);
      const body = withdrawalRequestSchema.safeParse(request.body);
      if (!body.success) return reply.code(400).send(INVALID_REQUEST);
      try {
        const { receivedAt, acknowledged } = await deps.receiveWithdrawal.execute(body.data);
        request.log.info({ acknowledged }, "withdrawal.received");
        return reply
          .code(201)
          .send(
            withdrawalResponseSchema.parse({ receivedAt: receivedAt.toISOString(), acknowledged }),
          );
      } catch (error) {
        if (!(error instanceof EmailDeliveryError)) throw error;
        return reply.code(503).send({ error: "The statement could not be sent. Try again." });
      }
    },
  );
}
