import { z } from "zod";

import { grammarSectionSchema, grammarTopicIdSchema } from "../grammar/grammar.schema.js";
import { plainText } from "./content-block.schema.js";
import { courseIdSchema } from "./course-file.schema.js";

const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(60);
const sitePath = z.string().regex(/^(\/[a-z0-9-]{1,40}){1,3}$/);
const isoDate = z.iso.date();
/** Search results cut longer titles and descriptions. */
const metaTitle = plainText(65);
const metaDescription = plainText(170).refine((text) => text.length >= 50, {
  error: "A meta description needs at least 50 characters.",
});

const guideSchema = z
  .strictObject({
    slug: slugSchema,
    /** A published grammar topic whose tables the guide shows after its introduction. */
    topicId: grammarTopicIdSchema.optional(),
    breadcrumb: plainText(40),
    metaTitle,
    metaDescription,
    title: plainText(90),
    intro: z.array(plainText(700)).min(1).max(4),
    /** The guide's own sections, after the topic's. */
    sections: z.array(grammarSectionSchema).min(1).max(8).optional(),
    mistakes: z
      .array(z.strictObject({ wrong: plainText(120), right: plainText(120), why: plainText(300) }))
      .min(1)
      .max(8),
    faq: z
      .array(z.strictObject({ question: plainText(150), answer: plainText(600) }))
      .min(1)
      .max(8),
    related: z.array(slugSchema).min(1).max(4),
  })
  .refine((guide) => guide.topicId !== undefined || guide.sections !== undefined, {
    error: "A guide needs a grammar topic or sections of its own.",
  });

/**
 * `content/guides/<courseId>.json`: a course's public guides — free, indexable articles for people
 * searching for an answer (SEO). Written in the course's instruction language. The web build
 * bundles and prerenders them; the API takes their search metadata from that build.
 */
export const guideFileSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    courseId: courseIdSchema,
    basePath: sitePath,
    /** The day the guides were last revised (sitemap and structured data). */
    updated: isoDate,
    index: z.strictObject({
      metaTitle,
      metaDescription,
      breadcrumb: plainText(40),
      title: plainText(90),
      lead: plainText(300),
    }),
    labels: z.strictObject({
      mistakes: plainText(60),
      wrong: plainText(20),
      right: plainText(20),
      faq: plainText(60),
      related: plainText(60),
      all: plainText(60),
      updated: plainText(30),
      ctaTitle: plainText(90),
      ctaText: plainText(400),
      ctaPrimary: plainText(60),
      ctaPrimaryTo: sitePath,
      ctaSecondary: plainText(60),
      ctaSecondaryTo: sitePath,
    }),
    guides: z.array(guideSchema).min(1).max(200),
  })
  .superRefine((file, context) => {
    const slugs = new Set(file.guides.map((guide) => guide.slug));
    if (slugs.size !== file.guides.length) {
      context.addIssue({ code: "custom", message: "Two guides share a slug." });
    }
    for (const guide of file.guides) {
      for (const slug of guide.related) {
        if (!slugs.has(slug) || slug === guide.slug) {
          context.addIssue({
            code: "custom",
            message: `${guide.slug}: bad related guide "${slug}".`,
          });
        }
      }
    }
  });
export type GuideFile = z.infer<typeof guideFileSchema>;
export type Guide = GuideFile["guides"][number];

/**
 * `prerendered.json` in the web build: the HTML of every indexable page's content, for readers
 * that run no JavaScript (many crawlers), and the guides' search metadata. Written by the web
 * build, read once by the API at start-up; never served as a file.
 */
export const prerenderedSiteSchema = z.strictObject({
  pages: z.record(z.string().startsWith("/"), z.string()),
  /** The questions and answers each page shows, by path (FAQPage structured data). */
  faqs: z.record(
    z.string().startsWith("/"),
    z.array(z.strictObject({ question: z.string(), answer: z.string() })),
  ),
  guides: z.array(
    z.strictObject({
      path: sitePath,
      language: z.string(),
      title: z.string(),
      description: z.string(),
      breadcrumb: z.string(),
      /** The guide index, for the breadcrumb trail of a guide (absent on the index itself). */
      parent: z.strictObject({ path: sitePath, name: z.string() }).optional(),
      updated: isoDate,
    }),
  ),
});
export type PrerenderedSite = z.infer<typeof prerenderedSiteSchema>;
