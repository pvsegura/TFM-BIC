import type { GrammarTopicResponse } from "@verbysia/contracts";
import type { ReactNode } from "react";
import { useParams } from "react-router";

import { Link } from "../components/app-link.js";
import { GrammarSections } from "../components/grammar-sections.js";
import { LoadError, NotFoundNotice } from "../components/catalog-notices.js";
import { useGrammarTopic } from "../hooks/use-grammar.js";
import { useGrammarMedia } from "../hooks/use-media.js";
import { m } from "../i18n/index.js";
import { isNotFoundError } from "../services/api-error.js";
import { learnPath } from "../course/courses.js";

const enc = encodeURIComponent;
const t = m.study.grammar;

function TopicBody({ topic }: { topic: GrammarTopicResponse }) {
  const clips = useGrammarMedia(topic.id).data;
  return (
    <>
      <p className="text-sm font-medium uppercase tracking-wide text-accent-ink dark:text-accent">
        {t.eyebrow(topic.levelId ? topic.levelId.toUpperCase() : null)}
      </p>
      <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">{topic.title}</h1>
      <p className="mt-2 max-w-2xl text-primary/75 dark:text-surface/75">{topic.description}</p>
      <GrammarSections sections={topic.sections} language={topic.languageId} clips={clips} />
    </>
  );
}

/**
 * One grammar reference topic (M23): its tables, notes and examples. Public and read-only. The API
 * decides whether the topic exists; a missing or unpublished id is "not found", never echoed.
 */
export function GrammarTopicPage() {
  const { topicId } = useParams();
  const topicQuery = useGrammarTopic(topicId);
  const backTo = topicQuery.data
    ? `${learnPath()}/grammar?language=${enc(topicQuery.data.languageId)}`
    : learnPath("/grammar");

  let body: ReactNode;
  if (topicQuery.isPending) {
    body = (
      <p role="status" className="mt-6">
        {t.loadingTopic}
      </p>
    );
  } else if (topicQuery.isError) {
    body = isNotFoundError(topicQuery.error) ? (
      <NotFoundNotice
        title={t.notFoundTitle}
        message={t.notFoundMessage}
        backTo={learnPath("/grammar")}
        backLabel={t.back}
      />
    ) : (
      <LoadError message={t.topicLoadError} onRetry={() => void topicQuery.refetch()} />
    );
  } else {
    body = <TopicBody topic={topicQuery.data} />;
  }

  return (
    <div className="mx-auto max-w-5xl py-8">
      <Link to={backTo} className="text-sm underline underline-offset-2">
        {t.allTopics}
      </Link>
      <div className="mt-4">{body}</div>
    </div>
  );
}
