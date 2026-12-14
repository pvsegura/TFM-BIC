import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as authApi from "../services/auth-api.js";
import { CourseSwitcher } from "./course-switcher.js";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("CourseSwitcher", () => {
  it("names each course in its learners' language, marking the current one", () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockRejectedValue(new Error("anonymous"));
    renderWithProviders(<CourseSwitcher />);

    expect(screen.getByRole("button", { name: "Hiszpański dla Polaków" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Polaco para hispanohablantes" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("switches to another course: remembers it and loads that course's home page", async () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockRejectedValue(new Error("anonymous"));
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign });
    renderWithProviders(<CourseSwitcher />);

    await userEvent.click(screen.getByRole("button", { name: "Polaco para hispanohablantes" }));

    expect(localStorage.getItem("verbysia-course")).toBe("pl-es");
    expect(assign).toHaveBeenCalledWith("/es");
  });
});
