import { renderWithProviders } from "@verbysia/testing";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as authApi from "../../services/auth-api.js";
import { CourseChooserPage } from "./course-chooser-page.js";

function renderPage(path = "/") {
  const Stub = createRoutesStub([{ path: "/", Component: CourseChooserPage }]);
  return renderWithProviders(<Stub initialEntries={[path]} />);
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("CourseChooserPage", () => {
  it("offers both courses, each in its learners' language", () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockRejectedValue(new Error("anonymous"));
    renderPage();

    expect(screen.getByRole("heading", { level: 1, name: "Verbysia" })).toBeInTheDocument();
    const spanish = screen.getByRole("link", { name: /Hiszpański dla Polaków/ });
    const polish = screen.getByRole("link", { name: /Polaco para hispanohablantes/ });
    expect(spanish).toHaveAttribute("href", "/hiszpanski");
    expect(polish).toHaveAttribute("href", "/es/curso-de-polaco");
    expect(within(polish).getByText(/Elijo polaco/)).toBeInTheDocument();
    expect(polish.closest("li")).toHaveAttribute("lang", "es");
  });

  it("opening a door remembers the course and loads its home page", async () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockRejectedValue(new Error("anonymous"));
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign });
    renderPage();

    await userEvent.click(screen.getByRole("link", { name: /Polaco para hispanohablantes/ }));

    expect(localStorage.getItem("verbysia-course")).toBe("pl-es");
    expect(assign).toHaveBeenCalledWith("/es/curso-de-polaco");
  });
});
