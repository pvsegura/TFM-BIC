import type { ReactElement } from "react";

import { COURSES } from "../course/courses.js";
import { useCourse } from "../course/use-course.js";
import { useSwitchCourse } from "../course/use-switch-course.js";
import { m } from "../i18n/index.js";

/**
 * Inline SVG flags (emoji flags don't render on Windows), simplified: Poland, Spain without the
 * coat of arms. A course shows the flag of the people who take it (its instruction language).
 */
const FLAG_SIZE = {
  width: 24,
  height: 16,
  viewBox: "0 0 24 16",
  "aria-hidden": true as const,
  className: "rounded-[2px] shadow-sm",
};

const FLAGS: Record<string, () => ReactElement> = {
  pl: () => (
    <svg {...FLAG_SIZE}>
      <rect width="24" height="8" fill="#ffffff" />
      <rect y="8" width="24" height="8" fill="#dc143c" />
      <rect width="24" height="16" fill="none" stroke="#00000022" />
    </svg>
  ),
  es: () => (
    <svg {...FLAG_SIZE}>
      <rect width="24" height="16" fill="#c60b1e" />
      <rect y="4" width="24" height="8" fill="#ffc400" />
    </svg>
  ),
};

/**
 * The courses, in the header. Each is named in its own learners' language; choosing another one
 * reloads the site into that course (content, menus and interface language).
 */
export function CourseSwitcher() {
  const active = useCourse();
  const switchCourse = useSwitchCourse();
  return (
    <ul className="flex items-center gap-1" aria-label={m.layout.coursesLabel}>
      {COURSES.map((course) => {
        const current = course.id === active.id;
        const Flag = FLAGS[course.instruction];
        return (
          <li key={course.id}>
            <button
              type="button"
              lang={course.instruction}
              title={course.name}
              aria-label={course.name}
              aria-pressed={current}
              onClick={() => {
                if (!current) void switchCourse(course);
              }}
              className={`flex items-center rounded-md p-1.5 transition ${
                current
                  ? "bg-primary/10 ring-2 ring-accent dark:bg-surface/15"
                  : "opacity-70 hover:bg-primary/5 hover:opacity-100 dark:hover:bg-surface/10"
              }`}
            >
              {Flag ? <Flag /> : <span className="text-xs font-bold">{course.instruction}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
