import { stat } from "node:fs/promises";
import path from "node:path";

import { courseFileSchema } from "@verbysia/contracts";
import { type ContentCatalog, type Course, validateCourses } from "@verbysia/domain";

import type { ContentIssue } from "./content-validation.error.js";
import { readParsedJson } from "./load-content-catalog.js";

export const COURSES_FILE = "courses.json";

export type LoadCoursesResult =
  { ok: true; courses: Course[] } | { ok: false; issues: ContentIssue[] };

/**
 * Reads `content/courses.json` and checks it against the already-validated catalog: every course
 * teaches a declared language, exactly one lives at the site root, and every piece of content
 * belongs to a declared course. A content tree without the file declares no courses (hand-built
 * test trees); the shipped tree is required to have it (shipped-content.test.ts).
 */
export async function loadCourses(
  contentRoot: string,
  catalog: Pick<ContentCatalog, "languages" | "content">,
): Promise<LoadCoursesResult> {
  const absolute = path.join(contentRoot, COURSES_FILE);
  const exists = await stat(absolute).then(
    (s) => s.isFile(),
    () => false,
  );
  if (!exists) return { ok: true, courses: [] };

  const issues: ContentIssue[] = [];
  const file = await readParsedJson(courseFileSchema, absolute, COURSES_FILE, issues);
  if (!file) return { ok: false, issues };

  const courses: Course[] = file.courses.map(({ id, language, instruction, pathPrefix }) => ({
    id,
    language,
    instruction,
    pathPrefix,
  }));
  const problems = validateCourses(
    courses,
    catalog.languages.map((language) => language.code),
    catalog.content.map((item) => ({
      language: item.languageId,
      instruction: item.instructionLanguage,
    })),
  );
  if (problems.length > 0) {
    return {
      ok: false,
      issues: problems.map((message) => ({ location: COURSES_FILE, message })),
    };
  }
  return { ok: true, courses };
}
