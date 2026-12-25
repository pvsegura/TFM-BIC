import { ContactButtons } from "../../components/contact-links.js";
import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import { useCurrentUser } from "../../hooks/use-current-user.js";
import { m } from "../../i18n/index.js";
import { DemoQuiz } from "./demo-quiz.js";
import { GuideLinks } from "./guide-links.js";
import { PhasesGrid } from "./phases-grid.js";
import { ProductCards } from "./product-cards.js";
import {
  Card,
  NumberedList,
  PageHero,
  PrimaryLink,
  SecondaryLink,
  Section,
} from "./public-parts.js";

const t = m.marketing.home;

/**
 * The home page of Spanish for Polish speakers. Its order follows a visitor's questions
 * (docs/product/verbysia/ESTUDIO-UX.md): what is this → let me try it → why for me → what do I get →
 * how does it work → what will I learn → what does it cost → what can I read for free. All content
 * is our own.
 */
export function VerbysiaHomePage() {
  useDocumentMeta(t.metaTitle, t.metaDescription);
  const { data: user } = useCurrentUser();
  const startTo = user ? "/wyzwanie-7-dni" : "/register";

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        image={{ name: "b1-u12-valencia", alt: t.heroImageAlt }}
      >
        <PrimaryLink to={startTo}>{t.primaryCta}</PrimaryLink>
        <SecondaryLink to="/metoda-puente">{t.secondaryCta}</SecondaryLink>
        <p className="basis-full text-sm text-primary/70 dark:text-surface/70">{t.trust}</p>
      </PageHero>

      <Section id="home-demo" title={t.demoTitle} lead={t.demoLead}>
        <DemoQuiz questions={t.demoQuestions} answerLanguage="es" ctaTo={startTo} />
        <p className="mt-6 max-w-2xl text-primary/80 dark:text-surface/80">
          {m.marketing.listening.homeLead}
        </p>
        <div className="mt-3">
          <SecondaryLink to="/test-sluchu">{m.marketing.listening.homeCta}</SecondaryLink>
        </div>
      </Section>

      <Section id="home-why" title={t.whyTitle} lead={t.whyLead}>
        <div className="grid gap-4 sm:grid-cols-3">
          {t.whyPoints.map((point) => (
            <Card key={point.title}>
              <h3 className="font-display text-lg font-bold">{point.title}</h3>
              <p className="mt-2 text-primary/80 dark:text-surface/80">{point.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="home-use" title={t.useTitle} lead={t.useLead}>
        <ul className="grid gap-4 md:grid-cols-3">
          {t.useCards.map((card) => (
            <li key={card.title}>
              <Card className="flex h-full flex-col">
                <h3 className="font-display text-lg font-bold">{card.title}</h3>
                <p className="mt-1 grow text-primary/80 dark:text-surface/80">{card.body}</p>
                <div className="mt-4">
                  <SecondaryLink to={card.to}>{card.cta}</SecondaryLink>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="home-phases" title={t.phasesTitle} lead={t.phasesLead}>
        <PhasesGrid />
      </Section>

      <Section id="home-program" title={t.programTitle}>
        <CourseLevels />
        <div className="mt-6">
          <NumberedList items={m.marketing.courseA1.units} />
        </div>
      </Section>

      <Section id="home-products" title={t.productsTitle}>
        <ProductCards />
        <div className="mt-4">
          <SecondaryLink to="/cennik">{t.productsCta}</SecondaryLink>
        </div>
      </Section>

      <GuideLinks />

      <Section id="home-faq" title={m.marketing.faq.title}>
        <dl className="max-w-3xl space-y-4">
          {m.marketing.faq.items.slice(0, 4).map((item) => (
            <div key={item.q}>
              <dt className="font-display font-bold">{item.q}</dt>
              <dd className="mt-1 text-primary/80 dark:text-surface/80">{item.a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4">
          <SecondaryLink to="/faq">{t.faqCta}</SecondaryLink>
        </div>
      </Section>

      <section className="my-10 rounded-3xl bg-primary px-6 py-10 text-surface dark:bg-night-paper">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">{t.finalTitle}</h2>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <PrimaryLink to={startTo}>{t.finalCta}</PrimaryLink>
          <ContactButtons compact />
        </div>
      </section>
    </div>
  );
}

export function CourseLevels() {
  const levels = [
    { id: "a1", to: "/kurs-a1", available: true },
    { id: "a2", available: true },
    { id: "b1", available: false },
    { id: "b2", available: false },
  ] as const;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {levels.map((level) => (
        <li key={level.id}>
          <Card className={`h-full ${level.available ? "" : "opacity-70"}`}>
            <p className="font-display text-3xl font-bold">{level.id.toUpperCase()}</p>
            <p className="mt-1">{m.common.levels[level.id]}</p>
            <p
              className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-bold ${
                level.available ? "bg-accent text-primary" : "bg-primary/10 dark:bg-surface/10"
              }`}
            >
              {level.available ? m.common.available : m.common.comingSoon}
            </p>
            {"to" in level ? (
              <div className="mt-3">
                <SecondaryLink to={level.to}>{m.marketing.courseA1.title}</SecondaryLink>
              </div>
            ) : null}
          </Card>
        </li>
      ))}
    </ul>
  );
}
