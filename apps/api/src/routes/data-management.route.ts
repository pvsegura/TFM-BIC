import { SubscriptionCancellationError, type ResolveSessionUseCase } from "@verbysia/application";
import type { AppEnv } from "@verbysia/config";
import {
  deleteAccountRequestSchema,
  personalDataExportQuerySchema,
  personalDataExportSchema,
} from "@verbysia/contracts";
import { AccountDeletionRefusedError, personalDataExportFileName } from "@verbysia/domain";
import type { FastifyInstance } from "fastify";

import type { PrivacyUseCases } from "../composition/privacy-use-cases.js";
import { SESSION_COOKIE_NAME } from "../constants/session-cookie.js";
import { createAuthenticateHook } from "../hooks/authenticate.js";
import { createVerifyOriginHook } from "../hooks/verify-origin.js";
import { perUserRateLimit, routeRateLimit } from "../security/rate-limits.js";

const INVALID_BODY = { error: "Invalid request body." } as const;
const INVALID_QUERY = { error: "Invalid query." } as const;
const ACCOUNT_NOT_FOUND = { error: "Account not found." } as const;
const SUBSCRIPTION_NOT_CANCELLED = {
  error: "The subscription could not be cancelled, so the account was not deleted.",
} as const;
/** The deletion body is a password and a boolean. */
const BODY_LIMIT_BYTES = 1024;
/**
 * Privacy & Data Management (M15, ADR-026) — self-service access/portability and erasure for the
 * session user only. There is no `:userId` anywhere: the account is always `request.currentUser`.
 * Not under `/privacy`, which is the public privacy-notice page (no page-vs-API path clash).
 *
 * - `GET /data-management/export` — the personal-data export (JSON attachment, version 1).
 *   5 an hour: a person has no reason to download their data more often, and each export reads
 *   every store.
 * - `POST /data-management/account-deletion` — `{ password, confirm: true }`; immediate,
 *   irreversible erasure; clears the session cookie. `409` when a paid subscription could not be
 *   cancelled: nothing was erased. 5 an hour: it checks a password, so it is
 *   rate limited like the other password-checking routes.
 *
 * Both responses are `private, no-store`. Logs carry the event and the user id only — never the
 * export contents, the password or the cookie.
 */
export function registerDataManagementRoutes(
  app: FastifyInstance,
  deps: { useCases: PrivacyUseCases; resolveSession: ResolveSessionUseCase; env: AppEnv },
): void {
  const { useCases, env } = deps;
  const verifyOrigin = createVerifyOriginHook(env.APP_BASE_URL);
  const authenticate = createAuthenticateHook(deps.resolveSession);
  // Per user as well as per address (M16, S-03): a stolen session cannot spread password guesses
  // (deletion) or exports over many addresses.
  const exportUserLimit = perUserRateLimit(app, env, "data-export", {
    max: 5,
    timeWindow: "1 hour",
  });
  const deletionUserLimit = perUserRateLimit(app, env, "account-deletion", {
    max: 5,
    timeWindow: "1 hour",
  });

  // Per client address; relaxed only for E2E runs (security/rate-limits.ts).
  function rateLimit(max: number, timeWindow: string) {
    return routeRateLimit(env, max, timeWindow);
  }

  app.get(
    "/data-management/export",
    { preHandler: [authenticate, exportUserLimit], config: { rateLimit: rateLimit(5, "1 hour") } },
    async (request, reply) => {
      reply.header("cache-control", "private, no-store");
      if (!personalDataExportQuerySchema.safeParse(request.query).success) {
        return reply.code(400).send(INVALID_QUERY);
      }
      const user = request.currentUser!;
      const document = await useCases.exportPersonalData.execute({ userId: user.id });
      if (document === null) {
        return reply.code(404).send(ACCOUNT_NOT_FOUND);
      }
      const body = personalDataExportSchema.parse(document);
      request.log.info({ userId: user.id }, "privacy.data_export_generated");
      return reply
        .header("x-content-type-options", "nosniff")
        .header(
          "content-disposition",
          `attachment; filename="${personalDataExportFileName(new Date(body.generatedAt))}"`,
        )
        .type("application/json; charset=utf-8")
        .send(JSON.stringify(body, null, 2));
    },
  );

  app.post(
    "/data-management/account-deletion",
    {
      preHandler: [verifyOrigin, authenticate, deletionUserLimit],
      bodyLimit: BODY_LIMIT_BYTES,
      config: { rateLimit: rateLimit(5, "1 hour") },
    },
    async (request, reply) => {
      reply.header("cache-control", "private, no-store");
      const parsed = deleteAccountRequestSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send(INVALID_BODY);
      }
      const user = request.currentUser!;
      try {
        const result = await useCases.deleteAccount.execute({
          userId: user.id,
          password: parsed.data.password,
        });
        request.log.info({ userId: user.id, deleted: result.deleted }, "privacy.account_deleted");
      } catch (error) {
        if (error instanceof AccountDeletionRefusedError) {
          request.log.info({ userId: user.id }, "privacy.account_deletion_refused");
          return reply.code(403).send({ error: error.message });
        }
        if (error instanceof SubscriptionCancellationError) {
          request.log.error({ err: error, userId: user.id }, "privacy.subscription_not_cancelled");
          return reply.code(409).send(SUBSCRIPTION_NOT_CANCELLED);
        }
        throw error;
      }
      reply.clearCookie(SESSION_COOKIE_NAME, { path: "/" });
      return reply.code(204).send();
    },
  );
}
