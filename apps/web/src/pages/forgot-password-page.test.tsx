import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as authApi from "../services/auth-api.js";
import { ForgotPasswordPage } from "./forgot-password-page.js";

function renderPage() {
  const Stub = createRoutesStub([
    { path: "/forgot-password", Component: ForgotPasswordPage },
    { path: "/login", Component: () => <p>Login page</p> },
  ]);
  return renderWithProviders(<Stub initialEntries={["/forgot-password"]} />);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ForgotPasswordPage", () => {
  it("shows the server's generic message after submitting, regardless of account existence", async () => {
    vi.spyOn(authApi, "requestPasswordReset").mockResolvedValue({
      message: "Sprawdź skrzynkę e-mail",
    });
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("E-mail"), "user@example.com");
    await user.click(screen.getByRole("button", { name: "Wyślij link" }));

    expect(await screen.findByText("Sprawdź skrzynkę e-mail")).toBeInTheDocument();
  });

  it("shows a validation error for an invalid email without calling the API", async () => {
    const spy = vi.spyOn(authApi, "requestPasswordReset");
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("E-mail"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Wyślij link" }));

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(spy).not.toHaveBeenCalled();
  });

  it("links back to login", () => {
    renderPage();

    expect(screen.getByRole("link", { name: "Wróć do logowania" })).toHaveAttribute(
      "href",
      "/login",
    );
  });
});
