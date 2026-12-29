-- Prices decided on 2026-12-29. A price an administrator already changed is left alone.
-- A PayPal plan carries its own amount, so the monthly plans' old one is dropped: an administrator
-- creates the new one from the panel. Current subscribers keep the plan and price they signed up for.
-- Every level's course already opens its PDF books; now its name and description say so.
UPDATE "products" SET "price_minor" = 4200, "paypal_plan_id" = NULL, "updated_at" = now() WHERE "id" = 'premium-monthly' AND "price_minor" = 4900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 990, "paypal_plan_id" = NULL, "updated_at" = now() WHERE "id" = 'pl-es-premium-monthly' AND "price_minor" = 1190;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 5500, "updated_at" = now() WHERE "id" = 'course-a1' AND "price_minor" IN (14900, 17900);--> statement-breakpoint
UPDATE "products" SET "price_minor" = 1290, "updated_at" = now() WHERE "id" = 'pl-es-course-a1' AND "price_minor" = 3490;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 20900, "updated_at" = now() WHERE "id" = 'pack-a1' AND "price_minor" = 28900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 4900, "updated_at" = now() WHERE "id" = 'pl-es-pack-a1' AND "price_minor" = 6990;--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Kurs hiszpańskiego A1 + e-book', "description_pl" = 'Pełny kurs A1 online metodą PUENTE oraz podręcznik i zeszyt ćwiczeń A1 w PDF. Jednorazowa płatność, dostęp bezterminowy.', "updated_at" = now() WHERE "id" = 'course-a1';--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Curso de polaco A1 + ebook', "description_pl" = 'El curso A1 online completo con el método PUENTE, más el libro de texto y el cuaderno de ejercicios A1 en PDF. Un único pago, acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-a1';--> statement-breakpoint
UPDATE "products" SET "price_minor" = 5500, "updated_at" = now() WHERE "id" = 'course-a2' AND "price_minor" IN (14900, 17900);--> statement-breakpoint
UPDATE "products" SET "price_minor" = 1290, "updated_at" = now() WHERE "id" = 'pl-es-course-a2' AND "price_minor" = 3490;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 20900, "updated_at" = now() WHERE "id" = 'pack-a2' AND "price_minor" = 28900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 4900, "updated_at" = now() WHERE "id" = 'pl-es-pack-a2' AND "price_minor" = 6990;--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Kurs hiszpańskiego A2 + e-book', "description_pl" = 'Pełny kurs A2 online metodą PUENTE oraz podręcznik i zeszyt ćwiczeń A2 w PDF. Jednorazowa płatność, dostęp bezterminowy.', "updated_at" = now() WHERE "id" = 'course-a2';--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Curso de polaco A2 + ebook', "description_pl" = 'El curso A2 online completo con el método PUENTE, más el libro de texto y el cuaderno de ejercicios A2 en PDF. Un único pago, acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-a2';--> statement-breakpoint
UPDATE "products" SET "price_minor" = 5500, "updated_at" = now() WHERE "id" = 'course-b1' AND "price_minor" IN (14900, 17900);--> statement-breakpoint
UPDATE "products" SET "price_minor" = 1290, "updated_at" = now() WHERE "id" = 'pl-es-course-b1' AND "price_minor" = 3490;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 20900, "updated_at" = now() WHERE "id" = 'pack-b1' AND "price_minor" = 28900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 4900, "updated_at" = now() WHERE "id" = 'pl-es-pack-b1' AND "price_minor" = 6990;--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Kurs hiszpańskiego B1 + e-book', "description_pl" = 'Pełny kurs B1 online metodą PUENTE oraz podręcznik i zeszyt ćwiczeń B1 w PDF. Jednorazowa płatność, dostęp bezterminowy.', "updated_at" = now() WHERE "id" = 'course-b1';--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Curso de polaco B1 + ebook', "description_pl" = 'El curso B1 online completo con el método PUENTE, más el libro de texto y el cuaderno de ejercicios B1 en PDF. Un único pago, acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-b1';--> statement-breakpoint
UPDATE "products" SET "price_minor" = 5500, "updated_at" = now() WHERE "id" = 'course-b2' AND "price_minor" IN (14900, 17900);--> statement-breakpoint
UPDATE "products" SET "price_minor" = 1290, "updated_at" = now() WHERE "id" = 'pl-es-course-b2' AND "price_minor" = 3490;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 20900, "updated_at" = now() WHERE "id" = 'pack-b2' AND "price_minor" = 28900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 4900, "updated_at" = now() WHERE "id" = 'pl-es-pack-b2' AND "price_minor" = 6990;--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Kurs hiszpańskiego B2 + e-book', "description_pl" = 'Pełny kurs B2 online metodą PUENTE oraz podręcznik i zeszyt ćwiczeń B2 w PDF. Jednorazowa płatność, dostęp bezterminowy.', "updated_at" = now() WHERE "id" = 'course-b2';--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Curso de polaco B2 + ebook', "description_pl" = 'El curso B2 online completo con el método PUENTE, más el libro de texto y el cuaderno de ejercicios B2 en PDF. Un único pago, acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-b2';--> statement-breakpoint
UPDATE "products" SET "price_minor" = 5500, "updated_at" = now() WHERE "id" = 'course-c1' AND "price_minor" IN (14900, 17900);--> statement-breakpoint
UPDATE "products" SET "price_minor" = 1290, "updated_at" = now() WHERE "id" = 'pl-es-course-c1' AND "price_minor" = 3490;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 20900, "updated_at" = now() WHERE "id" = 'pack-c1' AND "price_minor" = 28900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 4900, "updated_at" = now() WHERE "id" = 'pl-es-pack-c1' AND "price_minor" = 6990;--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Kurs hiszpańskiego C1 + e-book', "description_pl" = 'Pełny kurs C1 online metodą PUENTE oraz podręcznik i zeszyt ćwiczeń C1 w PDF. Jednorazowa płatność, dostęp bezterminowy.', "updated_at" = now() WHERE "id" = 'course-c1';--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Curso de polaco C1 + ebook', "description_pl" = 'El curso C1 online completo con el método PUENTE, más el libro de texto y el cuaderno de ejercicios C1 en PDF. Un único pago, acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-c1';--> statement-breakpoint
UPDATE "products" SET "price_minor" = 5500, "updated_at" = now() WHERE "id" = 'course-c2' AND "price_minor" IN (14900, 17900);--> statement-breakpoint
UPDATE "products" SET "price_minor" = 1290, "updated_at" = now() WHERE "id" = 'pl-es-course-c2' AND "price_minor" = 3490;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 20900, "updated_at" = now() WHERE "id" = 'pack-c2' AND "price_minor" = 28900;--> statement-breakpoint
UPDATE "products" SET "price_minor" = 4900, "updated_at" = now() WHERE "id" = 'pl-es-pack-c2' AND "price_minor" = 6990;--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Kurs hiszpańskiego C2 + e-book', "description_pl" = 'Pełny kurs C2 online metodą PUENTE oraz podręcznik i zeszyt ćwiczeń C2 w PDF. Jednorazowa płatność, dostęp bezterminowy.', "updated_at" = now() WHERE "id" = 'course-c2';--> statement-breakpoint
UPDATE "products" SET "name_pl" = 'Curso de polaco C2 + ebook', "description_pl" = 'El curso C2 online completo con el método PUENTE, más el libro de texto y el cuaderno de ejercicios C2 en PDF. Un único pago, acceso sin límite de tiempo.', "updated_at" = now() WHERE "id" = 'pl-es-course-c2';
