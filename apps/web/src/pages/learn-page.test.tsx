import type {
  ContentListResponse,
  LanguageLevelsResponse,
  LanguagesResponse,
} from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import type * as UseCourse from "../course/use-course.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { RootLayout } from "../layouts/root-layout.js";
import { ApiError } from "../services/api-error.js";
import * as authApi from "../services/auth-api.js";
import * as catalogApi from "../services/catalog-api.js";
import { useThemeStore } from "../state/theme-store.js";
import { LearnPage } from "./learn-page.js";

// The page shows the course's language; these tests set it (a fictional one included).
let courseLanguage = "pl";
vi.mock("../course/use-course.js", async (importOriginal) => {
  const original = await importOriginal<typeof UseCourse>();
  return { ...original, useCourse: () => ({ ...original.useCourse(), language: courseLanguage }) };
});

const POLISH = {
  code: "pl",
  name: "Polish",
  nativeName: "polski",
  locale: "pl-PL",
  direction: "ltr",
} as const;
const FICTIONAL = {
  code: "xx",
  name: "Testlandic",
  nativeName: "Testlandisch",
  locale: "xx",
  direction: "rtl",
} as const;

const LANGUAGES = { languages: [POLISH, FICTIONAL] } as unknown as LanguagesResponse;

const POLISH_LEVELS = {
  language: POLISH,
  levels: [
    { id: "a1", label: "A1", status: "available" },
    { id: "a2", label: "A2", status: "planned" },
    { id: "b1", label: "B1", status: "planned" },
  ],
} as unknown as LanguageLevelsResponse;

const POLISH_A1 = {
  items: [
    {
      id: "pl-greetings",
      languageId: "pl",
      levelId: "a1",
      type: "lesson",
      title: "Greetings and goodbyes",
      description: "Say hello.",
      order: 10,
      instructionLanguage: "en",
    },
    {
      id: "pl-no-articles",
      languageId: "pl",
      levelId: "a1",
      type: "explanation",
      title: "Polish has no articles",
      description: "Why there is no word for the.",
      order: 40,
      instructionLanguage: "en",
    },
  ],
} as unknown as ContentListResponse;

function mockApi() {
  return {
    languages: vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES),
    levels: vi.spyOn(catalogApi, "fetchLanguageLevels").mockImplementation((code) => {
      if (code === "pl") return Promise.resolve(POLISH_LEVELS);
      if (code === "xx") {
        return Promise.resolve({
          language: FICTIONAL,
          levels: [{ id: "a1", label: "A1", status: "available" }],
        } as unknown as LanguageLevelsResponse);
      }
      return Promise.reject(new ApiError("Language not found.", 404));
    }),
    content: vi.spyOn(catalogApi, "fetchContentList").mockImplementation((language) =>
      Promise.resolve(
        language === "pl"
          ? POLISH_A1
          : ({
              items: [
                {
                  id: "xx-only",
                  languageId: "xx",
                  levelId: "a1",
                  type: "lesson",
                  title: "Only item",
                  description: "Fictional.",
                  order: 1,
                  instructionLanguage: "en",
                },
              ],
            } as unknown as ContentListResponse),
      ),
    ),
  };
}

function renderAt(path: string) {
  const Stub = createRoutesStub([
    { path: "/learn/:languageCode?/:levelId?", Component: LearnPage },
    { path: "/learn/:languageCode/:levelId/:contentId", Component: () => <p>Detail page</p> },
  ]);
  return renderWithProviders(<Stub initialEntries={[path]} />);
}

beforeEach(() => {
  vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue(null);
});

afterEach(() => {
  vi.restoreAllMocks();
  courseLanguage = "pl";
});

describe("LearnPage: the course's language (/learn)", () => {
  it("opens the course's own language: no language to choose", async () => {
    const api = mockApi();
    renderAt("/learn");

    const nav = await screen.findByRole("navigation", { name: "Poziomy" });
    expect(within(nav).getByRole("link", { name: "A1" })).toHaveAttribute("href", "/learn/pl/a1");
    expect(screen.queryByRole("link", { name: /polski|Testlandic/ })).not.toBeInTheDocument();
    expect(api.languages).not.toHaveBeenCalled();
  });

  it("sends another language's address to the course's own language", async () => {
    const api = mockApi();
    renderAt("/learn/xx/a1");

    expect(await screen.findByRole("navigation", { name: "Poziomy" })).toBeInTheDocument();
    expect(api.levels).toHaveBeenCalledWith("pl");
    expect(api.levels).not.toHaveBeenCalledWith("xx");
  });
});

describe("LearnPage: level selection (/learn/:languageCode)", () => {
  it("shows the language's levels: the available one is selectable, the planned ones are not", async () => {
    mockApi();
    renderAt("/learn/pl");

    const nav = await screen.findByRole("navigation", { name: "Poziomy" });
    expect(within(nav).getByRole("link", { name: "A1" })).toHaveAttribute("href", "/learn/pl/a1");
    expect(within(nav).queryByRole("link", { name: /A2/ })).not.toBeInTheDocument();
    expect(within(nav).getAllByText("Wkrótce")).toHaveLength(2);
  });

  it("does not load content until an available level is chosen", async () => {
    const api = mockApi();
    renderAt("/learn/pl");
    await screen.findByRole("navigation", { name: "Poziomy" });

    expect(api.content).not.toHaveBeenCalled();
  });

  it("shows a retryable error, not a not-found, when levels fail for another reason", async () => {
    vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
    vi.spyOn(catalogApi, "fetchLanguageLevels").mockRejectedValue(new ApiError("boom", 500));
    renderAt("/learn/pl");

    expect(await screen.findByRole("alert")).toHaveTextContent(/Nie udało się wczytać poziomów/i);
    expect(screen.getByRole("button", { name: "Spróbuj ponownie" })).toBeInTheDocument();
  });
});

describe("LearnPage: content discovery (/learn/:languageCode/:levelId)", () => {
  it("lists the representative content for the chosen language and level, in order", async () => {
    const api = mockApi();
    renderAt("/learn/pl/a1");

    const list = await screen.findByRole("list", { name: "Materiały" });
    const items = within(list).getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Greetings and goodbyes");
    expect(items[1]).toHaveTextContent("Polish has no articles");
    expect(api.content).toHaveBeenCalledWith("pl", "a1");
  });

  it("links each item to its own page under the language and level", async () => {
    mockApi();
    renderAt("/learn/pl/a1");

    expect(await screen.findByRole("link", { name: "Greetings and goodbyes" })).toHaveAttribute(
      "href",
      "/learn/pl/a1/pl-greetings",
    );
  });

  it("marks the chosen level as selected", async () => {
    mockApi();
    renderAt("/learn/pl/a1");

    const nav = await screen.findByRole("navigation", { name: "Poziomy" });
    expect(within(nav).getByRole("link", { name: "A1" })).toHaveAttribute("aria-current", "true");
  });

  it("does not request content for a planned level: it says the level is coming soon", async () => {
    const api = mockApi();
    renderAt("/learn/pl/a2");

    const notice = await screen.findByText(/Poziom A2 jest w przygotowaniu/i);
    expect(notice).toHaveAttribute("role", "status");
    expect(api.content).not.toHaveBeenCalled();
    expect(screen.queryByRole("list", { name: "Materiały" })).not.toBeInTheDocument();
  });

  it("shows not-found for a level the language does not offer", async () => {
    const api = mockApi();
    renderAt("/learn/pl/z9");

    expect(
      await screen.findByRole("heading", { name: /Nie znaleziono poziomu/i }),
    ).toBeInTheDocument();
    expect(api.content).not.toHaveBeenCalled();
  });

  it("shows a retryable error when the content cannot be loaded", async () => {
    const user = userEvent.setup();
    mockApi();
    const content = vi
      .spyOn(catalogApi, "fetchContentList")
      .mockRejectedValueOnce(new ApiError("boom", 500))
      .mockResolvedValue(POLISH_A1);
    renderAt("/learn/pl/a1");

    expect(await screen.findByRole("alert")).toHaveTextContent(/Nie udało się wczytać treści/i);
    await user.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

    expect(await screen.findByRole("link", { name: "Greetings and goodbyes" })).toBeInTheDocument();
    expect(content).toHaveBeenCalledTimes(2);
  });

  it("says so when an available level has no content to show", async () => {
    mockApi();
    vi.spyOn(catalogApi, "fetchContentList").mockResolvedValue({ items: [] });
    renderAt("/learn/pl/a1");

    expect(await screen.findByText(/Na tym poziomie nie ma jeszcze treści/i)).toBeInTheDocument();
  });

  it("serves a second, fictional language and level through exactly the same page", async () => {
    courseLanguage = "xx";
    mockApi();
    renderAt("/learn/xx/a1");

    expect(await screen.findByRole("link", { name: "Only item" })).toHaveAttribute(
      "href",
      "/learn/xx/a1/xx-only",
    );
  });

  it("shows the level and content headings once, in a sensible outline", async () => {
    mockApi();
    renderAt("/learn/pl/a1");
    await screen.findByRole("list", { name: "Materiały" });

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Poziom — polski",
      "Materiały",
    ]);
  });
});

describe("LearnPage: theme", () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: "light" });
    localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("stays fully usable in dark mode, and carries dark-mode styles on its controls", async () => {
    const user = userEvent.setup();
    mockApi();
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: RootLayout,
        children: [{ path: "learn/:languageCode?/:levelId?", Component: LearnPage }],
      },
    ]);
    renderWithProviders(<Stub initialEntries={["/learn/pl"]} />);
    await screen.findByRole("navigation", { name: "Poziomy" });

    await user.click(screen.getByRole("button", { name: "Przełącz tryb ciemny" }));

    expect(document.documentElement).toHaveClass("dark");
    expect(screen.getByRole("link", { name: "A1" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Poziomy" }).innerHTML).toContain("dark:");
  });
});
