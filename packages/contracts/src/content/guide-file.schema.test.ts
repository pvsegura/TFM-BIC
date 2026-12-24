import { describe, expect, it } from "vitest";

import { guideFileSchema } from "./guide-file.schema.js";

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
