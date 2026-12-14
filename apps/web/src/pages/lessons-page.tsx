import type { ReactNode } from "react";
import { useSearchParams } from "react-router";

import { LoadError } from "../components/catalog-notices.js";
import { LanguageLevelPicker } from "../components/language-level-picker.js";
import { LessonList } from "../components/lesson-list.js";
import { useLessons } from "../hooks/use-lessons.js";
import { m } from "../i18n/index.js";
import { useCourse } from "../course/use-course.js";
import { learnPath } from "../course/courses.js";

const enc = encodeURIComponent;

const levelHref = (_code: string, id: string) => `${learnPath()}/lessons?level=${enc(id)}`;

function LessonsSection({ languageCode, levelId }: { languageCode: string; levelId: string }) {
  const lessonsQuery = useLessons(languageCode, levelId);

  let body: ReactNode;
  if (lessonsQuery.isPending) {
    body = <p role="status">{m.learn.lessons.loading}</p>;
  } else if (lessonsQuery.isError) {
    body = (
      <LoadError message={m.learn.lessons.error} onRetry={() => void lessonsQuery.refetch()} />
    );
  } else if (lessonsQuery.data.lessons.length === 0) {
    body = <p>{m.learn.lessons.empty}</p>;
  } else {
    body = (
      <LessonList
        lessons={lessonsQuery.data.lessons}
        getHref={(lesson) => `${learnPath()}/lessons/${enc(lesson.id)}`}
      />
    );
  }

  return (
    <section aria-labelledby="lessons-heading" className="mt-6">
      <h2 id="lessons-heading" className="mb-3 text-lg font-semibold">
        {m.learn.lessons.title}
      </h2>
      {body}
    </section>
  );
}

/**
 * The student's lessons in the course's language: level, then the lessons available
 * there with each one's own progress. The choice lives in the URL (`?level=a1`), so it is linkable and needs no client state;
 * the student's progress is server state (TanStack Query). Everything shown
 * comes from the catalog and lesson APIs; nothing here names a language. The
 * page is behind the login route, but the API is the real boundary. It sits
 * under `/learn` because `/lessons` is the API path (see ADR-019).
 */
export function LessonsPage() {
  const [searchParams] = useSearchParams();
  // The course's language; with no level chosen, A1 opens.
  const languageCode = useCourse().language;
  const levelId = searchParams.get("level") ?? "a1";

  return (
    <section aria-labelledby="lessons-page-heading" className="mx-auto max-w-3xl py-8">
      <h1 id="lessons-page-heading" className="text-2xl font-semibold">
        {m.learn.lessons.title}
      </h1>
      <LanguageLevelPicker
        languageCode={languageCode}
        levelId={levelId}
        getLevelHref={levelHref}
        renderAvailableLevel={(code, id) => <LessonsSection languageCode={code} levelId={id} />}
      />
    </section>
  );
}
