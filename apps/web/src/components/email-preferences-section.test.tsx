import type { EmailPreferencesResponse } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "../services/api-error.js";
import * as emailApi from "../services/email-preferences-api.js";
import { EmailPreferencesSection } from "./email-preferences-section.js";

function preferences(
  status: EmailPreferencesResponse["newsletter"]["status"],
  since: string | null = null,
): EmailPreferencesResponse {
  return { essential: { enabled: true, required: true }, newsletter: { status, since } };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("EmailPreferencesSection", () => {
  it("shows a loading status, then the preferences", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(preferences("not_subscribed"));

    renderWithProviders(<EmailPreferencesSection />);

    expect(screen.getByRole("status")).toHaveTextContent(/Wczytywanie/i);
    expect(await screen.findByRole("heading", { name: "Preferencje e-mail" })).toBeInTheDocument();
  });

  it("presents essential email as required, not as an option", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(preferences("not_subscribed"));

    renderWithProviders(<EmailPreferencesSection />);

    const essential = await screen.findByRole("group", { name: "Wiadomości niezbędne" });
    expect(essential).toHaveTextContent(/Zawsze włączone/i);
    expect(essential).toHaveTextContent(/potwierdzenie adresu/i);
    expect(essential.querySelector("input")).toBeNull();
  });

  it("offers the newsletter with an unticked consent box that explains what is agreed to", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(preferences("not_subscribed"));

    renderWithProviders(<EmailPreferencesSection />);

    const consent = await screen.findByRole("checkbox", { name: /Chcę otrzymywać newsletter/i });
    expect(consent).not.toBeChecked();
    expect(screen.getByText(/Brak subskrypcji/i)).toBeInTheDocument();
    expect(screen.getByText(/wypisać w dowolnej chwili/i)).toBeInTheDocument();
  });

  it("refuses to subscribe until the consent box is ticked", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(preferences("not_subscribed"));
    const subscribe = vi.spyOn(emailApi, "subscribeToNewsletter");
    const user = userEvent.setup();
    renderWithProviders(<EmailPreferencesSection />);

    await user.click(await screen.findByRole("button", { name: "Zapisz się" }));

    expect(screen.getByRole("alert")).toHaveTextContent(/Zaznacz pole/i);
    expect(subscribe).not.toHaveBeenCalled();
    expect(screen.getByRole("checkbox", { name: /Chcę otrzymywać newsletter/i })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("subscribes after consent and then asks the user to confirm by email", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(preferences("not_subscribed"));
    vi.spyOn(emailApi, "subscribeToNewsletter").mockResolvedValue({
      newsletter: { status: "pending", since: "2026-09-26T10:00:00.000Z" },
      confirmationEmailSent: true,
    });
    const user = userEvent.setup();
    renderWithProviders(<EmailPreferencesSection />);

    await user.click(await screen.findByRole("checkbox", { name: /Chcę otrzymywać newsletter/i }));
    await user.click(screen.getByRole("button", { name: "Zapisz się" }));

    expect(await screen.findByText(/Czekamy na potwierdzenie/i)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/link potwierdzający/i);
  });

  it("shows the server's message when the confirmation email cannot be sent", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(preferences("not_subscribed"));
    vi.spyOn(emailApi, "subscribeToNewsletter").mockRejectedValue(
      new ApiError("We could not send the confirmation email right now.", 503),
    );
    const user = userEvent.setup();
    renderWithProviders(<EmailPreferencesSection />);

    await user.click(await screen.findByRole("checkbox", { name: /Chcę otrzymywać newsletter/i }));
    await user.click(screen.getByRole("button", { name: "Zapisz się" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/chwilowo niedostępny/i);
  });

  it("lets a pending request be resent or cancelled", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(
      preferences("pending", "2026-09-26T10:00:00.000Z"),
    );
    vi.spyOn(emailApi, "unsubscribeFromNewsletter").mockResolvedValue({
      status: "not_subscribed",
      since: "2026-09-26T11:00:00.000Z",
    });
    const user = userEvent.setup();
    renderWithProviders(<EmailPreferencesSection />);

    expect(await screen.findByRole("button", { name: "Wyślij link ponownie" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Anuluj prośbę" }));

    expect(await screen.findByText(/Brak subskrypcji/i)).toBeInTheDocument();
  });

  it("shows a subscribed state with an unsubscribe action", async () => {
    vi.spyOn(emailApi, "fetchEmailPreferences").mockResolvedValue(
      preferences("subscribed", "2026-09-26T10:00:00.000Z"),
    );
    vi.spyOn(emailApi, "unsubscribeFromNewsletter").mockResolvedValue({
      status: "not_subscribed",
      since: "2026-09-26T11:00:00.000Z",
    });
    const user = userEvent.setup();
    renderWithProviders(<EmailPreferencesSection />);

    expect(await screen.findByText(/^Subskrypcja aktywna od 26 września 2026/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Wypisz się" }));

    expect(await screen.findByRole("status")).toHaveTextContent(/Wypisałeś się/i);
    expect(screen.getByRole("checkbox", { name: /Chcę otrzymywać newsletter/i })).not.toBeChecked();
  });

  it("shows an error with a retry when preferences cannot be loaded", async () => {
    const fetchSpy = vi
      .spyOn(emailApi, "fetchEmailPreferences")
      .mockRejectedValueOnce(new ApiError("Something went wrong.", 500))
      .mockResolvedValueOnce(preferences("not_subscribed"));
    const user = userEvent.setup();
    renderWithProviders(<EmailPreferencesSection />);

    expect(await screen.findByRole("alert")).toHaveTextContent(/Nie udało się wczytać/i);
    await user.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

    expect(
      await screen.findByRole("checkbox", { name: /Chcę otrzymywać newsletter/i }),
    ).toBeVisible();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
