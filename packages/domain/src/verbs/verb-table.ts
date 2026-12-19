import type { Brand } from "@verbysia/shared";

import { isValidContentId } from "../content/content-id.js";
import type { ContentStatus } from "../content/content-status.js";
import type { LanguageId } from "../language/language-id.js";

/**
 * Verb tables: every form of a language's verbs, with how each form sounds, grouped in tables
 * (for example irregular and regular verbs). Read from
 * `content/languages/<languageId>/verbs/<tableId>.json`. The forms are content written by an
 * offline generator (infrastructure/verbs), never computed here: which tenses, persons and
 * constructions a language has is data, so nothing in the application knows any grammar.
 * Read-only reference: no progress is kept, so nothing here is personal data.
 */

/** A verb's permanent id: a language-prefixed slug such as `es-hacer`. */
export type VerbId = Brand<string, "VerbId">;
/** A table's permanent id: a language-prefixed slug such as `es-verbs-irregular`. */
export type VerbTableId = Brand<string, "VerbTableId">;

export class InvalidVerbIdError extends Error {
  constructor(value: string) {
    super(
      `"${value}" is not a valid verb or verb table id (expected lowercase letters, digits and single hyphens, starting with a letter, at most 64 characters).`,
    );
    this.name = "InvalidVerbIdError";
  }
}

/** No published verb has this id. */
export class VerbNotFoundError extends Error {
  constructor(verbId: string) {
    super(`Verb "${verbId}" was not found.`);
    this.name = "VerbNotFoundError";
  }
}

export function isValidVerbId(value: string): boolean {
  return isValidContentId(value);
}

export function createVerbId(value: string): VerbId {
  if (!isValidVerbId(value)) throw new InvalidVerbIdError(value);
  return value as VerbId;
}

export function createVerbTableId(value: string): VerbTableId {
  if (!isValidVerbId(value)) throw new InvalidVerbIdError(value);
  return value as VerbTableId;
}

/** A written form and how it sounds (a phonetic transcription), e.g. ["hago", "[ˈago]"]. */
export type SpokenForm = readonly [text: string, pronunciation: string];

/** A tense or a non-finite form: its id, its name in the language, and its translation. */
export interface VerbLabel {
  id: string;
  name: string;
  translation: string;
}

/** A verb + verb construction (a periphrasis): its pattern and what it means. */
export interface VerbConstruction {
  id: string;
  pattern: string;
  meaning: string;
}

export interface Verb {
  id: VerbId;
  infinitive: string;
  translation: string;
  pronunciation: string;
  /** Non-finite forms by label id. */
  forms: Readonly<Record<string, SpokenForm>>;
  /** One row per tense id, one slot per person; `null` where the form does not exist. */
  tenses: Readonly<Record<string, readonly (SpokenForm | null)[]>>;
  /** The verb inside each construction, by construction id. */
  constructions?: Readonly<Record<string, SpokenForm>> | undefined;
  /** The Polish equivalent of each form, slot by slot ("yo hago" → "ja robię"), when it has one. */
  glosses?:
    | {
        tenses: Readonly<Record<string, readonly (string | null)[]>>;
        forms: Readonly<Record<string, string>>;
      }
    | undefined;
}

export interface VerbTable {
  id: VerbTableId;
  languageId: LanguageId;
  status: ContentStatus;
  order: number;
  /** The language the title, translations and meanings are written in. */
  instructionLanguage: LanguageId;
  title: string;
  description: string;
  /** Person labels, in the order of every tense row. */
  persons: readonly string[];
  tenses: readonly VerbLabel[];
  forms: readonly VerbLabel[];
  constructions: readonly VerbConstruction[];
  verbs: readonly Verb[];
}

/** Tables in display order. */
export function sortVerbTables<T extends Pick<VerbTable, "order" | "id">>(
  tables: readonly T[],
): T[] {
  return [...tables].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
