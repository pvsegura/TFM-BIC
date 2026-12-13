import path from "node:path";

import type { VerbTableRepository } from "@verbysia/application";
import { verbTableFileSchema } from "@verbysia/contracts";
import type { ContentCatalog, LanguageId, Verb, VerbId, VerbTable } from "@verbysia/domain";

import type { ContentIssue } from "./content-validation.error.js";
import { readDirectory, readParsedJson } from "./load-content-catalog.js";

/**
 * Verb tables are generated (infrastructure/verbs) and hold every form of hundreds of verbs, so
 * they get a larger, still bounded, limit than hand-written content files.
 */
export const MAX_VERB_TABLE_BYTES = 2 * 1024 * 1024;

export type LoadVerbTablesResult =
  { ok: true; tables: VerbTable[] } | { ok: false; issues: ContentIssue[] };

/**
 * Reads the verb tables — `content/languages/<languageId>/verbs/<tableId>.json` — and checks them
 * against the already-validated catalog: the language must be declared, the file must sit in its
 * language's folder and be named after its id, table and verb ids must carry the language prefix
 * and be unique across all tables. Returns every problem. Only paths found by listing the tree are
 * read; no request input ever reaches here.
 */
export async function loadVerbTables(
  contentRoot: string,
  catalog: Pick<ContentCatalog, "languages">,
): Promise<LoadVerbTablesResult> {
  const issues: ContentIssue[] = [];
  const tables: VerbTable[] = [];
  const tableIds = new Set<string>();
  const verbIds = new Set<string>();

  for (const language of catalog.languages) {
    const dir = path.join(contentRoot, "languages", language.code, "verbs");
    for (const entry of (await readDirectory(dir)) ?? []) {
      if (!entry.isFile() || !entry.name.endsWith(".json")) continue;
      const location = `languages/${language.code}/verbs/${entry.name}`;
      const file = await readParsedJson(
        verbTableFileSchema,
        path.join(dir, entry.name),
        location,
        issues,
        MAX_VERB_TABLE_BYTES,
      );
      if (!file) continue;
      const problems: string[] = [];
      const prefix = `${language.code}-`;
      if (file.languageId !== language.code)
        problems.push(
          `languageId "${file.languageId}" does not match its folder "${language.code}".`,
        );
      if (entry.name !== `${file.id}.json`)
        problems.push(`File must be named "${file.id}.json" (its id).`);
      if (!file.id.startsWith(prefix))
        problems.push(`id "${file.id}" must start with its language prefix "${prefix}".`);
      if (tableIds.has(file.id)) problems.push(`Duplicate verb table id "${file.id}".`);
      tableIds.add(file.id);
      for (const verb of file.verbs) {
        if (!verb.id.startsWith(prefix))
          problems.push(`verb id "${verb.id}" must start with "${prefix}".`);
        if (verbIds.has(verb.id)) problems.push(`Duplicate verb id "${verb.id}".`);
        verbIds.add(verb.id);
      }
      if (problems.length > 0) {
        for (const message of problems) issues.push({ location, message });
        continue;
      }
      tables.push({ ...file });
    }
  }

  return issues.length === 0 ? { ok: true, tables } : { ok: false, issues };
}

/** A `VerbTableRepository` over the validated tables, held in memory. Read-only. */
export class CatalogVerbRepository implements VerbTableRepository {
  private readonly byLanguage = new Map<LanguageId, VerbTable[]>();
  private readonly byVerb = new Map<VerbId, { table: VerbTable; verb: Verb }>();

  constructor(tables: readonly VerbTable[]) {
    for (const table of tables) {
      const siblings = this.byLanguage.get(table.languageId) ?? [];
      siblings.push(table);
      this.byLanguage.set(table.languageId, siblings);
      for (const verb of table.verbs) this.byVerb.set(verb.id, { table, verb });
    }
  }

  listTables(languageId: LanguageId): Promise<readonly VerbTable[]> {
    return Promise.resolve(this.byLanguage.get(languageId) ?? []);
  }

  findVerb(verbId: VerbId): Promise<{ table: VerbTable; verb: Verb } | null> {
    return Promise.resolve(this.byVerb.get(verbId) ?? null);
  }
}
