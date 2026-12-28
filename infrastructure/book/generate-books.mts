/**
 * The Verbysia course books (docs/product/verbysia/PLAN-LIBROS.md): for one level, a Podręcznik
 * (textbook) and a Zeszyt ćwiczeń (workbook), A4, generated from the same content as the web.
 *
 *   packages/data/node_modules/.bin/tsx infrastructure/book/generate-books.mts --level a1
 *     [--book podrecznik|zeszyt|all] [--format print|digital]
 *
 * Pagination is done by Paged.js inside headless Chrome (puppeteer-core): it gives page numbers to
 * the table of contents, running headers and — read back from the paginated DOM — the page index
 * the web uses ("Podręcznik s. 42"), written to content/books/{language}-{level}.json.
 *
 * print   → interior with 0.125 in bleed + a cover spread per book (Lulu / KDP), even page count
 * digital → plain A4 pages, no bleed, no cover (the PDF learners download)
 *
 * Output goes to infrastructure/book/out/{level}/ (not committed: paid products).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import puppeteer, { type Browser } from "puppeteer-core";
import QRCode from "qrcode";

import { loadContentCatalog } from "../../packages/data/src/content/load-content-catalog.js";
import { loadGrammarReference } from "../../packages/data/src/content/load-grammar-reference.js";
import type {
  ContentCatalog,
  ContentItem,
  Exercise,
  GrammarTopic,
  UnitSectionPhase,
} from "../../packages/domain/src/index.js";
import {
  bookTextFor,
  CROSSWORD_KEEPS_LETTERS,
  type BookText,
  type RenderContext,
} from "./book-i18n.mts";
import { escapeHtml as e, icon, PHASE_ICONS, renderBlock, repoRoot, SITE } from "./book-shared.mts";
import { answerKey, EXERCISE_STYLE, exerciseLabel, renderExercise } from "./print-exercises.mts";
import { buildCrossword, CROSSWORD_STYLE, renderCrossword, type Crossword } from "./crossword.mts";

// --- options ------------------------------------------------------------------------------------
function arg(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? (process.argv[i + 1] ?? fallback) : fallback;
}
const LANGUAGE = arg("language", "es");
const LEVEL = arg("level", "a1");
const BOOK = arg("book", "all");
const FORMAT = arg("format", "print") as "print" | "digital";
/** For a language with several courses: the instruction language of the course to print. */
const REQUESTED_INSTRUCTION = process.argv.includes("--instruction") ? arg("instruction", "") : "";
const COURSE = REQUESTED_INSTRUCTION
  ? `${LANGUAGE}-${REQUESTED_INSTRUCTION}-${LEVEL}`
  : `${LANGUAGE}-${LEVEL}`;
/** Content of this course only (all of the language when no instruction language is given). */
const inCourse = (item: { instructionLanguage: string }) =>
  !REQUESTED_INSTRUCTION || item.instructionLanguage === REQUESTED_INSTRUCTION;
/** --drafts: also print draft items (a level still being written, not yet on the platform). */
const DRAFTS = process.argv.includes("--drafts");
const shown = (status: string) => status === "published" || (DRAFTS && status === "draft");
const LEVEL_LABEL = LEVEL.toUpperCase();
/** Crosswords keep the target language's own letters with marks (ą, ż…) instead of stripping them. */
const KEEP_LETTERS = CROSSWORD_KEEPS_LETTERS.has(LANGUAGE);

// --- geometry (inches) and series design ---------------------------------------------------------
const A4_W = 8.27;
const A4_H = 11.69;
const BLEED = FORMAT === "print" ? 0.125 : 0;
const SAFETY = 0.5;
const GUTTER = 0.25;
const COVER_SAFETY = 0.25;
const spineWidth = (pages: number) => pages / 444 + 0.06;
const inch = (v: number) => `${v.toFixed(3)}in`;

/** One colour per level: the collection looks the same, each level is recognisable on a shelf. */
const LEVEL_COLOURS: Record<string, string> = {
  a1: "#2e7d32",
  a2: "#00838f",
  b1: "#1565c0",
  b2: "#6a1b9a",
  c1: "#c62828",
  c2: "#37474f",
};
const COLOUR = LEVEL_COLOURS[LEVEL] ?? "#1d2433";
const NAVY = "#1d2433";

const BROWSERS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
const PAGED_JS = path.join(repoRoot, "node_modules/pagedjs/dist/paged.polyfill.js");
const OUT_DIR = path.join(repoRoot, "infrastructure/book/out", LEVEL);
const INDEX_FILE = path.join(repoRoot, "content/books", `${COURSE}.json`);
/** Book-only design choices per course (unit illustrations from the icon bank). */
const DESIGN_FILE = path.join(repoRoot, "content/books", `${COURSE}.design.json`);
const DESIGN = existsSync(DESIGN_FILE)
  ? (JSON.parse(readFileSync(DESIGN_FILE, "utf8")) as {
      unitIcons?: Record<string, string>;
      unitTitles?: Record<string, string>;
    })
  : {};

const BOOKS = {
  podrecznik: { file: "podrecznik" },
  zeszyt: { file: "zeszyt-cwiczen" },
} as const;
type BookKey = keyof typeof BOOKS;

/** Texts in the learner's language; set in main() from the course's instruction language. */
let INSTRUCTION = "pl";
let T: BookText = bookTextFor(INSTRUCTION);
let CTX: RenderContext = { t: T, target: LANGUAGE };
const bookName = (book: BookKey) => T.books[book];
const methodTitle = () => T.methodTitle(T.languageName[LANGUAGE] ?? LANGUAGE.toUpperCase());

// --- content ------------------------------------------------------------------------------------
interface Unit {
  number: number;
  title: string;
  lessons: ContentItem[];
  exercises: Exercise[];
}

function unitTitle(number: number, lessons: ContentItem[]): string {
  const designed = DESIGN.unitTitles?.[String(number)];
  if (designed) return designed;
  if (number === 0) return T.starterUnit;
  // The big unit number is printed next to the title, so "Jednostka 3." is not repeated.
  if (lessons.length === 1)
    return (lessons[0]?.title ?? "").replace(T.unitTitlePrefix, "") || T.unit(number);
  return T.unit(number);
}

function unitsOf(catalog: ContentCatalog): Unit[] {
  const lessons = catalog.content
    .filter(
      (c) =>
        c.languageId === LANGUAGE &&
        inCourse(c) &&
        c.levelId === LEVEL &&
        c.type === "lesson" &&
        shown(c.status) &&
        c.unit !== undefined,
    )
    .sort((a, b) => a.order - b.order);
  const numbers = [...new Set(lessons.map((l) => l.unit ?? 0))].sort((a, b) => a - b);
  return numbers.map((number) => {
    const own = lessons.filter((l) => l.unit === number);
    const ids = new Set(own.map((l) => l.id as string));
    const exercises = catalog.exercises
      .filter((x) => shown(x.status) && ids.has(x.lessonId))
      .sort((a, b) => (a.book?.number ?? 1000 + a.order) - (b.book?.number ?? 1000 + b.order));
    return { number, title: unitTitle(number, own), lessons: own, exercises };
  });
}

const qr = (url: string) =>
  QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M" });
const shortUrl = (unit: number, target?: string) =>
  `${SITE}/k/${COURSE}/${String(unit)}${target ? `/${target}` : ""}`;
const printedUrl = (url: string) => url.replace("https://", "");

// --- styles -------------------------------------------------------------------------------------
const BASE_STYLE = `
@page {
  size: ${inch(A4_W)} ${inch(A4_H)};
  ${BLEED ? `bleed: ${inch(BLEED)}; marks: none;` : ""}
  margin: ${inch(SAFETY + 0.15)} ${inch(SAFETY)} ${inch(SAFETY + 0.2)};
}
@page :right {
  margin-left: ${inch(SAFETY + GUTTER)};
  @top-right { content: string(unit); font: 8pt "Segoe UI", Arial, sans-serif; color: #555; }
  @bottom-right { content: counter(page); font: 9pt Georgia, serif; }
}
@page :left {
  margin-right: ${inch(SAFETY + GUTTER)};
  @top-left { content: "Verbysia · ${LEVEL_LABEL} · " string(book); font: 8pt "Segoe UI", Arial, sans-serif; color: #555; }
  @bottom-left { content: counter(page); font: 9pt Georgia, serif; }
}
@page front { @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }
@page opener { @top-left { content: none; } @top-right { content: none; } }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: Georgia, "Times New Roman", serif; font-size: 10.5pt; line-height: 1.45; color: #111; }
h1, h2, h3, h4 { font-family: "Segoe UI", Arial, sans-serif; }
.ico { vertical-align: -0.18em; flex: none; }
.section { display: flex; gap: 2.5mm; align-items: center; }
.section .ico { width: 7mm; height: 7mm; }
.phase-list { line-height: 1.9; }
.label .ico, .phase-head .ico { margin-right: 1mm; }
.book-name { string-set: book content(text); display: none; }
.front { page: front; break-after: page; }
.title-page { height: 9.6in; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.title-page .brand { letter-spacing: .35em; text-transform: uppercase; font: 700 12pt "Segoe UI", Arial, sans-serif; }
.title-page h1 { font-size: 30pt; margin: 8mm 0 4mm; }
.title-page .level { font: 800 40pt "Segoe UI", Arial, sans-serif; border: 2pt solid #111; display: inline-block; padding: 0 6mm; margin: 0 auto; }
.title-page .kind { font-size: 15pt; margin-top: 6mm; }
.imprint { height: 9.6in; display: flex; flex-direction: column; justify-content: flex-end; font-size: 8.5pt; }
.imprint p { margin: 0 0 2mm; }
.credits { margin: 8mm 0 0; font-size: 7pt; color: #666; }
.toc h2, .how h2 { font-size: 18pt; }
.toc ol { list-style: none; padding: 0; }
.toc li { display: flex; gap: 2mm; margin: 2mm 0; }
.toc li a { color: inherit; text-decoration: none; flex: 1; display: flex; }
.toc li a .dots { flex: 1; border-bottom: .75pt dotted #777; margin: 0 2mm 1.2mm; }
.toc li a::after { content: target-counter(attr(href), page); }
.unit-opener { page: opener; break-before: right; height: 9.4in; display: flex; flex-direction: column; }
.unit-opener .big { font: 800 64pt "Segoe UI", Arial, sans-serif; line-height: 1; margin: 0; }
.unit-opener h2 { font-size: 24pt; margin: 3mm 0 6mm; string-set: unit content(text); }
.unit-opener .goals { font-size: 11pt; }
.unit-opener .goals li { margin: 1.5mm 0; }
.unit-opener .qr-box { margin-top: auto; display: flex; gap: 5mm; align-items: center; border: 1pt solid #111; padding: 4mm; }
.unit-opener .qr-box svg { width: 28mm; height: 28mm; }
.lesson-title { font-size: 15pt; margin: 6mm 0 2mm; break-after: avoid; }
.lesson-desc { font-style: italic; margin: 0 0 3mm; }
.exam-sheet { break-before: right; }
.unit-head { break-before: right; border-bottom: 2pt solid #111; display: flex; justify-content: space-between; align-items: flex-end; gap: 6mm; margin-bottom: 4mm; }
.unit-head h2 { margin: 0 0 2mm; font-size: 18pt; string-set: unit content(text); }
.unit-head .num { font: 800 28pt "Segoe UI", Arial, sans-serif; margin: 0; }
.qr-small { text-align: center; font: 7pt "Segoe UI", Arial, sans-serif; width: 38mm; white-space: nowrap; }
.qr-small svg { width: 22mm; height: 22mm; }
.phase-head { font-size: 11pt; margin: 5mm 0 2mm; text-transform: uppercase; letter-spacing: .08em; border-bottom: .75pt solid #111; break-after: avoid; }
.appendix { break-before: right; }
.appendix h2 { font-size: 18pt; string-set: unit content(text); }
.glossary { columns: 2; column-gap: 8mm; font-size: 9.5pt; }
.glossary p { margin: 0 0 1mm; break-inside: avoid; }
.glossary .unit-ref { font-size: 7.5pt; color: #666; }
.key { font-size: 9pt; columns: 2; column-gap: 8mm; }
.key p { margin: 0 0 1.2mm; break-inside: avoid; }
.key h3 { column-span: all; font-size: 11pt; margin: 4mm 0 1mm; }
.transcript { font-size: 9.5pt; }
.blank-end { break-before: page; }
/* Content blocks (shared with the 6x9 edition) */
.explanation { margin: 0 0 2.5mm; text-align: justify; hyphens: auto; }
.example { border-left: 2pt solid #111; padding: .5mm 0 .5mm 3mm; margin: 0 0 2.5mm; break-inside: avoid; }
.example .es { font-family: "Segoe UI", Arial, sans-serif; font-weight: 700; margin: 0; }
.example .pl, .example .note, .pl { color: #333; font-size: 9.5pt; margin: 0; }
.dialogue { border-collapse: collapse; width: 100%; margin: 2mm 0 3mm; }
.dialogue tr, .grid tr { break-inside: avoid; }
.dialogue th { text-align: left; vertical-align: top; padding: 1.2mm 3mm 1.2mm 0; width: 26mm; font-family: "Segoe UI", Arial, sans-serif; }
.dialogue td { padding: 1.2mm 0; border-bottom: .5pt solid #999; }
.section { margin: 6mm 0 3mm; font-size: 13pt; border-bottom: .75pt solid #111; padding-bottom: 1mm; break-after: avoid; }
.section .phase { display: block; font-size: 8pt; letter-spacing: .12em; text-transform: uppercase; color: #444; }
.label { font: 700 8pt "Segoe UI", Arial, sans-serif; letter-spacing: .12em; text-transform: uppercase; margin: 0 0 1mm; }
.reading, .culture, .mission, .summary, .pitfall, .comparison { margin: 0 0 3mm; padding: 2.5mm 3mm; break-inside: avoid; }
.reading { border: .75pt solid #111; }
.culture, .summary { background: #eee; }
.pitfall { border-left: 3pt solid #111; background: #f3f3f3; }
.comparison { border: .5pt dashed #555; display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 4mm; }
.comparison p, .pitfall p, .culture p, .reading p, .summary p { margin: 0 0 1mm; }
.comparison .note { grid-column: 1 / -1; color: #333; font-size: 9.5pt; }
.grid { border-collapse: collapse; width: 100%; margin: 0 0 3mm; font-size: 9.5pt; }
.grid caption { text-align: left; font-size: 8.5pt; color: #444; }
.grid th, .grid td { border: .5pt solid #777; padding: 1mm 2mm; text-align: left; }
.grid th { background: #e6e6e6; }
.mission { border: 1.5pt solid #111; }
/* Interior is black & white: illustrations are printed in grey tones. */
.figure { margin: 3mm auto; text-align: center; break-inside: avoid; }
.figure img { max-width: 65%; max-height: 62mm; filter: grayscale(1); }
.figure figcaption { font-size: 8.5pt; color: #444; margin-top: 1mm; }
.unit-opener .opener-head { display: flex; justify-content: space-between; align-items: flex-start; }
${EXERCISE_STYLE}
${CROSSWORD_STYLE}
.vocab-cat { break-inside: avoid; margin-bottom: 4mm; }
.vocab-cat h3 { font-size: 11pt; margin: 3mm 0 1mm; }
.vocab-cols { columns: 2; column-gap: 8mm; font-size: 9.5pt; }
.vocab-cols p { margin: 0 0 .8mm; break-inside: avoid; }
`;

// --- shared front matter ------------------------------------------------------------------------
function frontMatter(book: BookKey, units: Unit[], tocExtra: { href: string; label: string }[]) {
  const name = bookName(book);
  const toc = [
    ...units.map((u) => ({
      href: `#unit-${String(u.number)}`,
      label: `${u.number === 0 ? "0" : String(u.number)}. ${u.title}`,
    })),
    ...tocExtra,
  ];
  return `<section class="front"><div class="title-page"><p class="book-name">${e(name)}</p>
  <p class="brand">Verbysia</p>
  <h1>${e(methodTitle())}</h1>
  <p class="level">${LEVEL_LABEL}</p>
  <p class="kind">${e(name)}</p>
</div></section>
<section class="front"><div class="imprint">
  <p><strong>Verbysia · ${e(methodTitle())} · ${LEVEL_LABEL} · ${e(name)}</strong></p>
  <p>${e(T.edition)}</p>
  <p>${e(T.sameCourse(printedUrl(SITE)))}</p>
  <p>${e(T.publisher)}</p>
</div></section>
<section class="front toc"><h2>${e(T.contents)}</h2><ol>${toc
    .map((t) => `<li><a href="${t.href}">${e(t.label)}<span class="dots"></span></a></li>`)
    .join("")}</ol></section>`;
}

// --- Podręcznik ---------------------------------------------------------------------------------
function thematicVocabularyHtml(catalog: ContentCatalog): string {
  return catalog.vocabularyCategories
    .filter((c) => c.languageId === LANGUAGE && shown(c.status) && inCourse(c))
    .sort((a, b) => a.order - b.order)
    .map((c) => {
      const items = catalog.vocabulary
        .filter(
          (v) => v.categoryId === c.id && shown(v.status) && (!v.levelId || v.levelId === LEVEL),
        )
        .sort((a, b) => a.order - b.order);
      if (items.length === 0) return "";
      return `<div class="vocab-cat"><h3>${e(c.title)}</h3><div class="vocab-cols">${items
        .map(
          (v) => `<p><strong lang="${LANGUAGE}">${e(v.lemma)}</strong> — ${e(v.translation)}</p>`,
        )
        .join("")}</div></div>`;
    })
    .join("");
}

async function textbookHtml(
  units: Unit[],
  glossary: string,
  grammar: string,
  thematic: string,
): Promise<string> {
  const phaseList = Object.entries(T.phases)
    .map(([phase, text]) => `${icon(PHASE_ICONS[phase as UnitSectionPhase], 4)} ${e(text)}`)
    .join("<br>");
  const how = `<section class="front how"><h2>${e(T.howTextbookTitle)}</h2>
  ${T.howTextbook("", grammar !== "")
    .map((p, i) =>
      i === 0
        ? `<p>${e(p.replace(/: \.$/, ":"))}</p><p class="phase-list">${phaseList}</p>`
        : `<p>${e(p)}</p>`,
    )
    .join("")}</section>`;
  const body = await Promise.all(
    units.map(async (unit) => {
      const goals = unit.lessons.flatMap((l) =>
        l.blocks.flatMap((b) => (b.type === "summary" ? b.canDo : [])),
      );
      const goalList = goals.length > 0 ? goals : unit.lessons.map((l) => l.description);
      const url = shortUrl(unit.number);
      const lessons = unit.lessons
        .map((lesson) => {
          const blocks = lesson.blocks
            .map((b) =>
              b.type === "section"
                ? `<div data-index="section:${String(unit.number)}/${b.phase}"></div>${renderBlock(b, CTX)}`
                : renderBlock(b, CTX),
            )
            .join("\n");
          return `<div data-index="lesson:${lesson.id}"></div>${unit.lessons.length > 1 ? `<h3 class="lesson-title">${e(lesson.title)}</h3><p class="lesson-desc">${e(lesson.description)}</p>` : ""}${blocks}`;
        })
        .join("\n");
      return `<section class="unit-opener" id="unit-${String(unit.number)}" data-index="unit:${String(unit.number)}">
  <div class="opener-head"><p class="big">${String(unit.number)}</p>${DESIGN.unitIcons?.[String(unit.number)] ? icon(DESIGN.unitIcons[String(unit.number)] ?? "", 30, 1.1) : ""}</div>
  <h2>${e(unit.title)}</h2>
  <p><strong>${e(T.goals)}</strong></p>
  <ul class="goals">${goalList.map((g) => `<li>${e(g)}</li>`).join("")}</ul>
  <div class="qr-box">${await qr(url)}<div>${icon("device-mobile", 5)} <strong>${e(T.qrUnitTitle)}</strong><br>${e(T.qrUnitText)}<br>${e(printedUrl(url))}</div></div>
</section>
<section class="unit-body">${lessons}</section>`;
    }),
  );
  return `${frontMatter("podrecznik", units, [
    // A level without grammar references or a themed word list has no such appendix.
    ...(grammar ? [{ href: "#grammar", label: T.grammarTables }] : []),
    ...(thematic ? [{ href: "#thematic", label: T.thematicVocabulary }] : []),
    { href: "#glossary", label: T.glossary(T.languageName[LANGUAGE] ?? LANGUAGE) },
  ])}${how}${body.join("\n")}
${grammar ? `<section class="appendix" id="grammar"><h2>${e(T.grammarTables)}</h2>${grammar}</section>` : ""}
${thematic ? `<section class="appendix" id="thematic"><h2>${e(T.thematicVocabulary)}</h2>${thematic}</section>` : ""}
<section class="appendix" id="glossary"><h2>${e(T.glossary(T.languageName[LANGUAGE] ?? LANGUAGE))}</h2><div class="glossary">${glossary}</div></section>`;
}

// --- Zeszyt ćwiczeń -----------------------------------------------------------------------------
/** Vocabulary words that appear in the unit's own lessons — the unit's crossword material. */
function unitCrossword(unit: Unit, catalog: ContentCatalog): Crossword | null {
  const text = JSON.stringify(unit.lessons.map((l) => l.blocks)).toLowerCase();
  const words = catalog.vocabulary
    .filter((v) => v.languageId === LANGUAGE && shown(v.status) && inCourse(v))
    .map((v) => ({ answer: v.lemma.replace(/^(el|la|los|las) /, ""), clue: v.translation }))
    .filter((w) => /^[\p{L}]+$/u.test(w.answer))
    .filter((w) =>
      new RegExp(`(^|[^\\p{L}])${w.answer.toLowerCase()}([^\\p{L}]|$)`, "u").test(text),
    );
  return buildCrossword(words, 10, KEEP_LETTERS);
}

/**
 * A level exam is a lesson whose id ends in "-exam": the workbook prints its texts and instructions
 * (not the summary, and not the listening dialogues, which stay in the transcripts) on a new page right before its questions, so the exam is self-contained.
 */
function examSheet(unit: Unit, lessonId: string): string {
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  if (!lesson?.id.endsWith("-exam")) return "";
  const blocks = lesson.blocks
    .filter((b) => b.type !== "summary" && b.type !== "dialogue")
    .map((b) => renderBlock(b, CTX))
    .join("\n");
  return `<div class="exam-sheet"><h3 class="lesson-title">${e(lesson.title)}</h3><p class="lesson-desc">${e(lesson.description)}</p>${blocks}</div>`;
}

async function workbookHtml(units: Unit[], catalog: ContentCatalog): Promise<string> {
  const crosswords = new Map(units.map((u) => [u.number, unitCrossword(u, catalog)]));
  const how = `<section class="front how"><h2>${e(T.howWorkbookTitle)}</h2>
  ${T.howWorkbook.map((p) => `<p>${e(p)}</p>`).join("")}</section>`;
  const body = await Promise.all(
    units.map(async (unit) => {
      let lastPhase: UnitSectionPhase | undefined;
      const lessonsSeen = new Set<string>();
      const exercises = unit.exercises
        .map((x) => {
          const phase = x.book?.phase;
          const head =
            phase && phase !== lastPhase
              ? `<h3 class="phase-head">${icon(PHASE_ICONS[phase], 5)} ${e(T.phases[phase])}</h3>`
              : "";
          lastPhase = phase ?? lastPhase;
          const lessonMark = lessonsSeen.has(x.lessonId)
            ? ""
            : (lessonsSeen.add(x.lessonId),
              `<div data-index="lesson:${x.lessonId}"></div>${examSheet(unit, x.lessonId)}`);
          return `${head}${lessonMark}<div data-index="exercise:${e(exerciseLabel(x))}"></div>${renderExercise(x, CTX)}`;
        })
        .join("\n");
      const url = shortUrl(unit.number);
      return `<section>
  <header class="unit-head" id="unit-${String(unit.number)}" data-index="unit:${String(unit.number)}"><div><p class="num">${String(unit.number)}</p><h2>${e(unit.title)}</h2></div>
  <div class="qr-small">${await qr(url)}<div>${e(printedUrl(url))}</div></div></header>
  ${exercises}
  ${(() => {
    const cw = crosswords.get(unit.number);
    return cw
      ? renderCrossword(cw, {
          ...T.crossword,
          hint: KEEP_LETTERS ? T.crossword.hintKeepLetters : T.crossword.hint,
        })
      : "";
  })()}
</section>`;
    }),
  );
  const key = units
    .map(
      (u) =>
        `<h3>${e(T.unit(u.number))}</h3>${u.exercises
          .map((x) => `<p><strong>${e(exerciseLabel(x))}</strong> ${e(answerKey(x, CTX))}</p>`)
          .join("")}${(() => {
          const cw = crosswords.get(u.number);
          if (!cw) return "";
          return `<p><strong>${e(T.crossword.key)}:</strong> ${cw.placed
            .sort((a, b) => a.number - b.number || Number(b.across) - Number(a.across))
            .map((p) => `${String(p.number)}${p.across ? "→" : "↓"} ${p.word}`)
            .join(", ")}</p>`;
        })()}`,
    )
    .join("");
  const transcripts = units
    .map((u) => {
      const dialogues = u.lessons.flatMap((l) => l.blocks.filter((b) => b.type === "dialogue"));
      if (dialogues.length === 0) return "";
      return `<h3>${e(T.unit(u.number))}</h3>${dialogues.map((d) => renderBlock(d, CTX)).join("")}`;
    })
    .join("");
  return `${frontMatter("zeszyt", units, [
    { href: "#key", label: T.answerKey },
    { href: "#transcripts", label: T.transcripts },
  ])}${how}${body.join("\n")}
<section class="appendix" id="key"><h2>${e(T.answerKey)}</h2><div class="key">${key}</div></section>
<section class="appendix transcript" id="transcripts"><h2>${e(T.transcripts)}</h2>${transcripts}</section>`;
}

// --- appendices ---------------------------------------------------------------------------------
/**
 * The words a level teaches in its own lessons: the "connect" phase's tables with a column in the
 * target language followed by its translation. From B1 on the catalog has no separate word list.
 */
function lessonWords(units: Unit[]): { lemma: string; translation: string; unit: number }[] {
  const target = T.languageName[LANGUAGE];
  const translated = T.languageName[INSTRUCTION];
  return units.flatMap((unit) =>
    unit.lessons.flatMap((lesson) => {
      let phase = "";
      return lesson.blocks.flatMap((block) => {
        if (block.type === "section") phase = block.phase;
        if (block.type !== "table" || phase !== "connect") return [];
        return block.columns.flatMap((column, i) =>
          column === target && block.columns[i + 1] === translated
            ? block.rows.map((row) => ({
                lemma: (row[i] ?? "").trim(),
                translation: (row[i + 1] ?? "").trim(),
                unit: unit.number,
              }))
            : [],
        );
      });
    }),
  );
}

/** Alphabetical, as a dictionary: "una multa" goes under M. */
const byHeadword = (a: { lemma: string }, b: { lemma: string }) => {
  const headword = (lemma: string) =>
    LANGUAGE === "es" ? lemma.replace(/^(?:el|la|los|las|un|una|unos|unas)[ /]+/i, "") : lemma;
  return headword(a.lemma).localeCompare(headword(b.lemma), LANGUAGE, { ignorePunctuation: true });
};

function glossaryHtml(catalog: ContentCatalog, units: Unit[]): string {
  const items = catalog.vocabulary
    .filter(
      (v) =>
        v.languageId === LANGUAGE &&
        inCourse(v) &&
        shown(v.status) &&
        (!v.levelId || v.levelId === LEVEL),
    )
    .sort(byHeadword);
  const seen = new Set<string>();
  if (items.length === 0)
    return lessonWords(units)
      .filter((w) => w.lemma && w.translation)
      .filter((w) => {
        const key = w.lemma.toLowerCase();
        return seen.has(key) ? false : (seen.add(key), true);
      })
      .sort(byHeadword)
      .map(
        (w) =>
          `<p><strong lang="${LANGUAGE}">${e(w.lemma)}</strong> — ${e(w.translation)}&nbsp;<span class="unit-ref">${String(w.unit)}</span></p>`,
      )
      .join("");
  return items
    .filter((v) => (seen.has(v.lemma) ? false : (seen.add(v.lemma), true)))
    .map((v) => `<p><strong lang="${LANGUAGE}">${e(v.lemma)}</strong> — ${e(v.translation)}</p>`)
    .join("");
}

function grammarHtml(topics: GrammarTopic[]): string {
  return topics
    .filter(
      (t) => t.languageId === LANGUAGE && shown(t.status) && t.levelId === LEVEL && inCourse(t),
    )
    .map(
      (t) =>
        `<h3>${e(t.title)}</h3><p>${e(t.description)}</p>${t.sections
          .map(
            (s) =>
              `${s.heading ? `<h4>${e(s.heading)}</h4>` : ""}${s.text ? `<p>${e(s.text)}</p>` : ""}${
                s.table
                  ? renderBlock(
                      {
                        type: "table",
                        caption: s.table.caption,
                        columns: s.table.columns,
                        rows: s.table.rows,
                      },
                      CTX,
                    )
                  : ""
              }`,
          )
          .join("")}`,
    )
    .join("");
}

// --- rendering ----------------------------------------------------------------------------------
interface Rendered {
  pages: number;
  index: Record<string, number>;
}

async function renderBook(
  browser: Browser,
  inner: string,
  htmlFile: string,
  pdfFile: string,
): Promise<Rendered> {
  const render = async (padding: boolean): Promise<Rendered> => {
    const html = `<!doctype html><html lang="${INSTRUCTION}"><head><meta charset="utf-8"><title>Verbysia</title>
<style>${BASE_STYLE}</style>
<script>window.PagedConfig = { auto: true, after: () => { window.__pagedDone = true; } };</script>
<script src="${pathToFileURL(PAGED_JS).href}"></script></head>
<body>${inner}<p class="credits">${e(T.credits)}</p>${padding ? '<div class="blank-end"></div>' : ""}</body></html>`;
    writeFileSync(htmlFile, html, "utf8");
    const page = await browser.newPage();
    await page.goto(pathToFileURL(htmlFile).href, { waitUntil: "load", timeout: 120_000 });
    await page.waitForFunction("window.__pagedDone === true", { timeout: 600_000 });
    const result = await page.evaluate(() => {
      const index: Record<string, number> = {};
      for (const el of document.querySelectorAll<HTMLElement>("[data-index]")) {
        const key = el.dataset.index;
        const pageEl = el.closest<HTMLElement>(".pagedjs_page");
        const number = Number(pageEl?.dataset.pageNumber);
        if (key && Number.isFinite(number) && !(key in index)) index[key] = number;
      }
      return { pages: document.querySelectorAll(".pagedjs_page").length, index };
    });
    await page.pdf({ path: pdfFile, preferCSSPageSize: true, printBackground: true });
    await page.close();
    return result;
  };
  const first = await render(false);
  // A printed book has two sides per sheet: pad to an even page count.
  return FORMAT === "print" && first.pages % 2 === 1 ? render(true) : first;
}

async function renderCover(browser: Browser, book: BookKey, pages: number, file: string) {
  const spine = spineWidth(pages);
  const width = 2 * A4_W + spine + 2 * BLEED;
  const height = A4_H + 2 * BLEED;
  const panel = A4_W + BLEED;
  const pad = BLEED + COVER_SAFETY + 0.2;
  const name = bookName(book);
  const other = bookName(book === "podrecznik" ? "zeszyt" : "podrecznik");
  const siteQr = await qr(`${SITE}/k/${COURSE}/1`);
  const html = `<!doctype html><html lang="${INSTRUCTION}"><head><meta charset="utf-8"><style>
@page { size: ${inch(width)} ${inch(height)}; margin: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; width: ${inch(width)}; height: ${inch(height)}; display: flex; font-family: "Segoe UI", Arial, sans-serif; overflow: hidden; }
.panel { width: ${inch(panel)}; height: 100%; box-sizing: border-box; background: ${NAVY}; color: #fff; position: relative; }
.back { padding: ${inch(pad)}; padding-right: ${inch(COVER_SAFETY + 0.3)}; }
.front { padding: ${inch(pad)}; padding-left: ${inch(COVER_SAFETY + 0.3)}; display: flex; flex-direction: column; }
.band { position: absolute; left: 0; right: 0; top: 38%; height: 1.3in; background: ${COLOUR}; }
.spine { width: ${inch(spine)}; height: 100%; background: ${COLOUR}; color: #fff; display: flex; align-items: center; justify-content: center; }
.spine span { transform: rotate(90deg); white-space: nowrap; font-weight: 700; font-size: 10pt; letter-spacing: .05em; }
.brand { color: #e8a33d; letter-spacing: .35em; text-transform: uppercase; font-weight: 700; font-size: 13pt; margin: 0; position: relative; }
.front h1 { font-family: Georgia, serif; font-size: 40pt; line-height: 1.1; margin: .6in 0 0; position: relative; }
.front .level { position: relative; margin-top: .55in; font-size: 64pt; font-weight: 800; line-height: 1; }
.front .kind { position: relative; font-size: 22pt; margin-top: .1in; }
.front .foot { margin-top: auto; font-size: 11pt; color: #cfd6e4; position: relative; }
.back h2 { font-family: Georgia, serif; color: #e8a33d; font-size: 20pt; margin: 0 0 .2in; }
.back p, .back li { font-size: 11pt; line-height: 1.5; color: #eef1f6; }
.back .qr { position: absolute; left: ${inch(pad)}; bottom: ${inch(pad)}; display: flex; gap: .2in; align-items: center; font-size: 10pt; }
.back .qr svg { width: 1.1in; height: 1.1in; background: #fff; padding: .06in; }
</style></head><body>
<div class="panel back">
  <h2>${e(book === "podrecznik" ? T.cover.textbookHeadline : T.cover.workbookHeadline)}</h2>
  <p>${e(book === "podrecznik" ? T.cover.textbookBlurb : T.cover.workbookBlurb)}</p>
  <ul><li>${e(T.cover.levelLine(LEVEL_LABEL))}</li><li>${e(T.cover.qrLine)}</li><li>${e(T.cover.pairLine(other))}</li></ul>
  <div class="qr">${siteQr}<span>${e(printedUrl(SITE))}</span></div>
</div>
<div class="spine">${spine >= 0.25 ? `<span>VERBYSIA · ${e((T.languageName[LANGUAGE] ?? LANGUAGE).toUpperCase())} ${LEVEL_LABEL} · ${e(name.toUpperCase())}</span>` : ""}</div>
<div class="panel front">
  <div class="band"></div>
  <p class="brand">Verbysia</p>
  <h1>${e(methodTitle()).replace(" ", "<br>")}</h1>
  <p class="level">${LEVEL_LABEL}</p>
  <p class="kind">${e(name)}</p>
  <p class="foot">${e(T.cover.foot)}</p>
</div></body></html>`;
  writeFileSync(file.replace(/\.pdf$/, ".html"), html, "utf8");
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
  await page.close();
  return { spine, width, height };
}

// --- main ---------------------------------------------------------------------------------------
async function main() {
  const loaded = await loadContentCatalog(path.join(repoRoot, "content"));
  if (!loaded.ok) throw new Error("Content is invalid: run pnpm content:validate");
  const grammar = await loadGrammarReference(path.join(repoRoot, "content"), loaded.catalog);
  const topics = grammar.ok ? grammar.topics : [];
  const firstLesson = loaded.catalog.content.find(
    (c) => c.languageId === LANGUAGE && c.levelId === LEVEL && c.type === "lesson" && inCourse(c),
  );
  INSTRUCTION = firstLesson?.instructionLanguage ?? "pl";
  T = bookTextFor(INSTRUCTION);
  CTX = { t: T, target: LANGUAGE };
  const units = unitsOf(loaded.catalog);
  if (units.length === 0) throw new Error(`No published units for ${COURSE}.`);

  const executablePath = BROWSERS.find((candidate) => existsSync(candidate));
  if (!executablePath) throw new Error("No Chrome/Edge found.");
  mkdirSync(OUT_DIR, { recursive: true });
  const browser = await puppeteer.launch({ executablePath, headless: true });

  const previous = existsSync(INDEX_FILE)
    ? (JSON.parse(readFileSync(INDEX_FILE, "utf8")) as Record<string, unknown>)
    : {};
  const pageIndex: Record<string, unknown> = { ...previous, course: COURSE };
  const report: Record<string, unknown> = {};
  try {
    const wanted: BookKey[] = BOOK === "all" ? ["podrecznik", "zeszyt"] : [BOOK as BookKey];
    for (const book of wanted) {
      const inner =
        book === "podrecznik"
          ? await textbookHtml(
              units,
              glossaryHtml(loaded.catalog, units),
              grammarHtml(topics),
              thematicVocabularyHtml(loaded.catalog),
            )
          : await workbookHtml(units, loaded.catalog);
      const base = `verbysia-${COURSE}-${BOOKS[book].file}-${FORMAT}`;
      const result = await renderBook(
        browser,
        inner,
        path.join(OUT_DIR, `${base}.html`),
        path.join(OUT_DIR, `${base}.pdf`),
      );
      const entry: Record<string, unknown> = { pages: result.pages };
      if (FORMAT === "print") {
        const cover = await renderCover(
          browser,
          book,
          result.pages,
          path.join(OUT_DIR, `verbysia-${COURSE}-${BOOKS[book].file}-okladka.pdf`),
        );
        entry.coverIn = `${cover.width.toFixed(3)} x ${cover.height.toFixed(3)}`;
        entry.spineIn = Number(cover.spine.toFixed(3));
      }
      report[book] = entry;
      // The web shows the printed (not the digital) page numbers.
      if (FORMAT === "print") pageIndex[book] = { pages: result.pages, index: result.index };
    }
  } finally {
    await browser.close();
  }
  if (FORMAT === "print") {
    mkdirSync(path.dirname(INDEX_FILE), { recursive: true });
    writeFileSync(INDEX_FILE, `${JSON.stringify(pageIndex, null, 2)}\n`);
  }
  console.log(
    JSON.stringify({ course: COURSE, format: FORMAT, units: units.length, ...report }, null, 2),
  );
}

await main();
