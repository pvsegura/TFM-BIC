import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { brotliCompressSync, constants as zlib, gzipSync } from "node:zlib";

import { prerenderedSiteSchema, WEB_SECURITY_HEADERS } from "@verbysia/contracts";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

import {
  buildLlmsTxt,
  buildSitemap,
  classifySpaPath,
  guideSeoPages,
  noindexShell,
  shellForPage,
} from "./seo/seo-head.js";
import { MOVED_PAGES, SEO_PAGES } from "./seo/seo-pages.js";

/**
 * Serving the built SPA from the API's own origin (M17, ADR-028) — staging/production only
 * (`WEB_DIST_DIR`); in development/test Vite serves it. One origin keeps the `SameSite=Strict`
 * session cookie and the Origin check working without CORS.
 *
 * The build is small (index.html plus a few hashed files), so it is read into memory once at
 * start-up and every file gets its own explicit route: no wildcard route, no filesystem lookups
 * per request, so no path can reach anything outside the build — and a file that collides with an
 * API route stops the server at start-up instead of shadowing it.
 */

interface WebFile {
  body: Buffer;
  brotli?: Buffer;
  gzip?: Buffer;
  contentType: string;
  cacheControl: string;
}

export interface WebApp {
  /** URL path → file. */
  files: ReadonlyMap<string, WebFile>;
  shell: WebFile;
  /** Indexable page path → the shell with that page's own head (SEO, seo/seo-pages.ts). */
  pages: ReadonlyMap<string, WebFile>;
  /** The shell for public utility pages search engines should not index. */
  noindex: WebFile;
  /** The shell sent with a 404 status to a navigation no SPA route matches. */
  notFound: WebFile;
}

const CONTENT_TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  // Verbysia: the sitemap for search engines (public/sitemap.xml).
  ".xml": "application/xml; charset=utf-8",
  // Verbysia: the free book sample (public/ksiazka/*.pdf).
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
};

/** The pages' content as HTML, written by the web build (infrastructure/web/prerender.mjs). */
const PRERENDERED_FILE = "prerendered.json";

function loadPrerendered(distDir: string) {
  const file = path.join(distDir, PRERENDERED_FILE);
  return existsSync(file)
    ? prerenderedSiteSchema.parse(JSON.parse(readFileSync(file, "utf8")))
    : { pages: {}, guides: [], faqs: {} };
}

/** Never served even if present: source maps, dotfiles and the prerendered pages' source. */
function isExcluded(relativePath: string): boolean {
  return (
    relativePath === PRERENDERED_FILE ||
    relativePath.endsWith(".map") ||
    relativePath.split("/").some((part) => part.startsWith("."))
  );
}

/** Vite puts content-hashed files under assets/: a new build means a new name, so cache forever. */
function cacheControlFor(urlPath: string): string {
  if (urlPath === "/index.html") return "no-cache";
  if (urlPath.startsWith("/assets/")) return "public, max-age=31536000, immutable";
  return "public, max-age=3600";
}

const COMPRESSIBLE = /^(text\/|application\/(json|manifest\+json|xml)|image\/svg\+xml)/;
const MIN_COMPRESS_BYTES = 1024;

function webFile(body: Buffer, contentType: string, cacheControl: string): WebFile {
  const compress = COMPRESSIBLE.test(contentType) && body.length >= MIN_COMPRESS_BYTES;
  return {
    body,
    contentType,
    cacheControl,
    ...(compress
      ? {
          brotli: brotliCompressSync(body, { params: { [zlib.BROTLI_PARAM_QUALITY]: 9 } }),
          gzip: gzipSync(body, { level: 9 }),
        }
      : {}),
  };
}

const HTML = "text/html; charset=utf-8";

function listFiles(dir: string, prefix = ""): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) return listFiles(path.join(dir, entry.name), relative);
    return entry.isFile() ? [relative] : [];
  });
}

/**
 * Reads the build once. Throws — so the process refuses to start — when there is no index.html,
 * or a file has a type this server does not know how to label.
 */
export function loadWebApp(distDir: string): WebApp {
  if (!existsSync(path.join(distDir, "index.html"))) {
    throw new Error(`WEB_DIST_DIR has no index.html — build apps/web first (${distDir}).`);
  }
  const files = new Map<string, WebFile>();
  for (const relative of listFiles(distDir)) {
    if (isExcluded(relative)) continue;
    const contentType = CONTENT_TYPES[path.extname(relative).toLowerCase()];
    if (!contentType) {
      throw new Error(`WEB_DIST_DIR contains a file of unknown type: ${relative}`);
    }
    const urlPath = `/${relative}`;
    const body = readFileSync(path.join(distDir, relative));
    files.set(urlPath, webFile(body, contentType, cacheControlFor(urlPath)));
  }
  const shell = files.get("/index.html");
  if (!shell) {
    throw new Error("WEB_DIST_DIR index.html could not be loaded.");
  }
  const prerendered = loadPrerendered(distDir);
  const seoPages = [...SEO_PAGES, ...guideSeoPages(prerendered.guides)].map((page) => {
    const faq = prerendered.faqs[page.path];
    return faq ? { ...page, faq } : page;
  });
  // SEO: the sitemap is built from the indexable page list, never taken from the build.
  files.set(
    "/sitemap.xml",
    webFile(
      Buffer.from(buildSitemap(seoPages)),
      "application/xml; charset=utf-8",
      "public, max-age=3600",
    ),
  );
  files.set(
    "/llms.txt",
    webFile(
      Buffer.from(buildLlmsTxt(seoPages)),
      "text/plain; charset=utf-8",
      "public, max-age=3600",
    ),
  );
  const html = shell.body.toString("utf8");
  const pages = new Map(
    seoPages.map((page) => [
      page.path,
      webFile(
        Buffer.from(shellForPage(html, page, prerendered.pages[page.path])),
        HTML,
        "no-cache",
      ),
    ]),
  );
  return {
    files,
    shell,
    pages,
    noindex: webFile(Buffer.from(noindexShell(html, "Verbysia")), HTML, "no-cache"),
    notFound: webFile(
      Buffer.from(noindexShell(html, "Nie znaleziono strony — Verbysia")),
      HTML,
      "no-cache",
    ),
  };
}

/** Encodings the client accepts (q > 0), from Accept-Encoding. */
function acceptedEncodings(header: string | undefined): Set<string> {
  const accepted = new Set<string>();
  for (const part of (header ?? "").split(",")) {
    const [name = "", ...params] = part.trim().toLowerCase().split(";");
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    if (name && (q === undefined || Number(q.slice(2)) > 0)) accepted.add(name);
  }
  return accepted;
}

function sendWebFile(request: FastifyRequest, reply: FastifyReply, file: WebFile): FastifyReply {
  for (const [name, value] of Object.entries(WEB_SECURITY_HEADERS)) {
    void reply.header(name, value);
  }
  void reply.header("content-type", file.contentType).header("cache-control", file.cacheControl);
  if (!file.brotli || !file.gzip) {
    return reply.send(file.body);
  }
  void reply.header("vary", "Accept-Encoding");
  const accepted = acceptedEncodings(request.headers["accept-encoding"]);
  if (accepted.has("br")) {
    return reply.header("content-encoding", "br").send(file.brotli);
  }
  if (accepted.has("gzip")) {
    return reply.header("content-encoding", "gzip").send(file.gzip);
  }
  return reply.send(file.body);
}

/** A browser loading a page (typed URL, link, reload) — not the app's own `fetch`, which always
 * asks for JSON. Same rule as the Vite dev proxy (apps/web/vite.config.ts). */
export function isPageNavigation(request: FastifyRequest): boolean {
  return (
    request.headers["sec-fetch-dest"] === "document" ||
    (request.headers.accept ?? "").includes("text/html")
  );
}

/** SPA pages whose path is also an API route: a navigation gets the page, a fetch the API. */
const PAGES_SHARING_AN_API_PATH = new Set(["/profile"]);

/** Registers one GET (and HEAD) route per build file, plus the /profile page-vs-API split. */
export function registerWebApp(app: FastifyInstance, webApp: WebApp): void {
  for (const [urlPath, file] of webApp.files) {
    app.get(urlPath, (request, reply) => sendWebFile(request, reply, file));
  }
  // Each indexable page (and /) gets its own shell: its own title, canonical, structured data.
  for (const [urlPath, file] of webApp.pages) {
    app.get(urlPath, (request, reply) => sendWebFile(request, reply, file));
  }
  if (!webApp.pages.has("/")) {
    app.get("/", (request, reply) => sendWebFile(request, reply, webApp.shell));
  }

  app.addHook("onRequest", (request, reply, done) => {
    const [pathname = "", query] = request.url.split("?", 2);
    // One URL per page: /cennik/ → /cennik (301), so a trailing slash never splits a page's
    // ranking between two addresses.
    const withoutSlash = pathname.replace(/\/+$/, "");
    const movedTo = MOVED_PAGES.get(withoutSlash);
    if ((request.method === "GET" || request.method === "HEAD") && movedTo !== undefined) {
      void reply.redirect(movedTo, 301);
      return;
    }
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      withoutSlash !== pathname &&
      webApp.pages.has(withoutSlash)
    ) {
      void reply.redirect(query === undefined ? withoutSlash : `${withoutSlash}?${query}`, 301);
      return;
    }
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      PAGES_SHARING_AN_API_PATH.has(pathname) &&
      isPageNavigation(request)
    ) {
      void sendWebFile(request, reply, webApp.noindex);
      return;
    }
    done();
  });
}

/**
 * The not-found fallback for client-side routes: a page navigation to a path no route matched
 * gets the SPA shell (the SPA shows its own page or its not-found page); everything else stays a
 * JSON 404. A path no SPA route can match gets the shell with a 404 status and `noindex`, so
 * search engines never index the not-found page (no "soft 404"). Returns undefined when it does
 * not apply.
 */
export function spaShellFallback(webApp: WebApp) {
  return (request: FastifyRequest, reply: FastifyReply): FastifyReply | undefined => {
    if ((request.method !== "GET" && request.method !== "HEAD") || !isPageNavigation(request)) {
      return undefined;
    }
    const pathname = request.url.split("?", 1)[0] ?? "";
    switch (classifySpaPath(pathname)) {
      case "not-found":
        return sendWebFile(request, reply.code(404), webApp.notFound);
      case "noindex":
        return sendWebFile(request, reply, webApp.noindex);
      default:
        return sendWebFile(request, reply, webApp.shell);
    }
  };
}
