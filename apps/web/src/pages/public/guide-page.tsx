import type { Guide, GuideFile } from "@verbysia/contracts";
import { useLocation, useParams } from "react-router";

import { Link } from "../../components/app-link.js";
import { GrammarSections } from "../../components/grammar-sections.js";
import { guideFileAt, guideLanguages, sectionsOf } from "../../guides/guides.js";
import { useDocumentMeta } from "../../homepage/use-document-meta.js";
import { NotFoundPage } from "../not-found-page.js";
import {
  Card,
  PageHero,
  PrimaryLink,
  SecondaryLink,
  Section,
  SitePicture,
} from "./public-parts.js";

/** A day of the content files, written out in the page's language. */
function PageDate({ day, language }: { day: string; language: string }) {
  const format = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" });
  return <time dateTime={day}>{format.format(new Date(day))}</time>;
}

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
    <Card className="h-full overflow-hidden">
      {guide.image ? (
        // Decorative here: the title under it says what the article is about.
        <div className="-mx-5 -mt-5 mb-4">
          <SitePicture image={{ name: guide.image.name, alt: "" }} />
        </div>
      ) : null}
      <Heading className="font-display text-lg font-bold">
        <Link to={`${file.basePath}/${guide.slug}`} className="hover:underline">
          {guide.title}
        </Link>
      </Heading>
      <p className="mt-2 text-sm text-primary/80 dark:text-surface/80">{guide.metaDescription}</p>
      {guide.published ? (
        <p className="mt-3 text-sm text-primary/70 dark:text-surface/70">
          <PageDate day={guide.published} language={guideLanguages(file).instruction} />
        </p>
      ) : null}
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

/** Every guide, or blog article, of the page's course. */
export function GuideIndexPage() {
  const file = guideFileAt(useLocation().pathname);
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
  const updated = guide.published ? guide.updated : file.updated;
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
          {guide.published ? (
            <>
              {labels.published}: <PageDate day={guide.published} language={instruction} />
            </>
          ) : null}
          {guide.published && updated ? " · " : null}
          {updated ? (
            <>
              {labels.updated}: <PageDate day={updated} language={instruction} />
            </>
          ) : null}
        </p>
        {guide.image ? (
          <SitePicture image={guide.image} eager className="mt-5 max-w-3xl rounded-2xl" />
        ) : null}
        {guide.intro.map((paragraph) => (
          <p key={paragraph} className="mt-4 max-w-3xl text-lg leading-relaxed">
            {paragraph}
          </p>
        ))}
      </header>

      <GrammarSections sections={sectionsOf(guide)} language={taught} />

      <div className="mt-10">
        {guide.mistakes ? (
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
                    <p className="mt-2 text-sm text-primary/80 dark:text-surface/80">
                      {mistake.why}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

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

        {guide.links && labels.links ? (
          <Section id="guide-links" title={labels.links}>
            <ul className="list-disc space-y-1.5 pl-6">
              {guide.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="font-bold underline underline-offset-2">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {guide.sources && labels.sources ? (
          <Section id="guide-sources" title={labels.sources}>
            <ul className="list-disc space-y-1.5 pl-6 text-sm">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noreferrer" className="underline underline-offset-2">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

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

/** One public guide or blog article: free and indexable (content/guides, content/blog). */
export function GuidePage() {
  const { slug } = useParams();
  const file = guideFileAt(useLocation().pathname);
  const guide = file.guides.find((candidate) => candidate.slug === slug);
  return guide ? <GuideArticle key={guide.slug} file={file} guide={guide} /> : <NotFoundPage />;
}
