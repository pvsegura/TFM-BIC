import type { Brand } from "@verbysia/shared";

import type { LanguageId } from "../language/language-id.js";

/**
 * A course: one language taught through another (the learner's language). Verbysia is organised
 * around courses, not languages — choosing one decides the content shown, the interface language
 * (always the course's instruction language) and the URL prefix its pages live under.
 *
 * Courses are data (`content/courses.json`), never `if`s on a language: a new course is a new
 * entry plus its content.
 */
export interface Course {
  /** `{language}-{instruction}`, e.g. the language learned and the language it is taught in. */
  readonly id: CourseId;
  /** The language being learned. */
  readonly language: LanguageId;
  /** The learner's language: explanations, translations and the interface are in it. */
  readonly instruction: LanguageId;
  /**
   * Where the course's pages live: `""` for the course served from the site root (exactly one),
   * otherwise `/` plus a lowercase segment (e.g. `/xx`), unique across courses.
   */
  readonly pathPrefix: string;
}

export type CourseId = Brand<string, "CourseId">;

const COURSE_ID = /^[a-z]{2,3}-[a-z]{2,3}$/;
const PATH_PREFIX = /^(\/[a-z]{2,10})?$/;

export function isValidCourseId(value: string): value is CourseId {
  return COURSE_ID.test(value);
}

export function courseIdOf(language: LanguageId, instruction: LanguageId): string {
  return `${language}-${instruction}`;
}

/**
 * Consistency rules for the course list against the declared languages and the content that
 * exists. Returns every problem found (empty when consistent).
 */
export function validateCourses(
  courses: readonly Course[],
  languages: readonly LanguageId[],
  contentCourses: Iterable<{ language: LanguageId; instruction: LanguageId }>,
): string[] {
  const issues: string[] = [];
  const declared = new Set<string>(languages);
  const ids = new Set<string>();
  const prefixes = new Set<string>();

  for (const course of courses) {
    if (course.id !== courseIdOf(course.language, course.instruction)) {
      issues.push(
        `Course "${course.id}" must be named "${courseIdOf(course.language, course.instruction)}".`,
      );
    }
    if (ids.has(course.id)) issues.push(`Duplicate course "${course.id}".`);
    ids.add(course.id);
    if (!declared.has(course.language)) {
      issues.push(`Course "${course.id}" teaches undeclared language "${course.language}".`);
    }
    if (course.language === course.instruction) {
      issues.push(`Course "${course.id}" is taught in the language it teaches.`);
    }
    if (!PATH_PREFIX.test(course.pathPrefix)) {
      issues.push(`Course "${course.id}" has an invalid pathPrefix "${course.pathPrefix}".`);
    }
    if (prefixes.has(course.pathPrefix)) {
      issues.push(`Courses share the pathPrefix "${course.pathPrefix}".`);
    }
    prefixes.add(course.pathPrefix);
  }

  if (courses.length > 0 && !prefixes.has("")) {
    issues.push('Exactly one course must be served from the site root (pathPrefix "").');
  }

  const reported = new Set<string>();
  for (const { language, instruction } of contentCourses) {
    const id = courseIdOf(language, instruction);
    if (!ids.has(id) && !reported.has(id)) {
      reported.add(id);
      issues.push(
        `Content for "${language}" is explained in "${instruction}", but no course "${id}" is declared in courses.json.`,
      );
    }
  }
  return issues;
}

/**
 * The course a path belongs to: the one whose prefix starts it, else the root course. `undefined`
 * only for an empty course list.
 */
export function courseForPath(courses: readonly Course[], pathname: string): Course | undefined {
  const prefixed = courses.find(
    (course) =>
      course.pathPrefix !== "" &&
      (pathname === course.pathPrefix || pathname.startsWith(`${course.pathPrefix}/`)),
  );
  return prefixed ?? courses.find((course) => course.pathPrefix === "");
}
