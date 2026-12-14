import { Navigate, Outlet, useLocation } from "react-router";

import { ACTIVE_COURSE } from "../course/courses.js";

/**
 * The study sections of one course live under its `studyBase` (courses.json). A learner who opens
 * another course's study address — an old link to /learn/… from the Polish course, say — lands on
 * the same page under their own course's base, so the study pages always show the course they chose.
 */
export function StudyBase({ base }: { base: string }) {
  const { pathname, search, hash } = useLocation();
  const own = ACTIVE_COURSE.studyBase;
  if (own === base) return <Outlet />;
  return <Navigate to={`${own}${pathname.slice(base.length)}${search}${hash}`} replace />;
}
