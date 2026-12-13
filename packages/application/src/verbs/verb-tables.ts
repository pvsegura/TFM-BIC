import {
  VerbNotFoundError,
  isPublished,
  resolveCourse,
  sortVerbTables,
  type Language,
  type LanguageId,
  type Verb,
  type VerbId,
  type VerbTable,
} from "@verbysia/domain";

/**
 * Where verb tables come from. Storage only: it returns every status, and deciding what a
 * student may see belongs to the use cases below.
 */
export interface VerbTableRepository {
  listTables(languageId: LanguageId): Promise<readonly VerbTable[]>;
  findVerb(verbId: VerbId): Promise<{ table: VerbTable; verb: Verb } | null>;
}

/** Where a language's courses come from, to pick the learner's one. */
export interface VerbLanguageLookup {
  findLanguage(languageId: LanguageId): Promise<Pick<Language, "courses"> | null>;
}

/**
 * A language's published verb tables, in display order. When the language is taught in several
 * courses and the learner's language is given, only that course's tables are listed (the
 * language's first course when the learner's has none), so translations never mix languages.
 */
export class ListVerbTablesUseCase {
  constructor(
    private readonly repository: VerbTableRepository,
    private readonly languages?: VerbLanguageLookup,
  ) {}

  async execute(input: {
    languageId: LanguageId;
    instructionLanguage?: string | undefined;
  }): Promise<VerbTable[]> {
    const tables = (await this.repository.listTables(input.languageId)).filter(isPublished);
    const language =
      input.instructionLanguage === undefined || !this.languages
        ? null
        : await this.languages.findLanguage(input.languageId);
    const course = language ? resolveCourse(language, input.instructionLanguage) : null;
    return sortVerbTables(
      tables.filter((table) => course === null || table.instructionLanguage === course),
    );
  }
}

/** One verb of a published table, with its table (for the labels); anything else is "not found". */
export class GetVerbUseCase {
  constructor(private readonly repository: VerbTableRepository) {}

  async execute(input: { verbId: VerbId }): Promise<{ table: VerbTable; verb: Verb }> {
    const found = await this.repository.findVerb(input.verbId);
    if (!found || !isPublished(found.table)) {
      throw new VerbNotFoundError(input.verbId);
    }
    return found;
  }
}
