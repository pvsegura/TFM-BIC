import { createGrammarTopicId, createLanguageId, type GrammarTopic } from "@verbysia/domain";
import { describe, expect, it } from "vitest";

import { FakeContentRepository, makeSampleCatalog } from "../content/test-support/fakes.js";
import { ListGrammarTopicsUseCase, type GrammarReferenceRepository } from "./grammar-reference.js";

const pl = createLanguageId("pl");
const en = createLanguageId("en");
const es = createLanguageId("es");

function topic(
  id: string,
  order: number,
  instructionLanguage: typeof en,
  title: string,
): GrammarTopic {
  return {
    id: createGrammarTopicId(id),
    languageId: pl,
    status: "published",
    order,
    category: "verbs",
    title,
    description: "",
    instructionLanguage,
    sections: [],
  };
}

const topics = [
  topic("pl-ref-aspect", 10, en, "Verb aspect"),
  topic("pl-es-ref-aspect", 20, es, "El aspecto verbal"),
];

const repository: GrammarReferenceRepository = {
  listTopics: (languageId) => Promise.resolve(topics.filter((t) => t.languageId === languageId)),
  findTopic: (id) => Promise.resolve(topics.find((t) => t.id === id) ?? null),
};

function setup() {
  const base = makeSampleCatalog();
  const content = new FakeContentRepository({
    ...base,
    languages: base.languages.map((language) =>
      language.code === pl ? { ...language, courses: [en, es] } : language,
    ),
  });
  return new ListGrammarTopicsUseCase(repository, content);
}

describe("ListGrammarTopicsUseCase for a language taught in several courses", () => {
  it("lists only the topics explained in the learner's language", async () => {
    const list = setup();

    const spanish = await list.execute({ languageId: pl, instructionLanguage: "es" });
    const english = await list.execute({ languageId: pl, instructionLanguage: "en" });

    expect(spanish.map((t) => t.title)).toEqual(["El aspecto verbal"]);
    expect(english.map((t) => t.title)).toEqual(["Verb aspect"]);
  });

  it("falls back to the language's first course when the learner's language has none", async () => {
    const list = setup();

    const result = await list.execute({ languageId: pl, instructionLanguage: "pl" });

    expect(result.map((t) => t.title)).toEqual(["Verb aspect"]);
  });

  it("keeps listing every topic when no course is asked for", async () => {
    const list = setup();

    const result = await list.execute({ languageId: pl });

    expect(result.map((t) => t.title)).toEqual(["Verb aspect", "El aspecto verbal"]);
  });
});
