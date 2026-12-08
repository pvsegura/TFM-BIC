import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import type { CourseLanding } from "../../i18n/course-landings.js";
import { POLISH_FOR_SPANISH_SPEAKERS } from "../../i18n/course-landings.js";
import { chooseCourse } from "../../services/course-choice.js";
import { Card, CheckList, PageHero, PrimaryLink, SecondaryLink, Section } from "./public-parts.js";

/**
 * A course's landing page for its own market (SEO): one page per course, written in its
 * learners' language (i18n/course-landings.ts). Its CTAs remember the course, so a language
 * taught in several languages opens this course's lessons.
 */
export function CourseLandingPage({ landing }: { landing: CourseLanding }) {
  useDocumentMeta(landing.metaTitle, landing.metaDescription);
  const choose = () => chooseCourse(landing.language, landing.instruction);

  return (
    <div lang={landing.instruction} className="pb-10">
      <PageHero eyebrow={landing.eyebrow} title={landing.title} lead={landing.lead}>
        <span onClickCapture={choose}>
          <PrimaryLink to="/register">{landing.primaryCta}</PrimaryLink>
        </span>
        <span onClickCapture={choose}>
          <SecondaryLink to={`/learn/${encodeURIComponent(landing.language)}`}>
            {landing.secondaryCta}
          </SecondaryLink>
        </span>
      </PageHero>
      <p className="-mt-6 mb-4 text-sm font-bold text-primary/70 dark:text-surface/70">
        {landing.trust}
      </p>

      <Section id="landing-includes" title={landing.includesTitle}>
        <CheckList items={landing.includes} />
      </Section>

      <Section id="landing-hard-parts" title={landing.hardPartsTitle} lead={landing.hardPartsLead}>
        <ul className="grid gap-4 md:grid-cols-2">
          {landing.hardParts.map((part) => (
            <li key={part.title}>
              <Card className="h-full">
                <h3 className="font-display text-xl font-bold">{part.title}</h3>
                <p className="mt-2 text-primary/80 dark:text-surface/80">{part.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="landing-levels" title={landing.levelsTitle}>
        <dl className="grid gap-3 sm:grid-cols-3">
          {landing.levels.map((level) => (
            <Card key={level.level}>
              <dt className="font-display text-2xl font-bold">{level.level}</dt>
              <dd className="mt-1 text-primary/80 dark:text-surface/80">{level.status}</dd>
            </Card>
          ))}
        </dl>
      </Section>

      <Section id="landing-audience" title={landing.audienceTitle}>
        <CheckList items={landing.audience} />
      </Section>

      <Section id="landing-faq" title={landing.faqTitle}>
        <div className="space-y-3">
          {landing.faq.map((item) => (
            <details
              key={item.question}
              className="rounded-xl border border-primary/10 p-4 dark:border-surface/10"
            >
              <summary className="cursor-pointer font-bold">{item.question}</summary>
              <p className="mt-2 text-primary/80 dark:text-surface/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="landing-final" title={landing.finalTitle} lead={landing.finalLead}>
        <span onClickCapture={choose}>
          <PrimaryLink to="/register">{landing.primaryCta}</PrimaryLink>
        </span>
      </Section>
    </div>
  );
}

/** /es/curso-de-polaco — Polish for Spanish speakers (the Spain market). */
export function PolishCourseLandingPage() {
  return <CourseLandingPage landing={POLISH_FOR_SPANISH_SPEAKERS} />;
}
