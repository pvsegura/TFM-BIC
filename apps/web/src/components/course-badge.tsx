import { COURSE_CHOOSER, COURSES, courseHome } from "../course/courses.js";
import { useCourse } from "../course/use-course.js";
import { useSwitchCourse } from "../course/use-switch-course.js";
import { useCurrentUser } from "../hooks/use-current-user.js";
import { m } from "../i18n/index.js";

const t = m.layout;

/**
 * Next to the logo: the course the site is showing and a "change course" link. With two courses
 * the link goes straight to the other one — its dashboard when signed in, its home page otherwise;
 * with more, to the course chooser. The account keeps progress per course, so nothing is lost.
 */
export function CourseBadge() {
  const active = useCourse();
  const { data: currentUser } = useCurrentUser();
  const switchCourse = useSwitchCourse();
  const others = COURSES.filter((course) => course.id !== active.id);
  const [other] = others;
  const target = others.length === 1 && other ? other : undefined;
  const href = target ? (currentUser ? "/dashboard" : courseHome(target)) : COURSE_CHOOSER;

  return (
    <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
      <span className="sr-only">{t.currentCourse}: </span>
      <span className="font-semibold">{active.name}</span>
      {others.length > 0 ? (
        <a
          href={href}
          onClick={(event) => {
            if (!target) return;
            event.preventDefault();
            void switchCourse(target, href);
          }}
          className="text-primary/70 underline underline-offset-2 hover:text-primary dark:text-surface/70 dark:hover:text-surface"
        >
          {t.changeCourse}
        </a>
      ) : null}
    </p>
  );
}
