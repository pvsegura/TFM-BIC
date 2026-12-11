import {
  GrammarTopicNotFoundError,
  isPublished,
  resolveCourse,
  sortGrammarTopics,
  type GrammarTopic,
  type GrammarTopicId,
  type Language,
  type LanguageId,
} from "@verbysia/domain";

/**
 * Where grammar reference topics come from (M23). Storage only: it returns every status, and
 * deciding what a student may see belongs to the use cases below.
 */
export interface GrammarReferenceRepository {
  listTopics(languageId: LanguageId): Promise<readonly GrammarTopic[]>;
  findTopic(topicId: GrammarTopicId): Promise<GrammarTopic | null>;
}

/** Where a language's courses come from, to pick the learner's one. */
export interface GrammarLanguageLookup {
  findLanguage(languageId: LanguageId): Promise<Pick<Language, "courses"> | null>;
}

/**
 * A language's published grammar topics, shelf by shelf. An unknown language has none. When the
 * language is taught in several courses and the learner's language is given, only that course's
 * topics are listed (the language's first course when the learner's has none), so one page never
 * mixes explanations in two languages.
 */
export class ListGrammarTopicsUseCase {
  constructor(
    private readonly repository: GrammarReferenceRepository,
    private readonly languages?: GrammarLanguageLookup,
  ) {}

  async execute(input: {
    languageId: LanguageId;
    instructionLanguage?: string | undefined;
  }): Promise<GrammarTopic[]> {
    const topics = (await this.repository.listTopics(input.languageId)).filter(isPublished);
    const language =
      input.instructionLanguage === undefined || !this.languages
        ? null
        : await this.languages.findLanguage(input.languageId);
    const course = language ? resolveCourse(language, input.instructionLanguage) : null;
    return sortGrammarTopics(
      topics.filter((topic) => course === null || topic.instructionLanguage === course),
    );
  }
}

/** One published topic in full; anything else a student cannot see is "not found". */
export class GetGrammarTopicUseCase {
  constructor(private readonly repository: GrammarReferenceRepository) {}

  async execute(input: { topicId: GrammarTopicId }): Promise<GrammarTopic> {
    const topic = await this.repository.findTopic(input.topicId);
    if (!topic || !isPublished(topic)) {
      throw new GrammarTopicNotFoundError(input.topicId);
    }
    return topic;
  }
}
