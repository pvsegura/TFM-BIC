import { loadEnv } from "@verbysia/config";
import type { VerbListResponse, VerbResponse } from "@verbysia/contracts";
import { CatalogVerbRepository } from "@verbysia/data";
import {
  createLanguageId,
  createVerbId,
  createVerbTableId,
  type VerbTable,
} from "@verbysia/domain";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";

import { buildServer } from "../server.js";
import { buildTestDeps } from "../test-support/build-test-deps.js";

let app: FastifyInstance | undefined;

afterEach(async () => {
  await app?.close();
  app = undefined;
});

const TABLE: VerbTable = {
  id: createVerbTableId("pl-verbs"),
  languageId: createLanguageId("pl"),
  status: "published",
  order: 10,
  instructionLanguage: createLanguageId("en"),
  title: "Verbs",
  description: "Every form.",
  persons: ["ja", "ty"],
  tenses: [
    { id: "present", name: "Czas teraźniejszy", translation: "present" },
    { id: "imperative", name: "Tryb rozkazujący", translation: "imperative" },
  ],
  forms: [{ id: "participle", name: "Imiesłów", translation: "participle" }],
  constructions: [{ id: "want", pattern: "chcieć + bezokolicznik", meaning: "to want to" }],
  verbs: [
    {
      id: createVerbId("pl-robic"),
      infinitive: "robić",
      translation: "to do",
      pronunciation: "[ˈrɔbit͡ɕ]",
      forms: { participle: ["robiący", "[rɔˈbjɔnt͡sɨ]"] },
      tenses: {
        present: [
          ["robię", "[ˈrɔbjɛ]"],
          ["robisz", "[ˈrɔbiʂ]"],
        ],
        imperative: [null, ["rób", "[rup]"]],
      },
      constructions: { want: ["chcę robić", "[xt͡sɛ ˈrɔbit͡ɕ]"] },
    },
  ],
};

function build(tables: VerbTable[] = [TABLE]) {
  const testDeps = buildTestDeps();
  testDeps.contentDeps.verbRepository = new CatalogVerbRepository(tables);
  app = buildServer(
    loadEnv({ NODE_ENV: "test", AUTH_SESSION_SECRET: "test-secret-value" }),
    testDeps.appDeps,
  );
  return app;
}

describe("GET /verbs", () => {
  it("is public and lists one summary row per verb, without the forms", async () => {
    const response = await build().inject({ method: "GET", url: "/verbs?language=pl" });

    expect(response.statusCode).toBe(200);
    expect(response.headers["set-cookie"]).toBeUndefined();
    expect(response.json<VerbListResponse>()).toEqual({
      tables: [
        {
          id: "pl-verbs",
          title: "Verbs",
          description: "Every form.",
          verbs: [
            {
              id: "pl-robic",
              infinitive: "robić",
              translation: "to do",
              pronunciation: "[ˈrɔbit͡ɕ]",
            },
          ],
        },
      ],
    });
  });

  it("leaves draft tables out and refuses a malformed query", async () => {
    const server = build([{ ...TABLE, status: "draft" }]);
    const empty = await server.inject({ method: "GET", url: "/verbs?language=pl" });
    expect(empty.json<VerbListResponse>().tables).toEqual([]);

    const bad = await server.inject({ method: "GET", url: "/verbs" });
    expect(bad.statusCode).toBe(400);
  });
});

describe("GET /verbs/:verbId", () => {
  it("returns every tense row labelled with its person, the forms and the constructions", async () => {
    const response = await build().inject({ method: "GET", url: "/verbs/pl-robic" });

    expect(response.statusCode).toBe(200);
    const body = response.json<VerbResponse>();
    expect(body.tableId).toBe("pl-verbs");
    expect(body.tenses[0]).toEqual({
      id: "present",
      name: "Czas teraźniejszy",
      translation: "present",
      rows: [
        { person: "ja", text: "robię", pronunciation: "[ˈrɔbjɛ]", gloss: null },
        { person: "ty", text: "robisz", pronunciation: "[ˈrɔbiʂ]", gloss: null },
      ],
    });
    expect(body.tenses[1]?.rows[0]).toEqual({
      person: "ja",
      text: null,
      pronunciation: null,
      gloss: null,
    });
    expect(body.forms).toEqual([
      {
        name: "Imiesłów",
        translation: "participle",
        gloss: null,
        text: "robiący",
        pronunciation: "[rɔˈbjɔnt͡sɨ]",
      },
    ]);
    expect(body.constructions).toEqual([
      {
        pattern: "chcieć + bezokolicznik",
        meaning: "to want to",
        text: "chcę robić",
        pronunciation: "[xt͡sɛ ˈrɔbit͡ɕ]",
      },
    ]);
  });

  it("answers 404 for an unknown, malformed or unpublished verb", async () => {
    const server = build([{ ...TABLE, status: "draft" }]);
    for (const url of ["/verbs/pl-robic", "/verbs/pl-nope", "/verbs/NOT_AN_ID"]) {
      const response = await server.inject({ method: "GET", url });
      expect(response.statusCode, url).toBe(404);
    }
  });
});
