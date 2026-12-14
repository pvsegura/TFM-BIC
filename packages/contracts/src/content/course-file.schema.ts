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
    name: z.string().min(1).max(80),
    description: z.string().min(1).max(300),
    /** The course's own landing page for its market, with the link text. */
    landing: z
      .object({ path: z.string().startsWith("/").max(100), label: z.string().min(1).max(60) })
      .strict()
      .optional(),
  })
  .strict();

export const courseFileSchema = z
  .object({
    schemaVersion: z.literal(1),
    courses: z.array(courseEntrySchema).min(1).max(20),
  })
  .strict();

export type CourseEntry = z.infer<typeof courseEntrySchema>;
export type CourseFile = z.infer<typeof courseFileSchema>;
