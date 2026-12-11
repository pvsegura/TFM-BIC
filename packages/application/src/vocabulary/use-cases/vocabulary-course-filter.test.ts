import {
  createLanguageId,
  createVocabularyCategoryId,
  createVocabularyItemId,
  type ContentCatalog,
} from "@verbysia/domain";
import { makeVocabularyCategory, makeVocabularyItem } from "@verbysia/domain/testing";
import { describe, expect, it } from "vitest";

import { FakeContentRepository, makeSampleCatalog } from "../../content/test-support/fakes.js";
import { FakeUserVocabularyRepository, FakeVocabularyRepository } from "../test-support/fakes.js";
import { ListUserVocabularyUseCase } from "./list-user-vocabulary.use-case.js";
import { ListVocabularyCategoriesUseCase } from "./list-vocabulary-categories.use-case.js";
import { ListVocabularyUseCase } from "./list-vocabulary.use-case.js";

const USER = "user-1";
const T0 = new Date("2026-01-01T00:00:00.000Z");
const pl = createLanguageId("pl");
const en = createLanguageId("en");
const es = createLanguageId("es");

/** Polish taught in two courses: English (the default, first) and Spanish. */
function twoCourseCatalog(): ContentCatalog {
  const base = makeSampleCatalog();
  return {
    ...base,
    languages: base.languages.map((language) =>
      language.code === pl ? { ...language, courses: [en, es] } : language,
    ),
    vocabularyCategories: [
      makeVocabularyCategory({
        id: createVocabularyCategoryId("food"),
        languageId: pl,
        order: 10,
        instructionLanguage: en,
        title: "Food",
      }),
      makeVocabularyCategory({
        id: createVocabularyCategoryId("es-food"),
        languageId: pl,
        order: 20,
        instructionLanguage: es,
        title: "La comida",
      }),
    ],
    vocabulary: [
      makeVocabularyItem({
        id: createVocabularyItemId("pl-chleb"),
        languageId: pl,
        categoryId: createVocabularyCategoryId("food"),
        instructionLanguage: en,
        lemma: "chleb",
        translation: "bread",
      }),
      makeVocabularyItem({
        id: createVocabularyItemId("pl-es-chleb"),
        languageId: pl,
        categoryId: createVocabularyCategoryId("es-food"),
        instructionLanguage: es,
        lemma: "chleb",
        translation: "pan",
      }),
    ],
  };
}

function setup() {
  const catalog = twoCourseCatalog();
  const content = new FakeContentRepository(catalog);
  const vocabulary = new FakeVocabularyRepository(catalog.vocabularyCategories, catalog.vocabulary);
  const userVocabulary = new FakeUserVocabularyRepository();
  for (const id of ["pl-chleb", "pl-es-chleb"]) {
    userVocabulary.seed({
      userId: USER,
      vocabularyItemId: createVocabularyItemId(id),
      status: "saved",
      createdAt: T0,
      updatedAt: T0,
      learnedAt: null,
    });
  }
  return {
    categories: new ListVocabularyCategoriesUseCase(content, vocabulary, userVocabulary),
    browse: new ListVocabularyUseCase(content, vocabulary, userVocabulary),
    mine: new ListUserVocabularyUseCase(content, vocabulary, userVocabulary),
  };
}

describe("vocabulary of a language taught in several courses", () => {
  it("lists only the categories of the learner's course", async () => {
    const { categories } = setup();

    const spanish = await categories.execute({
      userId: USER,
      languageId: pl,
      instructionLanguage: "es",
    });
    const english = await categories.execute({
      userId: USER,
      languageId: pl,
      instructionLanguage: "en",
    });

    expect(spanish.categories.map((c) => c.title)).toEqual(["La comida"]);
    expect(spanish.progress.itemCount).toBe(1);
    expect(english.categories.map((c) => c.title)).toEqual(["Food"]);
  });

  it("falls back to the language's first course when the learner's language has none", async () => {
    const { categories } = setup();

    const result = await categories.execute({
      userId: USER,
      languageId: pl,
      instructionLanguage: "pl",
    });

    expect(result.categories.map((c) => c.title)).toEqual(["Food"]);
  });

  it("keeps listing every course when no course is asked for", async () => {
    const { categories } = setup();

    const result = await categories.execute({ userId: USER, languageId: pl });

    expect(result.categories.map((c) => c.title)).toEqual(["Food", "La comida"]);
  });

  it("browses only the entries of the learner's course", async () => {
    const { browse } = setup();

    const result = await browse.execute({
      userId: USER,
      languageId: pl,
      instructionLanguage: "es",
      limit: 50,
    });

    expect(result.items.map((entry) => entry.item.translation)).toEqual(["pan"]);
  });

  it("shows only the saved words of the learner's course in My Vocabulary", async () => {
    const { mine } = setup();

    const result = await mine.execute({
      userId: USER,
      languageId: pl,
      instructionLanguage: "en",
      limit: 50,
    });

    expect(result.items.map((entry) => entry.item.translation)).toEqual(["bread"]);
  });
});
