import type { MyAccessResponse, PublicProduct } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PurchaseSuccessPage } from "../pages/purchase-success-page.js";
import * as authApi from "../services/auth-api.js";
import * as commerceApi from "../services/commerce-api.js";
import { BillingSection } from "./billing-section.js";
import { BuyButton } from "./buy-button.js";

afterEach(() => vi.restoreAllMocks());

const NO_ACCESS: MyAccessResponse = { premium: false, licences: [] };
const pending = () => new Promise<never>(() => undefined);

const product = (paymentMethods: PublicProduct["paymentMethods"]): PublicProduct => ({
  id: "course-a1",
  courseId: "es-pl" as PublicProduct["courseId"],
  licenceKind: "COURSE_A1",
  billing: "one_off",
  delivery: "digital",
  status: "active",
  name: "A1",
  description: "A1",
  priceMinor: 14900,
  currency: "PLN",
  accessDays: null,
  purchasable: true,
  paymentMethods,
});

function renderAt(path: string, Component: () => React.ReactNode) {
  const Stub = createRoutesStub([{ path: "*", Component }]);
  return renderWithProviders(<Stub initialEntries={[path]} />);
}

describe("BuyButton", () => {
  async function open(methods: PublicProduct["paymentMethods"]) {
    vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue({
      id: "user-1",
      email: "anna@example.pl",
      role: "STUDENT",
      emailVerified: true,
    });
    const start = vi.spyOn(commerceApi, "startCheckout").mockImplementation(pending);
    const user = userEvent.setup();
    renderAt("/", () => (
      <BuyButton
        productId="course-a1"
        methods={methods}
        label="Kup"
        disabled={false}
        className=""
      />
    ));
    await vi.waitFor(() => expect(authApi.fetchCurrentUser).toHaveBeenCalled());
    await user.click(await screen.findByRole("button", { name: "Kup" }));
    return { user, start };
  }

  it("lets the learner choose PayPal, only after both consents", async () => {
    const { user, start } = await open(["stripe", "paypal"]);
    const paypal = await screen.findByRole("button", { name: "Zapłać przez PayPal" });
    expect(screen.getByRole("button", { name: "Zapłać kartą" })).toBeDisabled();
    expect(paypal).toBeDisabled();

    for (const box of screen.getAllByRole("checkbox")) await user.click(box);
    await user.click(paypal);
    expect(start).toHaveBeenCalledWith("course-a1", "paypal");
  });

  it("offers only PayPal when it is the only provider", async () => {
    await open(["paypal"]);
    expect(await screen.findByRole("button", { name: "Zapłać przez PayPal" })).toBeVisible();
    expect(screen.queryByRole("button", { name: /kartą|Przechodzę/ })).toBeNull();
  });
});

describe("BillingSection", () => {
  it("opens the chosen provider's page when both are offered", async () => {
    vi.spyOn(commerceApi, "fetchProducts").mockResolvedValue([product(["stripe", "paypal"])]);
    const portal = vi.spyOn(commerceApi, "openBillingPortal").mockImplementation(pending);
    renderAt("/", () => <BillingSection />);
    await userEvent.click(await screen.findByRole("button", { name: "Płatności PayPal" }));
    expect(portal).toHaveBeenCalledWith("paypal");
  });
});

describe("PurchaseSuccessPage after PayPal", () => {
  it("asks the server to collect the approved order", async () => {
    vi.spyOn(commerceApi, "fetchMyAccess").mockResolvedValue(NO_ACCESS);
    const confirm = vi.spyOn(commerceApi, "confirmPayPalOrder").mockResolvedValue("captured");
    renderAt("/zakup/sukces?paypal=order&token=ORDER1&PayerID=P1", () => <PurchaseSuccessPage />);
    await vi.waitFor(() => expect(confirm).toHaveBeenCalledWith("ORDER1"));
    expect(screen.getByRole("status")).toHaveTextContent(/Potwierdzamy płatność/);
  });

  it("says plainly that nothing was charged when PayPal declines", async () => {
    vi.spyOn(commerceApi, "fetchMyAccess").mockResolvedValue(NO_ACCESS);
    vi.spyOn(commerceApi, "confirmPayPalOrder").mockResolvedValue("declined");
    renderAt("/zakup/sukces?paypal=order&token=ORDER1", () => <PurchaseSuccessPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent(/nic nie zostało pobrane/);
  });

  it("has nothing to collect after a card payment or a PayPal subscription", async () => {
    vi.spyOn(commerceApi, "fetchMyAccess").mockResolvedValue(NO_ACCESS);
    const confirm = vi.spyOn(commerceApi, "confirmPayPalOrder").mockResolvedValue("captured");
    renderAt("/zakup/sukces?subscription_id=I-1&token=BA1", () => <PurchaseSuccessPage />);
    await vi.waitFor(() => expect(commerceApi.fetchMyAccess).toHaveBeenCalled());
    expect(confirm).not.toHaveBeenCalled();
  });
});
