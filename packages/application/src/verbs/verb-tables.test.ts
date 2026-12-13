import {
  VerbNotFoundError,
  createLanguageId,
  createVerbId,
  createVerbTableId,
  type VerbTable,
} from "@verbysia/domain";
import { describe, expect, it } from "vitest";

import { GetVerbUseCase, ListVerbTablesUseCase, type VerbTableRepository } from "./verb-tables.js";

const xx = createLanguageId("xx");
const en = createLanguageId("en");
const es = createLanguageId("es");

function table(id: string, order: number, overrides: Partial<VerbTable> = {}): VerbTable {
  return {
    id: createVerbTableId(id),
    languageId: xx,
    status: "published",
    order,
    instructionLanguage: en,
    title: id,
    description: "",
    persons: ["I"],
    tenses: [],
    forms: [],
    constructions: [],
    verbs: [
      {
        id: createVerbId(`${id}-verb`),
        infinitive: "do",
        translation: "to do",
        pronunciation: "[du]",
        forms: {},
        tenses: {},
      },
    ],
    ...overrides,
  };
}

const tables = [
  table("xx-regular", 20),
  table("xx-irregular", 10),
  table("xx-draft", 5, { status: "draft" }),
  table("xx-for-es", 1, { instructionLanguage: es }),
];

const repository: VerbTableRepository = {
  listTables: (languageId) => Promise.resolve(tables.filter((t) => t.languageId === languageId)),
  findVerb: (verbId) => {
    for (const t of tables) {
      const verb = t.verbs.find((v) => v.id === verbId);
      if (verb) return Promise.resolve({ table: t, verb });
    }
    return Promise.resolve(null);
  },
};

const languages = {
  findLanguage: () => Promise.resolve({ courses: [en, es] }),
};

describe("ListVerbTablesUseCase", () => {
  it("lists published tables in order, leaving drafts out", async () => {
    const list = await new ListVerbTablesUseCase(repository).execute({ languageId: xx });

    expect(list.map((t) => t.id)).toEqual(["xx-for-es", "xx-irregular", "xx-regular"]);
  });

  it("keeps only the learner's course when the language is taught in several", async () => {
    const list = new ListVerbTablesUseCase(repository, languages);

    const english = await list.execute({ languageId: xx, instructionLanguage: "en" });
    const spanish = await list.execute({ languageId: xx, instructionLanguage: "es" });

    expect(english.map((t) => t.id)).toEqual(["xx-irregular", "xx-regular"]);
    expect(spanish.map((t) => t.id)).toEqual(["xx-for-es"]);
  });

  it("has nothing for an unknown language", async () => {
    const list = await new ListVerbTablesUseCase(repository).execute({
      languageId: createLanguageId("zz"),
    });
    expect(list).toEqual([]);
  });
});

describe("GetVerbUseCase", () => {
  it("returns a published verb with its table", async () => {
    const found = await new GetVerbUseCase(repository).execute({
      verbId: createVerbId("xx-irregular-verb"),
    });
    expect(found.table.id).toBe("xx-irregular");
    expect(found.verb.infinitive).toBe("do");
  });

  it("treats a verb of a draft table, or an unknown verb, as not found", async () => {
    const get = new GetVerbUseCase(repository);
    await expect(get.execute({ verbId: createVerbId("xx-draft-verb") })).rejects.toBeInstanceOf(
      VerbNotFoundError,
    );
    await expect(get.execute({ verbId: createVerbId("xx-nope") })).rejects.toBeInstanceOf(
      VerbNotFoundError,
    );
  });
});
