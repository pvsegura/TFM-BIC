import { isValidCourseId } from "@verbysia/domain";
import { z } from "zod";

import { languageIdSchema } from "./identifiers.schema.js";

/** A well-formed course id (whether it is offered is the server's business). */
export const courseIdSchema = z
  .string()
  .refine(isValidCourseId, { error: "Expected a course id such as xx-yy." });

/**
 * `content/courses.json`: the courses Verbysia offers. The texts are written in the course's own
 * instruction language (a learner recognises their course whatever page they are on). The web
 * bundles this file, so the interface knows the course of a page before anything loads.
 */
export const courseEntrySchema = z
  .object({
    id: courseIdSchema,
    language: languageIdSchema,
    instruction: languageIdSchema,
    /** `""` for the course served from the site root, otherwise e.g. `/xx`. */
    pathPrefix: z.string().max(11),
    /** The course's home page: where choosing the course leads (the site root is the course chooser). */
    home: z.string().startsWith("/").max(100),
    /** Where the course's study sections live (lessons, vocabulary, grammar…), e.g. `/xx/learn`. */
    studyBase: z.string().regex(/^(\/[a-z0-9-]{1,20}){1,3}$/),
    /** The course's price list (its own page, in its learners' language). */
    pricing: z.string().startsWith("/").max(100),
    /** The course's printed books: what they are and where to buy them. */
    books: z.string().startsWith("/").max(100),
    /**
     * First path segments of pages that belong to this course without carrying its prefix (the
     * root course's marketing pages, e.g. "kurs-a1"): they always show this course.
     */
    pages: z
      .array(z.string().regex(/^[a-z0-9-]{1,40}$/))
      .max(50)
      .default([]),
    name: z.string().min(1).max(80),
    description: z.string().min(1).max(300),
    /** The button that opens the course on the course chooser (/). */
    cta: z.string().min(1).max(60),
  })
  .strict();

export const courseFileSchema = z
  .object({
    schemaVersion: z.literal(1),
    courses: z.array(courseEntrySchema).min(1).max(20),
  })
  .strict()
  .refine(
    (file) => {
      const pages = file.courses.flatMap((course) => course.pages);
      return new Set(pages).size === pages.length;
    },
    { error: "A page belongs to one course only." },
  );

export type CourseEntry = z.infer<typeof courseEntrySchema>;
export type CourseFile = z.infer<typeof courseFileSchema>;
