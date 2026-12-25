import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import type { CourseLanding } from "../../i18n/course-landings.js";
import { POLISH_FOR_SPANISH_SPEAKERS } from "../../i18n/course-landings.js";
import { learnPath } from "../../course/courses.js";
import { DemoQuiz } from "./demo-quiz.js";
import { GuideLinks } from "./guide-links.js";
import { PhasesGrid } from "./phases-grid.js";
import { ProductCards } from "./product-cards.js";
import {
  Card,
  CheckList,
  NumberedList,
  PageHero,
  PrimaryLink,
  SecondaryLink,
  Section,
} from "./public-parts.js";

/**
 * A course's landing page for its own market (SEO): one page per course, written in its
 * learners' language (i18n/course-landings.ts). Its CTAs remember the course, so a language
 * taught in several languages opens this course's lessons.
 */
export function CourseLandingPage({ landing }: { landing: CourseLanding }) {
  useDocumentMeta(landing.metaTitle, landing.metaDescription);

  return (
    <div lang={landing.instruction} className="pb-10">
      <PageHero
        eyebrow={landing.eyebrow}
        title={landing.title}
        lead={landing.lead}
        image={landing.heroImage}
      >
        {/* The page's /es/ prefix already made this the visitor's course (course/courses.ts). */}
        <PrimaryLink to="/register">{landing.primaryCta}</PrimaryLink>
        <SecondaryLink to={`${learnPath()}/${encodeURIComponent(landing.language)}`}>
          {landing.secondaryCta}
        </SecondaryLink>
        <p className="basis-full text-sm text-primary/70 dark:text-surface/70">{landing.trust}</p>
      </PageHero>

      <Section id="landing-demo" title={landing.demoTitle} lead={landing.demoLead}>
        <DemoQuiz
          questions={landing.demoQuestions}
          answerLanguage={landing.language}
          ctaTo="/register"
        />
      </Section>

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

      <Section id="landing-challenge" title={landing.challengeTitle} lead={landing.challengeLead}>
        <NumberedList items={landing.challengeDays} />
      </Section>

      <Section id="landing-phases" title={landing.phasesTitle} lead={landing.phasesLead}>
        <PhasesGrid />
      </Section>

      <Section id="landing-levels" title={landing.levelsTitle}>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {landing.levels.map((level) => (
            <Card key={level.level}>
              <dt className="font-display text-2xl font-bold">{level.level}</dt>
              <dd className="mt-1 text-primary/80 dark:text-surface/80">{level.status}</dd>
            </Card>
          ))}
        </dl>
        <h3 className="mt-8 mb-3 font-display text-xl font-bold">{landing.unitsTitle}</h3>
        <NumberedList items={landing.units} />
      </Section>

      <Section id="landing-prices" title={landing.pricesTitle}>
        <ProductCards />
        <div className="mt-4">
          <SecondaryLink to={landing.pricesTo}>{landing.pricesCta}</SecondaryLink>
        </div>
      </Section>

      <Section id="landing-audience" title={landing.audienceTitle}>
        <CheckList items={landing.audience} />
      </Section>

      <GuideLinks />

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
        <PrimaryLink to="/register">{landing.primaryCta}</PrimaryLink>
      </Section>
    </div>
  );
}

/** /es/curso-de-polaco — Polish for Spanish speakers (the Spain market). */
export function SpainLandingPage() {
  return <CourseLandingPage landing={POLISH_FOR_SPANISH_SPEAKERS} />;
}
