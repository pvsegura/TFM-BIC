import type { TransactionalEmailSender } from "../email/email-senders.js";
import type { WithdrawalStatement } from "../email/templates/withdrawal-email.js";
import type { Clock } from "../ports/clock.js";

/**
 * A consumer withdraws from a contract. The seller is told first: if that fails the error goes up
 * and the consumer is asked to try again. Once the seller has the statement it counts, so a failed
 * acknowledgement is reported, not thrown. It decides nothing: the seller answers and refunds.
 */
export class ReceiveWithdrawalUseCase {
  constructor(
    private readonly sender: TransactionalEmailSender,
    private readonly sellerEmail: string,
    private readonly clock: Clock,
  ) {}

  async execute(
    statement: Omit<WithdrawalStatement, "receivedAt">,
  ): Promise<{ receivedAt: Date; acknowledged: boolean }> {
    const receivedAt = this.clock.now();
    const variables = { ...statement, receivedAt };
    await this.sender.send(this.sellerEmail, { template: "withdrawal-notice", variables });
    try {
      await this.sender.send(statement.email, { template: "withdrawal-received", variables });
      return { receivedAt, acknowledged: true };
    } catch {
      return { receivedAt, acknowledged: false };
    }
  }
}
