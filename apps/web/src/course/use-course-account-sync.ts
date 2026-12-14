import { useEffect, useRef } from "react";

import { useCurrentProfile } from "../hooks/use-current-profile.js";
import { useUpdateProfile } from "../hooks/use-update-profile.js";
import {
  ACTIVE_COURSE,
  ACTIVE_COURSE_SOURCE,
  type Course,
  COURSES,
  type CourseSource,
  rememberCourse,
} from "./courses.js";

export type CourseSyncAction =
  { kind: "none" } | { kind: "record" } | { kind: "follow"; course: Course };

/**
 * What to do when a signed-in student's account and this page disagree about the course:
 * - a page a course owns without its prefix (`page`) → nothing: looking at it changes no choice;
 * - an explicit URL (`/es/…`) or an account without a (known) course → the account records the
 *   page's course;
 * - otherwise (the course only came from this browser's memory or the default) → the page follows
 *   the account, so a student who signs in on a new device lands in their own course.
 */
export function decideCourseSync(
  accountCourseId: string | null,
  active: Course,
  source: CourseSource,
  courses: readonly Course[],
): CourseSyncAction {
  if (accountCourseId === active.id || source === "page") return { kind: "none" };
  const accountCourse = courses.find((course) => course.id === accountCourseId);
  if (source === "path" || accountCourse === undefined) return { kind: "record" };
  return { kind: "follow", course: accountCourse };
}

/** Keeps the account's course and the page's course in step (see decideCourseSync). */
export function useCourseAccountSync(enabled: boolean): void {
  const profile = useCurrentProfile(enabled);
  const update = useUpdateProfile();
  const done = useRef(false);
  const accountCourseId = profile.data?.courseId;

  useEffect(() => {
    if (!enabled || done.current || accountCourseId === undefined) return;
    done.current = true;
    const action = decideCourseSync(accountCourseId, ACTIVE_COURSE, ACTIVE_COURSE_SOURCE, COURSES);
    if (action.kind === "record") {
      update.mutate({ courseId: ACTIVE_COURSE.id });
    } else if (action.kind === "follow" && rememberCourse(action.course.id)) {
      // Only when the choice could be stored: otherwise reloading would loop.
      window.location.reload();
    }
  }, [enabled, accountCourseId, update]);
}
