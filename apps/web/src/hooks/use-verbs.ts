import { skipToken, useQueries, useQuery } from "@tanstack/react-query";

import { instructionFor } from "../services/course-choice.js";
import { fetchVerb, fetchVerbTables } from "../services/verbs-api.js";

/** Verb tables are public, read-only content that changes only with a deploy: cached a while. */
const STALE_MS = 10 * 60 * 1000;

export function useVerbTables(languageCode: string | undefined) {
  return useQuery({
    queryKey: ["verbs", "list", languageCode, instructionFor(languageCode ?? "")],
    queryFn: languageCode === undefined ? skipToken : () => fetchVerbTables(languageCode),
    staleTime: STALE_MS,
    retry: 1,
  });
}

/** One verb's forms — only fetched once its row is opened (`verbId` undefined until then). */
export function useVerb(verbId: string | undefined) {
  return useQuery({
    queryKey: ["verbs", "verb", verbId],
    queryFn: verbId === undefined ? skipToken : () => fetchVerb(verbId),
    staleTime: STALE_MS,
    retry: 1,
  });
}

/** The tables of several languages at once (same cache entries as `useVerbTables`), to find
 * which languages have verbs at all. */
export function useVerbTablesOf(languageCodes: readonly string[]) {
  return useQueries({
    queries: languageCodes.map((code) => ({
      queryKey: ["verbs", "list", code, instructionFor(code)],
      queryFn: () => fetchVerbTables(code),
      staleTime: STALE_MS,
      retry: 1,
    })),
  });
}
