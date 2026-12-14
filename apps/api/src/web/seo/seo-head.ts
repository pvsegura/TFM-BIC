import {
  MARKET_HOME,
  NOINDEX_SEGMENTS,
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
  course: { name: string; teaches: string; inLanguage: SeoLanguage; free: boolean },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: page.description,
    url: absolute(page.path),
    inLanguage: course.inLanguage,
    teaches: course.teaches,
    educationalLevel: "A1",
    provider: ORGANIZATION,
    isAccessibleForFree: course.free,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online" },
    ...(course.free
      ? { offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "EUR" } }
      : {}),
  };
}

function structuredData(page: SeoPage): unknown[] {
  const items: unknown[] = [];
  if (page.schema === "home") {
    items.push(
      { "@context": "https://schema.org", ...ORGANIZATION },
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
        name: "Hiszpański dla Polaków — kurs A1",
        teaches: "Język hiszpański (A1)",
        inLanguage: "pl",
        free: false,
      }),
    );
  } else if (page.schema === "course-pl-for-es") {
    items.push(
      courseSchema(page, {
        name: "Polaco para hispanohablantes — curso A1",
        teaches: "Lengua polaca (A1)",
        inLanguage: "es",
        free: true,
      }),
    );
  }
  if (page.breadcrumb) {
    const home = MARKET_HOME[page.language];
    items.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home.name, item: absolute(home.path) },
        { "@type": "ListItem", position: 2, name: page.breadcrumb, item: absolute(page.path) },
      ],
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
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[page.language]}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:card" content="summary" />`,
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

/** The shell for one indexable page. */
export function shellForPage(shell: string, page: SeoPage): string {
  return withHead(shell, page.language, seoHeadTags(page));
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

export type SpaPathKind = "seo-page" | "spa" | "noindex" | "not-found";

const SEO_PATHS = new Set(SEO_PAGES.map((page) => page.path));

/** How the server should answer a page navigation to `pathname`. */
export function classifySpaPath(pathname: string): SpaPathKind {
  if (SEO_PATHS.has(pathname)) return "seo-page";
  const segment = pathname.split("/")[1] ?? "";
  // /es/… holds only the listed Spanish pages and the Polish course's study sections.
  if (segment === "es") {
    return SPANISH_SPA_SEGMENTS.has(pathname.split("/")[2] ?? "") ? "spa" : "not-found";
  }
  if (!SPA_ROUTE_SEGMENTS.has(segment)) return "not-found";
  return NOINDEX_SEGMENTS.has(segment) ? "noindex" : "spa";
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
    return `  <url>\n    <loc>${absolute(page.path)}</loc>${links}\n    <changefreq>${page.sitemap.changefreq}</changefreq>\n    <priority>${page.sitemap.priority.toFixed(1)}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
