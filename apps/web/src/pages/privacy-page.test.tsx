import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";

import { legal } from "../i18n/legal/index.js";
import { PrivacyPage } from "./privacy-page.js";

function renderPage() {
  const Stub = createRoutesStub([{ path: "/privacy", Component: PrivacyPage }]);
  return renderWithProviders(<Stub initialEntries={["/privacy"]} />);
}

describe("PrivacyPage", () => {
  it("shows the notice with its version identifier and date", () => {
    renderPage();

    expect(
      screen.getByRole("heading", { level: 1, name: "Polityka prywatności" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Wersja privacy-policy-v5 · /)).toBeInTheDocument();
  });

  it("says plainly that it is a draft pending legal review", () => {
    renderPage();

    expect(screen.getByRole("note")).toHaveTextContent(/projektem/i);
    expect(screen.getByRole("note")).toHaveTextContent(/weryfikację prawną/i);
  });

  it("renders every section of the notice as a heading", () => {
    renderPage();

    for (const section of legal.privacy.sections) {
      expect(screen.getByRole("heading", { level: 2, name: section.heading })).toBeInTheDocument();
    }
  });

  it("never claims legal compliance", () => {
    const { container } = renderPage();

    expect(container.textContent).not.toMatch(/gdpr[- ]compliant|fully compliant|we comply with/i);
  });

  it("marks the controller's identity and contact as pending, without inventing an address", () => {
    const { container } = renderPage();

    expect(container.textContent).toMatch(/administratora[^.]*czekają na weryfikację prawną/i);
    expect(container.textContent).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
  });

  it("links to the controls on the profile page", () => {
    renderPage();

    expect(screen.getAllByRole("link", { name: /stronie profilu/i })[0]).toHaveAttribute(
      "href",
      "/profile",
    );
  });
});
