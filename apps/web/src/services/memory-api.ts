import {
  memoryReviewResponseSchema,
  memorySessionResponseSchema,
  memoryStatsResponseSchema,
  type MemoryReviewRequest,
  type MemoryReviewResponse,
  type MemorySessionResponse,
  type MemoryStatsResponse,
} from "@verbysia/contracts";

import { ACTIVE_COURSE } from "../course/courses.js";
import { requestJson } from "./api-request.js";

/** The trainer practises the language of the page's course, the one its question names. */
const MEMORY_LANGUAGE = ACTIVE_COURSE.language;

export async function fetchMemorySession(limit = 20): Promise<MemorySessionResponse> {
  return memorySessionResponseSchema.parse(
    await requestJson(`/memory/session?language=${MEMORY_LANGUAGE}&limit=${String(limit)}`),
  );
}

export async function fetchMemoryStats(): Promise<MemoryStatsResponse> {
  return memoryStatsResponseSchema.parse(
    await requestJson(`/memory/stats?language=${MEMORY_LANGUAGE}`),
  );
}

export async function submitMemoryReview(
  review: MemoryReviewRequest,
): Promise<MemoryReviewResponse> {
  return memoryReviewResponseSchema.parse(
    await requestJson("/memory/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(review),
    }),
  );
}
