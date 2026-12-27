import type { AdminBookOrder, MyBooksResponse } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BookPurchaseSuccessPage } from "../pages/purchase-success-page.js";
import * as adminApi from "../services/admin-api.js";
import { ApiError } from "../services/api-error.js";
import * as commerceApi from "../services/commerce-api.js";
import { AdminBookOrders } from "./admin-book-orders.js";
import { MyBooksSection } from "./my-books-section.js";

afterEach(() => vi.restoreAllMocks());

const ORDER: MyBooksResponse["orders"][number] = {
  id: "11111111-1111-4111-8111-111111111111",
  status: "shipped",
  productName: "Książki A1",
  trackingId: "TR1",
  trackingUrl: "https://carrier.example/TR1",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
const LEVEL = {
  courseId: "es-pl" as MyBooksResponse["downloads"][number]["courseId"],
  levelId: "a1" as const,
};

function render(Component: () => React.ReactNode, path = "/") {
  const Stub = createRoutesStub([{ path: "*", Component }]);
  return renderWithProviders(<Stub initialEntries={[path]} />);
}

describe("MyBooksSection", () => {
  it("shows where an order is and how to follow the parcel", async () => {
    vi.spyOn(commerceApi, "fetchMyBooks").mockResolvedValue({ orders: [ORDER], downloads: [] });
    render(MyBooksSection);
    expect(await screen.findByText("Książki A1")).toBeVisible();
    expect(screen.getByText(/wysłane/)).toBeVisible();
    expect(screen.getByRole("link", { name: "TR1" })).toHaveAttribute("href", ORDER.trackingUrl);
    expect(screen.queryByText("Książki w PDF")).toBeNull();
  });

  it("asks for the chosen PDF and says when it cannot be had", async () => {
    vi.spyOn(commerceApi, "fetchMyBooks").mockResolvedValue({ orders: [], downloads: [LEVEL] });
    const get = vi.spyOn(commerceApi, "fetchBookUrl").mockRejectedValue(new ApiError("no", 503));
    render(MyBooksSection);
    await userEvent.click(await screen.findByRole("button", { name: /^Zeszyt ćwiczeń \(PDF\)/ }));
    expect(get.mock.calls[0]?.[0]).toEqual({ ...LEVEL, part: "zeszyt" });
    expect(await screen.findByRole("alert")).toHaveTextContent("Nie udało się pobrać pliku.");
  });

  it("is absent for a learner without books", async () => {
    const fetch = vi
      .spyOn(commerceApi, "fetchMyBooks")
      .mockResolvedValue({ orders: [], downloads: [] });
    render(MyBooksSection);
    await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(screen.queryByRole("heading", { name: "Moje książki" })).toBeNull();
  });
});

describe("BookPurchaseSuccessPage", () => {
  it("confirms once the server shows the paid order", async () => {
    vi.spyOn(commerceApi, "fetchMyBooks").mockResolvedValue({ orders: [ORDER], downloads: [] });
    const confirm = vi.spyOn(commerceApi, "confirmPayPalOrder").mockResolvedValue("captured");
    render(BookPurchaseSuccessPage, "/zakup/ksiazka?paypal=order&token=ORDER1");
    expect(await screen.findByText(/zamówienie jest opłacone/)).toBeVisible();
    expect(confirm).toHaveBeenCalledWith("ORDER1");
  });

  it("does not take an older order for this one", async () => {
    const fetch = vi.spyOn(commerceApi, "fetchMyBooks").mockResolvedValue({
      orders: [{ ...ORDER, createdAt: "2026-01-01T00:00:00.000Z" }],
      downloads: [],
    });
    render(BookPurchaseSuccessPage, "/zakup/ksiazka");
    await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(screen.getByRole("status")).toHaveTextContent(/Potwierdzamy płatność/);
  });
});

describe("AdminBookOrders", () => {
  const failed: AdminBookOrder = {
    ...ORDER,
    status: "paid",
    trackingId: null,
    trackingUrl: null,
    userId: "22222222-2222-4222-8222-222222222222",
    productId: "books-a1",
    address: {
      name: "Anna Nowak",
      street1: "ul. Prosta 1/2",
      street2: null,
      city: "Warszawa",
      postcode: "00-001",
      country: "PL",
      phone: "+48 500 100 200",
    },
    printJobId: null,
    problem: "Lulu answered 400",
  };

  it("shows what went wrong and sends the order to the printer again", async () => {
    vi.spyOn(adminApi, "fetchAdminBookOrders").mockResolvedValue({
      printingEnabled: true,
      orders: [failed],
    });
    const print = vi.spyOn(adminApi, "printBookOrder").mockResolvedValue(failed);
    render(AdminBookOrders);
    expect(await screen.findByText(/Lulu answered 400/)).toBeVisible();
    expect(screen.getByText(/ul\. Prosta 1\/2, 00-001 Warszawa/)).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Wyślij do druku" }));
    expect(print).toHaveBeenCalledWith(failed.id);
  });

  it("says that nothing is sold while the printer is not connected", async () => {
    vi.spyOn(adminApi, "fetchAdminBookOrders").mockResolvedValue({
      printingEnabled: false,
      orders: [],
    });
    render(AdminBookOrders);
    expect(await screen.findByText(/Druk nie jest jeszcze podłączony/)).toBeVisible();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
