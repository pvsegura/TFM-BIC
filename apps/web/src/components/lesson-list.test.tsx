import type { LessonListItemResponse } from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";

import { LessonList } from "./lesson-list.js";

function lesson(id: string, status: "not_started" | "in_progress" | "completed" = "not_started") {
  return {
    id,
    languageId: "xx",
    levelId: "a1",
    title: `Title ${id}`,
    description: `About ${id}`,
    order: 1,
    instructionLanguage: "en",
    locked: false,
    progress: { status, startedAt: null, completedAt: null },
  } as LessonListItemResponse;
}

function renderList(lessons: LessonListItemResponse[]) {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <LessonList lessons={lessons} getHref={(item) => `/learn/lessons/${item.id}`} />
      ),
    },
  ]);
  return renderWithProviders(<Stub initialEntries={["/"]} />);
}

describe("LessonList", () => {
  it("is a named ordered list, in the order given (the API already sorted it)", () => {
    renderList([lesson("xx-b"), lesson("xx-a")]);

    const list = screen.getByRole("list", { name: "Lekcje" });
    expect(list.tagName).toBe("OL");
    const items = within(list).getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Title xx-b");
    expect(items[1]).toHaveTextContent("Title xx-a");
  });

  it("numbers the lessons by their place in the list, not by the internal order value", () => {
    renderList([lesson("xx-b"), lesson("xx-a")]);

    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Lekcja 1");
    expect(items[1]).toHaveTextContent("Lekcja 2");
  });

  it("links every lesson to the address the caller chose", () => {
    renderList([lesson("xx-a")]);

    expect(screen.getByRole("link")).toHaveAttribute("href", "/learn/lessons/xx-a");
  });

  it("shows each lesson's own state", () => {
    renderList([lesson("xx-a", "completed"), lesson("xx-b", "in_progress"), lesson("xx-c")]);

    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Ukończona");
    expect(items[1]).toHaveTextContent("W trakcie");
    expect(items[2]).toHaveTextContent("Nierozpoczęta");
  });
});
