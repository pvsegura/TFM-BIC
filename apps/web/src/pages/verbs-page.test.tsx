import type { LanguagesResponse, VerbListResponse, VerbResponse } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { m } from "../i18n/index.js";
import * as authApi from "../services/auth-api.js";
import * as catalogApi from "../services/catalog-api.js";
import * as verbsApi from "../services/verbs-api.js";
import { VerbsPage } from "./verbs-page.js";

const t = m.study.verbs;

const LANGUAGES = {
  languages: [{ code: "xx", name: "Examplish", nativeName: "examplish", direction: "ltr" }],
} as unknown as LanguagesResponse;

const TABLES: VerbListResponse = {
  tables: [
    {
      id: "xx-irregular",
      title: "Irregular",
      description: "The odd ones.",
      verbs: [
        { id: "xx-hacer", infinitive: "hacer", translation: "robić", pronunciation: "[aˈθeɾ]" },
      ],
    },
    {
      id: "xx-regular",
      title: "Regular",
      description: "The rest.",
      verbs: [
        { id: "xx-hablar", infinitive: "hablar", translation: "mówić", pronunciation: "[aˈblaɾ]" },
      ],
    },
  ],
};

const HACER: VerbResponse = {
  id: "xx-hacer",
  infinitive: "hacer",
  translation: "robić",
  pronunciation: "[aˈθeɾ]",
  tableId: "xx-irregular",
  forms: [
    {
      name: "Gerundio",
      translation: "robiąc",
      gloss: "robiąc",
      text: "haciendo",
      pronunciation: "[aˈθjendo]",
    },
  ],
  tenses: [
    {
      id: "presente",
      name: "Presente",
      translation: "czas teraźniejszy",
      rows: [
        { person: "yo", text: "hago", pronunciation: "[ˈago]", gloss: "ja robię" },
        { person: "tú", text: "haces", pronunciation: "[ˈaθes]", gloss: "ty robisz" },
      ],
    },
  ],
  constructions: [
    {
      pattern: "estar + gerundio",
      meaning: "właśnie teraz",
      text: "estoy haciendo",
      pronunciation: "[esˈtoj aˈθjendo]",
    },
  ],
};

function renderPage() {
  const Stub = createRoutesStub([{ path: "/learn/verbs", Component: VerbsPage }]);
  return renderWithProviders(<Stub initialEntries={["/learn/verbs"]} />);
}

beforeEach(() => {
  vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue(null);
  vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
  vi.spyOn(verbsApi, "fetchVerbTables").mockResolvedValue(TABLES);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("VerbsPage", () => {
  it("lists every verb collapsed: infinitive, translation and pronunciation, without its forms", async () => {
    const fetchVerb = vi.spyOn(verbsApi, "fetchVerb").mockResolvedValue(HACER);
    renderPage();

    expect(await screen.findByText("hacer")).toBeInTheDocument();
    expect(screen.getByText("— robić")).toBeInTheDocument();
    expect(screen.getByText("[aˈθeɾ]")).toBeInTheDocument();
    expect(screen.getByText("hablar")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Irregular" })).toBeInTheDocument();
    expect(screen.queryByText("hago")).not.toBeInTheDocument();
    expect(fetchVerb).not.toHaveBeenCalled();
  });

  it("opens a verb to show every tense, its forms and constructions, each with pronunciation", async () => {
    const fetchVerb = vi.spyOn(verbsApi, "fetchVerb").mockResolvedValue(HACER);
    renderPage();

    await userEvent.click(await screen.findByText("hacer"));

    const tense = await screen.findByRole("table", { name: /Presente/ });
    expect(within(tense).getByText("hago")).toBeInTheDocument();
    expect(within(tense).getByText("[ˈago]")).toBeInTheDocument();
    expect(within(tense).getByRole("rowheader", { name: "tú" })).toBeInTheDocument();
    expect(screen.getByText("haciendo")).toBeInTheDocument();
    expect(screen.getByText("estoy haciendo")).toBeInTheDocument();
    expect(screen.getByText("[esˈtoj aˈθjendo]")).toBeInTheDocument();
    expect(fetchVerb).toHaveBeenCalledWith("xx-hacer");
  });

  it("opens the first language that has verbs, not one without any", async () => {
    vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue({
      languages: [
        { code: "zz", name: "Emptish", nativeName: "emptish", direction: "ltr" },
        ...LANGUAGES.languages,
      ],
    } as unknown as LanguagesResponse);
    vi.spyOn(verbsApi, "fetchVerbTables").mockImplementation((code) =>
      Promise.resolve(code === "zz" ? { tables: [] } : TABLES),
    );
    renderPage();

    expect(await screen.findByText("hacer")).toBeInTheDocument();
    expect(screen.queryByText(t.emptyLanguage)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Emptish" })).not.toBeInTheDocument();
  });

  it("filters by search (accents ignored, translations included) and by table", async () => {
    renderPage();
    await screen.findByText("hacer");

    await userEvent.type(screen.getByRole("searchbox", { name: t.search }), "mowic");
    expect(screen.queryByText("hacer")).not.toBeInTheDocument();
    expect(screen.getByText("hablar")).toBeInTheDocument();

    await userEvent.clear(screen.getByRole("searchbox", { name: t.search }));
    await userEvent.click(screen.getByRole("button", { name: "Irregular" }));
    expect(screen.getByText("hacer")).toBeInTheDocument();
    expect(screen.queryByText("hablar")).not.toBeInTheDocument();

    await userEvent.type(screen.getByRole("searchbox", { name: t.search }), "zzz");
    expect(screen.getByText(t.emptySearch)).toBeInTheDocument();
  });
});
