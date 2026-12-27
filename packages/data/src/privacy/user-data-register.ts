import type { UserDataRegisterEntry } from "@verbysia/domain";

/**
 * Every table that holds rows about a user, what they are, and what account deletion does to
 * them (M15, ADR-026) — the code form of docs/privacy/DATA-DELETION-MATRIX.md. The erasure store
 * deletes from exactly these tables, in this order, then deletes `users` last.
 *
 * `user-data-register.test.ts` compares this list against the live schema: a new table, or a new
 * foreign key to `users`, fails that test until it is added here with a deliberate disposition.
 * Every store is deleted except `admin_audit_log`, kept by the owner's decision (2026-12-16) with
 * the reason recorded on its entry. Any other decision to retain or anonymise a category is
 * recorded here, with its reason, and in the matrix — never assumed.
 */
export const USER_DATA_REGISTER: readonly UserDataRegisterEntry[] = [
  // Identity (M3) — credentials first, so a failure after this point cannot leave a live session.
  {
    store: "sessions",
    context: "identity",
    userReferences: ["user_id"],
    classification: "SECURITY_SENSITIVE",
    erasure: "delete",
  },
  {
    store: "email_verification_tokens",
    context: "identity",
    userReferences: ["user_id"],
    classification: "SECURITY_SENSITIVE",
    erasure: "delete",
  },
  {
    store: "password_reset_tokens",
    context: "identity",
    userReferences: ["user_id"],
    classification: "SECURITY_SENSITIVE",
    erasure: "delete",
  },
  // Newsletter (M14) — the consent record; its deletion also invalidates every unsubscribe link.
  {
    store: "newsletter_subscriptions",
    context: "newsletter",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  // Teaching (M13) — both directions: as a student and as a teacher.
  {
    store: "teacher_students",
    context: "teaching",
    userReferences: ["teacher_id", "student_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "student_profiles",
    context: "profile",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "lesson_progress",
    context: "lessons",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "exercise_attempts",
    context: "exercises",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    // Immutable against UPDATE (M8 trigger); DELETE is allowed precisely for this workflow.
    store: "point_transactions",
    context: "gamification",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "user_achievements",
    context: "gamification",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "user_vocabulary",
    context: "vocabulary",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "user_phonetic_progress",
    context: "phonetics",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  // Memory trainer — the cards and the append-only answer log.
  {
    store: "memory_reviews",
    context: "memory",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "memory_cards",
    context: "memory",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  // Commerce — the payment provider keeps its own records of every payment (privacy notice v3).
  {
    store: "licences",
    context: "commerce",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "subscriptions",
    context: "commerce",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "purchases",
    context: "commerce",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  // Printed books: the postal address and phone the parcel goes to.
  {
    store: "book_orders",
    context: "commerce",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  {
    store: "payment_customers",
    context: "commerce",
    userReferences: ["user_id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
  // Administration — who changed what. Plain uuids, no foreign key (see its schema comment).
  {
    store: "admin_audit_log",
    context: "administration",
    userReferences: ["actor_user_id", "target_id"],
    classification: "PERSONAL",
    erasure: "retain",
    reason:
      "Accountability for administrative changes (licences granted or revoked, prices changed). " +
      "Entries hold only account ids, which point to no one once the account is deleted. " +
      "Decided by the owner on 2026-12-16; retention period PENDING legal review.",
  },
  // The account itself — deleted last. Its "user reference" is its own primary key.
  {
    store: "users",
    context: "identity",
    userReferences: ["id"],
    classification: "PERSONAL",
    erasure: "delete",
  },
];

/** Tables that hold no data about a user; listing one here is a deliberate claim. */
export const NON_USER_STORES: readonly string[] = [
  // The catalogue of what is sold.
  "products",
  // Provider webhook ids already processed: event id, type and time — no user, no payload.
  "payment_events",
];
