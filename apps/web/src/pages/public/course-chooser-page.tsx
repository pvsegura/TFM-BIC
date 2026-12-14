import { useEffect } from "react";
import { useSearchParams } from "react-router";

import { ACTIVE_COURSE_SOURCE, COURSES, courseHome } from "../../course/courses.js";
import { useCourse } from "../../course/use-course.js";
import { useSwitchCourse } from "../../course/use-switch-course.js";
import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import { COURSE_CHOOSER_TEXTS as t } from "./course-chooser-texts.js";

/**
 * The site root: one door per course, for every visitor. The page speaks every course's language
 * at once (each door in the language of the people who take that course), whatever the interface
 * language. A visitor who already chose a course in this browser goes straight to it; `?choose`
 * (the "all courses" link) keeps them here.
 */
export function CourseChooserPage() {
  useDocumentMeta(t.metaTitle, t.metaDescription);
  const [searchParams] = useSearchParams();
  const active = useCourse();
  const switchCourse = useSwitchCourse();
  const sendOn = ACTIVE_COURSE_SOURCE === "remembered" && !searchParams.has("choose");

  useEffect(() => {
    if (sendOn) window.location.replace(courseHome(active));
  }, [sendOn, active]);

  if (sendOn) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
      <header className="text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
        <p className="mt-3 text-lg text-primary/80 dark:text-surface/80">
          {t.leads.map((lead, index) => (
            <span key={lead.lang} lang={lead.lang}>
              {index > 0 ? " · " : ""}
              {lead.text}
            </span>
          ))}
        </p>
      </header>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {COURSES.map((course) => (
          <li key={course.id} lang={course.instruction}>
            <a
              href={courseHome(course)}
              onClick={(event) => {
                event.preventDefault();
                void switchCourse(course);
              }}
              className="group flex h-full flex-col rounded-2xl border-2 border-primary/15 bg-surface/60 p-8 shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md focus-visible:border-accent dark:border-surface/15 dark:bg-night-paper/60"
            >
              <h2 className="font-display text-3xl font-bold">{course.name}</h2>
              <p className="mt-3 grow text-primary/80 dark:text-surface/80">{course.description}</p>
              <span className="mt-6 inline-flex w-fit items-center rounded-full bg-accent px-5 py-2.5 font-bold text-primary group-hover:underline">
                {course.cta} →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
