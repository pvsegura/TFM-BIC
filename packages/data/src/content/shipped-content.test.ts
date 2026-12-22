import {
  GetContentUseCase,
  ListContentUseCase,
  ListLanguageLevelsUseCase,
  ListLanguagesUseCase,
} from "@verbysia/application";
import {
  CEFR_LEVELS,
  type ContentCatalog,
  createLanguageId,
  createLevelId,
  isPublished,
  sortContentItems,
  validateContentCatalog,
} from "@verbysia/domain";
import { beforeAll, describe, expect, it } from "vitest";

import { DEFAULT_CONTENT_ROOT } from "./content-root.js";
import { FileSystemContentRepository } from "./file-system-content-repository.js";
import { loadContentCatalog } from "./load-content-catalog.js";

/**
 * The shipped content, tested as data. These run over the real `content/`
 * folder, so a malformed or inconsistent edit to any content file fails CI
 * here (and in `pnpm content:validate`) before it can reach a student.
 */
const PL = createLanguageId("pl");
const ES = createLanguageId("es");
const A1 = createLevelId("a1");
/** The two courses: Spanish explained in Polish, Polish explained in Spanish (docs/product/verbysia/PLAN-DOS-CURSOS.md). */
const INSTRUCTION_LANGUAGES: Record<string, string[]> = {
  pl: ["es"],
  es: ["pl"],
};

let catalog: ContentCatalog;

beforeAll(async () => {
  const result = await loadContentCatalog(DEFAULT_CONTENT_ROOT);
  if (!result.ok) {
    throw new Error(result.issues.map((i) => `${i.location}: ${i.message}`).join("\n"));
  }
  catalog = result.catalog;
});

describe("the shipped content catalog", () => {
  it("loads and validates without any issue", () => {
    expect(validateContentCatalog(catalog)).toEqual([]);
  });

  it("registers Polish (the course for Spanish speakers) with valid metadata", () => {
    const polish = catalog.languages.find((l) => l.code === PL);

    expect(polish).toEqual({
      code: "pl",
      name: "Polish",
      nativeName: "polski",
      locale: "pl-PL",
      direction: "ltr",
      isActive: true,
    });
  });

  it("registers Spanish as the active course: A1 and A2 available, B1-C2 planned", () => {
    expect(catalog.languages.find((l) => l.code === ES)).toEqual({
      code: "es",
      name: "Spanish",
      nativeName: "español",
      locale: "es-ES",
      direction: "ltr",
      isActive: true,
    });
    const status = Object.fromEntries(
      catalog.languageLevels.filter((l) => l.languageId === ES).map((l) => [l.levelId, l.status]),
    );
    expect(status).toEqual({
      a1: "available",
      a2: "available",
      b1: "planned",
      b2: "planned",
      c1: "planned",
      c2: "planned",
    });
  });

  it("declares Polish A1-B2 available and C1-C2 planned, and backs each available level with published content", () => {
    const status = Object.fromEntries(
      catalog.languageLevels.filter((l) => l.languageId === PL).map((l) => [l.levelId, l.status]),
    );

    expect(Object.keys(status).sort()).toEqual(CEFR_LEVELS.map((l) => l.id));
    for (const level of CEFR_LEVELS) {
      const available = ["a1", "a2", "b1", "b2"].includes(level.id);
      expect(status[level.id], level.id).toBe(available ? "available" : "planned");
      if (!available) continue;
      const items = catalog.content.filter(
        (c) => c.languageId === PL && c.levelId === level.id && isPublished(c),
      );
      expect(items.length, level.id).toBeGreaterThanOrEqual(4);
      expect(
        items.some((c) => c.type === "lesson"),
        level.id,
      ).toBe(true);
    }
  });

  it("gives every content item a unique, language-namespaced id", () => {
    const ids = catalog.content.map((c) => c.id);

    expect(new Set(ids).size).toBe(ids.length);
    for (const item of catalog.content) {
      expect(item.id.startsWith(`${item.languageId}-`), item.id).toBe(true);
    }
  });

  it("references only a declared language and level from every item", () => {
    const declared = new Set(catalog.languageLevels.map((l) => `${l.languageId}/${l.levelId}`));

    for (const item of catalog.content) {
      expect(declared.has(`${item.languageId}/${item.levelId}`)).toBe(true);
    }
  });

  it("holds Polish A1 content: several lessons with explanations, examples and dialogues", () => {
    const a1 = catalog.content.filter((c) => c.languageId === PL && c.levelId === A1);

    expect(a1.length).toBeGreaterThanOrEqual(4);
    expect(a1.some((c) => c.type === "lesson")).toBe(true);
    const blockTypes = new Set<string>(a1.flatMap((c) => c.blocks.map((b) => b.type)));
    for (const kind of ["explanation", "example", "dialogue"])
      expect(blockTypes.has(kind)).toBe(true);
  });

  it("has explicit, unique, ascending order for Polish A1", () => {
    const a1 = catalog.content.filter((c) => c.languageId === PL && c.levelId === A1);
    const orders = a1.map((c) => c.order);

    expect(new Set(orders).size).toBe(orders.length);
    expect(sortContentItems(a1).map((c) => c.order)).toEqual([...orders].sort((a, b) => a - b));
  });

  it("gives every item the required text: title, description and at least one block", () => {
    for (const item of catalog.content) {
      expect(item.title.length).toBeGreaterThan(0);
      expect(item.description.length).toBeGreaterThan(0);
      expect(item.blocks.length).toBeGreaterThan(0);
      expect(INSTRUCTION_LANGUAGES[item.languageId], item.id).toContain(item.instructionLanguage);
    }
  });

  it("marks the seed content honestly: nothing claims to be a complete A1 course", () => {
    const text = JSON.stringify(catalog.content).toLowerCase();

    expect(text).not.toMatch(/complete a1|full a1|entire a1|cefr[- ]certified/);
  });
});

describe("the shipped content through the real use cases", () => {
  let repository: FileSystemContentRepository;

  beforeAll(async () => {
    repository = await FileSystemContentRepository.load(DEFAULT_CONTENT_ROOT);
  });

  it("offers exactly the two courses' languages, Spanish and Polish", async () => {
    const languages = await new ListLanguagesUseCase(repository).execute();

    expect(languages.map((l) => l.code).sort()).toEqual(["es", "pl"]);
  });

  it("offers Spanish A1 and A2 as selectable and B1-C2 as planned", async () => {
    const { levels } = await new ListLanguageLevelsUseCase(repository).execute({ languageId: ES });

    expect(levels.filter((l) => l.status === "available").map((l) => l.id)).toEqual(["a1", "a2"]);
    expect(levels.filter((l) => l.status === "planned").map((l) => l.id)).toEqual([
      "b1",
      "b2",
      "c1",
      "c2",
    ]);
  });

  it("lists published Spanish A1 content (the 7-day challenge) in order, and every item can be read in full", async () => {
    const items = await new ListContentUseCase(repository).execute({ languageId: ES, levelId: A1 });
    expect(items.length).toBeGreaterThanOrEqual(7);
    expect(items.map((i) => i.order)).toEqual([...items.map((i) => i.order)].sort((a, b) => a - b));

    const get = new GetContentUseCase(repository);
    for (const summary of items) {
      const full = await get.execute({ contentId: summary.id });
      expect(isPublished(full)).toBe(true);
      expect(full.blocks.length).toBeGreaterThan(0);
    }
  });

  it("lists the whole published Spanish A2 course in order, final exam included", async () => {
    const items = await new ListContentUseCase(repository).execute({
      languageId: ES,
      levelId: "a2",
    });
    const ids = items.map((i) => i.id);

    expect(ids).toContain("es-a2-unit-1-experiences");
    expect(ids).toContain("es-a2-unit-12-exam");
    expect(items.map((i) => i.order)).toEqual([...items.map((i) => i.order)].sort((a, b) => a - b));
  });
});
