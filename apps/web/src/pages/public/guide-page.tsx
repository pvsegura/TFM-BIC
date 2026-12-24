import type { Guide, GuideFile } from "@verbysia/contracts";
import { useParams } from "react-router";

import { Link } from "../../components/app-link.js";
import { GrammarSections } from "../../components/grammar-sections.js";
import { useCourse } from "../../course/use-course.js";
import { guideLanguages, guidesOf, sectionsOf } from "../../guides/guides.js";
import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import { NotFoundPage } from "../not-found-page.js";
import { Card, PageHero, PrimaryLink, SecondaryLink, Section } from "./public-parts.js";

function GuideCard({
  file,
  guide,
  heading: Heading = "h3",
}: {
  file: GuideFile;
  guide: Guide;
  heading?: "h2" | "h3";
}) {
  return (
    <Card className="h-full">
      <Heading className="font-display text-lg font-bold">
        <Link to={`${file.basePath}/${guide.slug}`} className="hover:underline">
          {guide.title}
        </Link>
      </Heading>
      <p className="mt-2 text-sm text-primary/80 dark:text-surface/80">{guide.metaDescription}</p>
    </Card>
  );
}

function StartCourse({ file }: { file: GuideFile }) {
  const { labels } = file;
  return (
    <Section id="guide-start" title={labels.ctaTitle} lead={labels.ctaText}>
      <div className="flex flex-wrap gap-3">
        <PrimaryLink to={labels.ctaPrimaryTo}>{labels.ctaPrimary}</PrimaryLink>
        <SecondaryLink to={labels.ctaSecondaryTo}>{labels.ctaSecondary}</SecondaryLink>
      </div>
    </Section>
  );
}

/** Every guide of the page's course. */
export function GuideIndexPage() {
  const file = guidesOf(useCourse().id);
  useDocumentMeta(file.index.metaTitle, file.index.metaDescription);
  return (
    <div className="pb-10">
      <PageHero title={file.index.title} lead={file.index.lead} />
      <ul className="grid gap-4 pb-10 md:grid-cols-2">
        {file.guides.map((guide) => (
          <li key={guide.slug}>
            <GuideCard file={file} guide={guide} heading="h2" />
          </li>
        ))}
      </ul>
      <StartCourse file={file} />
    </div>
  );
}

function GuideArticle({ file, guide }: { file: GuideFile; guide: Guide }) {
  useDocumentMeta(guide.metaTitle, guide.metaDescription);
  const { labels } = file;
  const { taught, instruction } = guideLanguages(file);
  const updated = new Intl.DateTimeFormat(instruction, { dateStyle: "long", timeZone: "UTC" });
  const related = guide.related.flatMap((slug) => file.guides.filter((g) => g.slug === slug));
  return (
    <article className="pb-10">
      <header className="pt-8">
        <Link to={file.basePath} className="text-sm underline underline-offset-2">
          {labels.all}
        </Link>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-sm text-primary/70 dark:text-surface/70">
          {labels.updated}:{" "}
          <time dateTime={file.updated}>{updated.format(new Date(file.updated))}</time>
        </p>
        {guide.intro.map((paragraph) => (
          <p key={paragraph} className="mt-4 max-w-3xl text-lg leading-relaxed">
            {paragraph}
          </p>
        ))}
      </header>

      <GrammarSections sections={sectionsOf(guide)} language={taught} />

      <div className="mt-10">
        <Section id="guide-mistakes" title={labels.mistakes}>
          <ul className="grid gap-4 md:grid-cols-2">
            {guide.mistakes.map((mistake) => (
              <li key={mistake.wrong}>
                <Card className="h-full">
                  <p>
                    <span className="font-bold">{labels.wrong}:</span> {mistake.wrong}
                  </p>
                  <p className="mt-1">
                    <span className="font-bold">{labels.right}:</span>{" "}
                    <strong>{mistake.right}</strong>
                  </p>
                  <p className="mt-2 text-sm text-primary/80 dark:text-surface/80">{mistake.why}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="guide-faq" title={labels.faq}>
          <dl className="max-w-3xl space-y-5">
            {guide.faq.map((item) => (
              <div key={item.question}>
                <dt className="font-display font-bold">{item.question}</dt>
                <dd className="mt-1 text-primary/80 dark:text-surface/80">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <StartCourse file={file} />

        <Section id="guide-related" title={labels.related}>
          <ul className="grid gap-4 md:grid-cols-3">
            {related.map((other) => (
              <li key={other.slug}>
                <GuideCard file={file} guide={other} />
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </article>
  );
}

/** One public guide: a free, indexable article (content/guides). */
export function GuidePage() {
  const { slug } = useParams();
  const file = guidesOf(useCourse().id);
  const guide = file.guides.find((candidate) => candidate.slug === slug);
  return guide ? <GuideArticle key={guide.slug} file={file} guide={guide} /> : <NotFoundPage />;
}
