export { healthResponseSchema, type HealthResponse } from "./health/health-response.schema.js";

// Identity & Authentication (M3).
export { registerRequestSchema, type RegisterRequest } from "./auth/register-request.schema.js";
export { loginRequestSchema, type LoginRequest } from "./auth/login-request.schema.js";
export { authUserResponseSchema, type AuthUserResponse } from "./auth/auth-user-response.schema.js";
export {
  verifyEmailRequestSchema,
  type VerifyEmailRequest,
} from "./auth/verify-email-request.schema.js";
export {
  resendVerificationRequestSchema,
  type ResendVerificationRequest,
} from "./auth/resend-verification-request.schema.js";
export {
  passwordResetRequestSchema,
  type PasswordResetRequest,
} from "./auth/password-reset-request.schema.js";
export {
  passwordResetConfirmSchema,
  type PasswordResetConfirm,
} from "./auth/password-reset-confirm.schema.js";
export { messageResponseSchema, type MessageResponse } from "./auth/message-response.schema.js";

// Languages & Content (M5): the on-disk content file format and the public discovery API shapes.
export { languageIdSchema, levelIdSchema, contentIdSchema } from "./content/identifiers.schema.js";
export {
  contentBlockSchema,
  IMAGE_ASSET_PATTERN,
  imageCreditsSchema,
  plainText,
  UNIT_SECTION_PHASE_VALUES,
} from "./content/content-block.schema.js";
export {
  CONTENT_SCHEMA_VERSION,
  languageFileSchema,
  type LanguageFile,
} from "./content/language-file.schema.js";
export { contentFileSchema, type ContentFile } from "./content/content-file.schema.js";
export {
  courseEntrySchema,
  courseFileSchema,
  courseIdSchema,
  type CourseEntry,
  type CourseFile,
} from "./content/course-file.schema.js";
export {
  guideFileSchema,
  prerenderedSiteSchema,
  type Guide,
  type GuideFile,
  type PrerenderedSite,
} from "./content/guide-file.schema.js";
export {
  catalogErrorResponseSchema,
  contentIdParamSchema,
  contentListQuerySchema,
  contentListResponseSchema,
  contentResponseSchema,
  contentSummaryResponseSchema,
  languageCodeParamSchema,
  languageLevelsResponseSchema,
  languageResponseSchema,
  languagesResponseSchema,
  levelResponseSchema,
  type CatalogErrorResponse,
  type ContentListQuery,
  type ContentListResponse,
  type ContentResponse,
  type ContentSummaryResponse,
  type LanguageLevelsResponse,
  type LanguageResponse,
  type LanguagesResponse,
  type LevelResponse,
} from "./content/catalog-response.schema.js";

// Lessons (M6): student-facing lesson list, lesson and progress shapes.
export {
  lessonActionRequestSchema,
  lessonCompletionResponseSchema,
  lessonIdParamSchema,
  lessonListQuerySchema,
  lessonListResponseSchema,
  lessonProgressResponseSchema,
  lessonResponseSchema,
  lessonSummaryResponseSchema,
  type LessonCompletionResponse,
  type LessonListItemResponse,
  type LessonListQuery,
  type LessonListResponse,
  type LessonProgressResponse,
  type LessonResponse,
  type LessonSummaryResponse,
} from "./lesson/lesson-response.schema.js";

// Student Profile (M4).
export { AVATAR_CATALOG, avatarIdSchema, type AvatarId } from "./profile/avatar-catalog.schema.js";
export {
  updateProfileRequestSchema,
  type UpdateProfileRequest,
} from "./profile/update-profile-request.schema.js";
export { profileResponseSchema, type ProfileResponse } from "./profile/profile-response.schema.js";
export {
  profileValidationErrorResponseSchema,
  type ProfileValidationErrorResponse,
} from "./profile/profile-validation-error.schema.js";

// Exercises (M7): the on-disk exercise file format and the student-facing exercise API shapes.
export { exerciseIdSchema } from "./content/identifiers.schema.js";
export { exerciseFileSchema, type ExerciseFile } from "./exercise/exercise-file.schema.js";
export {
  MAX_TEXT_ANSWER_LENGTH,
  exerciseAnswerRequestSchema,
  exerciseAnswerResponseSchema,
  exerciseIdParamSchema,
  exerciseListResponseSchema,
  exerciseResponseSchema,
  exerciseResultResponseSchema,
  exerciseSummaryResponseSchema,
  type ExerciseAnswerRequest,
  type ExerciseAnswerResponse,
  type ExerciseListResponse,
  type ExerciseResponse,
  type ExerciseResultResponse,
  type ExerciseSummaryResponse,
} from "./exercise/exercise-response.schema.js";

// Gamification (M8): read-only shapes for points, achievements and rewards. No request shape
// exists that would let a client award points.
export {
  achievementProgressResponseSchema,
  achievementResponseSchema,
  achievementsResponseSchema,
  gamificationQuerySchema,
  gamificationSummaryResponseSchema,
  MAX_HISTORY_PAGE_SIZE,
  pointHistoryQuerySchema,
  pointHistoryResponseSchema,
  pointTransactionResponseSchema,
  rewardsResponseSchema,
  unlockedAchievementResponseSchema,
  type AchievementResponse,
  type AchievementsResponse,
  type GamificationSummaryResponse,
  type PointHistoryQuery,
  type PointHistoryResponse,
  type PointTransactionResponse,
  type RewardsResponse,
  type UnlockedAchievementResponse,
} from "./gamification/gamification-response.schema.js";

// Vocabulary (M9): the on-disk category file format and the student-facing vocabulary API shapes.
export {
  vocabularyCategoryIdSchema,
  vocabularyItemIdSchema,
} from "./content/identifiers.schema.js";
export {
  MAX_VOCABULARY_ITEMS_PER_FILE,
  vocabularyFileSchema,
  type VocabularyFile,
} from "./vocabulary/vocabulary-file.schema.js";
export {
  MAX_VOCABULARY_PAGE_SIZE,
  MAX_VOCABULARY_SEARCH_LENGTH,
  userVocabularyQuerySchema,
  vocabularyActionRequestSchema,
  vocabularyCategoriesQuerySchema,
  vocabularyCategoriesResponseSchema,
  vocabularyCategoryResponseSchema,
  vocabularyIdParamSchema,
  vocabularyItemResponseSchema,
  vocabularyListQuerySchema,
  vocabularyListResponseSchema,
  vocabularyProgressResponseSchema,
  vocabularyStatusRequestSchema,
  vocabularyUserStateResponseSchema,
  type UserVocabularyQuery,
  type VocabularyCategoriesQuery,
  type VocabularyCategoriesResponse,
  type VocabularyCategoryResponse,
  type VocabularyItemResponse,
  type VocabularyListQuery,
  type VocabularyListResponse,
  type VocabularyProgressResponse,
  type VocabularyStatusRequest,
  type VocabularyUserStateResponse,
} from "./vocabulary/vocabulary-response.schema.js";

// Phonetics (M10): the on-disk topic file format and the student-facing phonetics API shapes.
// Independent of Vocabulary — no shared identifiers, no data reference between the two.
export {
  phoneticRepresentationIdSchema,
  phoneticTopicIdSchema,
} from "./content/identifiers.schema.js";
export {
  MAX_PHONETIC_REPRESENTATIONS_PER_FILE,
  phoneticFileSchema,
  type PhoneticFile,
} from "./phonetics/phonetic-file.schema.js";
export {
  MAX_PHONETIC_PAGE_SIZE,
  phoneticActionRequestSchema,
  phoneticIdParamSchema,
  phoneticListQuerySchema,
  phoneticListResponseSchema,
  phoneticRepresentationResponseSchema,
  phoneticTopicProgressResponseSchema,
  phoneticTopicResponseSchema,
  phoneticTopicsQuerySchema,
  phoneticTopicsResponseSchema,
  phoneticUserProgressResponseSchema,
  type PhoneticListQuery,
  type PhoneticListResponse,
  type PhoneticRepresentationResponse,
  type PhoneticTopicProgressResponse,
  type PhoneticTopicResponse,
  type PhoneticTopicsQuery,
  type PhoneticTopicsResponse,
  type PhoneticUserProgressResponse,
} from "./phonetics/phonetic-response.schema.js";

// Audio generation (M12, ADR-013): the client names content to hear, never the text itself.
export {
  AUDIO_RESPONSE_CONTENT_TYPES,
  audioGenerationRequestSchema,
  VOCABULARY_AUDIO_PART_VALUES,
  type AudioGenerationRequestBody,
} from "./audio/audio-generation.schema.js";

// Teacher dashboard (M13): strict queries with no identity fields, allowlisted responses.
export {
  rosterStudentResponseSchema,
  teacherDashboardEmptyQuerySchema,
  teacherOverviewResponseSchema,
  teacherStudentDetailResponseSchema,
  teacherStudentIdParamSchema,
  teacherStudentListQuerySchema,
  teacherStudentsResponseSchema,
  type RosterStudentResponse,
  type TeacherOverviewResponse,
  type TeacherStudentDetailResponse,
  type TeacherStudentListQuery,
  type TeacherStudentsResponse,
} from "./teaching/teacher-dashboard.schema.js";

// Email preferences and newsletter (M14): strict bodies with no identity or address fields.
export {
  emailPreferencesResponseSchema,
  NEWSLETTER_CONSENT_VERSION,
  NEWSLETTER_PREFERENCE_STATUS_VALUES,
  newsletterPreferenceResponseSchema,
  newsletterSubscriptionRequestSchema,
  newsletterSubscriptionResponseSchema,
  newsletterTokenRequestSchema,
  type EmailPreferencesResponse,
  type NewsletterPreferenceResponse,
  type NewsletterSubscriptionRequest,
  type NewsletterSubscriptionResponse,
  type NewsletterTokenRequest,
} from "./email-preferences/email-preferences.schema.js";

// Privacy & Data Management (M15, ADR-026): the export document and the deletion body.
export {
  deleteAccountRequestSchema,
  personalDataExportQuerySchema,
  personalDataExportSchema,
  type DeleteAccountRequest,
  type PersonalDataExportResponse,
} from "./privacy/privacy.schema.js";

// Web app delivery (M16/M17): the headers every server of the built SPA must send.
export { CONTENT_SECURITY_POLICY, WEB_SECURITY_HEADERS } from "./web/web-security-headers.js";

// Observability (M18): the SPA's error report.
export {
  clientErrorReportSchema,
  type ClientErrorReport,
} from "./observability/client-error-report.schema.js";

// Educational media (M21): the pipeline's content-side files and the published-media API.
export {
  audioAssetResponseSchema,
  contentMediaResponseSchema,
  mediaIndexResponseSchema,
  mediaPlanFileSchema,
  narratorsFileSchema,
  videoAssetResponseSchema,
  type AudioAssetResponse,
  type ContentMediaResponse,
  type MediaIndexResponse,
  type MediaPlanFile,
  type NarratorsFile,
  type VideoAssetResponse,
} from "./media/media.schema.js";
export {
  lessonVideoPlanSchema,
  stageActionSchema,
  stageSchema,
  vocabularyVisualSchema,
  type LessonVideoPlanFile,
  type VocabularyVisualFile,
} from "./media/media.schema.js";

// Grammar reference (M23): the on-disk topic file and the public, read-only API shapes.
export {
  grammarFileSchema,
  grammarListQuerySchema,
  grammarListResponseSchema,
  grammarTopicIdSchema,
  grammarTopicParamSchema,
  grammarTopicResponseSchema,
  grammarTopicSummaryResponseSchema,
  type GrammarFile,
  type GrammarListResponse,
  type GrammarTopicResponse,
  type GrammarTopicSummaryResponse,
} from "./grammar/grammar.schema.js";

// Verb tables: the on-disk table file and the public, read-only API shapes.
export {
  verbIdSchema,
  verbListQuerySchema,
  verbListResponseSchema,
  verbParamSchema,
  verbResponseSchema,
  verbSummaryResponseSchema,
  verbTableFileSchema,
  verbTableIdSchema,
  type VerbListResponse,
  type VerbResponse,
  type VerbSummaryResponse,
  type VerbTableFile,
} from "./verbs/verbs.schema.js";

// AI Learning Coach (M23, ADR-034): the request/response shapes of POST /ai-coach/messages and
// GET /ai-coach/status. Strict objects built on the domain's own limits.
export {
  coachMessageRequestSchema,
  coachMessageResponseSchema,
  coachPracticeSchema,
  coachStatusQuerySchema,
  coachStatusResponseSchema,
  type CoachContextRef,
  type CoachMessageRequestBody,
  type CoachMessageResponse,
  type CoachPracticeResponse,
  type CoachStatusResponse,
} from "./coach/coach.schema.js";

// Verbysia — memory trainer, public price list, own access and admin panel shapes.
export * from "./memory/memory.schema.js";
export * from "./commerce/commerce.schema.js";
export {
  bookCourseParamSchema,
  bookIndexSchema,
  COURSE_PATTERN,
  type BookIndexResponse,
} from "./content/book-index.schema.js";
export * from "./commerce/withdrawal.schema.js";
