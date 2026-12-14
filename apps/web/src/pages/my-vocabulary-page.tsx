import { Link } from "../components/app-link.js";

import { LoadError } from "../components/catalog-notices.js";
import { useCourse } from "../course/use-course.js";
import {
  VocabularyFilters,
  type VocabularyFiltersValue,
} from "../components/vocabulary-filters.js";
import { VocabularyList } from "../components/vocabulary-list.js";
import { useUserVocabulary, useVocabularyCategories } from "../hooks/use-vocabulary.js";
import { useSearchParamFilters } from "../hooks/use-search-param-filters.js";
import { m } from "../i18n/index.js";
import { learnPath } from "../course/courses.js";

const enc = encodeURIComponent;

function MyVocabularySection({ languageCode }: { languageCode: string }) {
  const [searchParams, setFilters] = useSearchParamFilters();
  const category = searchParams.get("category") ?? "";
  const status = searchParams.get("status") ?? "";
  const q = searchParams.get("q") ?? "";

  const categoriesQuery = useVocabularyCategories(languageCode);
  const filters: Record<string, string> = {};
  if (category) filters.category = category;
  if (status) filters.status = status;
  if (q) filters.q = q;
  const mineQuery = useUserVocabulary(languageCode, filters);

  const filterValue: VocabularyFiltersValue = { category, status, q };

  return (
    <>
      <VocabularyFilters
        categories={categoriesQuery.data?.categories ?? []}
        value={filterValue}
        onChange={(next) => setFilters({ category: next.category, status: next.status, q: next.q })}
        includeNewStatus={false}
      />

      <section aria-labelledby="my-vocabulary-words-heading" className="mt-4">
        <h2 id="my-vocabulary-words-heading" className="sr-only">
          {m.vocabulary.yourWords}
        </h2>
        {mineQuery.isPending ? (
          <p role="status" className="mt-4">
            {m.vocabulary.loadingMine}
          </p>
        ) : mineQuery.isError ? (
          <LoadError message={m.vocabulary.errorMine} onRetry={() => void mineQuery.refetch()} />
        ) : mineQuery.data.items.length === 0 ? (
          <p className="mt-4">{m.vocabulary.noneSaved}</p>
        ) : (
          <VocabularyList
            items={mineQuery.data.items}
            getHref={(item) => `${learnPath()}/vocabulary/${enc(item.id)}`}
            label={m.vocabulary.yourVocabularyLabel}
          />
        )}
      </section>
    </>
  );
}

/**
 * "My Vocabulary": only the words the student has saved, is learning or has learned, for one
 * language, filterable and searchable the same way browsing is. The language choice lives in the
 * URL, like the browse page.
 */
export function MyVocabularyPage() {
  // The course decides the language: no language choice inside a course (PLAN-DOS-CURSOS.md, fase 4).
  const languageCode = useCourse().language;

  return (
    <section aria-labelledby="my-vocabulary-page-heading" className="mx-auto max-w-3xl py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="my-vocabulary-page-heading" className="text-2xl font-semibold">
          {m.vocabulary.mine}
        </h1>
        <Link to={learnPath("/vocabulary")} className="text-sm underline underline-offset-2">
          {m.vocabulary.browse}
        </Link>
      </div>
      <MyVocabularySection languageCode={languageCode} />
    </section>
  );
}
