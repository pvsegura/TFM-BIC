import { describe, expect, it } from "vitest";

import { guideFileSchema, prerenderedSiteSchema } from "./guide-file.schema.js";

const guide = (slug: string, related: string) => ({
  slug,
  breadcrumb: "Crumb",
  metaTitle: "Title",
  metaDescription: "A description long enough to be worth showing in a search result.",
  title: "Title",
  intro: ["Intro."],
  sections: [{ text: "Text." }],
  mistakes: [{ wrong: "a", right: "b", why: "c" }],
  faq: [{ question: "q", answer: "a" }],
  related: [related],
});
const file = (guides: unknown[]) => ({
  schemaVersion: 1,
  courseId: "aa-bb",
  basePath: "/guides",
  updated: "2026-01-31",
  index: {
    metaTitle: "Guides",
    metaDescription: "A description long enough to be worth showing in a search result.",
    breadcrumb: "Guides",
    title: "Guides",
    lead: "Lead.",
  },
  labels: {
    mistakes: "m",
    wrong: "w",
    right: "r",
    faq: "f",
    related: "r",
    all: "a",
    updated: "u",
    ctaTitle: "t",
    ctaText: "t",
    ctaPrimary: "p",
    ctaPrimaryTo: "/p",
    ctaSecondary: "s",
    ctaSecondaryTo: "/s",
  },
  guides,
});
const accepts = (guides: unknown[]) => guideFileSchema.safeParse(file(guides)).success;

const { mistakes: _mistakes, ...withoutMistakes } = guide("a", "b");
const article = {
  ...withoutMistakes,
  published: "2026-01-30",
  image: { name: "photo", alt: "A photo" },
};
const blog = (first: unknown) => {
  const base = file([first, { ...article, slug: "b", related: ["a"] }]);
  return guideFileSchema.safeParse({
    ...base,
    kind: "blog",
    labels: { ...base.labels, published: "p" },
  }).success;
};

describe("a blog file", () => {
  it("needs a date and a picture in each article, not mistakes", () => {
    expect(blog(article)).toBe(true);
    expect(blog({ ...article, image: undefined })).toBe(false);
    expect(blog({ ...article, published: undefined })).toBe(false);
  });

  it("needs a label for every part its articles show", () => {
    expect(blog({ ...article, links: [{ to: "/x", label: "X" }] })).toBe(false);
  });

  it("does not excuse a guide from its mistakes", () => {
    expect(guideFileSchema.safeParse(file([article, guide("b", "a")])).success).toBe(false);
  });
});

describe("guideFileSchema", () => {
  it("accepts guides that point at each other", () => {
    expect(accepts([guide("one", "two"), guide("two", "one")])).toBe(true);
  });

  it("rejects a repeated slug, a dangling or self link, and a guide with nothing to explain", () => {
    expect(accepts([guide("one", "two"), guide("two", "one"), guide("two", "one")])).toBe(false);
    expect(accepts([guide("one", "gone")])).toBe(false);
    expect(accepts([guide("one", "one")])).toBe(false);
    expect(accepts([{ ...guide("one", "two"), sections: undefined }, guide("two", "one")])).toBe(
      false,
    );
  });

  it("rejects a title a search result would cut", () => {
    expect(
      accepts([{ ...guide("one", "two"), metaTitle: "x".repeat(66) }, guide("two", "one")]),
    ).toBe(false);
  });
});

describe("prerenderedSiteSchema", () => {
  it("accepts the path of a guide with the longest slug a guide file allows", () => {
    const slug = "x".repeat(60);
    expect(accepts([guide(slug, "two"), guide("two", slug)])).toBe(true);

    // The API reads this file at start-up: a path it refuses stops the whole site.
    const page = {
      path: `/es/blog/${slug}`,
      language: "es",
      title: "T",
      description: "D",
      breadcrumb: "B",
      updated: "2026-12-26",
    };
    expect(prerenderedSiteSchema.safeParse({ pages: {}, faqs: {}, guides: [page] }).success).toBe(
      true,
    );
  });
});
