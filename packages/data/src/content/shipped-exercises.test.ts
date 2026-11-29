import {
  GetContentUseCase,
  GetExerciseUseCase,
  ListLessonExercisesUseCase,
  type ExerciseAttemptRepository,
} from "@verbysia/application";
import { FakeExerciseAttemptRepository } from "@verbysia/application/testing";
import {
  CEFR_LEVELS,
  createDefaultExerciseTypeRegistry,
  createLanguageId,
  createLevelId,
  isPublished,
  sortContentItems,
  validateContentCatalog,
  type ContentCatalog,
  type Exercise,
  type ExerciseAnswerValue,
  EXERCISE_TYPES,
} from "@verbysia/domain";
import { beforeAll, describe, expect, it } from "vitest";

import { CatalogExerciseRepository } from "./catalog-exercise-repository.js";
import { DEFAULT_CONTENT_ROOT } from "./content-root.js";
import { FileSystemContentRepository } from "./file-system-content-repository.js";
import { loadContentCatalog } from "./load-content-catalog.js";

/**
 * The shipped exercises, tested as data. They run over the real `content/`
 * folder, so a malformed or inconsistent edit to any exercise fails CI here (and
 * in `pnpm content:validate`) before it can reach a student. They also prove the
 * content and the evaluators agree: every exercise's own answer key, fed through
 * the real evaluator, is judged correct.
 */
const PL = createLanguageId("pl");
const A1 = createLevelId("a1");
/** The language each course explains itself in: English for the (hidden) Polish course, Spanish for the (hidden) English course, Polish for the Spanish course. */
const INSTRUCTION_LANGUAGES: Record<string, string[]> = {
  pl: ["en", "es"],
  en: ["es"],
  es: ["pl"],
};
const registry = createDefaultExerciseTypeRegistry();

let catalog: ContentCatalog;

beforeAll(async () => {
  const result = await loadContentCatalog(DEFAULT_CONTENT_ROOT);
  if (!result.ok) {
    throw new Error(result.issues.map((i) => `${i.location}: ${i.message}`).join("\n"));
  }
  catalog = result.catalog;
});

/** The answer key, read straight from the exercise's configuration. */
function correctAnswerOf(exercise: Exercise): ExerciseAnswerValue {
  switch (exercise.type) {
    case "multiple-choice":
      return exercise.configuration.correctOptionId;
    case "text-answer":
      return exercise.configuration.acceptedAnswers[0] ?? "";
    case "true-false":
      return exercise.configuration.correctAnswer;
    case "ordering":
      return exercise.configuration.items;
    case "matching":
      return exercise.configuration.pairs.map((pair) => pair.right);
    case "gap-fill":
      return exercise.configuration.gaps.map((gap) => gap.accepted[0] ?? "");
    case "open-writing":
      return exercise.configuration.modelAnswer;
  }
}

/** An answer of the right shape that is certainly wrong. */
function wrongAnswerOf(exercise: Exercise): ExerciseAnswerValue {
  switch (exercise.type) {
    case "multiple-choice":
      return (
        exercise.configuration.options.find(
          (option) => option.id !== exercise.configuration.correctOptionId,
        )?.id ?? ""
      );
    case "text-answer":
      return "zzz-not-an-answer";
    case "true-false":
      return !exercise.configuration.correctAnswer;
    case "ordering":
      return [...exercise.configuration.items].reverse();
    case "matching":
      return [...exercise.configuration.pairs].reverse().map((pair) => pair.right);
    case "gap-fill":
      return exercise.configuration.gaps.map(() => "zzz-not-an-answer");
    case "open-writing":
      return "zzz";
  }
}

describe("the shipped exercises", () => {
  it("are consistent with the whole catalog", () => {
    expect(validateContentCatalog(catalog)).toEqual([]);
  });

  it("are a small representative set for every Polish level, not an exercise bank", () => {
    for (const level of CEFR_LEVELS) {
      const inLevel = catalog.exercises.filter(
        // The original English-explained course stays a small sample; the Spanish-explained course is a full course.
        (e) => e.languageId === PL && e.levelId === level.id && e.instructionLanguage === "en",
      );

      expect(inLevel.length, level.id).toBeGreaterThanOrEqual(6);
      expect(inLevel.length, level.id).toBeLessThanOrEqual(30);
    }
    expect(catalog.exercises.filter((e) => e.levelId === A1).length).toBeGreaterThanOrEqual(6);
  });

  it("show every exercise type the engine supports", () => {
    expect(new Set(catalog.exercises.map((e) => e.type))).toEqual(new Set(EXERCISE_TYPES));
  });

  it("belong to lessons that exist and are lessons, in the same language and level; published ones to published lessons", () => {
    const lessons = new Map(
      catalog.content.filter((c) => c.type === "lesson").map((c) => [c.id, c]),
    );

    for (const exercise of catalog.exercises) {
      const lesson = lessons.get(exercise.lessonId);
      expect(lesson, exercise.id).toBeDefined();
      if (isPublished(exercise)) expect(lesson && isPublished(lesson), exercise.id).toBe(true);
      expect(lesson?.languageId, exercise.id).toBe(exercise.languageId);
      expect(lesson?.levelId, exercise.id).toBe(exercise.levelId);
    }
  });

  it("have unique, language-prefixed ids that are not content ids", () => {
    const ids = catalog.exercises.map((e) => e.id);
    const contentIds = new Set<string>(catalog.content.map((c) => c.id));

    expect(new Set(ids).size).toBe(ids.length);
    for (const exercise of catalog.exercises) {
      expect(exercise.id.startsWith(`${exercise.languageId}-`), exercise.id).toBe(true);
      expect(contentIds.has(exercise.id)).toBe(false);
    }
  });

  it("have an explicit, unique order inside each lesson", () => {
    const lessons = new Set(catalog.exercises.map((e) => e.lessonId));
    expect(lessons.size).toBeGreaterThan(0);

    for (const lesson of lessons) {
      const orders = catalog.exercises.filter((e) => e.lessonId === lesson).map((e) => e.order);
      expect(new Set(orders).size, lesson).toBe(orders.length);
    }
  });

  it("give every exercise a prompt and an explanation in its course's instruction language", () => {
    for (const exercise of catalog.exercises) {
      expect(exercise.prompt.length, exercise.id).toBeGreaterThan(0);
      expect(exercise.explanation?.length ?? 0, exercise.id).toBeGreaterThan(0);
      expect(INSTRUCTION_LANGUAGES[exercise.languageId], exercise.id).toContain(
        exercise.instructionLanguage,
      );
    }
  });

  it("are published, or drafts of a level still being written (not available yet), so a student never meets a draft", () => {
    const available = new Set(
      catalog.languageLevels
        .filter((l) => l.status === "available")
        .map((l) => `${l.languageId}/${l.levelId}`),
    );
    for (const exercise of catalog.exercises.filter((e) => !isPublished(e))) {
      expect(exercise.status, exercise.id).toBe("draft");
      expect(available.has(`${exercise.languageId}/${exercise.levelId}`), exercise.id).toBe(false);
    }
  });

  it("are judged correct when answered with their own answer key, by the real evaluators", () => {
    for (const exercise of catalog.exercises) {
      const outcome = registry.evaluate(exercise, correctAnswerOf(exercise));

      expect(outcome.evaluation.correct, exercise.id).toBe(true);
    }
  });

  it("are judged incorrect when answered wrongly", () => {
    for (const exercise of catalog.exercises) {
      const outcome = registry.evaluate(exercise, wrongAnswerOf(exercise));

      expect(outcome.evaluation.correct, exercise.id).toBe(false);
    }
  });

  it("keep Polish diacritics: an accepted answer with diacritics is not matched by its stripped form", () => {
    const withDiacritics = catalog.exercises.filter(
      (e) =>
        e.type === "text-answer" &&
        e.configuration.acceptedAnswers.some((a) => /[ąćęłńóśźż]/i.test(a)),
    );

    expect(withDiacritics.length).toBeGreaterThanOrEqual(2);
    for (const exercise of withDiacritics) {
      if (exercise.type !== "text-answer") {
        continue;
      }
      const [primary = ""] = exercise.configuration.acceptedAnswers;
      const stripped = primary
        .replace(/[ąĄ]/g, "a")
        .replace(/[ćĆ]/g, "c")
        .replace(/[ęĘ]/g, "e")
        .replace(/[łŁ]/g, "l")
        .replace(/[ńŃ]/g, "n")
        .replace(/[óÓ]/g, "o")
        .replace(/[śŚ]/g, "s")
        .replace(/[źŹżŻ]/g, "z");

      expect(registry.evaluate(exercise, primary).evaluation.correct, exercise.id).toBe(true);
      expect(registry.evaluate(exercise, stripped).evaluation.correct, exercise.id).toBe(false);
    }
  });

  it("are not presented with their answer key", () => {
    for (const exercise of catalog.exercises) {
      const shown = JSON.stringify(registry.present(exercise));

      expect(shown, exercise.id).not.toMatch(
        /correctOptionId|acceptedAnswers|correctAnswer|caseSensitive|configuration|explanation/,
      );
      if (exercise.explanation !== undefined) {
        expect(shown, exercise.id).not.toContain(exercise.explanation);
      }
      if (exercise.type === "text-answer") {
        for (const accepted of exercise.configuration.acceptedAnswers) {
          expect(shown, exercise.id).not.toContain(accepted);
        }
      }
    }
  });

  it("are marked honestly: nothing claims to be a complete A1 exercise bank", () => {
    const text = JSON.stringify(catalog.exercises).toLowerCase();

    expect(text).not.toMatch(/complete a1|full a1|entire a1|cefr[- ]certified/);
  });
});

describe("the shipped exercises through the real use cases", () => {
  let list: ListLessonExercisesUseCase;
  let get: GetExerciseUseCase;
  let attempts: ExerciseAttemptRepository;

  beforeAll(async () => {
    const content = await FileSystemContentRepository.load(DEFAULT_CONTENT_ROOT);
    const getContent = new GetContentUseCase(content);
    const exercises = new CatalogExerciseRepository(catalog);
    attempts = new FakeExerciseAttemptRepository();
    list = new ListLessonExercisesUseCase(getContent, exercises, attempts);
    get = new GetExerciseUseCase(getContent, exercises, attempts, registry);
  });

  it("lists each lesson's exercises in order, and every one can be opened", async () => {
    const active = new Set(catalog.languages.filter((l) => l.isActive).map((l) => l.code));
    const visible = catalog.exercises.filter((e) => active.has(e.languageId) && isPublished(e));
    const lessonIds = [...new Set(visible.map((e) => e.lessonId))];
    expect(lessonIds.length).toBeGreaterThanOrEqual(2);

    for (const lessonId of lessonIds) {
      const { exercises, progress } = await list.execute({ userId: "user-1", lessonId });
      const expected = sortContentItems(visible.filter((e) => e.lessonId === lessonId));

      expect(exercises.map((e) => e.id)).toEqual(expected.map((e) => e.id));
      expect(progress).toEqual({ total: expected.length, answered: 0 });
      for (const summary of exercises) {
        const { exercise } = await get.execute({ userId: "user-1", exerciseId: summary.id });
        expect(exercise.type).toBe(summary.type);
      }
    }
  });
});
