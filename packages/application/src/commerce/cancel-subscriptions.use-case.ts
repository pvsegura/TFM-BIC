import type { PaymentProvider } from "./payments.js";
import type { SubscriptionRepository } from "./ports.js";

/** A subscription is still being charged: its provider refused, did not answer or is not configured. */
export class SubscriptionCancellationError extends Error {
  constructor(provider: string, cause?: unknown) {
    super(`A ${provider} subscription could not be cancelled.`, { cause });
    this.name = "SubscriptionCancellationError";
  }
}

/**
 * Providers that never took real money here: Stripe was only ever connected in test mode, so a
 * subscription left over from it charges nobody and must not block deleting the account.
 */
const TEST_ONLY_PROVIDERS: ReadonlySet<string> = new Set(["stripe"]);

/**
 * Stops every charge a learner still has coming, with the provider that makes it. Used before the
 * account is erased, because afterwards nobody could tell whose subscription it was. Safe to
 * repeat: a provider accepts a subscription that is already cancelled.
 */
export class CancelSubscriptionsUseCase {
  constructor(
    private readonly subscriptions: SubscriptionRepository,
    private readonly providers: readonly PaymentProvider[],
  ) {}

  async execute(userId: string): Promise<void> {
    for (const subscription of await this.subscriptions.listByUser(userId)) {
      if (subscription.status === "cancelled" || subscription.status === "expired") continue;
      if (TEST_ONLY_PROVIDERS.has(subscription.provider)) continue;
      const provider = this.providers.find((p) => p.name === subscription.provider);
      if (!provider) throw new SubscriptionCancellationError(subscription.provider);
      try {
        await provider.cancelSubscription(subscription.providerRef);
      } catch (error) {
        throw new SubscriptionCancellationError(subscription.provider, error);
      }
    }
  }
}
