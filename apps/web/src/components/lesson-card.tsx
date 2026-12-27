import type { LessonListItemResponse } from "@verbysia/contracts";
import { Link } from "./app-link.js";

import { LessonStatusBadge } from "./lesson-status-badge.js";
import { MediaBadge } from "./media-badge.js";
import { ACTIVE_COURSE } from "../course/courses.js";
import { m } from "../i18n/index.js";

export interface LessonCardProps {
  lesson: LessonListItemResponse;
  /** The lesson's place in the ordered list, starting at 1. */
  position: number;
  href: string;
}

const ACTION_LABELS: Record<LessonListItemResponse["progress"]["status"], string> = {
  not_started: m.learn.lessons.actions.not_started,
  in_progress: m.learn.lessons.actions.in_progress,
  completed: m.learn.lessons.actions.completed,
};

/**
 * One lesson in a list: position, title, description, status and a single
 * action. Presentation only — it receives the lesson and where to go and holds
 * no rules. The title is a heading, not a second link to the same page, so a
 * screen reader hears one link per lesson, named "<action>: <title>". Text is
 * rendered as text, never as markup, and is tagged with the language it is
 * written in (the instruction language). A locked lesson is
 * marked as paid and its one action leads to the course's prices.
 */
export function LessonCard({ lesson, position, href }: LessonCardProps) {
  // The server decides what is locked; opening it anyway would only show the same offer.
  const action = lesson.locked ? m.common.lockedCta : ACTION_LABELS[lesson.progress.status];

  return (
    <li className="rounded-lg border border-primary/20 px-4 py-4 dark:border-surface/20">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-xs font-medium uppercase tracking-wide text-primary/70 dark:text-surface/70">
          {m.learn.lessons.number(String(position))}
        </p>
        <span className="flex flex-wrap items-center gap-2">
          <MediaBadge contentType="lesson" contentId={lesson.id} />
          {lesson.locked ? (
            <span
              data-status="locked"
              className="inline-flex items-center gap-1 rounded-full border border-accent bg-accent/15 px-2 py-0.5 text-xs font-medium"
            >
              <span aria-hidden="true">🔒</span>
              <span>{m.learn.lessons.locked}</span>
            </span>
          ) : (
            <LessonStatusBadge status={lesson.progress.status} />
          )}
        </span>
      </div>
      <h3 className="mt-1 text-lg font-semibold" lang={lesson.instructionLanguage}>
        {lesson.title}
      </h3>
      <p lang={lesson.instructionLanguage} className="mt-1 text-primary/70 dark:text-surface/70">
        {lesson.description}
      </p>
      <Link
        to={lesson.locked ? ACTIVE_COURSE.pricing : href}
        aria-label={`${action}: ${lesson.title}`}
        className="mt-3 inline-flex items-center rounded-md border border-primary px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-surface dark:hover:bg-surface/10"
      >
        {action}
      </Link>
    </li>
  );
}
