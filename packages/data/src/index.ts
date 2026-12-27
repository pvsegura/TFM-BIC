export { SystemClock } from "./clock/system-clock.js";

// Identity & Authentication (M3) — see docs/adr/adr-005/006/014.
export { createIdentityDb, type IdentityDb, type IdentityDbHandle } from "./identity/db/client.js";
export { Argon2PasswordHasher } from "./identity/argon2-password-hasher.js";
export { CryptoTokenGenerator } from "./identity/crypto-token-generator.js";
// Email (M14, ADR-014/025): the fake provider is the only adapter until a real provider is selected.
export { FakeEmailProvider, type CapturedEmail } from "./email/fake-email.provider.js";
export { HmacUnsubscribeTokenCodec } from "./email/hmac-unsubscribe-token.codec.js";
export {
  RESEND_EMAILS_ENDPOINT,
  ResendEmailProvider,
  type ResendEmailProviderOptions,
} from "./email/resend-email.provider.js";
export { DrizzleUserRepository } from "./identity/user.repository.js";
export { DrizzleSessionRepository } from "./identity/session.repository.js";
export { DrizzleEmailVerificationTokenRepository } from "./identity/email-verification-token.repository.js";
export { DrizzlePasswordResetTokenRepository } from "./identity/password-reset-token.repository.js";

// Languages & Content (M5) — see docs/adr/adr-018-content-languages.md.
export { DEFAULT_CONTENT_ROOT } from "./content/content-root.js";
export { CatalogContentRepository } from "./content/catalog-content-repository.js";
export { FileSystemContentRepository } from "./content/file-system-content-repository.js";
export { formatContentReport, type ContentReport } from "./content/content-report.js";
export { ContentValidationError, type ContentIssue } from "./content/content-validation.error.js";
export { loadContentCatalog, type LoadContentResult } from "./content/load-content-catalog.js";
export {
  CatalogGrammarRepository,
  loadGrammarReference,
  type LoadGrammarResult,
} from "./content/load-grammar-reference.js";
export { COURSES_FILE, loadCourses, type LoadCoursesResult } from "./content/load-courses.js";
export {
  CatalogVerbRepository,
  loadVerbTables,
  type LoadVerbTablesResult,
} from "./content/load-verb-tables.js";

// Student Profile (M4).
export { createProfileDb, type ProfileDb, type ProfileDbHandle } from "./profile/db/client.js";
export { DrizzleProfileRepository } from "./profile/profile.repository.js";

// Lessons (M6) — lesson progress only; lesson content is the M5 files.
export { createLessonsDb, type LessonsDb, type LessonsDbHandle } from "./lessons/db/client.js";
export { DrizzleLessonProgressRepository } from "./lessons/lesson-progress.repository.js";

// Exercises (M7) — exercises are content, so they are read from the same validated tree; only the
// student's attempts are stored in PostgreSQL (added with the exercise attempts context).
export { CatalogExerciseRepository } from "./content/catalog-exercise-repository.js";
export {
  createExercisesDb,
  type ExercisesDb,
  type ExercisesDbHandle,
} from "./exercises/db/client.js";
export { DrizzleExerciseAttemptRepository } from "./exercises/exercise-attempt.repository.js";
export {
  loadContentRepositories,
  type ContentRepositories,
} from "./content/load-content-repositories.js";

// Gamification (M8) — the points ledger and unlocked achievements. Achievements themselves are
// domain rules (code), so only what a student earned is stored. See docs/adr/adr-021-gamification.md.
export {
  createGamificationDb,
  type GamificationDb,
  type GamificationDbHandle,
} from "./gamification/db/client.js";
export { DrizzleGamificationRepository } from "./gamification/gamification.repository.js";

// Vocabulary (M9) — a student's relationship to a vocabulary entry. Entry content is read from
// the same validated tree as lessons and exercises. See docs/adr/adr-022-vocabulary.md.
export { CatalogVocabularyRepository } from "./content/catalog-vocabulary-repository.js";
export {
  createVocabularyDb,
  type VocabularyDb,
  type VocabularyDbHandle,
} from "./vocabulary/db/client.js";
export { DrizzleUserVocabularyRepository } from "./vocabulary/user-vocabulary.repository.js";
export { NoopVocabularyEventPublisher } from "./vocabulary/no-op-vocabulary-event-publisher.js";

// Phonetics (M10) — a student's progress on a phonetic representation. Representation content is
// read from the same validated tree as lessons, exercises and vocabulary.
export { CatalogPhoneticRepository } from "./content/catalog-phonetic-repository.js";
export {
  createPhoneticsDb,
  type PhoneticsDb,
  type PhoneticsDbHandle,
} from "./phonetics/db/client.js";
export { DrizzleUserPhoneticProgressRepository } from "./phonetics/user-phonetic-progress.repository.js";

// Audio generation (M12, ADR-013): `FakeAudioGenerationService` is the adapter selected by default
// and in every automated test/CI run; `GeminiAudioProvider` is selected only via
// AUDIO_GENERATION_PROVIDER=gemini. `InMemoryAudioCache` is a bounded, non-durable cache — not storage.
export {
  FAKE_AUDIO_GENERATION_SCENARIOS,
  FakeAudioGenerationService,
  type FakeAudioGenerationScenario,
} from "./audio/fake-audio-generation.service.js";
export {
  buildGeminiSpeechRequestBody,
  DEFAULT_GEMINI_VOICE,
  GEMINI_INTERACTIONS_URL,
  GeminiAudioProvider,
  speechStyleFor,
  type GeminiAudioProviderOptions,
} from "./audio/gemini-audio.provider.js";
export {
  InMemoryAudioCache,
  type InMemoryAudioCacheOptions,
} from "./audio/in-memory-audio-cache.js";
export { encodeWavPcm16, isWav } from "./audio/wav.js";

// Teaching (M13): teacher–student links and the teacher dashboard's read model — grouped SQL
// over the authoritative Profile/Lessons/Exercises/Gamification tables, always scoped through
// the teacher's links (ADR-024). Operator commands: `pnpm --filter @verbysia/data teacher:admin`.
export { createTeachingDb, type TeachingDb, type TeachingDbHandle } from "./teaching/db/client.js";
export { DrizzleTeacherStudentLinkRepository } from "./teaching/teacher-student-link.repository.js";
export { DrizzleTeacherDashboardReadModel } from "./teaching/teacher-dashboard.read-model.js";

// Newsletter (M14, ADR-025): consent records, one per user, cascading with the account.
export {
  createNewsletterDb,
  type NewsletterDb,
  type NewsletterDbHandle,
} from "./newsletter/db/client.js";
export { DrizzleNewsletterSubscriptionRepository } from "./newsletter/newsletter-subscription.repository.js";

// Privacy & Data Management (M15) — see ADR-026 and docs/privacy/.
export { createPrivacyDb, type PrivacyDb, type PrivacyDbHandle } from "./privacy/db/client.js";
export { DrizzleAccountErasureStore } from "./privacy/account-erasure.store.js";
export { SqlPersonalDataReadModel } from "./privacy/personal-data.read-model.js";
export { NON_USER_STORES, USER_DATA_REGISTER } from "./privacy/user-data-register.js";

// Production readiness (M17, ADR-028): what AUDIO_GENERATION_PROVIDER=disabled selects, so a
// switched-off feature never falls back to a fake adapter.
export { DisabledAudioGenerationService } from "./providers/disabled-generation-services.js";

// The process's one bounded Postgres pool, and the readiness check over it (M17).
export {
  createDatabaseReadinessCheck,
  pingDatabase,
  POSTGRES_POOL_OPTIONS,
  sharedPostgresPools,
  type DatabaseReadinessCheck,
  type SharedPoolStats,
} from "./db/shared-pool.js";

// Educational media (M21) — the offline pipeline's adapters and the API's published-media catalog.
// See ADR-031. The pipeline's CLI (src/media/media-pipeline.cli.ts) is an entry point, not exported.
export {
  FileContentMediaCatalog,
  MEDIA_FILES_URL_PREFIX,
  type ServableMediaFile,
} from "./media/file-content-media-catalog.js";

// AI Learning Coach (M23, ADR-034): `FakeAiAgentService` is the adapter selected by default and in
// every automated test/CI run; `GeminiAgentProvider` is selected only via AI_COACH_PROVIDER=gemini.
// The shared Gemini boundary is used by both this and the M12 TTS adapter.
export { DisabledAiAgentService, FakeAiAgentService } from "./coach/fake-ai-agent.service.js";
export {
  GeminiAgentProvider,
  type GeminiAgentProviderOptions,
} from "./coach/gemini-agent.provider.js";
export { DrizzleLearnerInsightsReadModel } from "./coach/learner-insights.read-model.js";
export { createCoachDb, type CoachDb, type CoachDbHandle } from "./coach/db/client.js";
export {
  geminiBackoffMs,
  geminiRetryAfterMs,
  GEMINI_RETRYABLE_STATUSES,
  isGeminiTimeout,
  postGeminiInteraction,
  translateGeminiStatus,
  type GeminiFailureTranslator,
} from "./providers/gemini/gemini-interactions.js";

// Verbysia — commerce (products, licences, purchases, subscriptions, admin audit) and the
// PUENTE memory trainer (SM-2 cards and review log).
export { createCommerceDb, type CommerceDb, type CommerceDbHandle } from "./commerce/db/client.js";
export {
  createCommerceRepositories,
  type CommerceRepositories,
} from "./commerce/commerce.repository.js";
export { createMemoryDb, type MemoryDb, type MemoryDbHandle } from "./memory/db/client.js";
export { DrizzleMemoryCardRepository } from "./memory/memory-card.repository.js";
export { createPaymentLedger } from "./commerce/payment-ledger.repository.js";
export { LULU_LIMITS, LuluPrintService, type LuluSettings } from "./commerce/lulu-print-service.js";
export { PayPalPaymentProvider } from "./commerce/paypal-payment-provider.js";
export { S3BookFiles, type BookStorageSettings } from "./commerce/s3-book-files.js";
export { StripePaymentProvider } from "./commerce/stripe-payment-provider.js";
export { FileBookIndexRepository } from "./content/file-book-index.repository.js";
