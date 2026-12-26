import {
  AccessPolicy,
  type CourseOfLanguage,
  AdminCommerceUseCases,
  CancelSubscriptionsUseCase,
  ConfirmCheckoutUseCase,
  GetMemorySessionUseCase,
  GetMemoryStatsUseCase,
  GetMyAccessUseCase,
  HandlePaymentEventUseCase,
  ListPublicProductsUseCase,
  OpenBillingPortalUseCase,
  ReviewMemoryCardUseCase,
  StartCheckoutUseCase,
  SyncProductsWithProviderUseCase,
  type Clock,
  type MemoryCardRepository,
  type PaymentDeps,
  type PaymentLedger,
  type PaymentNotifier,
  type PaymentProvider,
} from "@verbysia/application";
import type { AppEnv } from "@verbysia/config";
import {
  createCommerceDb,
  createCommerceRepositories,
  createMemoryDb,
  createPaymentLedger,
  DrizzleMemoryCardRepository,
  PayPalPaymentProvider,
  StripePaymentProvider,
  SystemClock,
  type CommerceDb,
  type CommerceRepositories,
  type MemoryDb,
} from "@verbysia/data";

import type { ContentDependencies } from "./content-dependencies.js";

/** Commerce (products, licences, payments, admin) and the memory trainer — Verbysia's paid-product core. */
export interface CommerceDependencies {
  repositories: CommerceRepositories;
  memoryCards: MemoryCardRepository;
  paymentLedger: PaymentLedger;
  /** Stripe and/or PayPal, whichever is configured; empty: checkout is disabled and the price list says so. */
  paymentProviders: readonly PaymentProvider[];
  clock: Clock;
  close: () => Promise<void>;
}

export function buildCommerceDependencies(
  commerceDb: CommerceDb,
  memoryDb: MemoryDb,
  close: () => Promise<void>,
  options: { clock?: Clock; paymentProviders?: readonly PaymentProvider[] } = {},
): CommerceDependencies {
  return {
    repositories: createCommerceRepositories(commerceDb),
    memoryCards: new DrizzleMemoryCardRepository(memoryDb),
    paymentLedger: createPaymentLedger(commerceDb),
    paymentProviders: options.paymentProviders ?? [],
    clock: options.clock ?? new SystemClock(),
    close,
  };
}

export function createCommerceDependencies(env: AppEnv, databaseUrl: string): CommerceDependencies {
  const commerce = createCommerceDb(databaseUrl);
  const memory = createMemoryDb(databaseUrl);
  const paymentProviders: PaymentProvider[] = [];
  if (env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET) {
    paymentProviders.push(
      new StripePaymentProvider(env.STRIPE_SECRET_KEY, env.STRIPE_WEBHOOK_SECRET),
    );
  }
  if (env.PAYPAL_ENV && env.PAYPAL_CLIENT_ID && env.PAYPAL_CLIENT_SECRET && env.PAYPAL_WEBHOOK_ID) {
    paymentProviders.push(
      new PayPalPaymentProvider({
        environment: env.PAYPAL_ENV,
        clientId: env.PAYPAL_CLIENT_ID,
        clientSecret: env.PAYPAL_CLIENT_SECRET,
        webhookId: env.PAYPAL_WEBHOOK_ID,
      }),
    );
  }
  return buildCommerceDependencies(
    commerce.db,
    memory.db,
    async () => {
      await commerce.close();
      await memory.close();
    },
    { paymentProviders },
  );
}

/**
 * Which course teaches a language (courses.json): every licence opens one course, and content that
 * knows only its language (vocabulary, memory cards) finds its course here.
 */
export function courseOfLanguage(content: Pick<ContentDependencies, "courses">): CourseOfLanguage {
  const byLanguage = new Map((content.courses ?? []).map((course) => [course.language, course.id]));
  return (languageId) => byLanguage.get(languageId);
}

export function createCommerceUseCases(
  content: ContentDependencies,
  deps: CommerceDependencies,
  env: Pick<AppEnv, "APP_BASE_URL">,
  notifier?: PaymentNotifier,
) {
  const { repositories: repos, memoryCards, clock } = deps;
  const accessPolicy = new AccessPolicy(repos.licences, clock, courseOfLanguage(content));
  const memoryArgs = [
    content.contentRepository,
    content.vocabularyRepository,
    memoryCards,
    accessPolicy,
    clock,
  ] as const;
  const payments: PaymentDeps = {
    providers: deps.paymentProviders,
    ledger: deps.paymentLedger,
    products: repos.products,
    licences: repos.licences,
    audit: repos.audit,
    clock,
    appBaseUrl: env.APP_BASE_URL ?? "http://localhost:5173",
    ...(notifier ? { notifier } : {}),
  };
  return {
    clock,
    accessPolicy,
    paymentsEnabled: deps.paymentProviders.length > 0,
    listPublicProducts: new ListPublicProductsUseCase(
      repos.products,
      deps.paymentProviders.map((p) => p.name),
    ),
    getMyAccess: new GetMyAccessUseCase(repos.licences, clock),
    admin: new AdminCommerceUseCases({ ...repos, clock }),
    startCheckout: new StartCheckoutUseCase(payments),
    confirmCheckout: new ConfirmCheckoutUseCase(payments),
    cancelSubscriptions: new CancelSubscriptionsUseCase(repos.subscriptions, deps.paymentProviders),
    openBillingPortal: new OpenBillingPortalUseCase(payments),
    syncProducts: new SyncProductsWithProviderUseCase(payments),
    handlePaymentEvent: new HandlePaymentEventUseCase(payments),
    memorySession: new GetMemorySessionUseCase(...memoryArgs),
    memoryReview: new ReviewMemoryCardUseCase(...memoryArgs),
    memoryStats: new GetMemoryStatsUseCase(...memoryArgs),
  };
}

export type CommerceUseCases = ReturnType<typeof createCommerceUseCases>;
