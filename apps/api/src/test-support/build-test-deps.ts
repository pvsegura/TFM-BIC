import type { CourseId, LanguageId } from "@verbysia/domain";
import {
  createDefaultAchievementRegistry,
  createDefaultExerciseTypeRegistry,
} from "@verbysia/domain";
import {
  AchievementTexts,
  DEFAULT_ACHIEVEMENT_TEXT_CATALOG,
  DEFAULT_INTERFACE_LOCALE,
} from "@verbysia/application";
import {
  FakeAccountErasureStore,
  FakeContentRepository,
  FakeEmailVerificationTokenRepository,
  FakeExerciseAttemptRepository,
  FakeExerciseRepository,
  FakeGamificationRepository,
  FakeLessonProgressRepository,
  FakePasswordHasher,
  FakePersonalDataReadModel,
  FakePasswordResetTokenRepository,
  FakeProfileRepository,
  FakeSessionRepository,
  FakeTeacherDashboardReadModel,
  FakeTeacherStudentLinkRepository,
  FakeTokenGenerator,
  InMemoryNewsletterSubscriptionRepository,
  FakeUserRepository,
  FakePhoneticContentRepository,
  FakeUserPhoneticProgressRepository,
  FakeUserVocabularyRepository,
  FakeVocabularyEventPublisher,
  FakeVocabularyRepository,
  FakeLearnerInsightsReadModel,
  FakeCommerce,
  FakeMemoryCardRepository,
  FakePaymentLedger,
  FakePaymentProvider,
  FakeBookFiles,
  FakePrintService,
  FixedClock,
  makeSampleCatalog,
} from "@verbysia/application/testing";
import {
  FakeAiAgentService,
  FakeAudioGenerationService,
  FakeEmailProvider,
  HmacUnsubscribeTokenCodec,
  InMemoryAudioCache,
} from "@verbysia/data";

import type { AppDependencies } from "../composition/app-dependencies.js";
import type { AudioDependencies } from "../composition/audio-dependencies.js";
import type { AuthDependencies } from "../composition/auth-dependencies.js";
import type { CoachDependencies } from "../composition/coach-dependencies.js";
import type { ContentDependencies } from "../composition/content-dependencies.js";
import type { EmailDependencies } from "../composition/email-dependencies.js";
import type { ExerciseDependencies } from "../composition/exercise-dependencies.js";
import type { GamificationDependencies } from "../composition/gamification-dependencies.js";
import type { LessonDependencies } from "../composition/lesson-dependencies.js";
import type { TeachingDependencies } from "../composition/teaching-dependencies.js";
import type { PhoneticsDependencies } from "../composition/phonetics-dependencies.js";
import type { PrivacyDependencies } from "../composition/privacy-dependencies.js";
import type { ProfileDependencies } from "../composition/profile-dependencies.js";
import type { VocabularyDependencies } from "../composition/vocabulary-dependencies.js";
import type { CommerceDependencies } from "../composition/verbysia-dependencies.js";

/** Fast, in-memory dependencies for apps/api's own HTTP-layer tests —
 * repository/constraint correctness is already covered by packages/data's
 * PGlite-backed tests; these tests focus on request validation, status
 * codes, cookies, rate limiting and authorization. */
export function buildTestDeps(now = new Date("2026-01-01T00:00:00.000Z")) {
  const clock = new FixedClock(now);
  const userRepository = new FakeUserRepository(clock);
  const sessionRepository = new FakeSessionRepository();
  const emailVerificationTokenRepository = new FakeEmailVerificationTokenRepository();
  const passwordResetTokenRepository = new FakePasswordResetTokenRepository();
  const passwordHasher = new FakePasswordHasher();
  const tokenGenerator = new FakeTokenGenerator();

  const profileRepository = new FakeProfileRepository(clock);
  const contentRepository = new FakeContentRepository(makeSampleCatalog());

  const deps: AuthDependencies = {
    userRepository,
    sessionRepository,
    emailVerificationTokenRepository,
    passwordResetTokenRepository,
    passwordHasher,
    tokenGenerator,

    clock,
    close: () => Promise.resolve(),
  };

  const profileDeps: ProfileDependencies = {
    profileRepository,
    close: () => Promise.resolve(),
  };

  const exerciseRepository = new FakeExerciseRepository();
  const vocabularyRepository = new FakeVocabularyRepository();
  const phoneticRepository = new FakePhoneticContentRepository();
  const contentDeps: ContentDependencies = {
    contentRepository,
    exerciseRepository,
    vocabularyRepository,
    phoneticRepository,
    // Fictional courses: the profile can save only these. `pl-en` is the sample catalog's own course
    // (Polish taught in English), so licences can open its paid items.
    courses: [
      {
        id: "pl-en" as CourseId,
        language: "pl" as LanguageId,
        instruction: "en" as LanguageId,
        pathPrefix: "/pl",
      },
      {
        id: "xx-yy" as CourseId,
        language: "xx" as LanguageId,
        instruction: "yy" as LanguageId,
        pathPrefix: "",
      },
      {
        id: "yy-xx" as CourseId,
        language: "yy" as LanguageId,
        instruction: "xx" as LanguageId,
        pathPrefix: "/xx",
      },
    ],
  };

  const lessonProgressRepository = new FakeLessonProgressRepository();
  const lessonDeps: LessonDependencies = {
    lessonProgressRepository,
    clock,
    close: () => Promise.resolve(),
  };

  const exerciseAttemptRepository = new FakeExerciseAttemptRepository();
  const exerciseDeps: ExerciseDependencies = {
    exerciseAttemptRepository,
    clock,
    typeRegistry: createDefaultExerciseTypeRegistry(),
    close: () => Promise.resolve(),
  };

  const gamificationRepository = new FakeGamificationRepository();
  const achievementRegistry = createDefaultAchievementRegistry();
  const gamificationDeps: GamificationDependencies = {
    gamificationRepository,
    achievementRegistry,
    achievementTexts: new AchievementTexts(
      achievementRegistry,
      DEFAULT_ACHIEVEMENT_TEXT_CATALOG,
      DEFAULT_INTERFACE_LOCALE,
    ),
    clock,
    close: () => Promise.resolve(),
  };

  // Verbysia commerce and memory trainer: in-memory ports with the Drizzle repositories behaviour.
  const commerce = new FakeCommerce();
  const memoryCards = new FakeMemoryCardRepository();
  const paymentLedger = new FakePaymentLedger(commerce);
  const paymentProvider = new FakePaymentProvider();
  const paypalProvider = new FakePaymentProvider("paypal");
  const printService = new FakePrintService();
  const bookFiles = new FakeBookFiles();
  const commerceDeps: CommerceDependencies = {
    repositories: commerce,
    memoryCards,
    paymentLedger,
    paymentProviders: [paymentProvider, paypalProvider],
    printer: printService,
    bookFiles,
    clock,
    close: () => Promise.resolve(),
  };

  const userVocabularyRepository = new FakeUserVocabularyRepository();
  const vocabularyEvents = new FakeVocabularyEventPublisher();
  const vocabularyDeps: VocabularyDependencies = {
    userVocabularyRepository,
    clock,
    events: vocabularyEvents,
    close: () => Promise.resolve(),
  };

  const userPhoneticProgressRepository = new FakeUserPhoneticProgressRepository();
  const phoneticsDeps: PhoneticsDependencies = {
    userPhoneticProgressRepository,
    clock,
    close: () => Promise.resolve(),
  };

  const audioDeps: AudioDependencies = {
    provider: new FakeAudioGenerationService(),
    cache: new InMemoryAudioCache({ maxEntries: 50, maxBytes: 4 * 1024 * 1024 }),
    options: { maxTextLength: 300, maxConcurrent: 4 },
  };

  const teacherLinks = new FakeTeacherStudentLinkRepository();
  const teacherReadModel = new FakeTeacherDashboardReadModel(teacherLinks);
  const teachingDeps: TeachingDependencies = {
    readModel: teacherReadModel,
    linkRepository: teacherLinks,
    clock,
    close: () => Promise.resolve(),
  };

  // Email and newsletter (M14): the real fake provider (captures, sends nothing) and the real
  // HMAC codec with a throwaway secret; the consent records live in memory.
  const emailProvider = new FakeEmailProvider();
  const newsletterRepository = new InMemoryNewsletterSubscriptionRepository();
  const unsubscribeTokens = new HmacUnsubscribeTokenCodec("test-only-email-link-secret-000000000");
  const emailDeps: EmailDependencies = {
    provider: emailProvider,
    unsubscribeTokens,
    subscriptionRepository: newsletterRepository,
    tokenGenerator,
    clock,
    close: () => Promise.resolve(),
  };

  // Privacy (M15): an in-memory export read model and an erasure store that removes the user,
  // their sessions and their newsletter record from the fakes above.
  const personalDataReadModel = new FakePersonalDataReadModel();
  const erasureStore = new FakeAccountErasureStore(userRepository, sessionRepository);
  erasureStore.alsoErase.push((userId) => {
    newsletterRepository.records.delete(userId);
    personalDataReadModel.records.delete(userId);
  });
  const privacyDeps: PrivacyDependencies = {
    readModel: personalDataReadModel,
    erasureStore,
    close: () => Promise.resolve(),
  };

  // AI Learning Coach (M23): the fake agent (no provider call) over an in-memory read model.
  // `insights` is returned as well, so a test can give one learner data and prove a coaching turn
  // for another never sees it.
  const learnerInsights = new FakeLearnerInsightsReadModel();
  const coachDeps: CoachDependencies = {
    agent: new FakeAiAgentService(),
    insights: learnerInsights,
    enabled: true,
    turnTimeoutMs: 120_000,
    close: () => Promise.resolve(),
  };

  // What `buildServer` takes. The same objects as the fields below, so a test can arrange a
  // repository through either and the server sees it.
  const appDeps: AppDependencies = {
    auth: deps,
    profile: profileDeps,
    content: contentDeps,
    lessons: lessonDeps,
    exercises: exerciseDeps,
    gamification: gamificationDeps,
    vocabulary: vocabularyDeps,
    commerce: commerceDeps,
    phonetics: phoneticsDeps,
    audio: audioDeps,
    teaching: teachingDeps,
    email: emailDeps,
    privacy: privacyDeps,
    coach: coachDeps,
  };

  return {
    appDeps,
    deps,
    emailDeps,
    privacyDeps,
    coachDeps,
    learnerInsights,
    personalDataReadModel,
    erasureStore,
    emailProvider,
    newsletterRepository,
    unsubscribeTokens,
    profileDeps,
    contentDeps,
    lessonDeps,
    exerciseDeps,
    gamificationDeps,
    vocabularyDeps,
    commerce,
    memoryCards,
    paymentLedger,
    paymentProvider,
    paypalProvider,
    printService,
    bookFiles,
    phoneticsDeps,
    audioDeps,
    teachingDeps,
    teacherLinks,
    teacherReadModel,
    gamificationRepository,
    lessonProgressRepository,
    exerciseAttemptRepository,
    exerciseRepository,
    vocabularyRepository,
    phoneticRepository,
    userVocabularyRepository,
    vocabularyEvents,
    userPhoneticProgressRepository,
    clock,
    userRepository,
    sessionRepository,
    emailVerificationTokenRepository,
    passwordResetTokenRepository,
    passwordHasher,
    tokenGenerator,

    profileRepository,
    contentRepository,
  };
}
