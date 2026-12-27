import type { ComponentType } from "react";
import { Navigate, type RouteObject } from "react-router";

import { ProtectedRoute } from "./components/protected-route.js";
import { RouteErrorFallback } from "./components/route-error-fallback.js";
import { StudyBase } from "./components/study-base.js";
import { ACTIVE_COURSE, COURSES } from "./course/courses.js";
import { AdminRoute } from "./components/admin-route.js";
import { TeacherRoute } from "./components/teacher-route.js";
import { RootLayout } from "./layouts/root-layout.js";
import { NotFoundPage } from "./pages/not-found-page.js";

/** A page in its own chunk, so a visitor downloads only the pages they open. */
function page<Name extends string>(load: () => Promise<Record<Name, ComponentType>>, name: Name) {
  return async () => ({ Component: (await load())[name] });
}

/** Public, unauthenticated routes — the M3 Identity & Authentication
 * flows (see docs/adr/adr-006-authentication.md). */
const PUBLIC_ROUTES: RouteObject[] = [
  { path: "login", lazy: page(() => import("./pages/login-page.js"), "LoginPage") },
  { path: "register", lazy: page(() => import("./pages/register-page.js"), "RegisterPage") },
  {
    path: "verify-email",
    lazy: page(() => import("./pages/verify-email-page.js"), "VerifyEmailPage"),
  },
  {
    path: "forgot-password",
    lazy: page(() => import("./pages/forgot-password-page.js"), "ForgotPasswordPage"),
  },
  {
    path: "reset-password",
    lazy: page(() => import("./pages/reset-password-page.js"), "ResetPasswordPage"),
  },
  // Newsletter links from emails (M14): public, the token is the credential; each asks for a click.
  {
    path: "newsletter/confirm",
    lazy: page(() => import("./pages/newsletter-confirm-page.js"), "NewsletterConfirmPage"),
  },
  {
    path: "newsletter/unsubscribe",
    lazy: page(() => import("./pages/newsletter-unsubscribe-page.js"), "NewsletterUnsubscribePage"),
  },
  // Privacy (M15): the notice is public; the deletion confirmation is shown once the session is
  // gone. Not under `/data-management`, which is the API path.
  { path: "privacy", lazy: page(() => import("./pages/privacy-page.js"), "PrivacyPage") },
  {
    path: "account-deleted",
    lazy: page(() => import("./pages/account-deleted-page.js"), "AccountDeletedPage"),
  },
];

/** Language, level and content discovery (M5) — public, like the catalog API behind it. One
 * generic page set for every language; the choice lives in the URL. Deliberately not under
 * `/languages` or `/content`: those are the API paths, and a page and an API sharing a path
 * needs a proxy workaround (see ADR-017). */
/** Verbysia public pages, with Polish slugs (SEO). Each its own chunk. */
const MARKETING_ROUTES: RouteObject[] = [
  {
    path: "metoda-puente",
    lazy: () =>
      import("./pages/public/method-page.js").then(({ MethodPage }) => ({ Component: MethodPage })),
  },
  {
    path: "wyzwanie-7-dni",
    lazy: () =>
      import("./pages/public/challenge-page.js").then(({ ChallengePage }) => ({
        Component: ChallengePage,
      })),
  },
  {
    path: "wyzwanie-7-dni/demo/:lessonId",
    lazy: () =>
      import("./pages/public/demo-lesson-page.js").then(({ DemoLessonPage }) => ({
        Component: DemoLessonPage,
      })),
  },
  {
    path: "kurs-a1",
    lazy: () =>
      import("./pages/public/course-a1-page.js").then(({ CourseA1Page }) => ({
        Component: CourseA1Page,
      })),
  },
  {
    path: "cennik",
    lazy: () =>
      import("./pages/public/pricing-page.js").then(({ PricingPage }) => ({
        Component: PricingPage,
      })),
  },
  // The old "other courses" page: the course chooser (/) replaced it. The server answers it with a 301.
  { path: "inne-kursy", element: <Navigate to="/?choose" replace /> },
  // The home page of Spanish for Polish speakers (the site root is the course chooser).
  {
    path: "hiszpanski",
    lazy: () =>
      import("./pages/public/verbysia-home-page.js").then(({ VerbysiaHomePage }) => ({
        Component: VerbysiaHomePage,
      })),
  },
  {
    path: "test-sluchu",
    lazy: () =>
      import("./pages/public/listening-test-page.js").then(({ ListeningTestPage }) => ({
        Component: ListeningTestPage,
      })),
  },
  {
    path: "ksiazka",
    lazy: () =>
      import("./pages/public/book-page.js").then(({ BookPage }) => ({ Component: BookPage })),
  },
  {
    path: "kontakt",
    lazy: () =>
      import("./pages/public/contact-page.js").then(({ ContactPage }) => ({
        Component: ContactPage,
      })),
  },
  {
    path: "regulamin",
    lazy: () =>
      import("./pages/public/terms-page.js").then(({ TermsPage }) => ({ Component: TermsPage })),
  },
  // Polish for Spanish speakers: the course whose pages live under /es/ (content/courses.json), so
  // they show the Spanish interface (course/courses.ts). Search metadata: apps/api/src/web/seo/seo-pages.ts.
  // Until the course has its own home page (plan phase 3), /es opens its landing page.
  { path: "es", element: <Navigate to="/es/curso-de-polaco" replace /> },
  // The Polish course's own pages, in Spanish: the same pages as the Spanish course's, its texts and products.
  {
    path: "es/precios",
    lazy: () =>
      import("./pages/public/pricing-page.js").then(({ PricingPage }) => ({
        Component: PricingPage,
      })),
  },
  {
    path: "es/libros",
    lazy: () =>
      import("./pages/public/book-page.js").then(({ BookPage }) => ({
        Component: BookPage,
      })),
  },
  {
    path: "es/preguntas-frecuentes",
    lazy: () =>
      import("./pages/public/faq-page.js").then(({ FaqPage }) => ({ Component: FaqPage })),
  },
  {
    path: "es/contacto",
    lazy: () =>
      import("./pages/public/contact-page.js").then(({ ContactPage }) => ({
        Component: ContactPage,
      })),
  },
  {
    path: "es/curso-de-polaco",
    lazy: () =>
      import("./pages/public/course-landing-page.js").then(({ SpainLandingPage }) => ({
        Component: SpainLandingPage,
      })),
  },
  {
    path: "faq",
    lazy: () =>
      import("./pages/public/faq-page.js").then(({ FaqPage }) => ({ Component: FaqPage })),
  },
];

/** The public guides (content/guides) and blogs (content/blog), at each file's `basePath`. */
const GUIDE_ROUTES: RouteObject[] = ["poradnik", "es/guia", "blog", "es/blog"].flatMap((base) => [
  {
    path: base,
    lazy: () =>
      import("./pages/public/guide-page.js").then(({ GuideIndexPage }) => ({
        Component: GuideIndexPage,
      })),
  },
  {
    path: `${base}/:slug`,
    lazy: () =>
      import("./pages/public/guide-page.js").then(({ GuidePage }) => ({ Component: GuidePage })),
  },
]);

const LEARN_ROUTES: RouteObject[] = [
  {
    path: "learn/:languageCode?/:levelId?",
    lazy: page(() => import("./pages/learn-page.js"), "LearnPage"),
  },
  {
    path: "learn/:languageCode/:levelId/:contentId",
    lazy: page(() => import("./pages/content-page.js"), "ContentPage"),
  },
];

/** The student lesson experience (M6) — the lessons list and one lesson. Under `/learn` because
 * `/lessons` is the API path (see ADR-019). React Router ranks these static paths above the public
 * `learn/:languageCode?/:levelId?` route, and no language code can be spelled "lessons" (codes are
 * two or three letters), so the two never compete. They sit behind ProtectedRoute like the rest. */
const LESSON_ROUTES: RouteObject[] = [
  { path: "learn/lessons", lazy: page(() => import("./pages/lessons-page.js"), "LessonsPage") },
  {
    path: "learn/lessons/:lessonId",
    lazy: page(() => import("./pages/lesson-page.js"), "LessonPage"),
  },
];

/** One exercise (M7). Under `/learn` because `/exercises` is the API path (see ADR-020). Its static
 * `learn/exercises` segment ranks above the public `learn/:languageCode/:levelId` route, and no language
 * code can be spelled "exercises" (codes are two or three letters), so the two never compete. Behind
 * ProtectedRoute like the rest. */
const EXERCISE_ROUTES: RouteObject[] = [
  {
    path: "learn/exercises/:exerciseId",
    lazy: page(() => import("./pages/exercise-page.js"), "ExercisePage"),
  },
];

/** Vocabulary (M9) — browse, "My Vocabulary" and one entry. Under `/learn` because `/vocabulary`
 * and `/user-vocabulary` are the API paths (see ADR-022). `learn/vocabulary/mine` is a static
 * segment, so React Router ranks it above `learn/vocabulary/:vocabularyId` regardless of
 * registration order — the same technique `learn/lessons` and `learn/exercises` already use. */
const VOCABULARY_ROUTES: RouteObject[] = [
  {
    path: "learn/vocabulary",
    lazy: page(() => import("./pages/vocabulary-page.js"), "VocabularyPage"),
  },
  {
    path: "learn/vocabulary/mine",
    lazy: page(() => import("./pages/my-vocabulary-page.js"), "MyVocabularyPage"),
  },
  {
    path: "learn/vocabulary/:vocabularyId",
    lazy: page(() => import("./pages/vocabulary-detail-page.js"), "VocabularyDetailPage"),
  },
];

/** Phonetics (M10) — browse and one representation. Under `/learn` because `/phonetics` is the
 * API path, the same reasoning as Vocabulary (ADR-022) and Lessons (ADR-019). Independent of
 * Vocabulary: no shared route, no shared identifier. */
const PHONETICS_ROUTES: RouteObject[] = [
  {
    path: "learn/phonetics",
    lazy: page(() => import("./pages/phonetics-page.js"), "PhoneticsPage"),
  },
  {
    path: "learn/phonetics/:phoneticId",
    lazy: page(() => import("./pages/phonetic-detail-page.js"), "PhoneticDetailPage"),
  },
];

/** Grammar reference (M23) — quick-lookup tables per language, and one topic. Under `/learn`
 * because `/grammar` is the API path, the same reasoning as Phonetics. */
const GRAMMAR_ROUTES: RouteObject[] = [
  { path: "learn/grammar", lazy: page(() => import("./pages/grammar-page.js"), "GrammarPage") },
  {
    path: "learn/grammar/:topicId",
    lazy: page(() => import("./pages/grammar-topic-page.js"), "GrammarTopicPage"),
  },
];

/** Verb tables: every verb collapsed to one row; a row opens its full conjugation. Under `/learn`
 * because `/verbs` is the API path, the same reasoning as Grammar. */
const VERB_ROUTES: RouteObject[] = [
  { path: "learn/verbs", lazy: page(() => import("./pages/verbs-page.js"), "VerbsPage") },
];

/** The AI Learning Coach (M23, ADR-034) — one page for every language and mode; contextual entry
 * points land on it with a query parameter (`?lesson=`, `?exercise=`, `?vocabulary=`, `?video=`,
 * `?phonetic=`). Under `/learn` because `/ai-coach` is the API path: the dev proxy matches API
 * paths by prefix, so a page there would need a `bypass` like `/profile`'s, and the convention
 * since M5 is to move the page instead (ADR-018/022). */
const COACH_ROUTES: RouteObject[] = [
  {
    path: "learn/coach",
    // Its own chunk: most visits never open the coach.
    lazy: () =>
      import("./pages/ai-coach-page.js").then(({ AiCoachPage }) => ({ Component: AiCoachPage })),
  },
];

/** The video library (M21, ADR-031) — published explainer videos of lessons and words. Videos are
 * produced offline by the media pipeline; nothing here generates one. */
const VIDEO_ROUTES: RouteObject[] = [
  { path: "learn/videos", lazy: page(() => import("./pages/videos-page.js"), "VideosPage") },
];

/** The PUENTE memory trainer (spaced repetition). The API checks licences on every request. */
const MEMORY_ROUTES: RouteObject[] = [
  {
    path: "learn/memory",
    lazy: () =>
      import("./pages/memory-trainer-page.js").then(({ MemoryTrainerPage }) => ({
        Component: MemoryTrainerPage,
      })),
  },
];

/** The admin panel: AdminRoute only spares non-admins a page of refused requests; the API
 * authorises every request by role (ADMIN) and audits every change. */
const ADMIN_ROUTES: RouteObject[] = [
  {
    element: <AdminRoute />,
    children: [
      {
        path: "admin",
        lazy: () =>
          import("./pages/admin-page.js").then(({ AdminPage }) => ({ Component: AdminPage })),
      },
    ],
  },
];

/** The teacher dashboard (M13) — the overview/roster and one student. Behind login *and* the
 * TeacherRoute guard, which only spares a student a page of refused requests: the API authorises
 * every request by role and teacher–student link (ADR-024). Not under `/teacher-dashboard`, which
 * is the API path, so no proxy bypass is needed. */
const TEACHER_ROUTES: RouteObject[] = [
  {
    element: <TeacherRoute />,
    children: [
      // Their own chunks: only teachers ever load them.
      {
        path: "teacher",
        lazy: () =>
          import("./pages/teacher-dashboard-page.js").then(({ TeacherDashboardPage }) => ({
            Component: TeacherDashboardPage,
          })),
      },
      {
        path: "teacher/students/:studentId",
        lazy: () =>
          import("./pages/teacher-student-page.js").then(({ TeacherStudentPage }) => ({
            Component: TeacherStudentPage,
          })),
      },
    ],
  },
];

/** Routes requiring an authenticated session — gated by ProtectedRoute, which only hides UI; the
 * backend remains the real authorization boundary on every request. The dashboard and achievements
 * use the API under `/gamification`, so no page-vs-API path clash. */
const APP_ROUTES: RouteObject[] = [
  { path: "dashboard", lazy: page(() => import("./pages/dashboard-page.js"), "DashboardPage") },
  ...TEACHER_ROUTES,
  ...ADMIN_ROUTES,
  // M21: former Milestone-1 placeholders now lead somewhere real — progress lives on the dashboard,
  // account settings on the profile. Still behind login.
  { path: "progress", element: <Navigate to="/dashboard" replace /> },
  {
    path: "achievements",
    lazy: page(() => import("./pages/achievements-page.js"), "AchievementsPage"),
  },
  { path: "profile", lazy: page(() => import("./pages/profile-page.js"), "ProfilePage") },
  // Stripe and PayPal return the buyer here; the page only watches /me/access (it grants nothing).
  {
    path: "zakup/sukces",
    lazy: () =>
      import("./pages/purchase-success-page.js").then(({ PurchaseSuccessPage }) => ({
        Component: PurchaseSuccessPage,
      })),
  },
  // The same for printed books: it watches /me/books.
  {
    path: "zakup/ksiazka",
    lazy: () =>
      import("./pages/purchase-success-page.js").then(({ BookPurchaseSuccessPage }) => ({
        Component: BookPurchaseSuccessPage,
      })),
  },
  // A buyer who leaves the payment page returns to their own course's price list or books.
  { path: "zakup/anulowano", element: <Navigate to={ACTIVE_COURSE.pricing} replace /> },
  { path: "zakup/ksiazka/anulowano", element: <Navigate to={ACTIVE_COURSE.books} replace /> },
  { path: "settings", element: <Navigate to="/profile" replace /> },
];

/** The study sections, written under `learn/`, that need a signed-in learner. */
const SIGNED_IN_STUDY_ROUTES: RouteObject[] = [
  ...LESSON_ROUTES,
  ...EXERCISE_ROUTES,
  ...VOCABULARY_ROUTES,
  ...PHONETICS_ROUTES,
  ...VIDEO_ROUTES,
  ...GRAMMAR_ROUTES,
  ...VERB_ROUTES,
  ...COACH_ROUTES,
  ...MEMORY_ROUTES,
];

/** Moves a study route written under `learn/` to a course's own study base (`/es/aprender`…). */
function underBase(route: RouteObject, segment: string): RouteObject {
  return route.path === undefined
    ? route
    : { ...route, path: route.path.replace(/^learn(?=\/|$)/, segment) };
}

/**
 * Every course gets the same study sections under its own base (courses.json `studyBase`):
 * `/learn/lessons` in one course, `/es/aprender/lessons` in the other (PLAN-DOS-CURSOS.md, fase 4).
 */
export const STUDY_ROUTES: RouteObject[] = [
  ...new Set(COURSES.map((course) => course.studyBase)),
].map((base) => {
  const segment = base.slice(1);
  return {
    element: <StudyBase base={base} />,
    children: [
      ...LEARN_ROUTES.map((route) => underBase(route, segment)),
      {
        element: <ProtectedRoute />,
        children: SIGNED_IN_STUDY_ROUTES.map((route) => underBase(route, segment)),
      },
    ],
  };
});

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    // M18: any route that throws while rendering shows a safe fallback and is reported.
    errorElement: <RouteErrorFallback />,
    // M20A: shown only while a lazy route (the homepage, the coach, the teacher pages) loads on the
    // very first navigation — a blank page in the page colour, so nothing flashes or shifts.
    hydrateFallbackElement: (
      <div aria-busy="true" className="min-h-screen bg-surface dark:bg-surface-dark" />
    ),
    children: [
      // The site root: the course chooser, for every visitor (docs/product/verbysia/PLAN-DOS-CURSOS.md).
      // It belongs to no course, so the layout leaves out the course menus.
      {
        index: true,
        handle: { courseless: true },
        lazy: () =>
          import("./pages/public/course-chooser-page.js").then(({ CourseChooserPage }) => ({
            Component: CourseChooserPage,
          })),
      },
      ...MARKETING_ROUTES,
      ...GUIDE_ROUTES,
      ...PUBLIC_ROUTES,
      ...STUDY_ROUTES,
      {
        element: <ProtectedRoute />,
        children: APP_ROUTES,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
