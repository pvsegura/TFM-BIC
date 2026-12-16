import { Navigate, Outlet, useLocation } from "react-router";

import { ACTIVE_COURSE, LEGACY_LANGUAGE_PARAM } from "../course/courses.js";

/** The query without `?language=`: the course already answered it (courses.ts). */
function withoutLegacyLanguage(search: string): string {
  const params = new URLSearchParams(search);
  if (!params.has(LEGACY_LANGUAGE_PARAM)) return search;
  params.delete(LEGACY_LANGUAGE_PARAM);
  const rest = params.toString();
  return rest === "" ? "" : `?${rest}`;
}

/**
 * The study sections of one course live under its `studyBase` (courses.json). A learner who opens
 * another course's study address — an old link to /learn/… from the Polish course, say — lands on
 * the same page under their own course's base, so the study pages always show the course they chose.
 * An old link's `?language=` has already picked the course, so it is dropped from the address.
 */
export function StudyBase({ base }: { base: string }) {
  const { pathname, search, hash } = useLocation();
  const own = ACTIVE_COURSE.studyBase;
  const query = withoutLegacyLanguage(search);
  if (own === base && query === search) return <Outlet />;
  return <Navigate to={`${own}${pathname.slice(base.length)}${query}${hash}`} replace />;
}
