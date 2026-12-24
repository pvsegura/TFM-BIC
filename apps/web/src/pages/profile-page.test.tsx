import { AVATAR_CATALOG, type ProfileResponse } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ProtectedRoute } from "../components/protected-route.js";
import { ApiError } from "../services/api-error.js";
import * as authApi from "../services/auth-api.js";
import * as emailApi from "../services/email-preferences-api.js";
import * as profileApi from "../services/profile-api.js";
import { ProfilePage } from "./profile-page.js";

const SAVED: ProfileResponse = {
  userId: "user-1",
  firstName: "Ana",
  lastName: "García",
  nickname: "anita",
  avatarId: "avatar-02",
  courseId: null,
  email: "ana@example.com",
  role: "STUDENT",
};

const UNSET: ProfileResponse = {
  ...SAVED,
  firstName: null,
  lastName: null,
  nickname: null,
  avatarId: null,
};

function renderPage() {
  const Stub = createRoutesStub([
    {
      Component: ProtectedRoute,
      children: [{ path: "/profile", Component: ProfilePage }],
    },
    { path: "/login", Component: () => <p>Login page</p> },
  ]);
  vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue({
    essential: { enabled: true, required: true },
    newsletter: { status: "not_subscribed", since: null },
  });
  vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue({
    id: "user-1",
    email: "ana@example.com",
    role: "STUDENT",
    emailVerified: true,
  });
  return renderWithProviders(<Stub initialEntries={["/profile"]} />);
}

async function renderLoaded(profile: ProfileResponse = SAVED) {
  vi.spyOn(profileApi, "fetchCurrentProfile").mockResolvedValue(profile);
  renderPage();
  await screen.findByLabelText("Imię");
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ProfilePage — loading and load failure", () => {
  it("shows a loading status while the profile is being fetched", async () => {
    vi.spyOn(profileApi, "fetchCurrentProfile").mockReturnValue(new Promise(() => undefined));
    renderPage();

    // (ProtectedRoute shows its own "Loading…" status while the user is
    // restored, so target this page's own message.)
    expect(await screen.findByText(/Wczytywanie profilu/i)).toHaveAttribute("role", "status");
    expect(screen.getByRole("heading", { level: 1, name: "Twój profil" })).toBeInTheDocument();
    expect(screen.queryByLabelText("Imię")).not.toBeInTheDocument();
  });

  it("shows an error with a retry button when the profile cannot be loaded, and recovers", async () => {
    const fetchSpy = vi
      .spyOn(profileApi, "fetchCurrentProfile")
      .mockRejectedValueOnce(
        new ApiError("Wystąpił błąd serwera. Spróbuj ponownie za chwilę.", 500),
      )
      .mockResolvedValue(SAVED);
    const user = userEvent.setup();
    renderPage();

    expect(await screen.findByRole("alert")).toHaveTextContent(/Nie udało się wczytać profilu/i);
    await user.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

    expect(await screen.findByLabelText("Imię")).toHaveValue("Ana");
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it("sends the user to the login page when the session has ended", async () => {
    vi.spyOn(profileApi, "fetchCurrentProfile").mockRejectedValue(
      new ApiError("Unauthenticated", 401),
    );
    renderPage();

    expect(await screen.findByText("Login page")).toBeInTheDocument();
  });
});

describe("ProfilePage — viewing", () => {
  it("has a level-one heading and named sections", async () => {
    await renderLoaded();

    expect(screen.getByRole("heading", { level: 1, name: "Twój profil" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Konto" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Dane osobowe" })).toBeInTheDocument();
  });

  it("shows the saved values in labelled inputs", async () => {
    await renderLoaded();

    expect(screen.getByLabelText("Imię")).toHaveValue("Ana");
    expect(screen.getByLabelText("Nazwisko")).toHaveValue("García");
    expect(screen.getByLabelText("Pseudonim")).toHaveValue("anita");
    expect(screen.getByRole("radio", { name: "Owl" })).toBeChecked();
  });

  it("shows blank inputs and no avatar selected for a profile that was never saved", async () => {
    await renderLoaded(UNSET);

    expect(screen.getByLabelText("Imię")).toHaveValue("");
    expect(screen.getByLabelText("Nazwisko")).toHaveValue("");
    expect(screen.getByLabelText("Pseudonim")).toHaveValue("");
    for (const radio of screen.getAllByRole("radio")) {
      expect(radio).not.toBeChecked();
    }
  });

  it("shows the account email and role as read-only facts, not inputs", async () => {
    await renderLoaded();

    const account = screen.getByRole("region", { name: "Konto" });
    expect(within(account).getByText("ana@example.com")).toBeInTheDocument();
    expect(within(account).getByText("Uczeń")).toBeInTheDocument();
    expect(screen.queryByLabelText("E-mail")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Rola")).not.toBeInTheDocument();
    expect(account).toHaveTextContent(/nie można go tu zmienić/i);
  });

  it("offers every avatar in the shared catalog", async () => {
    await renderLoaded();

    const group = screen.getByRole("group", { name: "Wybierz awatar" });
    expect(within(group).getAllByRole("radio")).toHaveLength(AVATAR_CATALOG.length);
    for (const avatar of AVATAR_CATALOG) {
      expect(within(group).getByRole("radio", { name: avatar.label })).toBeInTheDocument();
    }
  });

  it("gives the fields sensible autocomplete hints", async () => {
    await renderLoaded();

    expect(screen.getByLabelText("Imię")).toHaveAttribute("autocomplete", "given-name");
    expect(screen.getByLabelText("Nazwisko")).toHaveAttribute("autocomplete", "family-name");
    expect(screen.getByLabelText("Pseudonim")).toHaveAttribute("autocomplete", "nickname");
  });

  it("renders user-entered values as text, never as HTML", async () => {
    await renderLoaded({ ...SAVED, firstName: "<img src=x onerror=alert(1)>" });

    expect(screen.getByLabelText("Imię")).toHaveValue("<img src=x onerror=alert(1)>");
    expect(document.querySelector("img")).toBeNull();
  });
});

describe("ProfilePage — editing and saving", () => {
  it("keeps Save disabled until something changes", async () => {
    const user = userEvent.setup();
    await renderLoaded();

    expect(screen.getByRole("button", { name: "Zapisz zmiany" })).toBeDisabled();
    await user.type(screen.getByLabelText("Imię"), "a");

    expect(screen.getByRole("button", { name: "Zapisz zmiany" })).toBeEnabled();
  });

  it("saves every edited field and shows the profile the server persisted", async () => {
    const saveSpy = vi.spyOn(profileApi, "updateProfile").mockResolvedValue({
      ...SAVED,
      firstName: "Anna Maria",
      lastName: "Serrano",
      nickname: "ani",
      avatarId: "avatar-04",
    });
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Imię"));
    await user.type(screen.getByLabelText("Imię"), "  Anna  ");
    await user.clear(screen.getByLabelText("Nazwisko"));
    await user.type(screen.getByLabelText("Nazwisko"), "Serrano");
    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.type(screen.getByLabelText("Pseudonim"), "ani");
    await user.click(screen.getByRole("radio", { name: "Otter" }));
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("status")).toHaveTextContent(/profil zapisany/i);
    expect(saveSpy.mock.calls[0]?.[0]).toEqual({
      firstName: "Anna",
      lastName: "Serrano",
      nickname: "ani",
      avatarId: "avatar-04",
    });
    // The form now shows what the server returned, not what was typed.
    expect(screen.getByLabelText("Imię")).toHaveValue("Anna Maria");
    expect(screen.getByRole("radio", { name: "Otter" })).toBeChecked();
  });

  it("disables Save again once saved, since nothing is left to save", async () => {
    vi.spyOn(profileApi, "updateProfile").mockResolvedValue({ ...SAVED, nickname: "ani" });
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.type(screen.getByLabelText("Pseudonim"), "ani");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    await screen.findByText(/profil zapisany/i);
    expect(screen.getByRole("button", { name: "Zapisz zmiany" })).toBeDisabled();
  });

  it("marks the success message with a check mark, not colour alone", async () => {
    vi.spyOn(profileApi, "updateProfile").mockResolvedValue({ ...SAVED, nickname: "ani" });
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.type(screen.getByLabelText("Pseudonim"), "ani");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("status")).toHaveTextContent("✓");
  });

  it("clears the success message as soon as the user edits again", async () => {
    vi.spyOn(profileApi, "updateProfile").mockResolvedValue({ ...SAVED, nickname: "ani" });
    const user = userEvent.setup();
    await renderLoaded();
    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.type(screen.getByLabelText("Pseudonim"), "ani");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));
    await screen.findByText(/profil zapisany/i);

    await user.type(screen.getByLabelText("Pseudonim"), "x");

    expect(screen.queryByText(/profil zapisany/i)).not.toBeInTheDocument();
  });

  it("sends null for a field the user blanked, so it is cleared", async () => {
    const saveSpy = vi
      .spyOn(profileApi, "updateProfile")
      .mockResolvedValue({ ...SAVED, nickname: null });
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    await screen.findByText(/profil zapisany/i);
    expect(saveSpy.mock.calls[0]?.[0]).toMatchObject({ nickname: null });
    expect(screen.getByLabelText("Pseudonim")).toHaveValue("");
  });

  it("treats a whitespace-only input as blank", async () => {
    const saveSpy = vi
      .spyOn(profileApi, "updateProfile")
      .mockResolvedValue({ ...SAVED, lastName: null });
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Nazwisko"));
    await user.type(screen.getByLabelText("Nazwisko"), "    ");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    await screen.findByText(/profil zapisany/i);
    expect(saveSpy.mock.calls[0]?.[0]).toMatchObject({ lastName: null });
  });

  it("does not send an avatar when none has ever been chosen", async () => {
    const saveSpy = vi
      .spyOn(profileApi, "updateProfile")
      .mockResolvedValue({ ...UNSET, firstName: "Ana" });
    const user = userEvent.setup();
    await renderLoaded(UNSET);

    await user.type(screen.getByLabelText("Imię"), "Ana");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    await screen.findByText(/profil zapisany/i);
    expect(saveSpy.mock.calls[0]?.[0]).not.toHaveProperty("avatarId");
  });

  it("preserves Unicode names as typed", async () => {
    const saveSpy = vi.spyOn(profileApi, "updateProfile").mockResolvedValue(SAVED);
    const user = userEvent.setup();
    await renderLoaded(UNSET);

    await user.type(screen.getByLabelText("Imię"), "Łukasz");
    await user.type(screen.getByLabelText("Nazwisko"), "Dvořák");
    await user.type(screen.getByLabelText("Pseudonim"), "李小龙");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    await screen.findByText(/profil zapisany/i);
    expect(saveSpy.mock.calls[0]?.[0]).toMatchObject({
      firstName: "Łukasz",
      lastName: "Dvořák",
      nickname: "李小龙",
    });
  });
});

describe("ProfilePage — submitting state", () => {
  it("disables Save and shows progress while saving, and submits only once on a double click", async () => {
    const pending = deferred<ProfileResponse>();
    const saveSpy = vi.spyOn(profileApi, "updateProfile").mockReturnValue(pending.promise);
    const user = userEvent.setup();
    await renderLoaded();

    await user.type(screen.getByLabelText("Imię"), "x");
    const save = screen.getByRole("button", { name: "Zapisz zmiany" });
    await user.dblClick(save);

    const saving = await screen.findByRole("button", { name: "Zapisywanie…" });
    expect(saving).toBeDisabled();
    expect(saveSpy).toHaveBeenCalledTimes(1);

    pending.resolve({ ...SAVED, firstName: "Anax" });
    expect(await screen.findByText(/profil zapisany/i)).toBeInTheDocument();
  });
});

describe("ProfilePage — validation", () => {
  it("shows a nickname error and does not submit", async () => {
    const saveSpy = vi.spyOn(profileApi, "updateProfile");
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.type(screen.getByLabelText("Pseudonim"), "x");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    const nickname = screen.getByLabelText("Pseudonim");
    await vi.waitFor(() => {
      expect(nickname).toHaveAttribute("aria-invalid", "true");
    });
    expect(await screen.findByRole("alert")).toHaveTextContent(/2–30 characters/);
    expect(saveSpy).not.toHaveBeenCalled();
  });

  it("rejects an extremely long name without submitting", async () => {
    const saveSpy = vi.spyOn(profileApi, "updateProfile");
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Imię"));
    await user.click(screen.getByLabelText("Imię"));
    await user.paste("a".repeat(5000));
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/1–100 characters/);
    expect(saveSpy).not.toHaveBeenCalled();
  });

  it("rejects a control character in a name", async () => {
    const saveSpy = vi.spyOn(profileApi, "updateProfile");
    const user = userEvent.setup();
    await renderLoaded();

    await user.click(screen.getByLabelText("Nazwisko"));
    await user.paste("Gar\u0001cía");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/control characters/);
    expect(saveSpy).not.toHaveBeenCalled();
  });

  it("keeps what the user typed after a validation error", async () => {
    const user = userEvent.setup();
    await renderLoaded();

    await user.clear(screen.getByLabelText("Pseudonim"));
    await user.type(screen.getByLabelText("Pseudonim"), "x");
    await user.type(screen.getByLabelText("Imię"), "bert");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));
    await screen.findByRole("alert");

    expect(screen.getByLabelText("Pseudonim")).toHaveValue("x");
    expect(screen.getByLabelText("Imię")).toHaveValue("Anabert");
  });
});

describe("ProfilePage — save failures", () => {
  it("maps the server's field errors onto the inputs and keeps the entered data", async () => {
    vi.spyOn(profileApi, "updateProfile").mockRejectedValue(
      new ApiError("Sprawdź wprowadzone dane i spróbuj ponownie.", 400, {
        nickname: "Enter 2–30 characters.",
      }),
    );
    const user = userEvent.setup();
    await renderLoaded();

    await user.type(screen.getByLabelText("Pseudonim"), "z");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByText("Enter 2–30 characters.")).toBeInTheDocument();
    expect(screen.getByLabelText("Pseudonim")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Pseudonim")).toHaveValue("anitaz");
    expect(screen.getByRole("button", { name: "Zapisz zmiany" })).toBeEnabled();
  });

  it("shows the server's safe message for a failure with no field detail, and allows a retry", async () => {
    const saveSpy = vi
      .spyOn(profileApi, "updateProfile")
      .mockRejectedValueOnce(
        new ApiError("Wystąpił błąd serwera. Spróbuj ponownie za chwilę.", 500),
      )
      .mockResolvedValue({ ...SAVED, firstName: "Anax" });
    const user = userEvent.setup();
    await renderLoaded();

    await user.type(screen.getByLabelText("Imię"), "x");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Wystąpił błąd serwera. Spróbuj ponownie za chwilę.",
    );
    expect(screen.getByLabelText("Imię")).toHaveValue("Anax");

    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByText(/profil zapisany/i)).toBeInTheDocument();
    expect(
      screen.queryByText("Wystąpił błąd serwera. Spróbuj ponownie za chwilę."),
    ).not.toBeInTheDocument();
    expect(saveSpy).toHaveBeenCalledTimes(2);
  });

  it("explains a network failure in plain words without losing the entered data", async () => {
    vi.spyOn(profileApi, "updateProfile").mockRejectedValue(new TypeError("Failed to fetch"));
    const user = userEvent.setup();
    await renderLoaded();

    await user.type(screen.getByLabelText("Imię"), "x");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /Nie udało się połączyć z serwerem/i,
    );
    expect(screen.getByLabelText("Imię")).toHaveValue("Anax");
  });

  it("never shows raw error internals", async () => {
    vi.spyOn(profileApi, "updateProfile").mockRejectedValue(
      new Error("connect ECONNREFUSED 10.0.0.5:5432 at Pool.query (pg/lib/pool.js:1:1)"),
    );
    const user = userEvent.setup();
    await renderLoaded();

    await user.type(screen.getByLabelText("Imię"), "x");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    const alert = await screen.findByRole("alert");
    expect(alert).not.toHaveTextContent(/ECONNREFUSED|pg\/lib|Pool/);
  });

  it("sends the user to the login page if the session ended while editing", async () => {
    vi.spyOn(profileApi, "updateProfile").mockRejectedValue(new ApiError("Unauthenticated", 401));
    const user = userEvent.setup();
    await renderLoaded();

    await user.type(screen.getByLabelText("Imię"), "x");
    await user.click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByText("Login page")).toBeInTheDocument();
  });
});

describe("ProfilePage — accessibility", () => {
  it("reserves a polite live region for save status before anything is saved", async () => {
    await renderLoaded();

    const status = screen.getByRole("status");
    expect(status).toBeInTheDocument();
    expect(status).toBeEmptyDOMElement();
  });

  it("labels every field and the avatar group", async () => {
    await renderLoaded();

    expect(screen.getByLabelText("Imię")).toBeInTheDocument();
    expect(screen.getByLabelText("Nazwisko")).toBeInTheDocument();
    expect(screen.getByLabelText("Pseudonim")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Wybierz awatar" })).toBeInTheDocument();
  });

  it("can be completed with the keyboard alone", async () => {
    const saveSpy = vi.spyOn(profileApi, "updateProfile").mockResolvedValue(SAVED);
    const user = userEvent.setup();
    await renderLoaded(UNSET);

    await user.tab();
    expect(screen.getByLabelText("Imię")).toHaveFocus();
    await user.keyboard("Ana");
    await user.tab();
    expect(screen.getByLabelText("Nazwisko")).toHaveFocus();
    await user.keyboard("García");
    await user.tab();
    expect(screen.getByLabelText("Pseudonim")).toHaveFocus();
    await user.keyboard("anita");
    await user.tab();
    await user.keyboard("{ArrowRight}");
    await user.tab();
    expect(screen.getByRole("button", { name: "Zapisz zmiany" })).toHaveFocus();
    await user.keyboard("{Enter}");

    await vi.waitFor(() => {
      expect(saveSpy).toHaveBeenCalledTimes(1);
    });
  });
});

describe("ProfilePage — email preferences (M14)", () => {
  it("includes the email preferences section below the profile form", async () => {
    await renderLoaded();

    expect(await screen.findByRole("heading", { name: "Preferencje e-mail" })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /Chcę otrzymywać newsletter/i })).not.toBeChecked();
  });
});
