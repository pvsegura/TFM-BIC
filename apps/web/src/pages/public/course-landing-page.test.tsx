import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { POLISH_FOR_SPANISH_SPEAKERS as landing } from "../../i18n/course-landings.js";
import { SpainLandingPage } from "./course-landing-page.js";

function renderPage() {
  // The price cards wait for the server; the rest of the page does not.
  vi.stubGlobal(
    "fetch",
    vi.fn(() => new Promise(() => undefined)),
  );
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter>
        <SpainLandingPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe("SpainLandingPage (/es/curso-de-polaco)", () => {
  it("is written in Spanish, with one h1 and its own title and description", () => {
    const { container } = renderPage();

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(landing.title);
    expect(container.firstElementChild).toHaveAttribute("lang", "es");
    expect(document.title).toBe(landing.metaTitle);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      landing.metaDescription,
    );
  });

  it("shows every FAQ answer as page text", () => {
    renderPage();
    for (const item of landing.faq) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
      expect(screen.getByText(item.answer)).toBeInTheDocument();
    }
  });

  it("leads to sign-up and to the Polish course syllabus", () => {
    renderPage();
    const signUp = screen.getAllByRole("link", { name: landing.primaryCta });
    const syllabus = screen.getByRole("link", { name: landing.secondaryCta });

    expect(signUp[0]).toHaveAttribute("href", "/register");
    expect(syllabus).toHaveAttribute("href", "/learn/pl");
  });
});
