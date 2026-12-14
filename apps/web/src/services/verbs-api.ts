import {
  verbListResponseSchema,
  verbResponseSchema,
  type VerbListResponse,
  type VerbResponse,
} from "@verbysia/contracts";

import { requestJson } from "./api-request.js";
import { instructionFor } from "../course/courses.js";

const enc = encodeURIComponent;

/** A language's verb tables (one row per verb), from the learner's course. Public. */
export async function fetchVerbTables(languageCode: string): Promise<VerbListResponse> {
  return verbListResponseSchema.parse(
    await requestJson(
      `/verbs?language=${enc(languageCode)}&instruction=${enc(instructionFor(languageCode))}`,
    ),
  );
}

/** One verb with every tense, form and construction. */
export async function fetchVerb(verbId: string): Promise<VerbResponse> {
  return verbResponseSchema.parse(await requestJson(`/verbs/${enc(verbId)}`));
}
