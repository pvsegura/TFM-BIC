import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { guideFileAt } from "../../guides/guides.js";
import { GuideIndexPage, GuidePage } from "./guide-page.js";

const file = guideFileAt("/poradnik");
const blog = guideFileAt("/es/blog");

function open(path: string, { basePath } = file) {
  const router = createMemoryRouter(
    [
      { path: basePath, element: <GuideIndexPage /> },
      { path: `${basePath}/:slug`, element: <GuidePage /> },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
}

describe("guides", () => {
  it("lists every guide of the course with a link", () => {
    open(file.basePath);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(file.index.title);
    for (const guide of file.guides) {
      expect(screen.getByRole("link", { name: guide.title })).toHaveAttribute(
        "href",
        `${file.basePath}/${guide.slug}`,
      );
    }
  });

  it("shows a guide's explanation, mistakes, answers and related guides", () => {
    const guide = file.guides[0];
    if (!guide) throw new Error("no guide");
    open(`${file.basePath}/${guide.slug}`);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.title).toBe(guide.metaTitle);
    expect(screen.getAllByRole("table").length).toBeGreaterThan(0);
    for (const mistake of guide.mistakes ?? []) expect(screen.getByText(mistake.why)).toBeVisible();
    for (const item of guide.faq) expect(screen.getByText(item.answer)).toBeVisible();
    const related = screen.getByRole("region", { name: file.labels.related });
    expect(within(related).getAllByRole("link")).toHaveLength(guide.related.length);
  });

  it("shows a blog article with its picture, its date and what to read next", () => {
    const article = blog.guides[0];
    if (!article?.image || !article.published) throw new Error("no article");
    open(`${blog.basePath}/${article.slug}`, blog);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(article.title);
    expect(screen.getByRole("img", { name: article.image.alt })).toHaveAttribute(
      "src",
      `/img/${article.image.name}.webp`,
    );
    expect(document.querySelector("time")).toHaveAttribute("datetime", article.published);
    const next = screen.getByRole("region", { name: blog.labels.links ?? "" });
    expect(within(next).getAllByRole("link")).toHaveLength(article.links?.length ?? 0);
  });
});
