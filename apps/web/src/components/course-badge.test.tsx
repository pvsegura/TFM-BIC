import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as authApi from "../services/auth-api.js";
import * as profileApi from "../services/profile-api.js";
import { CourseBadge } from "./course-badge.js";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("CourseBadge", () => {
  it("names the current course and links to the other course's home page", () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockRejectedValue(new Error("anonymous"));
    renderWithProviders(<CourseBadge />);

    expect(screen.getByText("Hiszpański dla Polaków")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Zmień kurs" })).toHaveAttribute(
      "href",
      "/es/curso-de-polaco",
    );
  });

  it("signed in, saves the other course on the account and opens its dashboard", async () => {
    vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue({
      id: "u1",
      email: "ana@example.com",
      role: "STUDENT",
      emailVerified: true,
    });
    const save = vi
      .spyOn(profileApi, "updateProfile")
      .mockResolvedValue({} as Awaited<ReturnType<typeof profileApi.updateProfile>>);
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign });
    renderWithProviders(<CourseBadge />);

    const link = await screen.findByRole("link", { name: "Zmień kurs" });
    await vi.waitFor(() => {
      expect(link).toHaveAttribute("href", "/dashboard");
    });
    await userEvent.click(link);

    expect(save).toHaveBeenCalledWith({ courseId: "pl-es" });
    expect(assign).toHaveBeenCalledWith("/dashboard");
    expect(localStorage.getItem("verbysia-course")).toBe("pl-es");
  });
});
