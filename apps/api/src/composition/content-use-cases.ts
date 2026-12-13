import {
  GetContentMediaUseCase,
  GetContentUseCase,
  GetGrammarTopicUseCase,
  GetVerbUseCase,
  ListContentUseCase,
  ListGrammarTopicsUseCase,
  ListLanguageLevelsUseCase,
  ListLanguagesUseCase,
  ListVerbTablesUseCase,
  type ContentMediaCatalog,
  type GrammarReferenceRepository,
  type VerbTableRepository,
} from "@verbysia/application";

import type { ContentDependencies } from "./content-dependencies.js";

export interface ContentUseCases {
  listLanguages: ListLanguagesUseCase;
  listLanguageLevels: ListLanguageLevelsUseCase;
  listContent: ListContentUseCase;
  getContent: GetContentUseCase;
  listGrammarTopics: ListGrammarTopicsUseCase;
  getGrammarTopic: GetGrammarTopicUseCase;
  listVerbTables: ListVerbTablesUseCase;
  getVerb: GetVerbUseCase;
  getContentMedia: GetContentMediaUseCase;
}

/** An empty reference: what a server built without grammar content (a test fixture) serves. */
const NO_GRAMMAR: GrammarReferenceRepository = {
  listTopics: () => Promise.resolve([]),
  findTopic: () => Promise.resolve(null),
};

/** No verb tables: what a server built without verb content (a test fixture) serves. */
const NO_VERBS: VerbTableRepository = {
  listTables: () => Promise.resolve([]),
  findVerb: () => Promise.resolve(null),
};

/** Media metadata when no manifest is loaded (hand-built test fixtures): nothing published. */
const NO_MEDIA: ContentMediaCatalog = { find: () => undefined, list: () => [] };

/** Composition-root wiring only — see content-dependencies.ts. */
export function createContentUseCases(deps: ContentDependencies): ContentUseCases {
  const grammar = deps.grammarRepository ?? NO_GRAMMAR;
  const verbs = deps.verbRepository ?? NO_VERBS;
  return {
    listLanguages: new ListLanguagesUseCase(deps.contentRepository),
    listLanguageLevels: new ListLanguageLevelsUseCase(deps.contentRepository),
    listContent: new ListContentUseCase(deps.contentRepository),
    getContent: new GetContentUseCase(deps.contentRepository),
    listGrammarTopics: new ListGrammarTopicsUseCase(grammar, deps.contentRepository),
    getGrammarTopic: new GetGrammarTopicUseCase(grammar),
    listVerbTables: new ListVerbTablesUseCase(verbs, deps.contentRepository),
    getVerb: new GetVerbUseCase(verbs),
    getContentMedia: new GetContentMediaUseCase({
      contentRepository: deps.contentRepository,
      vocabulary: deps.vocabularyRepository,
      grammar,
      catalog: deps.mediaCatalog ?? NO_MEDIA,
    }),
  };
}
