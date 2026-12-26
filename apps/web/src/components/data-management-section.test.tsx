import { renderWithProviders } from "@verbysia/testing";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "../services/api-error.js";
import * as authApi from "../services/auth-api.js";
import * as download from "../services/browser-download.js";
import * as navigation from "../services/browser-navigation.js";
import * as dataApi from "../services/data-management-api.js";
import { DataManagementSection } from "./data-management-section.js";
import { ProtectedRoute } from "./protected-route.js";

function renderSection() {
  const Stub = createRoutesStub([
    { path: "/profile", Component: DataManagementSection },
    { path: "/account-deleted", Component: () => <p>Account deleted page</p> },
  ]);
  return renderWithProviders(<Stub initialEntries={["/profile"]} />);
}

afterEach(() => {
  vi.restoreAllMocks();
});

async function openDeletion(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Usuń moje konto…" }));
}

describe("DataManagementSection — export", () => {
  it("downloads the export under the server's file name and says so", async () => {
    vi.spyOn(dataApi, "fetchPersonalDataExport").mockResolvedValue({
      fileName: "verbysia-personal-data-2026-09-26.json",
      content: "{}",
    });
    const save = vi.spyOn(download, "saveTextFile").mockImplementation(() => undefined);
    const user = userEvent.setup();
    renderSection();

    await user.click(screen.getByRole("button", { name: "Pobierz moje dane" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      /zostały pobrane jako verbysia-personal-data-2026-09-26\.json/i,
    );
    expect(save).toHaveBeenCalledWith(
      "verbysia-personal-data-2026-09-26.json",
      "{}",
      "application/json",
    );
  });

  it("explains what the export contains and what it leaves out", () => {
    renderSection();

    expect(screen.getByRole("heading", { name: "Twoje dane" })).toBeInTheDocument();
    expect(screen.getByText(/kopię informacji zapisanych na Twoim koncie/i)).toBeInTheDocument();
    expect(screen.getByText(/nigdy nie zawiera hasła/i)).toBeInTheDocument();
  });

  it("keeps one request in flight and shows progress", async () => {
    let resolve: (value: { fileName: string; content: string }) => void = () => undefined;
    const fetchExport = vi.spyOn(dataApi, "fetchPersonalDataExport").mockReturnValue(
      new Promise((r) => {
        resolve = r;
      }),
    );
    vi.spyOn(download, "saveTextFile").mockImplementation(() => undefined);
    const user = userEvent.setup();
    renderSection();

    await user.click(screen.getByRole("button", { name: "Pobierz moje dane" }));

    const busy = screen.getByRole("button", { name: "Przygotowywanie pliku…" });
    expect(busy).toBeDisabled();
    await user.click(busy);
    expect(fetchExport).toHaveBeenCalledTimes(1);
    resolve({ fileName: "f.json", content: "{}" });
    expect(await screen.findByRole("button", { name: "Pobierz moje dane" })).toBeEnabled();
  });

  it("shows the API's message when the export fails", async () => {
    vi.spyOn(dataApi, "fetchPersonalDataExport").mockRejectedValue(
      new ApiError("Rate limit exceeded, retry in 1 hour", 429),
    );
    const user = userEvent.setup();
    renderSection();

    await user.click(screen.getByRole("button", { name: "Pobierz moje dane" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/Zbyt wiele prób/i);
  });
});

describe("DataManagementSection — account deletion", () => {
  it("starts closed; opening explains the consequences and moves focus to the dialog heading", async () => {
    const user = userEvent.setup();
    renderSection();
    expect(screen.queryByLabelText("Obecne hasło")).not.toBeInTheDocument();

    await openDeletion(user);

    const heading = screen.getByRole("heading", { name: "Usunąć konto?" });
    expect(heading).toHaveFocus();
    expect(screen.getByText(/Tego nie można cofnąć/i)).toBeInTheDocument();
    expect(screen.getByText(/tylko zrezygnować z newslettera/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Obecne hasło")).toHaveAttribute("type", "password");
    expect(
      screen.getByRole("checkbox", { name: /usunięcie konta jest trwałe/i }),
    ).not.toBeChecked();
  });

  it("requires the acknowledgement and the password before calling the API", async () => {
    const remove = vi.spyOn(dataApi, "deleteAccount");
    const user = userEvent.setup();
    renderSection();
    await openDeletion(user);

    await user.click(screen.getByRole("button", { name: "Usuń konto na zawsze" }));

    expect(screen.getByText(/Podaj obecne hasło/i)).toBeInTheDocument();
    expect(screen.getByText(/Zaznacz pole, aby potwierdzić/i)).toBeInTheDocument();
    expect(remove).not.toHaveBeenCalled();
  });

  it("says the password is wrong (403) and keeps the dialog open", async () => {
    vi.spyOn(dataApi, "deleteAccount").mockRejectedValue(new ApiError("Nieprawidłowe hasło.", 403));
    const user = userEvent.setup();
    renderSection();
    await openDeletion(user);

    await user.type(screen.getByLabelText("Obecne hasło"), "wrong");
    await user.click(screen.getByRole("checkbox", { name: /usunięcie konta jest trwałe/i }));
    await user.click(screen.getByRole("button", { name: "Usuń konto na zawsze" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Nieprawidłowe hasło.");
    expect(screen.getByRole("heading", { name: "Usunąć konto?" })).toBeInTheDocument();
  });

  it("deletes with the password and loads the confirmation page afresh", async () => {
    const remove = vi.spyOn(dataApi, "deleteAccount").mockResolvedValue();
    const leave = vi.spyOn(navigation, "replacePage").mockImplementation(() => undefined);
    const user = userEvent.setup();
    renderSection();
    await openDeletion(user);

    await user.type(screen.getByLabelText("Obecne hasło"), "right-password");
    await user.click(screen.getByRole("checkbox", { name: /usunięcie konta jest trwałe/i }));
    await user.click(screen.getByRole("button", { name: "Usuń konto na zawsze" }));

    await waitFor(() => {
      expect(leave).toHaveBeenCalledWith("/account-deleted");
    });
    expect(remove).toHaveBeenCalledWith("right-password");
  });

  it("still loads the confirmation page when the login guard unmounts the section first", async () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue({
      id: "user-1",
      email: "ada@example.com",
      role: "STUDENT",
      emailVerified: true,
    });
    vi.spyOn(dataApi, "deleteAccount").mockResolvedValue();
    const leave = vi.spyOn(navigation, "replacePage").mockImplementation(() => undefined);
    const Stub = createRoutesStub([
      {
        Component: ProtectedRoute,
        children: [{ path: "/profile", Component: DataManagementSection }],
      },
      { path: "/login", Component: () => <p>Login page</p> },
      { path: "/account-deleted", Component: () => <p>Account deleted page</p> },
    ]);
    const user = userEvent.setup();
    renderWithProviders(<Stub initialEntries={["/profile"]} />);
    await user.click(await screen.findByRole("button", { name: "Usuń moje konto…" }));

    await user.type(screen.getByLabelText("Obecne hasło"), "right-password");
    await user.click(screen.getByRole("checkbox", { name: /usunięcie konta jest trwałe/i }));
    await user.click(screen.getByRole("button", { name: "Usuń konto na zawsze" }));

    await waitFor(() => {
      expect(leave).toHaveBeenCalledWith("/account-deleted");
    });
  });

  it("says that nothing was deleted when the subscription could not be cancelled", async () => {
    vi.spyOn(dataApi, "deleteAccount").mockRejectedValue(new ApiError("server text", 409));
    const user = userEvent.setup();
    renderSection();
    await openDeletion(user);

    await user.type(screen.getByLabelText("Obecne hasło"), "right-password");
    await user.click(screen.getByRole("checkbox", { name: /usunięcie konta jest trwałe/i }));
    await user.click(screen.getByRole("button", { name: "Usuń konto na zawsze" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/konto nie zostało usunięte/i);
  });

  it("cancel closes the dialog, forgets the password and returns focus", async () => {
    const user = userEvent.setup();
    renderSection();
    await openDeletion(user);
    await user.type(screen.getByLabelText("Obecne hasło"), "typed");

    await user.click(screen.getByRole("button", { name: "Anuluj" }));

    expect(screen.queryByLabelText("Obecne hasło")).not.toBeInTheDocument();
    const opener = screen.getByRole("button", { name: "Usuń moje konto…" });
    await waitFor(() => {
      expect(opener).toHaveFocus();
    });
    await openDeletion(user);
    expect(screen.getByLabelText("Obecne hasło")).toHaveValue("");
  });
});
