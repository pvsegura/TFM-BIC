import { z } from "zod";

/** Where the seller receives withdrawals and complaints: the contact named in the terms of sale. */
export const SELLER_CONTACT_EMAIL = "tandgomarketing@gmail.com";

export const WITHDRAWAL_LIMITS = { name: 100, order: 200, email: 254 } as const;

/**
 * One line of plain text with no web address: the acknowledgement repeats it to the address given,
 * so the form must be useless for sending anyone a link.
 */
const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .refine((text) => !/\p{Cc}/u.test(text) && !/:\/\/|www\./i.test(text));

/**
 * POST /withdrawals — a consumer's statement that they withdraw from a contract. Only what
 * identifies the person and the contract, and where to send the acknowledgement; no reason asked.
 */
export const withdrawalRequestSchema = z.strictObject({
  name: line(WITHDRAWAL_LIMITS.name),
  email: z.string().trim().max(WITHDRAWAL_LIMITS.email).pipe(z.email()),
  /** The product and the date or number of the order, in the consumer's words. */
  order: line(WITHDRAWAL_LIMITS.order),
  /** The language of the acknowledgement. */
  language: z.enum(["pl", "es"]),
});

export const withdrawalResponseSchema = z.object({
  receivedAt: z.iso.datetime(),
  /** False when the statement was received but its acknowledgement could not be emailed. */
  acknowledged: z.boolean(),
});

export type WithdrawalRequest = z.infer<typeof withdrawalRequestSchema>;
export type WithdrawalResponse = z.infer<typeof withdrawalResponseSchema>;
