import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

import {
  contentFileSchema,
  exerciseFileSchema,
  imageCreditsSchema,
  languageFileSchema,
  phoneticFileSchema,
  vocabularyFileSchema,
} from "@verbysia/contracts";
import {
  isValidLanguageId,
  isValidLevelId,
  validateContentCatalog,
  type ContentCatalog,
  type ContentItem,
  type Exercise,
  type Language,
  type LanguageLevel,
  type PhoneticRepresentation,
  type PhoneticTopic,
  type VocabularyCategory,
  type VocabularyItem,
} from "@verbysia/domain";

import type { ContentIssue } from "./content-validation.error.js";

/** Content files are small hand-authored JSON. A hard cap means an accidental
 * (or malicious) huge file is rejected before it is read into memory. */
export const MAX_CONTENT_FILE_BYTES = 256 * 1024;

/** How many files of a folder are read at once. The tree holds thousands of small files, so reading
 * them one by one is mostly waiting; a bound keeps open files and memory low. */
const FILES_READ_AT_ONCE = 64;

export type LoadContentResult =
  { ok: true; catalog: ContentCatalog } | { ok: false; issues: ContentIssue[] };

interface SchemaIssueLike {
  path: readonly PropertyKey[];
  message: string;
}

export function describeSchemaIssue(issue: SchemaIssueLike): string {
  const where = issue.path.map(String).join(".");
  return where.length > 0 ? `${where}: ${issue.message}` : issue.message;
}

/** Sorted so the result never depends on the file system's enumeration order. */
export async function readDirectory(directory: string) {
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    return entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  } catch {
    return null;
  }
}

/** Reads and parses one JSON file. Any failure is recorded as an issue and
 * yields `undefined`. Symlinks and non-files never reach here (callers only
 * pass real files), and no request-derived text is ever part of a path. */
export async function readJson(
  absolute: string,
  location: string,
  issues: ContentIssue[],
  maxBytes: number = MAX_CONTENT_FILE_BYTES,
): Promise<unknown> {
  try {
    const { size } = await stat(absolute);
    if (size > maxBytes) {
      issues.push({
        location,
        message: `File is too large (${String(size)} bytes; the limit is ${String(maxBytes)}).`,
      });
      return undefined;
    }
    return JSON.parse(await readFile(absolute, "utf8")) as unknown;
  } catch (error) {
    const reason =
      error instanceof SyntaxError ? "File is not valid JSON." : "File could not be read.";
    issues.push({ location, message: reason });
    return undefined;
  }
}

/** The part of a file schema (contracts, Zod) the loaders use. */
interface FileSchema<T> {
  safeParse(
    raw: unknown,
  ): { success: true; data: T } | { success: false; error: { issues: readonly SchemaIssueLike[] } };
}

/** `readJson`, then the file's schema. Every schema issue is recorded; `undefined` then. */
export async function readParsedJson<T>(
  schema: FileSchema<T>,
  absolute: string,
  location: string,
  issues: ContentIssue[],
  maxBytes?: number,
): Promise<T | undefined> {
  const raw = await readJson(absolute, location, issues, maxBytes);
  if (raw === undefined) {
    return undefined;
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      issues.push({ location, message: describeSchemaIssue(issue) });
    }
    return undefined;
  }
  return parsed.data;
}

/** Where a file was found: its language folder, its level folder for level-scoped content, and
 * its file name. */
interface ExpectedLocation {
  languageId: string;
  levelId?: string;
  fileName: string;
}

/** A file must sit where it says it belongs: its folder names its language (and, for
 * level-scoped content, its level), and its file name is its id. Records every mismatch; true
 * when there is none. */
function isWhereItSaysItIs(
  file: { id: string; languageId: string; levelId?: string | undefined },
  expected: ExpectedLocation,
  location: string,
  issues: ContentIssue[],
): boolean {
  let consistent = true;
  if (file.languageId !== expected.languageId) {
    issues.push({
      location,
      message: `languageId "${file.languageId}" does not match its folder "${expected.languageId}".`,
    });
    consistent = false;
  }
  if (expected.levelId !== undefined && file.levelId !== expected.levelId) {
    issues.push({
      location,
      message: `levelId "${String(file.levelId)}" does not match its folder "${expected.levelId}".`,
    });
    consistent = false;
  }
  if (expected.fileName !== `${file.id}.json`) {
    issues.push({ location, message: `File must be named "${file.id}.json" (its id).` });
    consistent = false;
  }
  return consistent;
}

type FileLoader<T> = (
  absolute: string,
  location: string,
  expected: ExpectedLocation,
  issues: ContentIssue[],
) => Promise<T | undefined>;

async function loadContentFile(
  absolute: string,
  location: string,
  expected: ExpectedLocation,
  issues: ContentIssue[],
): Promise<ContentItem | undefined> {
  const file = await readParsedJson(contentFileSchema, absolute, location, issues);
  if (!file || !isWhereItSaysItIs(file, expected, location, issues)) {
    return undefined;
  }

  return {
    id: file.id,
    languageId: file.languageId,
    levelId: file.levelId,
    type: file.type,
    status: file.status,
    order: file.order,
    instructionLanguage: file.instructionLanguage,
    ...(file.access === undefined ? {} : { access: file.access }),
    ...(file.unit === undefined ? {} : { unit: file.unit }),
    title: file.title,
    description: file.description,
    blocks: file.blocks,
  };
}

async function loadExerciseFile(
  absolute: string,
  location: string,
  expected: ExpectedLocation,
  issues: ContentIssue[],
): Promise<Exercise | undefined> {
  const file = await readParsedJson(exerciseFileSchema, absolute, location, issues);
  if (!file) {
    return undefined;
  }

  // The format's own `schemaVersion` is not part of the exercise; everything else is, and the
  // assignment to `Exercise` is checked by the compiler, so the file format and the domain
  // model cannot drift apart unnoticed.
  const { schemaVersion: _formatVersion, ...exercise } = file;
  return isWhereItSaysItIs(exercise, expected, location, issues) ? exercise : undefined;
}

interface LoadedVocabulary {
  category: VocabularyCategory;
  items: VocabularyItem[];
}

/**
 * One category file: its category and every entry in it. The file must sit in its language's
 * `vocabulary/` folder and be named after its category id; its entries take the language, the
 * category and the instruction language from the file, so an entry can never disagree with them.
 */
async function loadVocabularyFile(
  absolute: string,
  location: string,
  expected: ExpectedLocation,
  issues: ContentIssue[],
): Promise<LoadedVocabulary | undefined> {
  const file = await readParsedJson(vocabularyFileSchema, absolute, location, issues);
  if (!file || !isWhereItSaysItIs(file, expected, location, issues)) {
    return undefined;
  }

  const { languageId, instructionLanguage } = file;
  return {
    category: {
      id: file.id,
      languageId,
      status: file.status,
      order: file.order,
      instructionLanguage,
      ...(file.access === undefined ? {} : { access: file.access }),
      title: file.title,
      description: file.description,
    },
    items: file.items.map((item) => ({
      ...item,
      languageId,
      categoryId: file.id,
      instructionLanguage,
    })),
  };
}

interface LoadedPhonetics {
  topic: PhoneticTopic;
  items: PhoneticRepresentation[];
}

/**
 * One topic file: its topic and every representation in it. The file must sit in its language's
 * `phonetics/` folder and be named after its topic id; its representations take the language, the
 * topic and the instruction language from the file, so a representation can never disagree with
 * them.
 */
async function loadPhoneticFile(
  absolute: string,
  location: string,
  expected: ExpectedLocation,
  issues: ContentIssue[],
): Promise<LoadedPhonetics | undefined> {
  const file = await readParsedJson(phoneticFileSchema, absolute, location, issues);
  if (!file || !isWhereItSaysItIs(file, expected, location, issues)) {
    return undefined;
  }

  const { languageId, instructionLanguage } = file;
  return {
    topic: {
      id: file.id,
      languageId,
      status: file.status,
      order: file.order,
      instructionLanguage,
      title: file.title,
      description: file.description,
    },
    items: file.items.map((item) => ({
      ...item,
      languageId,
      topicId: file.id,
      instructionLanguage,
    })),
  };
}

/** Reads every `.json` file in one folder with `load`, several at once, handing on what is valid and
 * recording the problems in name order, whichever read ends first. */
async function loadFolder<T>(
  directory: string,
  location: string,
  scope: { languageId: string; levelId?: string },
  load: FileLoader<T>,
  onLoaded: (loaded: T) => void,
  issues: ContentIssue[],
): Promise<void> {
  const files = ((await readDirectory(directory)) ?? []).filter(
    (file) => file.isFile() && file.name.endsWith(".json"),
  );
  for (let start = 0; start < files.length; start += FILES_READ_AT_ONCE) {
    const batch = await Promise.all(
      files.slice(start, start + FILES_READ_AT_ONCE).map(async (file) => {
        const fileIssues: ContentIssue[] = [];
        const loaded = await load(
          path.join(directory, file.name),
          `${location}/${file.name}`,
          { ...scope, fileName: file.name },
          fileIssues,
        );
        return { loaded, fileIssues };
      }),
    );
    for (const { loaded, fileIssues } of batch) {
      issues.push(...fileIssues);
      if (loaded) {
        onLoaded(loaded);
      }
    }
  }
}

async function loadLevel(
  languageDir: string,
  languageId: string,
  levelName: string,
  catalog: { content: ContentItem[]; exercises: Exercise[] },
  issues: ContentIssue[],
): Promise<void> {
  const levelLocation = `languages/${languageId}/levels/${levelName}`;
  if (!isValidLevelId(levelName)) {
    issues.push({
      location: levelLocation,
      message: `Folder "${levelName}" is not a CEFR level id.`,
    });
    return;
  }

  const levelDir = path.join(languageDir, "levels", levelName);
  const scope = { languageId, levelId: levelName };
  await loadFolder(
    path.join(levelDir, "content"),
    `${levelLocation}/content`,
    scope,
    loadContentFile,
    (item) => catalog.content.push(item),
    issues,
  );
  await loadFolder(
    path.join(levelDir, "exercises"),
    `${levelLocation}/exercises`,
    scope,
    loadExerciseFile,
    (exercise) => catalog.exercises.push(exercise),
    issues,
  );
}

async function loadLanguage(
  languagesDir: string,
  languageId: string,
  catalog: {
    languages: Language[];
    languageLevels: LanguageLevel[];
    content: ContentItem[];
    exercises: Exercise[];
    vocabularyCategories: VocabularyCategory[];
    vocabulary: VocabularyItem[];
    phoneticTopics: PhoneticTopic[];
    phonetics: PhoneticRepresentation[];
  },
  issues: ContentIssue[],
): Promise<void> {
  const languageLocation = `languages/${languageId}`;
  if (!isValidLanguageId(languageId)) {
    issues.push({
      location: languageLocation,
      message: `Folder name "${languageId}" is not a valid language id (expected a lowercase ISO 639 code).`,
    });
    return;
  }

  const languageDir = path.join(languagesDir, languageId);
  const fileLocation = `${languageLocation}/language.json`;
  const siblings = (await readDirectory(languageDir)) ?? [];
  if (siblings.some((entry) => entry.isFile() && entry.name === "language.json")) {
    const file = await readParsedJson(
      languageFileSchema,
      path.join(languageDir, "language.json"),
      fileLocation,
      issues,
    );
    if (file && file.code !== languageId) {
      issues.push({
        location: fileLocation,
        message: `code "${file.code}" does not match its folder "${languageId}".`,
      });
    } else if (file) {
      catalog.languages.push({
        code: file.code,
        name: file.name,
        nativeName: file.nativeName,
        locale: file.locale,
        direction: file.direction,
        isActive: file.isActive,
        ...(file.courses ? { courses: file.courses } : {}),
      });
      for (const level of file.levels) {
        catalog.languageLevels.push({
          languageId: file.code,
          levelId: level.id,
          status: level.status,
        });
      }
    }
  } else {
    issues.push({ location: languageLocation, message: "Missing language.json." });
  }

  const levelFolders = (await readDirectory(path.join(languageDir, "levels"))) ?? [];
  for (const folder of levelFolders) {
    if (folder.isDirectory()) {
      await loadLevel(languageDir, languageId, folder.name, catalog, issues);
    }
  }

  // Language-scoped content: one folder per kind, directly under the language.
  const scope = { languageId };
  await loadFolder(
    path.join(languageDir, "vocabulary"),
    `${languageLocation}/vocabulary`,
    scope,
    loadVocabularyFile,
    ({ category, items }) => {
      catalog.vocabularyCategories.push(category);
      catalog.vocabulary.push(...items);
    },
    issues,
  );
  await loadFolder(
    path.join(languageDir, "phonetics"),
    `${languageLocation}/phonetics`,
    scope,
    loadPhoneticFile,
    ({ topic, items }) => {
      catalog.phoneticTopics.push(topic);
      catalog.phonetics.push(...items);
    },
    issues,
  );
}

/**
 * Reads the whole content tree under `contentRoot` and validates it: every
 * file against its schema, every file against its location, and the catalog as
 * a whole (duplicate ids, ordering, honest availability). Returns *every*
 * problem, not just the first. Nothing here — and no HTTP input — chooses which
 * paths are read: the only paths touched are those found by listing the tree.
 *
 *   content/languages/<languageId>/language.json
 *   content/languages/<languageId>/levels/<levelId>/content/<contentId>.json
 *   content/languages/<languageId>/levels/<levelId>/exercises/<exerciseId>.json
 *   content/languages/<languageId>/vocabulary/<categoryId>.json
 *   content/languages/<languageId>/phonetics/<topicId>.json
 */
/**
 * Every image a content item uses must exist in content/images and have an entry in
 * content/images/credits.json (where it comes from and under which licence) — the books print
 * those credits, and nothing without a known licence is published.
 */
async function checkImageCredits(
  contentRoot: string,
  content: readonly ContentItem[],
  issues: ContentIssue[],
): Promise<void> {
  const used = new Map<string, string>();
  for (const item of content) {
    for (const block of item.blocks) {
      if (block.type === "image" && !used.has(block.asset)) used.set(block.asset, item.id);
    }
  }
  if (used.size === 0) return;
  const imagesDir = path.join(contentRoot, "images");
  const files = new Set(((await readDirectory(imagesDir)) ?? []).map((entry) => entry.name));
  const credits = files.has("credits.json")
    ? await readParsedJson(
        imageCreditsSchema,
        path.join(imagesDir, "credits.json"),
        "images/credits.json",
        issues,
      )
    : undefined;
  for (const [asset, itemId] of used) {
    if (!files.has(asset)) {
      issues.push({
        location: `content ${itemId}`,
        message: `image "${asset}" is not in content/images.`,
      });
    } else if (!credits?.[asset]) {
      issues.push({
        location: "images/credits.json",
        message: `image "${asset}" has no source/licence entry.`,
      });
    }
  }
}

export async function loadContentCatalog(contentRoot: string): Promise<LoadContentResult> {
  const languagesDir = path.join(contentRoot, "languages");
  const languageFolders = await readDirectory(languagesDir);
  if (languageFolders === null) {
    return { ok: false, issues: [{ location: "languages", message: "Content folder not found." }] };
  }

  const issues: ContentIssue[] = [];
  const catalog = {
    languages: [] as Language[],
    languageLevels: [] as LanguageLevel[],
    content: [] as ContentItem[],
    exercises: [] as Exercise[],
    vocabularyCategories: [] as VocabularyCategory[],
    vocabulary: [] as VocabularyItem[],
    phoneticTopics: [] as PhoneticTopic[],
    phonetics: [] as PhoneticRepresentation[],
  };

  for (const folder of languageFolders) {
    if (folder.isDirectory()) {
      await loadLanguage(languagesDir, folder.name, catalog, issues);
    }
  }

  await checkImageCredits(contentRoot, catalog.content, issues);

  if (issues.length === 0) {
    for (const issue of validateContentCatalog(catalog)) {
      issues.push({ location: "catalog", message: issue.message });
    }
  }

  return issues.length === 0 ? { ok: true, catalog } : { ok: false, issues };
}
