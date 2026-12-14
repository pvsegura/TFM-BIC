import { ACTIVE_COURSE, type Course } from "./courses.js";

/**
 * The course the page belongs to (see courses.ts). A hook so components read it the same way they
 * read other context; the value is fixed for the page load, because switching course reloads.
 */
export function useCourse(): Course {
  return ACTIVE_COURSE;
}
