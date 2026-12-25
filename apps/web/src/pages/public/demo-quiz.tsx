import { useState } from "react";

import { m } from "../../i18n/index.js";
import { Card, PrimaryLink } from "./public-parts.js";

const t = m.marketing.home;

export interface DemoQuestion {
  q: string;
  options: readonly string[];
  correct: number;
  explain: string;
}

/** A few questions, playable without an account (nothing is sent anywhere). */
export function DemoQuiz({
  questions,
  answerLanguage,
  ctaTo,
}: {
  questions: readonly DemoQuestion[];
  /** The language of the answers, for screen readers. */
  answerLanguage: string;
  ctaTo: string;
}) {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const question = questions[index];

  if (!question) {
    return (
      <Card className="max-w-xl">
        <p className="font-display text-xl font-bold" role="status">
          {t.demoScore(score, questions.length)}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PrimaryLink to={ctaTo}>{t.demoCta}</PrimaryLink>
          <button
            type="button"
            className="font-bold underline underline-offset-2"
            onClick={() => {
              setIndex(0);
              setChosen(null);
              setScore(0);
            }}
          >
            {t.demoRestart}
          </button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="max-w-xl">
      <p className="text-sm text-primary/70 dark:text-surface/70">
        {index + 1} / {questions.length}
      </p>
      <p className="mt-1 font-display text-lg font-bold">{question.q}</p>
      <ul className="mt-3 space-y-2" lang={answerLanguage}>
        {question.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === question.correct;
          const tone =
            chosen === null
              ? "hover:bg-primary/5 dark:hover:bg-surface/10"
              : isCorrect
                ? "border-success bg-success/15"
                : chosen === optionIndex
                  ? "border-danger bg-danger/10"
                  : "opacity-60";
          return (
            <li key={option}>
              <button
                type="button"
                disabled={chosen !== null}
                onClick={() => {
                  setChosen(optionIndex);
                  if (isCorrect) setScore((s) => s + 1);
                }}
                className={`w-full rounded-lg border border-primary/15 px-3 py-2 text-left dark:border-surface/15 ${tone}`}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>
      {chosen !== null ? (
        <div className="mt-3" role="status">
          <p className="font-bold">{chosen === question.correct ? t.demoCorrect : t.demoWrong}</p>
          <p className="mt-1 text-sm">{question.explain}</p>
          <button
            type="button"
            className="mt-3 rounded-full bg-primary px-4 py-2 text-sm font-bold text-surface dark:bg-surface dark:text-primary"
            onClick={() => {
              setIndex((i) => i + 1);
              setChosen(null);
            }}
          >
            {t.demoNext}
          </button>
        </div>
      ) : null}
    </Card>
  );
}
