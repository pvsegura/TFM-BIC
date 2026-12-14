import { Link } from "../../components/app-link.js";
import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import { useLanguages } from "../../hooks/use-catalog.js";
import { COURSES, type Course } from "../../course/courses.js";
import { useCourse } from "../../course/use-course.js";
import { useSwitchCourse } from "../../course/use-switch-course.js";
import { m } from "../../i18n/index.js";
import { Card, PageHero } from "./public-parts.js";

const t = m.learn.otherCourses;
const enc = encodeURIComponent;

/**
 * "Our courses": every course the catalog serves, each named in its learners' language
 ("Polaco para hispanohablantes"…). Opening another course switches the whole site to it
 * (course/use-switch-course.ts); the main course is the one served from the site root.
 */
export function OtherCoursesPage() {
  useDocumentMeta(`${t.title} — Verbysia`, t.lead);
  const languages = useLanguages();
  const active = useCourse();
  const switchCourse = useSwitchCourse();
  /** A link into `course`: plain navigation inside the current course, a course switch otherwise. */
  const courseLink = (course: Course, to: string, label: string) =>
    course.id === active.id ? (
      <Link to={to} className="underline underline-offset-2">
        {label}
      </Link>
    ) : (
      <a
        href={to}
        onClick={(event) => {
          event.preventDefault();
          void switchCourse(course, to);
        }}
        className="underline underline-offset-2"
      >
        {label}
      </a>
    );
  const served = languages.data?.languages ?? [];
  const courses = COURSES.filter((course) => {
    const language = served.find((l) => l.code === course.language);
    return (
      language !== undefined &&
      (language.courses?.some((code) => code === course.instruction) ?? true)
    );
  });

  return (
    <div className="pb-10">
      <PageHero title={t.title} lead={t.lead} />
      {languages.isPending ? <p role="status">{t.loading}</p> : null}
      {languages.isSuccess && courses.length === 0 ? <p>{t.empty}</p> : null}
      <ul className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => {
          return (
            <li key={course.id}>
              <Card className="h-full">
                <p className="text-xs font-bold uppercase tracking-wide text-primary/70 dark:text-surface/70">
                  {course.pathPrefix === "" ? t.main : t.free}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold" lang={course.instruction}>
                  {course.name}
                </h2>
                <p className="mt-2 text-primary/80 dark:text-surface/80" lang={course.instruction}>
                  {course.description}
                </p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold">
                  {courseLink(course, `/learn/${enc(course.language)}`, t.browse)}
                  {courseLink(
                    course,
                    `/learn/lessons?language=${enc(course.language)}&level=a1`,
                    t.lessons,
                  )}
                  {course.landing ? (
                    <Link
                      to={course.landing.path}
                      className="underline underline-offset-2"
                      lang={course.instruction}
                    >
                      {course.landing.label}
                    </Link>
                  ) : null}
                </p>
              </Card>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm text-primary/70 dark:text-surface/70">{t.note}</p>
    </div>
  );
}
