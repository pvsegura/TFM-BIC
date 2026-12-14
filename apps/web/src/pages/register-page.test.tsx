import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "../services/api-error.js";
import * as authApi from "../services/auth-api.js";
import { RegisterPage } from "./register-page.js";

function renderPage() {
  const Stub = createRoutesStub([
    { path: "/register", Component: RegisterPage },
    { path: "/login", Component: () => <p>Login page</p> },
  ]);
  return renderWithProviders(<Stub initialEntries={["/register"]} />);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("RegisterPage", () => {
  it("points to the privacy notice as information, without a consent box (M15)", () => {
    renderPage();

    expect(screen.getByRole("link", { name: "polityce prywatności" })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("shows a validation error for an invalid email without calling the API", async () => {
    const registerSpy = vi.spyOn(authApi, "register");
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("E-mail"), "not-an-email");
    await user.type(screen.getByLabelText("Hasło"), "a-good-password");
    await user.click(screen.getByRole("button", { name: "Załóż konto" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/poprawny adres e-mail/i);
    expect(registerSpy).not.toHaveBeenCalled();
  });

  it("shows a validation error for a too-short password", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("E-mail"), "user@example.com");
    await user.type(screen.getByLabelText("Hasło"), "short");
    await user.click(screen.getByRole("button", { name: "Załóż konto" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/8 znaków/i);
  });

  it("shows the server's generic message after a successful submission", async () => {
    vi.spyOn(authApi, "register").mockResolvedValue({
      message:
        "Jeśli podany adres jest poprawny, wysłaliśmy na niego link potwierdzający. Kliknij go, aby aktywować konto.",
    });
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("E-mail"), "user@example.com");
    await user.type(screen.getByLabelText("Hasło"), "a-good-password");
    await user.click(screen.getByRole("button", { name: "Załóż konto" }));

    expect(
      await screen.findByText(
        "Jeśli podany adres jest poprawny, wysłaliśmy na niego link potwierdzający. Kliknij go, aby aktywować konto.",
      ),
    ).toBeInTheDocument();
  });

  it("shows the server's error message when registration fails", async () => {
    vi.spyOn(authApi, "register").mockRejectedValue(
      new ApiError("Sprawdź wprowadzone dane i spróbuj ponownie.", 400),
    );
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("E-mail"), "user@example.com");
    await user.type(screen.getByLabelText("Hasło"), "a-good-password");
    await user.click(screen.getByRole("button", { name: "Załóż konto" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Sprawdź wprowadzone dane i spróbuj ponownie.",
    );
  });

  it("links to the login page", () => {
    renderPage();

    expect(screen.getByRole("link", { name: /Zaloguj się/i })).toHaveAttribute("href", "/login");
  });
});
