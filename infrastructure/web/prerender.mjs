// Writes apps/web/dist/prerendered.json after the web build: the HTML of every indexable page's
// content plus the guides' search metadata. The API puts each page's HTML into the shell it serves,
// so crawlers that run no JavaScript read the text too. Rendered by apps/web/src/prerender.tsx.
//
// A page's course (and interface language) is fixed when the app's modules load, so each course's
// pages are rendered in their own process: this script starts itself once per URL prefix.
import { execFile } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const self = fileURLToPath(import.meta.url);
const web = path.resolve(path.dirname(self), "../../apps/web");
const bundle = pathToFileURL(path.join(web, "node_modules/.prerender/prerender.js")).href;
const isPrefixed = (pagePath, prefix) => pagePath === prefix || pagePath.startsWith(`${prefix}/`);

const { courses } = JSON.parse(readFileSync(path.join(web, "../../content/courses.json"), "utf8"));
const prefixes = courses.map((course) => course.pathPrefix);

const only = process.argv[2];
if (only === undefined) {
  const run = promisify(execFile);
  const parts = await Promise.all(
    prefixes.map(async (prefix) => {
      const { stdout } = await run(process.execPath, [self, prefix], { maxBuffer: 64 << 20 });
      return JSON.parse(stdout);
    }),
  );
  const pages = Object.assign({}, ...parts.map((part) => part.pages));
  const faqs = Object.assign({}, ...parts.map((part) => part.faqs));
  const { guides } = parts[0];
  writeFileSync(path.join(web, "dist/prerendered.json"), JSON.stringify({ pages, guides, faqs }));
  console.log(`Prerendered ${Object.keys(pages).length} pages.`);
} else {
  const fixed = JSON.parse(readFileSync(path.join(web, "prerender-paths.json"), "utf8"));
  const others = prefixes.filter((prefix) => prefix !== "" && prefix !== only);
  const mine = (pagePath) =>
    only === "" ? !others.some((p) => isPrefixed(pagePath, p)) : isPrefixed(pagePath, only);
  // The app reads its course from the address when its modules load.
  globalThis.location = { pathname: only === "" ? "/" : only, search: "", hash: "" };
  const { guidePages, pageFaqs, renderPage } = await import(bundle);
  const guides = guidePages();
  const pages = {};
  for (const pagePath of [...fixed, ...guides.map((guide) => guide.path)].filter(mine)) {
    pages[pagePath] = await renderPage(pagePath);
  }
  process.stdout.write(JSON.stringify({ pages, guides, faqs: pageFaqs() }));
}
