-- Every product and licence belongs to one course (content/courses.json): a licence, Premium included,
-- opens only its own course (docs/product/verbysia/PLAN-DOS-CURSOS.md, decision 6.2). Everything sold
-- so far is the Spanish course for Polish speakers (es-pl), so existing rows get that course.
ALTER TABLE "licences" ADD COLUMN "course_id" text NOT NULL DEFAULT 'es-pl';--> statement-breakpoint
ALTER TABLE "licences" ALTER COLUMN "course_id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "course_id" text NOT NULL DEFAULT 'es-pl';--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "course_id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "licences" ADD CONSTRAINT "licences_course_id_valid" CHECK ("licences"."course_id" ~ '^[a-z]{2,3}-[a-z]{2,3}$');--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_course_id_valid" CHECK ("products"."course_id" ~ '^[a-z]{2,3}-[a-z]{2,3}$');--> statement-breakpoint
-- The Polish course for Spanish speakers (pl-es): launch prices in euro cents, VAT included. Names and
-- descriptions are in Spanish (the column names predate a second course). No provider price ids yet:
-- nothing is purchasable until the administrator sets them in the panel. A2 and B1 stay 'draft'.
INSERT INTO "products" ("id", "course_id", "licence_kind", "billing", "status", "name_pl", "description_pl", "price_minor", "currency", "access_days", "provider_price_id", "sort_order", "created_at", "updated_at") VALUES
('pl-es-premium-monthly', 'pl-es', 'PREMIUM_MONTHLY', 'monthly', 'active', 'Verbysia Premium (polaco) — mensual', 'Todo el curso de polaco disponible, el entrenador de memoria completo y los ejercicios. Se renueva cada mes; puedes cancelar cuando quieras.', 1190, 'EUR', NULL, NULL, 110, now(), now()),
('pl-es-premium-yearly', 'pl-es', 'PREMIUM_YEARLY', 'yearly', 'active', 'Verbysia Premium (polaco) — anual', 'Todo lo del plan mensual durante 12 meses, pagado por adelantado. Se renueva cada año; puedes cancelar cuando quieras.', 8490, 'EUR', NULL, NULL, 120, now(), now()),
('pl-es-course-a1', 'pl-es', 'COURSE_A1', 'one_off', 'active', 'Curso de polaco A1', 'El curso A1 completo con el método PUENTE, con un único pago y acceso sin límite de tiempo.', 3490, 'EUR', NULL, NULL, 130, now(), now()),
('pl-es-course-a2', 'pl-es', 'COURSE_A2', 'one_off', 'draft', 'Curso de polaco A2', 'Curso A2 con el método PUENTE. En preparación.', 3490, 'EUR', NULL, NULL, 140, now(), now()),
('pl-es-course-b1', 'pl-es', 'COURSE_B1', 'one_off', 'draft', 'Curso de polaco B1', 'Curso B1 con el método PUENTE. En preparación.', 3490, 'EUR', NULL, NULL, 150, now(), now())
ON CONFLICT ("id") DO NOTHING;
