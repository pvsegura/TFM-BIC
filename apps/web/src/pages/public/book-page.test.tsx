import type { PublicProduct } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub, useLocation } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { m } from "../../i18n/index.js";
import * as authApi from "../../services/auth-api.js";
import * as commerceApi from "../../services/commerce-api.js";
import { BookPage } from "./book-page.js";
import { PricingPage } from "./pricing-page.js";

afterEach(() => vi.restoreAllMocks());

const product = (overrides: Partial<PublicProduct>): PublicProduct => ({
  id: "books-a1",
  courseId: "es-pl" as PublicProduct["courseId"],
  licenceKind: "COURSE_A1",
  billing: "one_off",
  delivery: "books",
  status: "active",
  name: "Książki A1",
  description: "Podręcznik i zeszyt",
  priceMinor: 16900,
  currency: "PLN",
  accessDays: null,
  purchasable: true,
  paymentMethods: ["paypal"],
  ...overrides,
});
const PACK = product({ id: "pack-a1", delivery: "pack", name: "Pakiet A1" });
const COURSE = product({ id: "course-a1", delivery: "digital", name: "Kurs A1" });
const POLISH = product({
  id: "pl-es-books-a1",
  courseId: "pl-es" as PublicProduct["courseId"],
  name: "Libros A1",
});

function Register() {
  const state = useLocation().state as { from: { pathname: string } };
  return <p>{`register from ${state.from.pathname}`}</p>;
}

function open(Page: () => React.ReactNode, products: PublicProduct[], signedIn = true) {
  vi.spyOn(commerceApi, "fetchProducts").mockResolvedValue(products);
  const me = vi.spyOn(authApi, "fetchCurrentUser");
  if (signedIn)
    me.mockResolvedValue({
      id: "user-1",
      email: "anna@example.pl",
      role: "STUDENT",
      emailVerified: true,
    });
  else me.mockRejectedValue(new Error("no session"));
  const start = vi
    .spyOn(commerceApi, "startBookOrder")
    .mockImplementation(() => new Promise<never>(() => undefined));
  const Stub = createRoutesStub([
    { path: "/", Component: Page },
    { path: "/register", Component: Register },
  ]);
  renderWithProviders(<Stub initialEntries={["/"]} />);
  return { user: userEvent.setup(), start, me };
}

/** Opens the order form of the only product on the page. */
async function openForm(item: PublicProduct) {
  const page = open(BookPage, [item]);
  await vi.waitFor(() => expect(page.me).toHaveBeenCalled());
  await page.user.click(await screen.findByRole("button", { name: "Zamów" }));
  return { ...page, form: within(await screen.findByRole("form")) };
}

async function fill({ user, form }: Awaited<ReturnType<typeof openForm>>, postcode = "00-001") {
  await user.type(form.getByLabelText("Imię i nazwisko"), "Anna Nowak");
  await user.type(form.getByLabelText("Ulica i numer"), "ul. Prosta 1/2");
  await user.type(form.getByLabelText("Kod pocztowy"), postcode);
  await user.type(form.getByLabelText("Miejscowość"), "Warszawa");
  await user.type(form.getByLabelText(/^Telefon/), "+48 500 100 200");
}

describe("BookPage", () => {
  it("offers the free sample and says the printed books are coming while none is on sale", async () => {
    open(BookPage, [COURSE]);
    expect(screen.getByRole("link", { name: m.marketing.book.sampleCta })).toHaveAttribute(
      "href",
      "/ksiazka/verbysia-hiszpanski-a1-probka.pdf",
    );
    expect(await screen.findByText(m.marketing.book.shopSoon)).toBeVisible();
  });

  it("sells this course's e-books, printed books and packs, level by level", async () => {
    const A2 = { licenceKind: "COURSE_A2" } as const;
    open(BookPage, [
      product({ id: "premium", delivery: "digital", billing: "monthly", name: "Premium" }),
      COURSE,
      product({ ...A2, id: "course-a2", delivery: "digital", name: "Kurs A2" }),
      product({}),
      PACK,
      product({ ...A2, id: "books-a2", name: "Książki A2" }),
      POLISH,
    ]);
    await screen.findByRole("heading", { name: "Kurs A1" });
    const shop = screen.getByRole("region", { name: m.marketing.book.shopTitle });
    expect(
      within(shop)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Kurs A1", "Książki A1", "Pakiet A1", "Kurs A2", "Książki A2"]);
    expect(screen.queryByText(m.marketing.book.shopSoon)).toBeNull();
  });

  it("shows the e-book's price and sells it without a delivery address", async () => {
    const page = open(BookPage, [{ ...COURSE, priceMinor: 5500 }]);
    expect(await screen.findByText(/^55\szł$/)).toBeVisible();
    await vi.waitFor(() => expect(page.me).toHaveBeenCalled());
    await page.user.click(screen.getByRole("button", { name: m.marketing.pricing.buy }));
    expect(await screen.findByText(m.marketing.payments.consentDelivery)).toBeVisible();
    expect(screen.queryByLabelText("Ulica i numer")).toBeNull();
  });

  it("sends a visitor who wants an e-book to register and back to the books", async () => {
    const { user } = open(BookPage, [COURSE], false);
    await user.click(await screen.findByRole("button", { name: m.marketing.pricing.buy }));
    expect(await screen.findByText("register from /ksiazka")).toBeVisible();
  });

  it("cannot be ordered while the printer is not connected", async () => {
    open(BookPage, [product({ purchasable: false })]);
    expect(await screen.findByRole("button", { name: "Wkrótce w sprzedaży" })).toBeDisabled();
  });

  it("sends a visitor to register and back to the books", async () => {
    const { user } = open(BookPage, [product({})], false);
    await user.click(await screen.findByRole("button", { name: "Zamów" }));
    expect(await screen.findByText("register from /ksiazka")).toBeVisible();
  });
});

describe("ordering books", () => {
  it("sends the address once the terms are accepted, without the digital consent", async () => {
    const page = await openForm(product({}));
    await fill(page);
    const pay = page.form.getByRole("button", { name: "Zapłać przez PayPal" });
    expect(pay).toBeDisabled();
    expect(page.form.getAllByRole("checkbox")).toHaveLength(1);
    await page.user.click(page.form.getByRole("checkbox"));
    await page.user.click(pay);
    expect(page.start.mock.calls[0]?.[0]).toEqual({
      productId: "books-a1",
      method: "paypal",
      acceptTerms: true,
      startDeliveryNow: false,
      address: {
        name: "Anna Nowak",
        street1: "ul. Prosta 1/2",
        street2: null,
        city: "Warszawa",
        postcode: "00-001",
        country: "PL",
        phone: "+48 500 100 200",
      },
    });
  });

  it("asks for both consents for a pack, which opens the online course", async () => {
    const page = await openForm(PACK);
    await fill(page);
    const [terms, digital] = page.form.getAllByRole("checkbox");
    const pay = page.form.getByRole("button", { name: "Zapłać przez PayPal" });
    await page.user.click(terms!);
    expect(pay).toBeDisabled();
    await page.user.click(digital!);
    await page.user.click(pay);
    expect(page.start.mock.calls[0]?.[0]).toMatchObject({
      productId: "pack-a1",
      method: "paypal",
      startDeliveryNow: true,
    });
  });

  it("points at the wrong field and sends nothing", async () => {
    const page = await openForm(product({}));
    await fill(page, "28001");
    await page.user.click(page.form.getByRole("checkbox"));
    await page.user.click(page.form.getByRole("button", { name: "Zapłać przez PayPal" }));
    expect(await page.form.findByText(m.marketing.bookOrder.errors.postcode)).toBeVisible();
    expect(page.form.queryByText(m.marketing.bookOrder.errors.name)).toBeNull();
    expect(page.start).not.toHaveBeenCalled();
  });
});

describe("PricingPage", () => {
  it("keeps the books on their own page and links to it", async () => {
    open(PricingPage, [COURSE, PACK]);
    expect(await screen.findByRole("heading", { name: "Kurs A1" })).toBeVisible();
    expect(screen.queryByText("Pakiet A1")).toBeNull();
    expect(screen.getByRole("link", { name: m.marketing.pricing.booksLink })).toHaveAttribute(
      "href",
      "/ksiazka",
    );
  });

  it("announces that payments are coming only while nothing can be bought", async () => {
    open(PricingPage, [COURSE]);
    await screen.findByRole("heading", { name: "Kurs A1" });
    expect(screen.queryByText(m.marketing.pricing.paymentsNotice)).toBeNull();
  });

  it("says so when nothing can be bought", async () => {
    open(PricingPage, [{ ...COURSE, purchasable: false }]);
    expect(await screen.findByText(m.marketing.pricing.paymentsNotice)).toBeVisible();
  });
});
