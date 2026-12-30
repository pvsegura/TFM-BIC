import type { MemoryCardResponse, MemoryStatsResponse } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Loaded once here so the first test does not spend its time limit compiling the page.
import "./memory-trainer-page.js";

const STATS: MemoryStatsResponse = {
  totalCards: 0,
  dueNow: 0,
  learning: 0,
  mature: 0,
  difficult: 0,
  newAvailable: 1,
  reviewsToday: 0,
  retention30d: null,
  streakDays: 0,
  forecast: [0, 0, 0, 0, 0, 0, 0],
};

type CardId = MemoryCardResponse["vocabularyItemId"];

function card(over: Partial<MemoryCardResponse>): MemoryCardResponse {
  return {
    vocabularyItemId: "pl-es-czesc" as CardId,
    lemma: "cześć",
    translation: "hola; adiós (informal)",
    note: null,
    partOfSpeech: null,
    gender: null,
    example: null,
    categoryTitle: "Saludos",
    isNew: true,
    dueAt: null,
    intervalDays: 0,
    difficult: false,
    ...over,
  };
}

/** The course is fixed when the page loads, so each test loads the page at a course's address. */
async function openTrainer(path: string, first: MemoryCardResponse) {
  window.history.pushState({}, "", path);
  vi.resetModules();
  const request = vi.fn((url: string) =>
    Promise.resolve(
      url.startsWith("/memory/stats") ? STATS : { cards: [first], dueCount: 0, newAvailable: 1 },
    ),
  );
  vi.doMock("../services/api-request.js", () => ({ requestJson: request }));
  vi.doMock("../hooks/use-user-scoped-query.js", async () => {
    const { useQuery } = await import("@tanstack/react-query");
    return {
      useUserScopedQuery: (queryKey: readonly unknown[], queryFn: () => Promise<unknown>) =>
        useQuery({ queryKey, queryFn }),
    };
  });
  const { MemoryTrainerPage } = await import("./memory-trainer-page.js");
  const { m } = await import("../i18n/index.js");
  const Stub = createRoutesStub([{ path: "*", Component: MemoryTrainerPage }]);
  renderWithProviders(<Stub initialEntries={[path]} />);
  await userEvent.click(await screen.findByRole("button", { name: m.memory.start }));
  await screen.findByText(m.memory.prompt);
  return { urls: request.mock.calls.map(([url]) => url), t: m.memory };
}

describe("MemoryTrainerPage", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    vi.doUnmock("../services/api-request.js");
    vi.doUnmock("../hooks/use-user-scoped-query.js");
    vi.resetModules();
    window.history.pushState({}, "", "/");
  });

  it("asks for Polish words in the Polish course", async () => {
    const { urls, t } = await openTrainer("/es/aprender/memory", card({}));

    expect(t.prompt).toBe("¿Cómo se dice en polaco?");
    expect(urls).toEqual(["/memory/stats?language=pl", "/memory/session?language=pl&limit=20"]);
    expect(screen.getByText("hola; adiós (informal)")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: t.reveal }));
    expect(screen.getByText("cześć")).toHaveAttribute("lang", "pl");
  });

  it("asks for Spanish words in the Spanish course", async () => {
    const { urls, t } = await openTrainer(
      "/learn/memory",
      card({
        vocabularyItemId: "es-hola" as CardId,
        lemma: "hola",
        translation: "cześć; dzień dobry",
      }),
    );

    expect(t.prompt).toBe("Jak to jest po hiszpańsku?");
    expect(urls).toEqual(["/memory/stats?language=es", "/memory/session?language=es&limit=20"]);

    await userEvent.click(screen.getByRole("button", { name: t.reveal }));
    expect(screen.getByText("hola")).toHaveAttribute("lang", "es");
  });

  it("does not give a two-letter word away in the hint", async () => {
    const { t } = await openTrainer("/es/aprender/memory", card({ lemma: "bo" }));

    await userEvent.click(screen.getByRole("button", { name: t.hint }));
    expect(screen.getByText("b…")).toBeInTheDocument();
  });
});
