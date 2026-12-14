import type { ReactNode } from "react";
import { Navigate, useParams } from "react-router";

import { LoadError } from "../components/catalog-notices.js";
import { ContentList } from "../components/content-list.js";
import { LanguageLevelPicker } from "../components/language-level-picker.js";
import { useContentList } from "../hooks/use-catalog.js";
import { m } from "../i18n/index.js";
import { learnPath } from "../course/courses.js";
import { useCourse } from "../course/use-course.js";

const languageHref = (code: string) => `${learnPath()}/${encodeURIComponent(code)}`;
const levelHref = (code: string, id: string) => `${languageHref(code)}/${encodeURIComponent(id)}`;

function ContentSection({ languageCode, levelId }: { languageCode: string; levelId: string }) {
  const contentQuery = useContentList(languageCode, levelId, true);

  let body: ReactNode;
  if (contentQuery.isPending) {
    body = <p role="status">{m.learn.catalog.loadingContent}</p>;
  } else if (contentQuery.isError) {
    body = (
      <LoadError
        message={m.learn.catalog.contentError}
        onRetry={() => void contentQuery.refetch()}
      />
    );
  } else if (contentQuery.data.items.length === 0) {
    body = <p>{m.learn.catalog.noContent}</p>;
  } else {
    body = (
      <ContentList
        items={contentQuery.data.items}
        getHref={(item) =>
          `${learnPath()}/${encodeURIComponent(item.languageId)}/${encodeURIComponent(item.levelId)}/${encodeURIComponent(item.id)}`
        }
      />
    );
  }

  return (
    <section aria-labelledby="content-heading" className="mt-6">
      <h2 id="content-heading" className="mb-3 text-lg font-semibold">
        {m.learn.catalog.contentLabel}
      </h2>
      {body}
    </section>
  );
}

/**
 * The course's syllabus: its language's levels, then the content available in one of them. The
 * choice lives in the URL (`<studyBase>/:languageCode/:levelId`), so it is linkable and needs no
 * client state; the language in it is always the course's (`<studyBase>` alone, or another
 * language, opens the course's own). Everything shown comes from the catalog API. Public — the API
 * is too — and only `available` levels ever request content.
 */
export function LearnPage() {
  const { languageCode, levelId } = useParams();
  const language = useCourse().language;
  if (languageCode !== language) return <Navigate to={languageHref(language)} replace />;

  return (
    <section aria-labelledby="learn-heading" className="mx-auto max-w-3xl py-8">
      <h1 id="learn-heading" className="text-2xl font-semibold">
        {m.learn.catalog.title}
      </h1>
      <LanguageLevelPicker
        languageCode={languageCode}
        levelId={levelId}
        getLevelHref={levelHref}
        renderAvailableLevel={(code, id) => <ContentSection languageCode={code} levelId={id} />}
      />
    </section>
  );
}
