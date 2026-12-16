import { courseFileSchema, type CourseEntry } from "@verbysia/contracts";

import coursesFile from "../../../../content/courses.json";

/**
 * The courses Verbysia offers, bundled from `content/courses.json` (the same file the API loads),
 * so the course of a page — and with it the interface language — is known before anything loads.
 *
 * Which course a page belongs to:
 * 1. its URL: a course prefix (`/es/…` is the course whose `pathPrefix` is `/es`), or one of the
 *    pages a course declares as its own (`pages`, e.g. the root course's `/kurs-a1`);
 *    A study address from before courses had their own bases (`/learn/…?language=pl`) names
 *    its course by the `language` it asked for — an explicit choice, like a prefix;
 * 2. otherwise the course the visitor last chose in this browser (pages shared by every course,
 *    such as the study sections, until they get their own prefixes);
 * 3. otherwise the course served from the site root.
 * The student's account remembers the choice too (see use-course-account-sync.ts).
 */
export type Course = CourseEntry;

export const COURSES: readonly Course[] = courseFileSchema.parse(coursesFile).courses;

const STORAGE_KEY = "verbysia-course";
/** Before courses, the browser remembered an interface language; it maps to the course taught in it. */
const LEGACY_LANGUAGE_KEY = "verbysia-interface-language";

function rootCourse(courses: readonly Course[]): Course {
  const root = courses.find((course) => course.pathPrefix === "") ?? courses[0];
  if (!root) throw new Error("content/courses.json declares no course.");
  return root;
}

/** The course whose URL prefix starts `pathname`, if any (the root course has no prefix). */
export function coursePrefixing(courses: readonly Course[], pathname: string): Course | undefined {
  return courses.find(
    (course) =>
      course.pathPrefix !== "" &&
      (pathname === course.pathPrefix || pathname.startsWith(`${course.pathPrefix}/`)),
  );
}

/** The course that owns the page: by prefix, or by the first path segment it lists in `pages`. */
export function courseOwning(courses: readonly Course[], pathname: string): Course | undefined {
  const segment = pathname.split("/")[1] ?? "";
  return (
    coursePrefixing(courses, pathname) ??
    courses.find((course) => segment !== "" && course.pages.includes(segment))
  );
}

function read(key: string): string | null {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

/** Remembers the course in this browser. False when storage is blocked. */
export function rememberCourse(id: string): boolean {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, id);
    return globalThis.localStorage?.getItem(STORAGE_KEY) === id;
  } catch {
    return false;
  }
}

export function rememberedCourse(courses: readonly Course[] = COURSES): Course | undefined {
  const id = read(STORAGE_KEY);
  if (id !== null) return courses.find((course) => course.id === id);
  const legacy = read(LEGACY_LANGUAGE_KEY);
  return legacy === null ? undefined : courses.find((course) => course.instruction === legacy);
}

/**
 * - `path`: the URL's course prefix — an explicit choice, remembered;
 * - `page`: a page the course owns without its prefix — shown in its course, but a glance at it
 *   does not change the visitor's course;
 * - `remembered` / `default`: no course in the URL.
 */
export type CourseSource = "path" | "page" | "remembered" | "default";

/** The query parameter study pages took before each course had its own base (PLAN-DOS-CURSOS, fase 7). */
export const LEGACY_LANGUAGE_PARAM = "language";

/** The course an old study link asked for with `?language=`, if it names one. */
export function courseOfLegacyStudyLink(
  courses: readonly Course[],
  pathname: string,
  search: string,
): Course | undefined {
  const study = courses.some(
    (course) => pathname === course.studyBase || pathname.startsWith(`${course.studyBase}/`),
  );
  if (!study) return undefined;
  const language = new URLSearchParams(search).get(LEGACY_LANGUAGE_PARAM);
  return language === null ? undefined : courses.find((course) => course.language === language);
}

export function resolveCourse(
  courses: readonly Course[],
  pathname: string,
  search = "",
): { course: Course; source: CourseSource } {
  const prefixed = coursePrefixing(courses, pathname);
  if (prefixed) {
    rememberCourse(prefixed.id);
    return { course: prefixed, source: "path" };
  }
  const owner = courseOwning(courses, pathname);
  if (owner) return { course: owner, source: "page" };
  const asked = courseOfLegacyStudyLink(courses, pathname, search);
  if (asked) {
    rememberCourse(asked.id);
    return { course: asked, source: "path" };
  }
  const remembered = rememberedCourse(courses);
  if (remembered) return { course: remembered, source: "remembered" };
  return { course: rootCourse(courses), source: "default" };
}

const resolved = resolveCourse(
  COURSES,
  globalThis.location?.pathname ?? "/",
  globalThis.location?.search ?? "",
);

/** The course of this page load. Switching course reloads, so it never changes in a session. */
export const ACTIVE_COURSE: Course = resolved.course;
/** Where ACTIVE_COURSE came from: an explicit URL wins over the account's choice; memory does not. */
export const ACTIVE_COURSE_SOURCE: CourseSource = resolved.source;

/** The home page of a course (the site root is the course chooser). */
export function courseHome(course: Course): string {
  return course.home;
}

/**
 * A study page of the page's course: `learnPath("/lessons")` is `/learn/lessons` in one course and
 * `/es/aprender/lessons` in another (courses.json `studyBase`). Every link into the study sections
 * goes through here, so the learner never leaves their course.
 */
export function learnPath(sub = ""): string {
  return `${ACTIVE_COURSE.studyBase}${sub}`;
}

/** The page that lets a visitor choose a course; `?choose` keeps it from sending them on. */
export const COURSE_CHOOSER = "/?choose";

/**
 * The learner's language for content of `language`: the active course's when it teaches that
 * language, otherwise that language's own course. The API uses it to pick the course's content.
 */
export function instructionFor(language: string): string {
  if (ACTIVE_COURSE.language === language) return ACTIVE_COURSE.instruction;
  return (
    COURSES.find((course) => course.language === language)?.instruction ?? ACTIVE_COURSE.instruction
  );
}
