import { describe, expect, it } from "vitest";

import { verbTableFileSchema } from "./verbs.schema.js";

function table(overrides: Record<string, unknown> = {}) {
  return {
    schemaVersion: 1,
    id: "xx-verbs",
    languageId: "xx",
    status: "published",
    order: 10,
    instructionLanguage: "en",
    title: "Verbs",
    description: "Every form.",
    persons: ["I", "you"],
    tenses: [{ id: "present", name: "Present", translation: "now" }],
    forms: [{ id: "gerund", name: "Gerund", translation: "-ing" }],
    constructions: [{ id: "going-to", pattern: "go + inf", meaning: "future" }],
    verbs: [
      {
        id: "xx-do",
        infinitive: "do",
        translation: "to do",
        pronunciation: "[du]",
        forms: { gerund: ["doing", "[ˈduɪŋ]"] },
        tenses: { present: [["do", "[du]"], null] },
        constructions: { "going-to": ["go do", "[ɡoʊ du]"] },
      },
    ],
    ...overrides,
  };
}

describe("verbTableFileSchema", () => {
  it("accepts a table whose rows name declared tenses, forms and constructions", () => {
    expect(verbTableFileSchema.safeParse(table()).success).toBe(true);
  });

  it("refuses a tense the table does not declare", () => {
    const bad = table({
      verbs: [{ ...table().verbs[0], tenses: { past: [["did", "[dɪd]"], null] } }],
    });
    expect(verbTableFileSchema.safeParse(bad).success).toBe(false);
  });

  it("refuses a row without one slot per person", () => {
    const bad = table({ verbs: [{ ...table().verbs[0], tenses: { present: [["do", "[du]"]] } }] });
    expect(verbTableFileSchema.safeParse(bad).success).toBe(false);
  });

  it("refuses an undeclared construction, a duplicate verb and markup", () => {
    const verb = table().verbs[0]!;
    expect(
      verbTableFileSchema.safeParse(
        table({ verbs: [{ ...verb, constructions: { x: ["a", "b"] } }] }),
      ).success,
    ).toBe(false);
    expect(verbTableFileSchema.safeParse(table({ verbs: [verb, verb] })).success).toBe(false);
    expect(
      verbTableFileSchema.safeParse(table({ verbs: [{ ...verb, translation: "<b>do</b>" }] }))
        .success,
    ).toBe(false);
  });
});
