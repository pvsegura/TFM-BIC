import { formatContentReport } from "./content-report.js";
import { DEFAULT_CONTENT_ROOT } from "./content-root.js";
import { loadContentCatalog } from "./load-content-catalog.js";
import { loadGrammarReference } from "./load-grammar-reference.js";
import { loadCourses } from "./load-courses.js";
import { loadVerbTables } from "./load-verb-tables.js";

/**
 * `pnpm content:validate [contentRoot]` — validates every content file, and
 * the catalog as a whole, with the exact loader the API uses at startup.
 * Bootstrap only (argv in, exit code out): the logic it calls is unit-tested,
 * so this file is excluded from coverage like the other entry points.
 */
const contentRoot = process.argv[2] ?? DEFAULT_CONTENT_ROOT;
const result = await loadContentCatalog(contentRoot);
const report = formatContentReport(result);
let { exitCode, text } = report;
// The grammar reference (M23) is checked against the catalog, so only once the catalog is valid.
if (result.ok) {
  const grammar = await loadGrammarReference(contentRoot, result.catalog);
  if (grammar.ok) {
    text += `\nGrammar reference is valid: ${String(grammar.topics.length)} topics.`;
  } else {
    exitCode = 1;
    text += `\nGrammar reference has ${String(grammar.issues.length)} problem(s):\n${grammar.issues
      .map((issue) => `  ${issue.location}: ${issue.message}`)
      .join("\n")}`;
  }
  const verbs = await loadVerbTables(contentRoot, result.catalog);
  if (verbs.ok) {
    const count = verbs.tables.reduce((sum, table) => sum + table.verbs.length, 0);
    text += `\nVerb tables are valid: ${String(verbs.tables.length)} tables, ${String(count)} verbs.`;
  } else {
    exitCode = 1;
    text += `\nVerb tables have ${String(verbs.issues.length)} problem(s):\n${verbs.issues
      .map((issue) => `  ${issue.location}: ${issue.message}`)
      .join("\n")}`;
  }
  const courses = await loadCourses(contentRoot, result.catalog);
  if (courses.ok) {
    text += `\nCourses are valid: ${String(courses.courses.length)} courses.`;
  } else {
    exitCode = 1;
    text += `\nCourses have ${String(courses.issues.length)} problem(s):\n${courses.issues
      .map((issue) => `  ${issue.location}: ${issue.message}`)
      .join("\n")}`;
  }
}

(exitCode === 0 ? process.stdout : process.stderr).write(`${text}\n`);
process.exitCode = exitCode;
