import type { ExerciseAnswerResponse } from "@verbysia/contracts";
import type { Ref } from "react";

import { AskCoachLink } from "./ask-coach-link.js";
import type { LearningLanguage } from "./content-blocks.js";
import { RewardNotice } from "./reward-notice.js";
import { m } from "../i18n/index.js";

export interface ExerciseResultProps {
  /** The server's verdict on the submitted answer, once there is one. */
  evaluation: ExerciseAnswerResponse | undefined;
  /** The correct answer as text (see `describeCorrectAnswer`), or `null` when it cannot be described. */
  correctAnswerText: string | null;
  instructionLanguage: string;
  learningLanguage: LearningLanguage | undefined;
  isChecking: boolean;
  /** The last submission could not be checked (network, server). Not a verdict. */
  failed: boolean;
  /** So the player can move focus here once a verdict arrives. */
  statusRef?: Ref<HTMLDivElement>;
  /** M23: the exercise this verdict is for, so the learner can ask the AI Coach about it. */
  exerciseId: string;
  /** The language being learned, passed to the coach link so it opens on the right course. */
  languageCode?: string | undefined;
}

/**
 * The outcome of an answer, in words. It presents the server's verdict and decides
 * nothing: correct or not, the correct answer and the feedback are exactly what
 * the API returned.
 *
 * The status region is in the page from the start, empty, because a live region
 * that is inserted already filled is often not announced; this way the verdict is
 * read out when it appears. Correctness is stated as the words "Correct" / "Not
 * quite" with a check or cross beside them, never by colour alone. The region is
 * focusable by script only (`tabIndex=-1`): the submit button is disabled once a
 * verdict shows, and without somewhere to put focus a keyboard user would be left
 * on nothing. Every string — including the exercise's own feedback — is rendered
 * as text. What the answer earned (M8) is the server's report and is shown inside the same
 * region, so it is announced with the verdict.
 */
export function ExerciseResult({
  evaluation,
  correctAnswerText,
  instructionLanguage,
  learningLanguage,
  isChecking,
  failed,
  statusRef,
  exerciseId,
  languageCode,
}: ExerciseResultProps) {
  return (
    <section aria-label={m.learn.exercises.resultLabel} className="mt-6">
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="outline-none focus-visible:outline"
      >
        {isChecking ? <p>{m.learn.exercises.checking}</p> : null}
        {evaluation ? (
          <div
            data-correct={evaluation.correct}
            className="rounded-lg border-2 border-primary/40 px-4 py-4 dark:border-surface/40"
          >
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <span
                aria-hidden="true"
                data-testid="result-indicator"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-surface dark:bg-surface dark:text-primary"
              >
                {evaluation.correct ? "✓" : "✗"}
              </span>
              {evaluation.correct ? m.learn.exercises.correct : m.learn.exercises.notQuite}
            </h2>
            {correctAnswerText === null ? null : (
              <p className="mt-2">
                {m.learn.exercises.correctAnswer}{" "}
                <span
                  lang={learningLanguage?.locale}
                  dir={learningLanguage?.direction ?? "auto"}
                  className="font-medium"
                >
                  {correctAnswerText}
                </span>
              </p>
            )}
            {evaluation.feedback === null ? null : (
              <p lang={instructionLanguage} className="mt-2 text-primary/80 dark:text-surface/80">
                {evaluation.feedback}
              </p>
            )}
            <p className="mt-2 text-sm text-primary/70 dark:text-surface/70">
              {m.learn.exercises.attempt(String(evaluation.result.attemptCount))}
            </p>
            <RewardNotice rewards={evaluation.rewards} />
          </div>
        ) : null}
      </div>
      {/* M23: the coach may explain this answer — the backend gives it the exercise and this
          learner's own attempts, never this link. Offered only once there is a verdict, so it can
          never be a way to see an answer early. Deliberately *outside* the live region above: a
          screen reader should announce the verdict, not a link to ask about it. */}
      {evaluation ? (
        <p className="mt-4">
          <AskCoachLink
            context={{ type: "exercise", exerciseId }}
            languageCode={languageCode}
            label={
              evaluation.correct ? m.learn.exercises.askWhyRight : m.learn.exercises.explainMine
            }
          />
        </p>
      ) : null}
      {failed ? (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">
          {m.learn.exercises.checkError}
        </p>
      ) : null}
    </section>
  );
}
