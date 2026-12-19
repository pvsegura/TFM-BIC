import { CONTENT_STATUSES, createVerbId, createVerbTableId, isValidVerbId } from "@verbysia/domain";
import { z } from "zod";

import { plainText } from "../content/content-block.schema.js";
import { languageIdSchema } from "../content/identifiers.schema.js";
import { CONTENT_SCHEMA_VERSION } from "../content/language-file.schema.js";

const ID_ERROR = "Expected a lowercase slug such as es-hacer.";

export const verbIdSchema = z
  .string()
  .refine(isValidVerbId, { error: ID_ERROR })
  .transform(createVerbId);

export const verbTableIdSchema = z
  .string()
  .refine(isValidVerbId, { error: ID_ERROR })
  .transform(createVerbTableId);

/** A label id (tense, form, construction): a slug, possibly camel-cased (subjuntivoImperfecto). */
const labelId = z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{0,47}$/);

/** [written form, pronunciation]. */
const spokenForm = z.tuple([plainText(120), plainText(200)]);

const labelSchema = z.strictObject({
  id: labelId,
  name: plainText(80),
  translation: plainText(200),
});

const constructionSchema = z.strictObject({
  id: labelId,
  pattern: plainText(80),
  meaning: plainText(200),
});

/**
 * The Polish equivalent of each Spanish form, slot by slot ("yo hago" → "ja robię"). Only the
 * written form: the Polish pronunciation is not shown per cell.
 */
const glossSchema = z.strictObject({
  tenses: z.record(labelId, z.array(plainText(120).nullable()).min(1).max(10)),
  forms: z.record(labelId, plainText(120)),
});

const verbSchema = z.strictObject({
  id: verbIdSchema,
  infinitive: plainText(60),
  translation: plainText(200),
  pronunciation: plainText(120),
  forms: z.record(labelId, spokenForm),
  tenses: z.record(labelId, z.array(spokenForm.nullable()).min(1).max(10)),
  constructions: z.record(labelId, spokenForm).optional(),
  glosses: glossSchema.optional(),
});

/**
 * One verb table: `content/languages/<languageId>/verbs/<tableId>.json` (the file name is its
 * id), written by infrastructure/verbs. Strict, like every content file; every row must name a
 * tense, form or construction the table declares and have one slot per person.
 */
export const verbTableFileSchema = z
  .strictObject({
    schemaVersion: z.literal(CONTENT_SCHEMA_VERSION),
    id: verbTableIdSchema,
    languageId: languageIdSchema,
    status: z.enum(CONTENT_STATUSES),
    order: z.number().int().min(1).max(100_000),
    instructionLanguage: languageIdSchema,
    title: plainText(120),
    description: plainText(300),
    persons: z.array(plainText(60)).min(1).max(10),
    tenses: z.array(labelSchema).min(1).max(30),
    forms: z.array(labelSchema).max(10),
    constructions: z.array(constructionSchema).max(40),
    verbs: z.array(verbSchema).min(1).max(2000),
  })
  .superRefine((file, ctx) => {
    const tenses = new Set(file.tenses.map((t) => t.id));
    const forms = new Set(file.forms.map((f) => f.id));
    const constructions = new Set(file.constructions.map((c) => c.id));
    const seen = new Set<string>();
    for (const [index, verb] of file.verbs.entries()) {
      const at = (message: string) => {
        ctx.addIssue({ code: "custom", message, path: ["verbs", index] });
      };
      if (seen.has(verb.id)) at(`Duplicate verb id "${verb.id}".`);
      seen.add(verb.id);
      for (const [tense, row] of Object.entries(verb.tenses)) {
        if (!tenses.has(tense)) at(`${verb.id}: tense "${tense}" is not declared.`);
        if (row.length !== file.persons.length)
          at(`${verb.id}: tense "${tense}" needs one slot per person.`);
      }
      for (const form of Object.keys(verb.forms)) {
        if (!forms.has(form)) at(`${verb.id}: form "${form}" is not declared.`);
      }
      for (const construction of Object.keys(verb.constructions ?? {})) {
        if (!constructions.has(construction))
          at(`${verb.id}: construction "${construction}" is not declared.`);
      }
      for (const [tense, row] of Object.entries(verb.glosses?.tenses ?? {})) {
        if (!tenses.has(tense)) at(`${verb.id}: gloss of tense "${tense}" is not declared.`);
        if (row.length !== file.persons.length)
          at(`${verb.id}: gloss of tense "${tense}" needs one slot per person.`);
      }
      for (const form of Object.keys(verb.glosses?.forms ?? {})) {
        if (!forms.has(form)) at(`${verb.id}: gloss of form "${form}" is not declared.`);
      }
    }
  });
export type VerbTableFile = z.infer<typeof verbTableFileSchema>;

// --- API -----------------------------------------------------------------------------------

export const verbListQuerySchema = z.strictObject({
  language: languageIdSchema,
  /** The learner's language: picks the course when the language is taught in several. */
  instruction: languageIdSchema.optional(),
});

export const verbParamSchema = z.strictObject({ verbId: verbIdSchema });

/** One verb in the list: enough to find it and to show its row, not its forms. */
export const verbSummaryResponseSchema = z.object({
  id: z.string(),
  infinitive: z.string(),
  translation: z.string(),
  pronunciation: z.string(),
});
export type VerbSummaryResponse = z.infer<typeof verbSummaryResponseSchema>;

export const verbListResponseSchema = z.object({
  tables: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      description: z.string(),
      verbs: z.array(verbSummaryResponseSchema),
    }),
  ),
});
export type VerbListResponse = z.infer<typeof verbListResponseSchema>;

const spokenResponse = { text: z.string(), pronunciation: z.string() };

/** One verb in full: every tense row labelled with its person, ready to show. */
export const verbResponseSchema = verbSummaryResponseSchema.extend({
  tableId: z.string(),
  forms: z.array(
    z.object({
      name: z.string(),
      translation: z.string(),
      gloss: z.string().nullable(),
      ...spokenResponse,
    }),
  ),
  tenses: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      translation: z.string(),
      rows: z.array(
        z.object({
          person: z.string(),
          text: z.string().nullable(),
          pronunciation: z.string().nullable(),
          /** The Polish equivalent of this form ("ja robię"), when the verb has one. */
          gloss: z.string().nullable(),
        }),
      ),
    }),
  ),
  constructions: z.array(z.object({ pattern: z.string(), meaning: z.string(), ...spokenResponse })),
});
export type VerbResponse = z.infer<typeof verbResponseSchema>;
