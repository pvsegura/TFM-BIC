ALTER TABLE "licences" DROP CONSTRAINT "licences_kind_valid";--> statement-breakpoint
ALTER TABLE "products" DROP CONSTRAINT "products_licence_kind_valid";--> statement-breakpoint
ALTER TABLE "licences" ADD CONSTRAINT "licences_kind_valid" CHECK ("licences"."kind" IN ('FREE', 'CHALLENGE_7D', 'COURSE_A1', 'COURSE_A2', 'COURSE_B1', 'COURSE_B2', 'COURSE_C1', 'COURSE_C2', 'PREMIUM_MONTHLY', 'PREMIUM_YEARLY'));--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_licence_kind_valid" CHECK ("products"."licence_kind" IN ('FREE', 'CHALLENGE_7D', 'COURSE_A1', 'COURSE_A2', 'COURSE_B1', 'COURSE_B2', 'COURSE_C1', 'COURSE_C2', 'PREMIUM_MONTHLY', 'PREMIUM_YEARLY'));--> statement-breakpoint
-- Every level of both courses gets its own product. A level goes on sale only when students can open it
-- (content/languages/*/language.json): A2 in es-pl and A2-B2 in pl-es today. The others stay 'draft' and the
-- administrator activates them in the panel when they are published, so no description says "in preparation".
-- Names, prices and statuses an administrator already changed are left alone.
UPDATE "products" SET "description_pl" = 'Pełny kurs A2 metodą PUENTE z jednorazową płatnością i dostępem bezterminowym.', "updated_at" = now() WHERE "id" = 'course-a2' AND "description_pl" = 'Kurs A2 metodą PUENTE. W przygotowaniu.';--> statement-breakpoint
UPDATE "products" SET "description_pl" = 'Pełny kurs B1 metodą PUENTE z jednorazową płatnością i dostępem bezterminowym.', "updated_at" = now() WHERE "id" = 'course-b1' AND "description_pl" = 'Kurs B1 metodą PUENTE. W przygotowaniu.';--> statement-breakpoint
UPDATE "products" SET "description_pl" = 'Pełny kurs B2 metodą PUENTE z jednorazową płatnością i dostępem bezterminowym.', "updated_at" = now() WHERE "id" = 'course-b2' AND "description_pl" = 'Kurs B2 metodą PUENTE. W przygotowaniu.';--> statement-breakpoint
UPDATE "products" SET "description_pl" = 'El curso A2 completo con el método PUENTE, con un único pago y acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-a2' AND "description_pl" = 'Curso A2 con el método PUENTE. En preparación.';--> statement-breakpoint
UPDATE "products" SET "description_pl" = 'El curso B1 completo con el método PUENTE, con un único pago y acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-b1' AND "description_pl" = 'Curso B1 con el método PUENTE. En preparación.';--> statement-breakpoint
UPDATE "products" SET "status" = 'active', "updated_at" = now() WHERE "id" IN ('course-a2', 'pl-es-course-a2', 'pl-es-course-b1') AND "status" = 'draft';--> statement-breakpoint
INSERT INTO "products" ("id", "course_id", "licence_kind", "billing", "status", "name_pl", "description_pl", "price_minor", "currency", "access_days", "provider_price_id", "sort_order", "created_at", "updated_at") VALUES
('course-c1', 'es-pl', 'COURSE_C1', 'one_off', 'draft', 'Kurs hiszpańskiego C1', 'Pełny kurs C1 metodą PUENTE z jednorazową płatnością i dostępem bezterminowym.', 17900, 'PLN', NULL, NULL, 70, now(), now()),
('course-c2', 'es-pl', 'COURSE_C2', 'one_off', 'draft', 'Kurs hiszpańskiego C2', 'Pełny kurs C2 metodą PUENTE z jednorazową płatnością i dostępem bezterminowym.', 17900, 'PLN', NULL, NULL, 80, now(), now()),
('pl-es-course-b2', 'pl-es', 'COURSE_B2', 'one_off', 'active', 'Curso de polaco B2', 'El curso B2 completo con el método PUENTE, con un único pago y acceso sin límite de tiempo.', 3490, 'EUR', NULL, NULL, 160, now(), now()),
('pl-es-course-c1', 'pl-es', 'COURSE_C1', 'one_off', 'draft', 'Curso de polaco C1', 'El curso C1 completo con el método PUENTE, con un único pago y acceso sin límite de tiempo.', 3490, 'EUR', NULL, NULL, 170, now(), now()),
('pl-es-course-c2', 'pl-es', 'COURSE_C2', 'one_off', 'draft', 'Curso de polaco C2', 'El curso C2 completo con el método PUENTE, con un único pago y acceso sin límite de tiempo.', 3490, 'EUR', NULL, NULL, 180, now(), now())
ON CONFLICT ("id") DO NOTHING;
