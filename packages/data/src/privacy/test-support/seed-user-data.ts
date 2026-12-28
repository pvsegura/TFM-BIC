import { sql } from "drizzle-orm";

import type { GamificationTestDbHandle } from "../../gamification/db/test-support/create-test-db.js";

/**
 * Test-only: one row in every user-owned table for `userId`, with fixed, recognisable values —
 * the fixture the erasure and export tests share. Raw inserts, so the tests do not depend on
 * each context's repository behaviour.
 */
export async function seedEveryUserTable(
  handle: GamificationTestDbHandle,
  userId: string,
  options: { teacherId?: string; tag?: string } = {},
): Promise<void> {
  const tag = options.tag ?? "a";
  const run = (query: ReturnType<typeof sql>) => handle.rawExecute(query);
  await run(sql`
    INSERT INTO sessions (user_id, token_hash, expires_at)
    VALUES (${userId}::uuid, ${`session-hash-${tag}`}, '2099-01-01T00:00:00Z')`);
  await run(sql`
    INSERT INTO email_verification_tokens (user_id, token_hash, expires_at)
    VALUES (${userId}::uuid, ${`verify-hash-${tag}`}, '2099-01-01T00:00:00Z')`);
  await run(sql`
    INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
    VALUES (${userId}::uuid, ${`reset-hash-${tag}`}, '2099-01-01T00:00:00Z')`);
  await run(sql`
    INSERT INTO student_profiles (user_id, first_name, last_name, nickname)
    VALUES (${userId}::uuid, ${`First-${tag}`}, ${`Last-${tag}`}, ${`nick-${tag}`})`);
  await run(sql`
    INSERT INTO lesson_progress (user_id, lesson_id, status, started_at, completed_at, updated_at)
    VALUES (${userId}::uuid, 'pl-greetings', 'completed', '2026-02-01T00:00:00Z',
            '2026-02-02T00:00:00Z', '2026-02-02T00:00:00Z')`);
  await run(sql`
    INSERT INTO exercise_attempts (user_id, exercise_id, submitted_answer, correct, answered_at)
    VALUES (${userId}::uuid, 'pl-greetings-choice', ${JSON.stringify(`answer-${tag}`)}::jsonb, true,
            '2026-02-01T01:00:00Z')`);
  await run(sql`
    INSERT INTO point_transactions (user_id, reason, source_id, amount, created_at)
    VALUES (${userId}::uuid, 'exercise-completed', 'pl-greetings-choice', 10, '2026-02-01T01:00:00Z')`);
  await run(sql`
    INSERT INTO user_achievements (user_id, achievement_key, unlocked_at)
    VALUES (${userId}::uuid, 'first-lesson', '2026-02-02T00:00:00Z')`);
  await run(sql`
    INSERT INTO user_vocabulary (user_id, vocabulary_item_id, status, created_at, updated_at, learned_at)
    VALUES (${userId}::uuid, 'pl-vocab-dom', 'learned', '2026-02-03T00:00:00Z',
            '2026-02-04T00:00:00Z', '2026-02-04T00:00:00Z')`);
  await run(sql`
    INSERT INTO user_phonetic_progress (user_id, phonetic_representation_id, status, first_viewed_at, last_viewed_at)
    VALUES (${userId}::uuid, 'pl-ipa-onasal', 'viewed', '2026-02-05T00:00:00Z', '2026-02-06T00:00:00Z')`);
  await run(sql`
    INSERT INTO newsletter_subscriptions (user_id, status, unsubscribe_key, consent_version,
                                          consent_source, requested_at, confirmed_at, updated_at)
    VALUES (${userId}::uuid, 'subscribed', ${`unsubscribe-key-${tag}`}, 'newsletter-consent-v1',
            'settings', '2026-03-01T00:00:00Z', '2026-03-01T01:00:00Z', '2026-03-01T01:00:00Z')`);
  await run(sql`
    INSERT INTO memory_cards (user_id, vocabulary_item_id, repetitions, interval_days, ease, due_at,
                              lapses, version, last_reviewed_at, created_at)
    VALUES (${userId}::uuid, 'pl-vocab-dom', 2, 6, 2.5, '2026-04-07T00:00:00Z', 0, 2,
            '2026-04-01T00:00:00Z', '2026-03-31T00:00:00Z')`);
  await run(sql`
    INSERT INTO memory_reviews (user_id, vocabulary_item_id, client_review_id, grade, used_hint,
                                previous_interval_days, interval_days, ease, reviewed_at)
    VALUES (${userId}::uuid, 'pl-vocab-dom', gen_random_uuid(), 'good', 0, 1, 6, 2.5,
            '2026-04-01T00:00:00Z')`);
  // The product row is shared catalogue data, not the user's: created once, never erased.
  await run(sql`
    INSERT INTO products (id, course_id, licence_kind, billing, status, name_pl, description_pl,
                          price_minor, currency, access_days, sort_order, created_at, updated_at)
    VALUES ('test-course-a1', 'es-pl', 'COURSE_A1', 'one_off', 'active', 'Kurs A1', 'Kurs A1',
            14900, 'PLN', NULL, 1, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
    ON CONFLICT (id) DO NOTHING`);
  await run(sql`
    INSERT INTO purchases (user_id, product_id, status, amount_minor, currency, provider,
                           provider_ref, created_at, paid_at)
    VALUES (${userId}::uuid, 'test-course-a1', 'paid', 14900, 'PLN', 'paypal', ${`cs_${tag}`},
            '2026-04-02T00:00:00Z', '2026-04-02T00:01:00Z')`);
  await run(sql`
    INSERT INTO book_orders (user_id, product_id, status, name, street1, city, postcode, country,
                             phone, created_at, updated_at)
    VALUES (${userId}::uuid, 'test-course-a1', 'paid', 'Anna Nowak', 'ul. Prosta 1/2', 'Warszawa',
            '00-001', 'PL', '+48 500 100 200', '2026-04-03T00:00:00Z', '2026-04-03T00:00:00Z')`);
  await run(sql`
    INSERT INTO subscriptions (user_id, product_id, status, current_period_end,
                               cancel_at_period_end, provider, provider_ref, created_at, updated_at)
    VALUES (${userId}::uuid, 'test-course-a1', 'active', '2026-05-02T00:00:00Z', false, 'paypal',
            ${`sub_${tag}`}, '2026-04-02T00:00:00Z', '2026-04-02T00:00:00Z')`);
  await run(sql`
    INSERT INTO licences (user_id, course_id, kind, starts_at, ends_at, source, source_id, note,
                          created_at)
    VALUES (${userId}::uuid, 'es-pl', 'COURSE_A1', '2026-04-02T00:01:00Z', NULL, 'purchase',
            ${`purchase-${tag}`}, NULL, '2026-04-02T00:01:00Z')`);
  await run(sql`
    INSERT INTO payment_customers (user_id, provider, customer_ref, created_at)
    VALUES (${userId}::uuid, 'paypal', ${`cus_${tag}`}, '2026-04-02T00:00:00Z')`);
  await run(sql`
    INSERT INTO admin_audit_log (actor_user_id, action, target_type, target_id, details, created_at)
    VALUES (gen_random_uuid(), 'licence.grant', 'user', ${userId}, '{"kind":"COURSE_A1"}'::jsonb,
            '2026-04-03T00:00:00Z')`);
  if (options.teacherId !== undefined) {
    await run(sql`
      INSERT INTO teacher_students (teacher_id, student_id, linked_at)
      VALUES (${options.teacherId}::uuid, ${userId}::uuid, '2026-01-05T00:00:00Z')`);
  }
}
