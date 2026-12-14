import { Link } from "./app-link.js";

import { useLanguageLevels, useLanguages } from "../hooks/use-catalog.js";
import { useLessons } from "../hooks/use-lessons.js";
import { useMediaIndex } from "../hooks/use-media.js";
import { formatDuration } from "./format-duration.js";
import { m } from "../i18n/index.js";
import { learnPath } from "../course/courses.js";
import { useCourse } from "../course/use-course.js";

const t = m.learn.continue;

const enc = encodeURIComponent;

/**
 * "Continue learning" on the dashboard (M21): the next lesson to open — the first one in progress,
 * else the first not started — with its video when it has one, so the dashboard leads into the
 * learning flow (watch → understand → practise) instead of ending at a points total. It follows the
 * course the site is showing (one language): it starts at the first available level and moves to
 * the next one once every lesson there is completed; nothing here names a language.
 */
export function ContinueLearning() {
  const languages = useLanguages();
  const { language: languageCode } = useCourse();
  const language = languages.data?.languages.find((candidate) => candidate.code === languageCode);
  return (
    <div className="grid gap-4">
      <ContinueLanguage
        languageCode={languageCode}
        languageName={m.learn.languageNames[languageCode] ?? language?.name ?? languageCode}
      />
    </div>
  );
}

function ContinueLanguage({
  languageCode,
  languageName,
}: {
  languageCode: string;
  languageName: string;
}) {
  const levels = useLanguageLevels(languageCode);
  const available = (levels.data?.levels ?? [])
    .filter((l) => l.status === "available")
    .map((l) => ({ id: l.id, label: l.id.toUpperCase() }));
  if (available.length === 0) return null;
  return (
    <ContinueLevel
      languageCode={languageCode}
      languageName={languageName}
      levels={available}
      index={0}
    />
  );
}

/** One level of a language: its next lesson, or — when all are done — the next level's card. */
function ContinueLevel({
  languageCode,
  languageName,
  levels,
  index,
}: {
  languageCode: string;
  languageName: string;
  levels: readonly { id: string; label: string }[];
  index: number;
}) {
  const level = levels[index];
  const lessonsQuery = useLessons(languageCode, level?.id);
  const media = useMediaIndex();

  if (!level || !lessonsQuery.isSuccess) return null;
  const lessons = [...lessonsQuery.data.lessons].sort((a, b) => a.order - b.order);
  const next =
    lessons.find((l) => l.progress.status === "in_progress") ??
    lessons.find((l) => l.progress.status === "not_started");
  const done = lessons.filter((l) => l.progress.status === "completed").length;

  if (!next && index + 1 < levels.length) {
    return (
      <ContinueLevel
        languageCode={languageCode}
        languageName={languageName}
        levels={levels}
        index={index + 1}
      />
    );
  }

  if (!next) {
    return (
      <div className="rounded-xl border border-primary/15 p-5 dark:border-surface/15">
        <h2 className="text-lg font-semibold">{t.allDoneTitle}</h2>
        <p className="mt-1 text-sm text-primary/75 dark:text-surface/75">{t.allDoneBody}</p>
        <p className="mt-3 flex flex-wrap gap-x-5 text-sm">
          <Link to={learnPath("/memory")} className="underline underline-offset-2">
            {t.reviewWords}
          </Link>
          <Link to={learnPath("/videos")} className="underline underline-offset-2">
            {t.watchVideos}
          </Link>
        </p>
      </div>
    );
  }

  const entry = media.data?.get(`lesson:${next.id}`);
  const verb = next.progress.status === "in_progress" ? t.continueVerb : t.startVerb;
  return (
    <div className="overflow-hidden rounded-xl border border-primary/15 dark:border-surface/15 sm:grid sm:grid-cols-[minmax(0,16rem)_1fr]">
      <div className="relative aspect-video bg-paper-shade sm:aspect-auto dark:bg-night-paper">
        {entry?.posterUrl ? (
          <img src={entry.posterUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-sm text-primary/60 dark:text-surface/60">
            {t.videoSoon}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-accent-ink dark:text-accent">
          {t.eyebrow(languageName, level.label, verb, done, lessons.length)}
        </p>
        <h2 className="mt-1 text-xl font-semibold">{next.title}</h2>
        <p className="mt-1 text-sm text-primary/75 dark:text-surface/75">{next.description}</p>
        <Link
          to={`${learnPath()}/lessons/${enc(next.id)}`}
          className="mt-4 inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {entry?.hasVideo
            ? t.watchVideo(verb, formatDuration(entry.durationSeconds ?? 0))
            : t.openLesson(verb)}
        </Link>
      </div>
    </div>
  );
}
