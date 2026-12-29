import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as authApi from "../../services/auth-api.js";
import * as commerceApi from "../../services/commerce-api.js";
import { WithdrawalPage } from "./withdrawal-page.js";

const CONFIRM = "Potwierdź odstąpienie od umowy";

function renderPage(state?: { order: string }) {
  const Stub = createRoutesStub([
    { path: "/odstapienie", Component: WithdrawalPage },
    { path: "/regulamin", Component: () => null },
  ]);
  renderWithProviders(<Stub initialEntries={[{ pathname: "/odstapienie", state }]} />);
  return userEvent.setup();
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("WithdrawalPage", () => {
  it("sends the statement only on the confirm button, then shows when it was received", async () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue(null);
    const send = vi
      .spyOn(commerceApi, "sendWithdrawal")
      .mockResolvedValue({ receivedAt: "2026-12-29T12:00:00.000Z", acknowledged: true });
    const user = renderPage({ order: "Książki A1" });

    await user.type(screen.getByLabelText("Imię i nazwisko"), "Ada Nowak");
    await user.type(screen.getByLabelText("Adres e-mail"), "ada@example.com");
    expect(screen.getByLabelText(/^Zamówienie/)).toHaveValue("Książki A1");
    expect(send).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: CONFIRM }));

    expect(await screen.findByRole("status")).toHaveTextContent(/29 gru 2026.*ada@example\.com/);
    expect(send.mock.calls[0]?.[0]).toEqual({
      name: "Ada Nowak",
      email: "ada@example.com",
      order: "Książki A1",
      language: "pl",
    });
  });

  it("says which fields are missing and sends nothing", async () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue(null);
    const send = vi.spyOn(commerceApi, "sendWithdrawal");
    const user = renderPage();
    await user.click(screen.getByRole("button", { name: CONFIRM }));
    expect(screen.getAllByRole("alert")).toHaveLength(3);
    expect(send).not.toHaveBeenCalled();
  });
});
