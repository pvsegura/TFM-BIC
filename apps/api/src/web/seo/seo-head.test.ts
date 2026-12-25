import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";

import {
  buildLlmsTxt,
  buildSitemap,
  classifySpaPath,
  guideSeoPages,
  noindexShell,
  seoHeadTags,
  shellForPage,
} from "./seo-head.js";
import { SEO_PAGES, SPA_ROUTE_SEGMENTS, type SeoPage } from "./seo-pages.js";

const SHELL = `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <title>Old title</title>
    <meta
      name="description"
      content="Old description"
    />
    <meta property="og:title" content="Old" />
    <meta property="og:locale" content="pl_PL" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  </head>
  <body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>
</html>`;

const page = (path: string): SeoPage => {
  const found = SEO_PAGES.find((p) => p.path === path);
  if (!found) throw new Error(path);
  return found;
};

function jsonLdBlocks(html: string): Record<string, unknown>[] {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1] ?? "") as Record<string, unknown>,
  );
}

describe("the page list", () => {
  it("has unique paths and titles, and snippet-sized titles and descriptions", () => {
    expect(new Set(SEO_PAGES.map((p) => p.path)).size).toBe(SEO_PAGES.length);
    expect(new Set(SEO_PAGES.map((p) => p.title)).size).toBe(SEO_PAGES.length);
    for (const p of SEO_PAGES) {
      expect(p.title.length, p.path).toBeLessThanOrEqual(65);
      expect(p.description.length, p.path).toBeGreaterThanOrEqual(50);
      expect(p.description.length, p.path).toBeLessThanOrEqual(170);
    }
  });

  it("lists only paths the SPA routes", () => {
    for (const p of SEO_PAGES.filter((p) => p.path !== "/")) {
      expect(SPA_ROUTE_SEGMENTS.has(p.path.split("/")[1] ?? ""), p.path).toBe(true);
    }
  });

  it("has a Spanish landing page for Spain and Polish pages for Poland", () => {
    expect(SEO_PAGES.filter((p) => p.language === "es").map((p) => p.path)).toContain(
      "/es/curso-de-polaco",
    );
    expect(SEO_PAGES.filter((p) => p.language === "pl").length).toBeGreaterThan(5);
  });
});

describe("shellForPage", () => {
  it("replaces the shell's own title, description and Open Graph tags instead of duplicating them", () => {
    const html = shellForPage(SHELL, page("/cennik"));

    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/name="description"/g)).toHaveLength(1);
    expect(html.match(/property="og:title"/g)).toHaveLength(1);
    expect(html).not.toContain("Old");
    expect(html).toContain("<title>Cennik kursu hiszpańskiego online | Verbysia</title>");
    expect(html).toContain('<link rel="icon" href="/favicon.svg"');
    expect(html).toContain('<script type="module" src="/src/main.tsx">');
  });

  it("sets the document language, og:locale and a self-referencing hreflang per market", () => {
    const polish = shellForPage(SHELL, page("/"));
    const spanish = shellForPage(SHELL, page("/es/curso-de-polaco"));

    expect(polish).toContain('<html lang="pl">');
    expect(polish).toContain('hreflang="pl" href="https://www.verbysia.com/"');
    expect(polish).toContain('hreflang="x-default" href="https://www.verbysia.com/"');
    expect(spanish).toContain('<html lang="es">');
    expect(spanish).toContain('<meta property="og:locale" content="es_ES" />');
    expect(spanish).toContain('hreflang="es" href="https://www.verbysia.com/es/curso-de-polaco"');
    // Different products: the Spanish course page is not an alternate of the Polish home.
    expect(spanish).not.toContain('hreflang="pl"');
  });

  it("adds a lang attribute when the shell has none", () => {
    expect(shellForPage("<html><head></head></html>", page("/faq"))).toContain('<html lang="pl">');
  });

  it("escapes values so no text can break out of an attribute or a script", () => {
    const tags = seoHeadTags({
      ...page("/faq"),
      title: 'A "quoted" <title> & more',
      description: "</script><script>alert(1)</script> padding padding padding padding",
    });

    expect(tags).toContain("A &quot;quoted&quot; &lt;title&gt; &amp; more");
    expect(tags).not.toContain("<script>alert");
    for (const block of jsonLdBlocks(tags)) expect(block["@context"]).toBe("https://schema.org");
  });
});

describe("structured data", () => {
  it("describes the organisation and the website on the home page", () => {
    const types = jsonLdBlocks(seoHeadTags(page("/"))).map((b) => b["@type"]);
    expect(types).toEqual(["Organization", "WebSite"]);
  });

  it("describes both courses, which are sold in full, as online courses that are not free", () => {
    const [spanish] = jsonLdBlocks(seoHeadTags(page("/kurs-a1")));
    const [polish] = jsonLdBlocks(seoHeadTags(page("/es/curso-de-polaco")));

    expect(spanish).toMatchObject({
      "@type": "Course",
      inLanguage: "pl",
      isAccessibleForFree: false,
    });
    expect(spanish).not.toHaveProperty("offers");
    expect(polish).toMatchObject({
      "@type": "Course",
      inLanguage: "es",
      isAccessibleForFree: false,
      hasCourseInstance: { courseMode: "Online" },
    });
  });

  it("gives every inner page a breadcrumb rooted at its market's landing page", () => {
    const blocks = jsonLdBlocks(seoHeadTags(page("/metoda-puente")));
    expect(blocks.at(-1)).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { position: 1, item: "https://www.verbysia.com/hiszpanski" },
        { position: 2, name: "Metoda PUENTE", item: "https://www.verbysia.com/metoda-puente" },
      ],
    });
  });
});

describe("the page's content", () => {
  it("is put into the shell's root, untouched", () => {
    const content = "<main><h1>$& Ser czy estar?</h1></main>";
    const html = shellForPage(SHELL, page("/faq"), content);

    expect(html).toContain(`<div id="root">${content}</div>`);
    expect(shellForPage(SHELL, page("/faq"))).toContain('<div id="root"></div>');
  });

  it("is prerendered by the web build for exactly the listed pages", () => {
    const paths = JSON.parse(
      readFileSync(new URL("../../../../web/prerender-paths.json", import.meta.url), "utf8"),
    ) as string[];

    expect([...paths].sort()).toEqual(SEO_PAGES.map((p) => p.path).sort());
  });
});

describe("answers for AI assistants and search engines", () => {
  it("repeats the page's questions as FAQPage data, only when it has some", () => {
    const faq = [{ question: "Ile to kosztuje?", answer: "0 zł </script>" }];
    const blocks = jsonLdBlocks(seoHeadTags({ ...page("/faq"), faq }));

    expect(blocks[0]).toMatchObject({
      "@type": "FAQPage",
      mainEntity: [{ name: "Ile to kosztuje?", acceptedAnswer: { text: "0 zł </script>" } }],
    });
    expect(seoHeadTags(page("/faq"))).not.toContain("FAQPage");
  });

  it("lists every page but the chooser once in llms.txt, legal pages last", () => {
    const text = buildLlmsTxt();
    for (const p of SEO_PAGES.filter((p) => p.path !== "/")) {
      expect(text.split(`](https://www.verbysia.com${p.path})`), p.path).toHaveLength(2);
    }
    expect(text.indexOf("## Optional")).toBeLessThan(text.indexOf("/regulamin)"));
    expect(text.indexOf("/kurs-a1)")).toBeLessThan(text.indexOf("## Optional"));
  });
});

describe("guides", () => {
  const [index, guide] = guideSeoPages([
    {
      path: "/poradnik",
      language: "pl",
      title: "Poradnik | Verbysia",
      description: "Opis",
      breadcrumb: "Poradnik",
      updated: "2026-12-22",
    },
    {
      path: "/poradnik/ser-czy-estar",
      language: "pl",
      title: "Ser czy estar? | Verbysia",
      description: "Opis",
      breadcrumb: "Ser czy estar",
      parent: { path: "/poradnik", name: "Poradnik" },
      updated: "2026-12-22",
    },
  ]);

  it("are articles, with a breadcrumb through the guide index", () => {
    if (!index || !guide) throw new Error("no guides");
    const html = seoHeadTags(guide);
    const [article, trail] = jsonLdBlocks(html);

    expect(article).toMatchObject({
      "@type": "Article",
      headline: "Ser czy estar?",
      dateModified: "2026-12-22",
      inLanguage: "pl",
    });
    expect(trail).toMatchObject({
      itemListElement: [
        { position: 1, item: "https://www.verbysia.com/hiszpanski" },
        { position: 2, item: "https://www.verbysia.com/poradnik" },
        { position: 3, item: "https://www.verbysia.com/poradnik/ser-czy-estar" },
      ],
    });
    expect(html).toContain('<meta property="og:type" content="article" />');
    expect(jsonLdBlocks(seoHeadTags(index)).map((b) => b["@type"])).toEqual(["BreadcrumbList"]);
    expect(buildSitemap([guide])).toContain("<lastmod>2026-12-22</lastmod>");
  });

  it("a blog article carries its dates and its own picture", () => {
    const [post] = guideSeoPages([
      {
        path: "/blog/x",
        language: "pl",
        title: "X | Verbysia",
        description: "Opis",
        breadcrumb: "X",
        parent: { path: "/blog", name: "Blog" },
        blog: true,
        published: "2026-12-25",
        updated: "2026-12-26",
        image: "/img/x.jpg",
      },
    ]);
    if (!post) throw new Error("no article");
    const html = seoHeadTags(post);
    expect(jsonLdBlocks(html)[0]).toMatchObject({
      "@type": "BlogPosting",
      datePublished: "2026-12-25",
      dateModified: "2026-12-26",
      image: "https://www.verbysia.com/img/x.jpg",
    });
    expect(html).toContain('property="og:image" content="https://www.verbysia.com/img/x.jpg"');
    expect(html).toContain('property="article:published_time" content="2026-12-25"');
  });

  it("refuse a language no market speaks", () => {
    expect(() =>
      guideSeoPages([
        {
          path: "/x",
          language: "xx",
          title: "x",
          description: "x",
          breadcrumb: "x",
          updated: "2026-12-22",
        },
      ]),
    ).toThrow(/market/);
  });
});

describe("noindexShell", () => {
  it("marks the page noindex and drops the default description", () => {
    const html = noindexShell(SHELL, "Nie znaleziono");

    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).toContain("<title>Nie znaleziono</title>");
    expect(html).not.toContain("Old description");
  });
});

describe("classifySpaPath", () => {
  it.each([
    ["/", "seo-page"],
    ["/es/curso-de-polaco", "seo-page"],
    ["/learn/pl/a1", "noindex"],
    ["/es/aprender/lessons", "noindex"],
    ["/dashboard", "noindex"],
    ["/wyzwanie-7-dni/demo/x", "noindex"],
    ["/login", "noindex"],
    ["/zakup/sukces", "noindex"],
    ["/es", "not-found"],
    ["/es/otra", "not-found"],
    ["/es/aprender", "noindex"],
    ["/es/aprender/lessons/pl-a1-01", "noindex"],
    ["/es/aprenderx", "not-found"],
    ["/nope", "not-found"],
    ["/.env", "not-found"],
  ])("%s → %s", (path, kind) => {
    expect(classifySpaPath(path)).toBe(kind);
  });
});

describe("buildSitemap", () => {
  it("lists every indexable page once, as absolute URLs", () => {
    const xml = buildSitemap();

    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml.match(/<url>/g)).toHaveLength(SEO_PAGES.length);
    expect(xml).toContain("<loc>https://www.verbysia.com/</loc>");
    expect(xml).toContain("<priority>1.0</priority>");
  });

  it("adds hreflang links only for pages with true translations", () => {
    const xml = buildSitemap([
      { ...page("/cennik"), alternates: { es: "/es/precios" } },
      page("/faq"),
    ]);

    expect(xml.match(/xhtml:link/g)).toHaveLength(2);
    expect(xml).toContain('hreflang="es" href="https://www.verbysia.com/es/precios"');
  });
});
