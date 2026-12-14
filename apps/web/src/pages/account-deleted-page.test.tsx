import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";

import { AccountDeletedPage } from "./account-deleted-page.js";

describe("AccountDeletedPage", () => {
  it("confirms the deletion and offers a way home", () => {
    const Stub = createRoutesStub([{ path: "/account-deleted", Component: AccountDeletedPage }]);
    renderWithProviders(<Stub initialEntries={["/account-deleted"]} />);

    expect(
      screen.getByRole("heading", { name: "Twoje konto zostało usunięte" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/wylogowany/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Przejdź na stronę główną" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
