import type { AppEnv } from "@verbysia/config";
import {
  verbListQuerySchema,
  verbListResponseSchema,
  verbParamSchema,
  verbResponseSchema,
} from "@verbysia/contracts";
import { VerbNotFoundError, type Verb } from "@verbysia/domain";
import type { FastifyInstance } from "fastify";

import type { ContentUseCases } from "../composition/content-use-cases.js";
import { publicRateLimit } from "./public-rate-limit.js";
import { INVALID_REQUEST } from "./route-helpers.js";

const NOT_FOUND = { error: "Verb not found." } as const;

function summary(verb: Verb) {
  return {
    id: verb.id,
    infinitive: verb.infinitive,
    translation: verb.translation,
    pronunciation: verb.pronunciation,
  };
}

/**
 * Verb tables — public and read-only, like the grammar reference: conjugation tables are not
 * personal data and no progress is kept, so no session is needed. The list carries one row per
 * verb (small); a verb's forms come from its own request, when the learner opens it. Responses go
 * through allowlisting schemas (no status, no order).
 */
export function registerVerbRoutes(
  app: FastifyInstance,
  deps: { useCases: ContentUseCases; env: AppEnv },
): void {
  const { listVerbTables: list, getVerb: get } = deps.useCases;
  const config = { rateLimit: publicRateLimit(deps.env) };

  app.get("/verbs", { config }, async (request, reply) => {
    const query = verbListQuerySchema.safeParse(request.query);
    if (!query.success) {
      return reply.code(400).send(INVALID_REQUEST);
    }
    const tables = await list.execute({
      languageId: query.data.language,
      instructionLanguage: query.data.instruction,
    });
    return verbListResponseSchema.parse({
      tables: tables.map((table) => ({
        id: table.id,
        title: table.title,
        description: table.description,
        verbs: table.verbs.map(summary),
      })),
    });
  });

  app.get("/verbs/:verbId", { config }, async (request, reply) => {
    const params = verbParamSchema.safeParse(request.params);
    if (!params.success) {
      return reply.code(404).send(NOT_FOUND);
    }
    try {
      const { table, verb } = await get.execute({ verbId: params.data.verbId });
      return verbResponseSchema.parse({
        ...summary(verb),
        tableId: table.id,
        forms: table.forms.flatMap((label) => {
          const form = verb.forms[label.id];
          return form
            ? [
                {
                  name: label.name,
                  translation: label.translation,
                  gloss: verb.glosses?.forms[label.id] ?? null,
                  text: form[0],
                  pronunciation: form[1],
                },
              ]
            : [];
        }),
        tenses: table.tenses.flatMap((label) => {
          const row = verb.tenses[label.id];
          if (!row) return [];
          return [
            {
              id: label.id,
              name: label.name,
              translation: label.translation,
              rows: row.map((form, index) => ({
                person: table.persons[index] ?? "",
                text: form?.[0] ?? null,
                pronunciation: form?.[1] ?? null,
                gloss: verb.glosses?.tenses[label.id]?.[index] ?? null,
              })),
            },
          ];
        }),
        constructions: table.constructions.flatMap((label) => {
          const form = verb.constructions?.[label.id];
          return form
            ? [
                {
                  pattern: label.pattern,
                  meaning: label.meaning,
                  text: form[0],
                  pronunciation: form[1],
                },
              ]
            : [];
        }),
      });
    } catch (error) {
      if (error instanceof VerbNotFoundError) {
        return reply.code(404).send(NOT_FOUND);
      }
      throw error;
    }
  });
}
