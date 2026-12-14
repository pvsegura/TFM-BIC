import type { CourseId } from "./course.js";
import { InvalidCourseIdError } from "./errors/invalid-course-id.error.js";

/**
 * The only way a course id enters a profile: it must be exactly one of the offered courses. Not
 * trimmed or case-folded — an id is an opaque key, not user-entered text.
 */
export function createCourseId(value: string, offered: ReadonlySet<string>): CourseId {
  if (!offered.has(value)) {
    throw new InvalidCourseIdError();
  }
  return value as CourseId;
}
