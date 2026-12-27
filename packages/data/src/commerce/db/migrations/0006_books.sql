CREATE TABLE "book_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"product_id" text NOT NULL,
	"purchase_id" uuid,
	"status" text NOT NULL,
	"name" text NOT NULL,
	"street1" text NOT NULL,
	"street2" text,
	"city" text NOT NULL,
	"postcode" text NOT NULL,
	"country" text NOT NULL,
	"phone" text NOT NULL,
	"print_job_id" text,
	"tracking_id" text,
	"tracking_url" text,
	"problem" text,
	"created_at" timestamp with time zone NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	CONSTRAINT "book_orders_status_valid" CHECK ("book_orders"."status" IN ('awaiting_payment', 'paid', 'sending', 'ordered', 'in_production', 'shipped', 'cancelled')),
	CONSTRAINT "book_orders_country_valid" CHECK ("book_orders"."country" IN ('PL', 'ES'))
);
--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "delivery" text DEFAULT 'digital' NOT NULL;--> statement-breakpoint
ALTER TABLE "book_orders" ADD CONSTRAINT "book_orders_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "book_orders" ADD CONSTRAINT "book_orders_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "book_orders" ADD CONSTRAINT "book_orders_purchase_id_purchases_id_fk" FOREIGN KEY ("purchase_id") REFERENCES "public"."purchases"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "book_orders_purchase_unique" ON "book_orders" USING btree ("purchase_id");--> statement-breakpoint
CREATE UNIQUE INDEX "book_orders_print_job_unique" ON "book_orders" USING btree ("print_job_id");--> statement-breakpoint
CREATE INDEX "book_orders_user_idx" ON "book_orders" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "book_orders_status_idx" ON "book_orders" USING btree ("status","created_at");--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_delivery_valid" CHECK ("products"."delivery" IN ('digital', 'books', 'pack'));--> statement-breakpoint
-- Printed books (textbook + workbook, delivery to Poland and Spain included) and the pack with the
-- online course, one of each per level. Seeded as drafts with suggested prices: an administrator
-- checks the price and puts them on sale from the panel once the printer is connected.
INSERT INTO "products" ("id", "course_id", "licence_kind", "billing", "delivery", "status", "name_pl", "description_pl", "price_minor", "currency", "access_days", "provider_price_id", "sort_order", "created_at", "updated_at") VALUES
('books-a1', 'es-pl', 'COURSE_A1', 'one_off', 'books', 'draft', 'Książki do hiszpańskiego A1', 'Drukowany podręcznik i zeszyt ćwiczeń A1 (A4). Cena zawiera wysyłkę do Polski lub Hiszpanii.', 16900, 'PLN', NULL, NULL, 201, now(), now()),
('pack-a1', 'es-pl', 'COURSE_A1', 'one_off', 'pack', 'draft', 'Pakiet A1: książki i kurs online', 'Drukowany podręcznik i zeszyt ćwiczeń A1 z wysyłką, te same książki w PDF i pełny kurs A1 online bez limitu czasu.', 28900, 'PLN', NULL, NULL, 202, now(), now()),
('books-a2', 'es-pl', 'COURSE_A2', 'one_off', 'books', 'draft', 'Książki do hiszpańskiego A2', 'Drukowany podręcznik i zeszyt ćwiczeń A2 (A4). Cena zawiera wysyłkę do Polski lub Hiszpanii.', 16900, 'PLN', NULL, NULL, 203, now(), now()),
('pack-a2', 'es-pl', 'COURSE_A2', 'one_off', 'pack', 'draft', 'Pakiet A2: książki i kurs online', 'Drukowany podręcznik i zeszyt ćwiczeń A2 z wysyłką, te same książki w PDF i pełny kurs A2 online bez limitu czasu.', 28900, 'PLN', NULL, NULL, 204, now(), now()),
('books-b1', 'es-pl', 'COURSE_B1', 'one_off', 'books', 'draft', 'Książki do hiszpańskiego B1', 'Drukowany podręcznik i zeszyt ćwiczeń B1 (A4). Cena zawiera wysyłkę do Polski lub Hiszpanii.', 16900, 'PLN', NULL, NULL, 205, now(), now()),
('pack-b1', 'es-pl', 'COURSE_B1', 'one_off', 'pack', 'draft', 'Pakiet B1: książki i kurs online', 'Drukowany podręcznik i zeszyt ćwiczeń B1 z wysyłką, te same książki w PDF i pełny kurs B1 online bez limitu czasu.', 28900, 'PLN', NULL, NULL, 206, now(), now()),
('books-b2', 'es-pl', 'COURSE_B2', 'one_off', 'books', 'draft', 'Książki do hiszpańskiego B2', 'Drukowany podręcznik i zeszyt ćwiczeń B2 (A4). Cena zawiera wysyłkę do Polski lub Hiszpanii.', 16900, 'PLN', NULL, NULL, 207, now(), now()),
('pack-b2', 'es-pl', 'COURSE_B2', 'one_off', 'pack', 'draft', 'Pakiet B2: książki i kurs online', 'Drukowany podręcznik i zeszyt ćwiczeń B2 z wysyłką, te same książki w PDF i pełny kurs B2 online bez limitu czasu.', 28900, 'PLN', NULL, NULL, 208, now(), now()),
('books-c1', 'es-pl', 'COURSE_C1', 'one_off', 'books', 'draft', 'Książki do hiszpańskiego C1', 'Drukowany podręcznik i zeszyt ćwiczeń C1 (A4). Cena zawiera wysyłkę do Polski lub Hiszpanii.', 16900, 'PLN', NULL, NULL, 209, now(), now()),
('pack-c1', 'es-pl', 'COURSE_C1', 'one_off', 'pack', 'draft', 'Pakiet C1: książki i kurs online', 'Drukowany podręcznik i zeszyt ćwiczeń C1 z wysyłką, te same książki w PDF i pełny kurs C1 online bez limitu czasu.', 28900, 'PLN', NULL, NULL, 210, now(), now()),
('books-c2', 'es-pl', 'COURSE_C2', 'one_off', 'books', 'draft', 'Książki do hiszpańskiego C2', 'Drukowany podręcznik i zeszyt ćwiczeń C2 (A4). Cena zawiera wysyłkę do Polski lub Hiszpanii.', 16900, 'PLN', NULL, NULL, 211, now(), now()),
('pack-c2', 'es-pl', 'COURSE_C2', 'one_off', 'pack', 'draft', 'Pakiet C2: książki i kurs online', 'Drukowany podręcznik i zeszyt ćwiczeń C2 z wysyłką, te same książki w PDF i pełny kurs C2 online bez limitu czasu.', 28900, 'PLN', NULL, NULL, 212, now(), now()),
('pl-es-books-a1', 'pl-es', 'COURSE_A1', 'one_off', 'books', 'draft', 'Libros de polaco A1', 'Libro de texto y cuaderno de ejercicios A1 impresos (A4). El precio incluye el envío a España o Polonia.', 3990, 'EUR', NULL, NULL, 301, now(), now()),
('pl-es-pack-a1', 'pl-es', 'COURSE_A1', 'one_off', 'pack', 'draft', 'Pack A1: libros y curso online', 'Libro de texto y cuaderno de ejercicios A1 impresos con envío, los mismos libros en PDF y el curso A1 online completo sin límite de tiempo.', 6990, 'EUR', NULL, NULL, 302, now(), now()),
('pl-es-books-a2', 'pl-es', 'COURSE_A2', 'one_off', 'books', 'draft', 'Libros de polaco A2', 'Libro de texto y cuaderno de ejercicios A2 impresos (A4). El precio incluye el envío a España o Polonia.', 3990, 'EUR', NULL, NULL, 303, now(), now()),
('pl-es-pack-a2', 'pl-es', 'COURSE_A2', 'one_off', 'pack', 'draft', 'Pack A2: libros y curso online', 'Libro de texto y cuaderno de ejercicios A2 impresos con envío, los mismos libros en PDF y el curso A2 online completo sin límite de tiempo.', 6990, 'EUR', NULL, NULL, 304, now(), now()),
('pl-es-books-b1', 'pl-es', 'COURSE_B1', 'one_off', 'books', 'draft', 'Libros de polaco B1', 'Libro de texto y cuaderno de ejercicios B1 impresos (A4). El precio incluye el envío a España o Polonia.', 3990, 'EUR', NULL, NULL, 305, now(), now()),
('pl-es-pack-b1', 'pl-es', 'COURSE_B1', 'one_off', 'pack', 'draft', 'Pack B1: libros y curso online', 'Libro de texto y cuaderno de ejercicios B1 impresos con envío, los mismos libros en PDF y el curso B1 online completo sin límite de tiempo.', 6990, 'EUR', NULL, NULL, 306, now(), now()),
('pl-es-books-b2', 'pl-es', 'COURSE_B2', 'one_off', 'books', 'draft', 'Libros de polaco B2', 'Libro de texto y cuaderno de ejercicios B2 impresos (A4). El precio incluye el envío a España o Polonia.', 3990, 'EUR', NULL, NULL, 307, now(), now()),
('pl-es-pack-b2', 'pl-es', 'COURSE_B2', 'one_off', 'pack', 'draft', 'Pack B2: libros y curso online', 'Libro de texto y cuaderno de ejercicios B2 impresos con envío, los mismos libros en PDF y el curso B2 online completo sin límite de tiempo.', 6990, 'EUR', NULL, NULL, 308, now(), now()),
('pl-es-books-c1', 'pl-es', 'COURSE_C1', 'one_off', 'books', 'draft', 'Libros de polaco C1', 'Libro de texto y cuaderno de ejercicios C1 impresos (A4). El precio incluye el envío a España o Polonia.', 3990, 'EUR', NULL, NULL, 309, now(), now()),
('pl-es-pack-c1', 'pl-es', 'COURSE_C1', 'one_off', 'pack', 'draft', 'Pack C1: libros y curso online', 'Libro de texto y cuaderno de ejercicios C1 impresos con envío, los mismos libros en PDF y el curso C1 online completo sin límite de tiempo.', 6990, 'EUR', NULL, NULL, 310, now(), now()),
('pl-es-books-c2', 'pl-es', 'COURSE_C2', 'one_off', 'books', 'draft', 'Libros de polaco C2', 'Libro de texto y cuaderno de ejercicios C2 impresos (A4). El precio incluye el envío a España o Polonia.', 3990, 'EUR', NULL, NULL, 311, now(), now()),
('pl-es-pack-c2', 'pl-es', 'COURSE_C2', 'one_off', 'pack', 'draft', 'Pack C2: libros y curso online', 'Libro de texto y cuaderno de ejercicios C2 impresos con envío, los mismos libros en PDF y el curso C2 online completo sin límite de tiempo.', 6990, 'EUR', NULL, NULL, 312, now(), now())
ON CONFLICT ("id") DO NOTHING;
