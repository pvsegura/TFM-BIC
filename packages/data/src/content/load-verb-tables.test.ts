import { createLanguageId, createVerbId } from "@verbysia/domain";
import { afterEach, describe, expect, it } from "vitest";

import { DEFAULT_CONTENT_ROOT } from "./content-root.js";
import { loadContentCatalog } from "./load-content-catalog.js";
import { CatalogVerbRepository, loadVerbTables } from "./load-verb-tables.js";
import {
  makeContentRoot,
  validTree,
  type ContentRootHandle,
} from "./test-support/content-fixtures.js";

let handle: ContentRootHandle | undefined;

afterEach(async () => {
  await handle?.cleanup();
  handle = undefined;
});

function tableFile(id: string, languageId: string, verbIds: string[]) {
  return {
    schemaVersion: 1,
    id,
    languageId,
    status: "published",
    order: 10,
    instructionLanguage: "en",
    title: "Verbs",
    description: "Every form.",
    persons: ["I", "you"],
    tenses: [{ id: "present", name: "Present", translation: "now" }],
    forms: [],
    constructions: [],
    verbs: verbIds.map((verbId) => ({
      id: verbId,
      infinitive: "do",
      translation: "to do",
      pronunciation: "[du]",
      forms: {},
      tenses: {
        present: [
          ["do", "[du]"],
          ["do", "[du]"],
        ],
      },
    })),
  };
}

async function load(files: Record<string, unknown>) {
  handle = await makeContentRoot({ ...validTree("xx"), ...files });
  const catalog = await loadContentCatalog(handle.root);
  if (!catalog.ok) throw new Error("fixture catalog is invalid");
  return loadVerbTables(handle.root, catalog.catalog);
}

describe("loadVerbTables", () => {
  it("reads a language's tables and finds a verb by id", async () => {
    const result = await load({
      "languages/xx/verbs/xx-verbs.json": tableFile("xx-verbs", "xx", ["xx-do", "xx-make"]),
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const repository = new CatalogVerbRepository(result.tables);
    expect((await repository.listTables(createLanguageId("xx"))).map((t) => t.id)).toEqual([
      "xx-verbs",
    ]);
    expect((await repository.findVerb(createVerbId("xx-make")))?.table.id).toBe("xx-verbs");
    expect(await repository.findVerb(createVerbId("xx-nope"))).toBeNull();
  });

  it("reports a misnamed file, a foreign prefix and a verb listed in two tables", async () => {
    const result = await load({
      "languages/xx/verbs/wrong-name.json": tableFile("xx-verbs", "xx", ["xx-do"]),
      "languages/xx/verbs/xx-more.json": tableFile("xx-more", "xx", ["xx-do", "yy-go"]),
    });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    const messages = result.issues.map((issue) => issue.message).join("\n");
    expect(messages).toContain('File must be named "xx-verbs.json"');
    expect(messages).toContain('verb id "yy-go" must start with "xx-"');
    expect(messages).toContain('Duplicate verb id "xx-do"');
  });
});

describe("the shipped verb tables", () => {
  it("are valid: 100 irregular and 300 regular verbs per course, every form with its pronunciation", async () => {
    const catalog = await loadContentCatalog(DEFAULT_CONTENT_ROOT);
    if (!catalog.ok) throw new Error("shipped catalog is invalid");
    const result = await loadVerbTables(DEFAULT_CONTENT_ROOT, catalog.catalog);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const counts = Object.fromEntries(result.tables.map((t) => [t.id, t.verbs.length]));
    expect(counts).toEqual({
      "es-verbs-irregular": 100,
      "es-verbs-regular": 300,
      "pl-verbs-irregular": 100,
      "pl-verbs-regular": 300,
    });
    const pronunciations = result.tables.flatMap((table) =>
      table.verbs.flatMap((verb) =>
        Object.values(verb.tenses).flatMap((row) => row.flatMap((form) => (form ? [form[1]] : []))),
      ),
    );
    expect(pronunciations.length).toBeGreaterThan(20_000);
    expect(pronunciations.every((p) => /^\[.+\]$/.test(p))).toBe(true);
  });
});
