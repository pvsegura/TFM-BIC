import { randomBytes } from "node:crypto";

import { GetHealthStatusUseCase } from "@verbysia/application";
import { SELLER_CONTACT_EMAIL } from "@verbysia/contracts";
import type { AppEnv } from "@verbysia/config";
import { sharedPostgresPools, SystemClock } from "@verbysia/data";
import fastifyCookie from "@fastify/cookie";
import fastifyRateLimit from "@fastify/rate-limit";
import Fastify, { type FastifyInstance } from "fastify";

import type { AppDependencies } from "./composition/app-dependencies.js";
import { createAudioUseCases } from "./composition/audio-use-cases.js";
import { createAuthUseCases } from "./composition/auth-use-cases.js";
import { createCoachUseCases } from "./composition/coach-use-cases.js";
import { createExerciseUseCases } from "./composition/exercise-use-cases.js";
import { createGamificationUseCases } from "./composition/gamification-use-cases.js";
import { createContentUseCases } from "./composition/content-use-cases.js";
import { createEmailUseCases } from "./composition/email-use-cases.js";
import { createLessonUseCases } from "./composition/lesson-use-cases.js";
import { createPhoneticsUseCases } from "./composition/phonetics-use-cases.js";
import { createPrivacyUseCases } from "./composition/privacy-use-cases.js";
import { createProfileUseCases } from "./composition/profile-use-cases.js";
import { createTeachingUseCases } from "./composition/teaching-use-cases.js";
import { createVocabularyUseCases } from "./composition/vocabulary-use-cases.js";
import { registerAudioGenerationRoutes } from "./routes/audio-generations.route.js";
import { registerAuthRoutes } from "./routes/auth.route.js";
import { registerContentRoutes } from "./routes/content.route.js";
import { registerDataManagementRoutes } from "./routes/data-management.route.js";
import { registerEmailPreferencesRoutes } from "./routes/email-preferences.route.js";
import { registerExerciseRoutes } from "./routes/exercises.route.js";
import { registerGamificationRoutes } from "./routes/gamification.route.js";
import { registerHealthRoutes } from "./routes/health.route.js";
import { registerLanguageRoutes } from "./routes/languages.route.js";
import { registerLessonRoutes } from "./routes/lessons.route.js";
import { registerGrammarRoutes } from "./routes/grammar.route.js";
import { registerVerbRoutes } from "./routes/verbs.route.js";
import { registerMediaRoutes } from "./routes/media.route.js";
import { registerShortLinkRoutes } from "./routes/short-links.route.js";
import { registerBookRoutes } from "./routes/books.route.js";
import { registerPhoneticsRoutes } from "./routes/phonetics.route.js";
import { registerProfileRoutes } from "./routes/profile.route.js";
import { registerTeacherDashboardRoutes } from "./routes/teacher-dashboard.route.js";
import { registerTeacherDashboardTestSupportRoutes } from "./routes/teacher-dashboard-test-support.route.js";
import { registerTestEmailRoutes } from "./routes/test-email.route.js";
import { registerVocabularyRoutes } from "./routes/vocabulary.route.js";
import { registerCommerceRoutes } from "./routes/commerce.route.js";
import { registerMemoryRoutes } from "./routes/memory.route.js";
import { registerBookOrderRoutes } from "./routes/book-orders.route.js";
import { registerWithdrawalRoutes } from "./routes/withdrawals.route.js";
import { registerPaymentRoutes } from "./routes/payments.route.js";
import { courseOfLanguage, createCommerceUseCases } from "./composition/verbysia-dependencies.js";
import {
  AccessPolicy,
  ContentGate,
  EmailPaymentNotifier,
  ReceiveWithdrawalUseCase,
  ResolveShortLinkUseCase,
} from "@verbysia/application";
import { createLoggerOptions } from "./logging/logger-options.js";
import { registerHttpObservability } from "./observability/http-observability.js";
import {
  instrumentAiAgent,
  instrumentAudioProvider,
  instrumentEmailProvider,
} from "./observability/instrumented-providers.js";
import { MetricsRegistry } from "./observability/metrics.js";
import { createReadinessMonitor } from "./observability/readiness-monitor.js";
import { registerClientErrorRoutes } from "./routes/client-errors.route.js";
import { registerCoachRoutes } from "./routes/coach.route.js";
import { registerMetricsRoute } from "./routes/metrics.route.js";
import { httpSecurityServerOptions, registerHttpSecurity } from "./security/http-security.js";
import { loadWebApp, registerWebApp, spaShellFallback } from "./web/web-app.js";

/** Process-level wiring that is not a bounded context's dependency (M17). */
export interface ServerRuntimeOptions {
  /** Backs GET /ready. index.ts wires the real database check; the in-process NODE_ENV=test
   * database is always available, so tests may leave it out. */
  isReady?: () => Promise<boolean>;
  /** Why the last readiness check failed — a safe code, logged on a transition (M18). */
  readinessFailureReason?: () => string | undefined;
  /** The process's metrics (M18). A fresh registry per server when left out. */
  metrics?: MetricsRegistry;
}

export function buildServer(
  env: AppEnv,
  deps: AppDependencies,
  runtime: ServerRuntimeOptions = {},
): FastifyInstance {
  const {
    auth: authDeps,
    profile: profileDeps,
    content: contentDeps,
    lessons: lessonDeps,
    exercises: exerciseDeps,
    gamification: gamificationDeps,
    vocabulary: vocabularyDeps,
    phonetics: phoneticsDeps,
    audio: audioDeps,
    teaching: teachingDeps,
    email: emailDeps,
    privacy: privacyDeps,
    coach: coachDeps,
    commerce: commerceDeps,
  } = deps;
  // Never log secrets/PII: redaction, no query strings, allowlisted errors (logger-options.ts).
  // Body limit, request timeout, random request ids and TRUST_PROXY: security/http-security.ts (M16).
  const app = Fastify({
    logger: createLoggerOptions(env),
    // One `request.completed` line per request instead (observability/http-observability.ts, M18).
    disableRequestLogging: true,
    ...httpSecurityServerOptions(env),
  });
  const metrics = runtime.metrics ?? new MetricsRegistry();
  registerHttpObservability(app, metrics);
  // The built SPA, served from this origin in staging/production (M17, ADR-028). Loaded before
  // anything else so a missing or unreadable build stops the server immediately.
  const webApp = env.WEB_DIST_DIR ? loadWebApp(env.WEB_DIST_DIR) : undefined;
  // Security headers, no-store default, X-Request-Id, safe error and 404 bodies (M16, ADR-027).
  registerHttpSecurity(app, env, webApp ? spaShellFallback(webApp) : undefined);

  // Session cookie signing secret (ADR-006). Required in production/
  // staging by packages/config's loadEnv(); falls back to an ephemeral
  // per-process secret in development/test, where sessions don't need to
  // survive a restart.
  const sessionSecret = env.AUTH_SESSION_SECRET ?? randomBytes(32).toString("hex");
  if (!env.AUTH_SESSION_SECRET) {
    app.log.warn(
      "AUTH_SESSION_SECRET not set — using an ephemeral per-process secret (fine for dev/test only).",
    );
  }

  void app.register(fastifyCookie, { secret: sessionSecret });
  // No blanket limit on every route (e.g. /health) — each auth route opts
  // in with its own `config.rateLimit` (see routes/auth.route.ts).
  void app.register(fastifyRateLimit, { global: false });

  // `.after()` defers route registration until the plugins above have
  // finished booting — @fastify/rate-limit wires its per-route rate-limit
  // hook via its own `onRoute` hook during that boot, which does not apply
  // retroactively to routes added before it (routes declared directly on
  // `app`, like these, aren't queued the same way `.register()` calls are).
  app.after(() => {
    if (webApp) {
      registerWebApp(app, webApp);
    }

    const healthUseCase = new GetHealthStatusUseCase(new SystemClock());
    // M18: readiness transitions are logged and counted; the check itself is unchanged.
    const readiness = runtime.isReady
      ? createReadinessMonitor({
          check: runtime.isReady,
          failureReason: runtime.readinessFailureReason ?? (() => undefined),
          log: app.log,
          metrics,
        })
      : undefined;
    registerHealthRoutes(app, {
      useCase: healthUseCase,
      env,
      isReady: readiness?.isReady ?? (() => Promise.resolve(true)),
    });
    registerMetricsRoute(app, {
      env,
      metrics,
      ...(readiness ? { readiness: readiness.state } : {}),
      databaseStats: () => sharedPostgresPools.stats(),
    });
    // The SPA's unhandled errors, into the same log stream (M18).
    registerClientErrorRoutes(app, { env, metrics });

    // Email (M14, ADR-014/025): transactional and marketing senders over one provider — "fake"
    // (sends nothing) unless another is configured. Each delivery attempt is logged with its
    // category, template, adapter and outcome only — never the recipient, subject or a link.
    // M18: the provider is wrapped for metrics (attempts, outcome, latency) — nothing about the message.
    const emailUseCases = createEmailUseCases(
      { ...emailDeps, provider: instrumentEmailProvider(emailDeps.provider, metrics) },
      env,
      {
        record: (event) => {
          if (event.outcome === "failed") {
            app.log.warn(event, "email.delivery_failed");
          } else {
            app.log.info(event, "email.delivery_accepted");
          }
        },
      },
    );
    if (emailDeps.provider.name === "fake" && env.NODE_ENV !== "test") {
      app.log.warn(
        "EMAIL_PROVIDER=fake — no email leaves this process (no real provider is selected, ADR-014).",
      );
    }

    const authUseCases = createAuthUseCases(
      authDeps,
      env.APP_BASE_URL,
      emailUseCases.identityEmailService,
    );
    registerAuthRoutes(app, { useCases: authUseCases, env });

    // Email preferences and newsletter (M14): the session user's own preferences, plus the
    // token-authorized confirmation and unsubscribe links (ADR-025).
    registerEmailPreferencesRoutes(app, {
      useCases: emailUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Profile routes reuse auth's session resolution: identity always comes
    // from the authenticated session, never from the request.
    registerProfileRoutes(app, {
      useCases: createProfileUseCases(
        profileDeps,
        new Set((contentDeps.courses ?? []).map((course) => course.id)),
      ),
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Language/content discovery is public and read-only (ADR-018): no session, no user data.
    const contentUseCases = createContentUseCases(contentDeps);
    registerLanguageRoutes(app, { useCases: contentUseCases, env });
    // Verbysia: the one server-side gate for paid lessons, content and exercises (licences).
    const contentGate = new ContentGate(
      contentDeps.contentRepository,
      contentDeps.exerciseRepository,
      new AccessPolicy(
        commerceDeps.repositories.licences,
        commerceDeps.clock,
        courseOfLanguage(contentDeps),
      ),
    );
    registerContentRoutes(app, {
      useCases: contentUseCases,
      env,
      contentGate,
      resolveSession: authUseCases.resolveSession,
    });
    // Published educational media (M21, ADR-031): public, read-only, generated offline — no request
    // here can reach a video or audio provider.
    registerMediaRoutes(app, { content: contentDeps, useCases: contentUseCases, env });
    // The books' QR codes: /k/{course}/{unit}[/{section|exercise}] → where it lives today.
    // Hand-built content fixtures may have no book index: the route then answers 404.
    registerBookRoutes(app, {
      books: contentDeps.bookIndexRepository ?? { find: () => Promise.resolve(null) },
      env,
    });
    registerShortLinkRoutes(app, {
      resolve: new ResolveShortLinkUseCase(
        contentDeps.contentRepository,
        contentDeps.exerciseRepository,
      ),
      env,
    });
    // Grammar reference (M23): public, read-only lookup tables — no session, no user data.
    registerGrammarRoutes(app, { useCases: contentUseCases, env });
    // Verb tables: public, read-only conjugations with pronunciation — no session, no user data.
    registerVerbRoutes(app, { useCases: contentUseCases, env });

    // Gamification (M8): points and achievements. Rewards are granted only inside the exercise and
    // lesson use cases below (through `awardRewards`), never by a route that asks for them.
    const gamificationUseCases = createGamificationUseCases(gamificationDeps);
    const { achievementTexts } = gamificationUseCases;

    // Lessons (M6) are authenticated-only: they build on the content use cases and add only the
    // student's own progress. The user always comes from the session, never from the request.
    // M23: the same instances are reused by the AI Coach's tools, so one change to a visibility or
    // progress rule changes what the coach sees too.
    const lessonUseCases = createLessonUseCases(contentUseCases, lessonDeps, gamificationUseCases);
    registerLessonRoutes(app, {
      useCases: lessonUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
      achievementTexts,
      contentGate,
    });

    // Exercises (M7) are authenticated-only too: they build on the content and lesson rules, and
    // add only the student's own attempts. The server evaluates every answer; the user always
    // comes from the session, never from the request.
    registerExerciseRoutes(app, {
      useCases: createExerciseUseCases(
        contentUseCases,
        contentDeps,
        exerciseDeps,
        gamificationUseCases,
      ),
      resolveSession: authUseCases.resolveSession,
      env,
      achievementTexts,
      contentGate,
    });

    // The student's own points and achievements: read-only, session-derived, no `:userId`.
    registerGamificationRoutes(app, {
      useCases: gamificationUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Vocabulary (M9): entries are content, reused from contentDeps; only the student's own
    // relationship to a word is stored. The user always comes from the session.
    const vocabularyUseCases = createVocabularyUseCases(contentDeps, vocabularyDeps);
    registerVocabularyRoutes(app, {
      useCases: vocabularyUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Verbysia: prices, own licences, the admin panel API and the PUENTE memory trainer. Access to
    // paid material is decided here on the server from licences, never by the client.
    // Receipts and payment notices go out in Polish as transactional email, after the event is
    // recorded; a failed send is logged (kind only, no address) and never blocks access.
    const paymentNotifier = new EmailPaymentNotifier(
      authDeps.userRepository,
      emailUseCases.transactional,
      env.APP_BASE_URL,
      (_error, notice) => app.log.warn({ notice }, "payment.notice_failed"),
    );
    const commerceUseCases = createCommerceUseCases(
      contentDeps,
      commerceDeps,
      env,
      paymentNotifier,
    );
    registerCommerceRoutes(app, {
      useCases: commerceUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });
    registerMemoryRoutes(app, {
      useCases: commerceUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });
    registerBookOrderRoutes(app, {
      useCases: commerceUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });
    registerWithdrawalRoutes(app, {
      receiveWithdrawal: new ReceiveWithdrawalUseCase(
        emailUseCases.transactional,
        SELLER_CONTACT_EMAIL,
        commerceUseCases.clock,
      ),
      env,
    });
    registerPaymentRoutes(app, {
      useCases: commerceUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Phonetics (M10): representations are content, reused from contentDeps; only the student's
    // own progress is stored. Independent of Vocabulary. The user always comes from the session.
    const phoneticsUseCases = createPhoneticsUseCases(contentDeps, phoneticsDeps);
    registerPhoneticsRoutes(app, {
      useCases: phoneticsUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Audio generation (M12): the text comes from content (contentDeps), never the client; nothing
    // is persisted. The provider is selected by env.AUDIO_GENERATION_PROVIDER (ADR-013) — "fake" by
    // default and in every automated test/CI run.
    registerAudioGenerationRoutes(app, {
      useCases: createAudioUseCases(contentDeps, {
        ...audioDeps,
        provider: instrumentAudioProvider(
          audioDeps.provider,
          env.AUDIO_GENERATION_PROVIDER,
          metrics,
        ),
      }),
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // Teacher dashboard (M13): TEACHER-only and read-only. It aggregates the authoritative lesson,
    // exercise and gamification records through a teacher-scoped read model (ADR-024); the teacher
    // always comes from the session and a student is only reachable through the teacher's links.
    const teachingUseCases = createTeachingUseCases(teachingDeps, {
      contentUseCases,
      contentDeps,
      gamificationDeps,
      userRepository: authDeps.userRepository,
    });
    registerTeacherDashboardRoutes(app, {
      useCases: teachingUseCases,
      resolveSession: authUseCases.resolveSession,
      env,
    });
    registerTeacherDashboardTestSupportRoutes(app, {
      env,
      enabled: teachingDeps.enableTestSupportRoutes === true,
      useCases: teachingUseCases,
    });

    // Privacy & Data Management (M15, ADR-026): the session user's own export and account
    // deletion. Deletion re-checks the password through Identity's own repository and hasher.
    registerDataManagementRoutes(app, {
      useCases: createPrivacyUseCases(privacyDeps, authDeps, commerceUseCases),
      resolveSession: authUseCases.resolveSession,
      env,
    });

    // AI Learning Coach (M23, ADR-034): authenticated; the learner always comes from the session
    // and the CEFR level is derived by the application, never accepted from the client. Its tools
    // are the lesson, vocabulary, phonetics and content use cases above, so every visibility rule
    // applies to the coach unchanged. The provider behind it is selected by env.AI_COACH_PROVIDER —
    // "fake" by default and in every automated test/CI run, and the coach is never in /ready: a
    // provider outage must not take the platform out of rotation.
    registerCoachRoutes(app, {
      useCases: createCoachUseCases(
        {
          ...coachDeps,
          // M18: every provider request of a turn is measured; no message, answer or tool data.
          agent: instrumentAiAgent(coachDeps.agent, env.AI_COACH_PROVIDER, metrics),
        },
        {
          content: contentDeps,
          contentUseCases,
          lessonUseCases,
          vocabularyUseCases,
          phoneticsUseCases,
        },
      ),
      resolveSession: authUseCases.resolveSession,
      env,
    });

    registerTestEmailRoutes(app, {
      env,
      emailInbox: emailDeps.inbox,
      enableIssueRoute: emailDeps.enableTestSupportRoutes,
      useCases: emailUseCases,
    });
  });

  return app;
}
