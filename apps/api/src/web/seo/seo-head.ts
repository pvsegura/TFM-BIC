import type { PrerenderedSite } from "@verbysia/contracts";

import {
  MARKET_HOME,
  OG_IMAGES,
  OG_LOCALES,
  SEO_PAGES,
  SITE_NAME,
  SITE_ORIGIN,
  SPA_ROUTE_SEGMENTS,
  SPANISH_SPA_SEGMENTS,
  type SeoLanguage,
  type SeoPage,
} from "./seo-pages.js";

/**
 * Writes a page's search and link-preview metadata into the SPA shell (index.html), so crawlers
 * and link previews (WhatsApp, Facebook, LinkedIn — none of which run JavaScript) see the right
 * title, description, canonical URL, language and structured data for every URL.
 */

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/** JSON-LD inside a <script>: `<` escaped so no value can close the element. */
function jsonLd(data: unknown): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;
}

const absolute = (path: string): string => `${SITE_ORIGIN}${path}`;

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: SITE_NAME,
  url: `${SITE_ORIGIN}/`,
  logo: absolute("/favicon.svg"),
};

function courseSchema(
  page: SeoPage,
  course: { name: string; teaches: string; inLanguage: SeoLanguage },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: page.description,
    url: absolute(page.path),
    inLanguage: course.inLanguage,
    teaches: course.teaches,
    educationalLevel: page.levels ?? [],
    provider: ORGANIZATION,
    // Both courses have a free part and are sold in full; the prices live in the database.
    isAccessibleForFree: false,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online" },
  };
}

const isArticle = (page: SeoPage): boolean =>
  page.schema === "article" || page.schema === "blog-post";

/** The picture of a page's link previews (1200×630). */
const previewImage = (page: SeoPage): string => page.image ?? OG_IMAGES[page.language];

function structuredData(page: SeoPage): unknown[] {
  const items: unknown[] = [];
  if (page.schema === "home") {
    items.push(
      {
        "@context": "https://schema.org",
        ...ORGANIZATION,
        description: page.description,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        inLanguage: page.language,
        publisher: { "@id": ORGANIZATION["@id"] },
      },
    );
  } else if (page.schema === "course-es-for-pl") {
    items.push(
      courseSchema(page, {
        name: `Hiszpański dla Polaków — ${(page.levels ?? []).join(", ")}`,
        teaches: "Język hiszpański",
        inLanguage: "pl",
      }),
    );
  } else if (page.schema === "course-pl-for-es") {
    items.push(
      courseSchema(page, {
        name: `Polaco para hispanohablantes — ${(page.levels ?? []).join(", ")}`,
        teaches: "Lengua polaca",
        inLanguage: "es",
      }),
    );
  } else if (isArticle(page)) {
    items.push({
      "@context": "https://schema.org",
      "@type": page.schema === "blog-post" ? "BlogPosting" : "Article",
      headline: page.title.replace(/ \| [^|]*$/, ""),
      description: page.description,
      mainEntityOfPage: absolute(page.path),
      image: absolute(previewImage(page)),
      inLanguage: page.language,
      isAccessibleForFree: true,
      ...(page.published ? { datePublished: page.published } : {}),
      ...(page.updated ? { dateModified: page.updated } : {}),
      author: ORGANIZATION,
      publisher: ORGANIZATION,
    });
  }
  if (page.faq && page.faq.length > 0) {
    items.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: page.language,
      mainEntity: page.faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  if (page.breadcrumb) {
    const trail = [
      MARKET_HOME[page.language],
      ...(page.parent ? [page.parent] : []),
      { name: page.breadcrumb, path: page.path },
    ];
    items.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: trail.map((step, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: step.name,
        item: absolute(step.path),
      })),
    });
  }
  return items;
}

/** The `<head>` tags one page needs (title, description, canonical, hreflang, OG, JSON-LD). */
export function seoHeadTags(page: SeoPage): string {
  const url = absolute(page.path);
  const alternates: [string, string][] = [
    [page.language, page.path],
    ...Object.entries(page.alternates ?? {}).filter(([lang]) => lang !== page.language),
  ];
  if (page.xDefault) alternates.push(["x-default", page.path]);
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates.map(
      ([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${absolute(path)}" />`,
    ),
    `<meta property="og:type" content="${isArticle(page) ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[page.language]}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:image" content="${absolute(previewImage(page))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    ...(page.published
      ? [`<meta property="article:published_time" content="${page.published}" />`]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...structuredData(page).map(jsonLd),
  ];
  return tags.join("\n    ");
}

/** Tags the shell may already carry that a page's own tags replace. */
const REPLACED_TAGS = [
  /<title>[\s\S]*?<\/title>\s*/g,
  /<meta\s+name="description"[\s\S]*?\/?>\s*/g,
  /<meta\s+name="robots"[\s\S]*?\/?>\s*/g,
  /<meta\s+name="twitter:[^"]*"[\s\S]*?\/?>\s*/g,
  /<meta\s+property="og:[^"]*"[\s\S]*?\/?>\s*/g,
  /<link\s+rel="(?:canonical|alternate)"[\s\S]*?\/?>\s*/g,
];

function withHead(shell: string, lang: string, headTags: string): string {
  let html = shell;
  for (const pattern of REPLACED_TAGS) html = html.replace(pattern, "");
  html = /<html[^>]*\blang="[^"]*"/.test(html)
    ? html.replace(/(<html[^>]*\blang=")[^"]*"/, `$1${lang}"`)
    : html.replace(/<html/, `<html lang="${lang}"`);
  if (!html.includes("</head>")) throw new Error("The SPA shell has no </head>.");
  return html.replace("</head>", `    ${headTags}\n  </head>`);
}

const EMPTY_ROOT = '<div id="root"></div>';

/**
 * The shell for one indexable page. `content` is the page's prerendered HTML (our own build's
 * output, already escaped by React); the SPA replaces it when it starts.
 */
export function shellForPage(shell: string, page: SeoPage, content = ""): string {
  const html = withHead(shell, page.language, seoHeadTags(page));
  if (content === "") return html;
  if (!html.includes(EMPTY_ROOT)) throw new Error("The SPA shell has no empty #root.");
  return html.replace(EMPTY_ROOT, () => `<div id="root">${content}</div>`);
}

/** The guides and blog articles (content/guides, content/blog), as the web build described them, as indexable pages. */
export function guideSeoPages(guides: PrerenderedSite["guides"]): SeoPage[] {
  return guides.map(({ language, parent, published, image, blog, ...guide }) => {
    if (!(language in MARKET_HOME)) throw new Error(`No market for the guide ${guide.path}.`);
    return {
      ...guide,
      language: language as SeoLanguage,
      ...(parent ? { parent } : {}),
      ...(published ? { published } : {}),
      ...(image ? { image } : {}),
      schema: parent ? (blog ? "blog-post" : "article") : "none",
      sitemap: { priority: 0.8, changefreq: "monthly" },
    };
  });
}

/** The shell for a page search engines should not index (utility pages, the 404 page). */
export function noindexShell(shell: string, title: string): string {
  return withHead(
    shell,
    "pl",
    [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="robots" content="noindex, follow" />`,
    ].join("\n    "),
  );
}

export type SpaPathKind = "seo-page" | "noindex" | "not-found";

const SEO_PATHS = new Set(SEO_PAGES.map((page) => page.path));

/**
 * How the server should answer a page navigation to `pathname`. Every page the SPA routes but the
 * list does not name is `noindex`: the study sections would otherwise all reach a search engine
 * with the same title and no text of their own.
 */
export function classifySpaPath(pathname: string): SpaPathKind {
  if (SEO_PATHS.has(pathname)) return "seo-page";
  const segment = pathname.split("/")[1] ?? "";
  // /es/… holds only the listed Spanish pages and the Polish course's study sections.
  if (segment === "es") {
    return SPANISH_SPA_SEGMENTS.has(pathname.split("/")[2] ?? "") ? "noindex" : "not-found";
  }
  return SPA_ROUTE_SEGMENTS.has(segment) ? "noindex" : "not-found";
}

/**
 * /llms.txt (llmstxt.org): what the site is and its indexable pages, in Markdown, for AI
 * assistants. The rarely needed pages (contact, legal) come last, as the format suggests.
 */
export function buildLlmsTxt(pages: readonly SeoPage[] = SEO_PAGES): string {
  const link = (page: SeoPage) =>
    `- [${page.title.replace(/ [|—] Verbysia$/, "")}](${absolute(page.path)}): ${page.description}`;
  const main = pages.filter((page) => page.path !== "/" && page.sitemap.priority >= 0.5);
  const optional = pages.filter((page) => page.sitemap.priority < 0.5);
  const markets = (Object.keys(MARKET_HOME) as SeoLanguage[]).map((language) => {
    const links = main.filter((page) => page.language === language).map(link);
    return `## ${MARKET_HOME[language].name}\n\n${links.join("\n")}`;
  });
  return (
    [
      `# ${SITE_NAME}`,
      `> ${pages.find((page) => page.path === "/")?.description ?? SITE_NAME}`,
      "Online courses for self-study, without live teachers. The guides and the blog are free and need no account.",
      ...markets,
      `## Optional\n\n${optional.map(link).join("\n")}`,
    ].join("\n\n") + "\n"
  );
}

/** /sitemap.xml with hreflang alternates, built from the page list. */
export function buildSitemap(pages: readonly SeoPage[] = SEO_PAGES): string {
  const urls = pages.map((page) => {
    const alternates = Object.entries(page.alternates ?? {}).filter(
      ([lang]) => lang !== page.language,
    );
    const links =
      alternates.length === 0
        ? ""
        : [[page.language, page.path], ...alternates]
            .map(
              ([lang, path]) =>
                `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${absolute(path ?? "")}"/>`,
            )
            .join("");
    const lastmod = page.updated ? `\n    <lastmod>${page.updated}</lastmod>` : "";
    return `  <url>\n    <loc>${absolute(page.path)}</loc>${links}${lastmod}\n    <changefreq>${page.sitemap.changefreq}</changefreq>\n    <priority>${page.sitemap.priority.toFixed(1)}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
