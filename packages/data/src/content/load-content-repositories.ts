import type {
  ContentRepository,
  ExerciseRepository,
  GrammarReferenceRepository,
  VerbTableRepository,
  PhoneticContentRepository,
  VocabularyRepository,
} from "@verbysia/application";
import type { Course } from "@verbysia/domain";

import { CatalogContentRepository } from "./catalog-content-repository.js";
import { CatalogExerciseRepository } from "./catalog-exercise-repository.js";
import { CatalogPhoneticRepository } from "./catalog-phonetic-repository.js";
import { CatalogVocabularyRepository } from "./catalog-vocabulary-repository.js";
import { ContentValidationError } from "./content-validation.error.js";
import { DEFAULT_CONTENT_ROOT } from "./content-root.js";
import { loadContentCatalog } from "./load-content-catalog.js";
import { loadCourses } from "./load-courses.js";
import { CatalogGrammarRepository, loadGrammarReference } from "./load-grammar-reference.js";
import { CatalogVerbRepository, loadVerbTables } from "./load-verb-tables.js";

export interface ContentRepositories {
  contentRepository: ContentRepository;
  exerciseRepository: ExerciseRepository;
  vocabularyRepository: VocabularyRepository;
  phoneticRepository: PhoneticContentRepository;
  /** The grammar reference (M23), checked against the same catalog. */
  grammarRepository: GrammarReferenceRepository;
  /** The verb tables, checked against the same catalog. */
  verbRepository: VerbTableRepository;
  /** The courses offered (content/courses.json), checked against the same catalog. */
  courses: readonly Course[];
}

/**
 * Reads and validates the whole `content/` tree once and serves every kind of
 * content from that one catalog: lessons and explanations through the content
 * repository, exercises through the exercise repository, vocabulary through the
 * vocabulary repository, phonetics through the phonetic repository. Because they
 * share the catalog they can never disagree about which version of the content
 * is live. A malformed file — content, exercise, vocabulary or phonetics —
 * rejects with a `ContentValidationError` listing every problem, so the server
 * refuses to start instead of failing on a student's request.
 */
export async function loadContentRepositories(
  contentRoot: string = DEFAULT_CONTENT_ROOT,
): Promise<ContentRepositories> {
  const result = await loadContentCatalog(contentRoot);
  if (!result.ok) {
    throw new ContentValidationError(result.issues);
  }
  const grammar = await loadGrammarReference(contentRoot, result.catalog);
  if (!grammar.ok) {
    throw new ContentValidationError(grammar.issues);
  }
  const verbs = await loadVerbTables(contentRoot, result.catalog);
  if (!verbs.ok) {
    throw new ContentValidationError(verbs.issues);
  }
  const courses = await loadCourses(contentRoot, result.catalog);
  if (!courses.ok) {
    throw new ContentValidationError(courses.issues);
  }
  return {
    contentRepository: new CatalogContentRepository(result.catalog),
    exerciseRepository: new CatalogExerciseRepository(result.catalog),
    vocabularyRepository: new CatalogVocabularyRepository(result.catalog),
    phoneticRepository: new CatalogPhoneticRepository(result.catalog),
    grammarRepository: new CatalogGrammarRepository(grammar.topics),
    verbRepository: new CatalogVerbRepository(verbs.tables),
    courses: courses.courses,
  };
}
