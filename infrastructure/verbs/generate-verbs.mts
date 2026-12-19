/**
 * Writes the verb tables of the Spanish course — every conjugated form and its pronunciation —
 * into content/languages/es/verbs/. The app only serves these files (ADR-018): conjugation rules
 * live here, offline, never in application code.
 *
 *   packages/data/node_modules/.bin/tsx infrastructure/verbs/generate-verbs.mts
 *
 * Checks the engine against known forms first and refuses to write anything if one differs.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { checkEngine } from "./check-engine.mts";
import { glossForVerb } from "./gloss-pl.mts";
import { conjugate, TENSES, type VerbSpec } from "./conjugate.mts";
import { pronounce } from "./pronounce.mts";
import {
  CONSTRUCTIONS,
  FORM_LABELS,
  IRREGULAR,
  PERSONS,
  REGULAR,
  TENSE_LABELS,
} from "./verbs-es.source.mts";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(REPO, "content", "languages", "es", "verbs");

const ALL = [...IRREGULAR, ...REGULAR];
checkEngine(ALL);

const seen = new Set<string>();
for (const spec of ALL) {
  if (seen.has(spec.inf)) throw new Error(`"${spec.inf}" is listed twice.`);
  seen.add(spec.inf);
}
if (IRREGULAR.length !== 100)
  throw new Error(`Expected 100 irregular verbs, got ${IRREGULAR.length}.`);
if (REGULAR.length !== 300) throw new Error(`Expected 300 regular verbs, got ${REGULAR.length}.`);

const byInf = new Map(ALL.map((s) => [s.inf, s]));
function yoOf(inf: string): string {
  const spec = byInf.get(inf);
  if (!spec) throw new Error(`Auxiliary "${inf}" is not in the verb lists.`);
  return conjugate(spec).tenses.presente![0]!;
}

const pair = (text: string): [string, string] => [text, pronounce(text)];

function slug(inf: string): string {
  return `es-${inf.normalize("NFD").replace(/[̀-ͯ]/g, "")}`;
}

/** Polish equivalent of each Spanish form, when the verb has one (see gloss-pl.mts). */
function glossOfEntry(spec: VerbSpec) {
  const gloss = glossForVerb(spec.inf, spec.pl);
  if (!gloss) return null;
  const tenses: Record<string, (string | null)[]> = {};
  for (const tense of TENSES) {
    if (gloss.tenses[tense]) tenses[tense] = gloss.tenses[tense]!;
  }
  const forms: Record<string, string> = { gerundio: gloss.gerundio };
  if (gloss.participio) forms.participio = gloss.participio;
  return { tenses, forms };
}

function entry(spec: VerbSpec) {
  const c = conjugate(spec);
  const glosses = glossOfEntry(spec);
  const tenses: Record<string, ([string, string] | null)[]> = {};
  for (const tense of TENSES) {
    const forms = c.tenses[tense];
    if (forms) tenses[tense] = forms.map((f) => (f === null ? null : pair(f)));
  }
  const constructions: Record<string, [string, string]> = {};
  if (!spec.noConstructions) {
    for (const k of CONSTRUCTIONS) {
      const aux = /^\{(\w+)\}/.exec(k.template)?.[1];
      if (k.notSelf && aux === spec.inf) continue;
      const text = k.template
        .replace("{inf}", spec.inf)
        .replace("{ger}", c.gerundio)
        .replace(/\{(\w+)\}/, (_, name: string) => yoOf(name));
      constructions[k.id] = pair(text);
    }
  }
  return {
    id: slug(spec.inf),
    infinitive: spec.inf,
    translation: spec.pl,
    pronunciation: pronounce(spec.inf),
    forms: { gerundio: pair(c.gerundio), participio: pair(c.participio) },
    tenses,
    ...(Object.keys(constructions).length > 0 ? { constructions } : {}),
    ...(glosses ? { glosses } : {}),
  };
}

function file(id: string, order: number, title: string, description: string, specs: VerbSpec[]) {
  return {
    schemaVersion: 1,
    id,
    languageId: "es",
    status: "published",
    order,
    instructionLanguage: "pl",
    title,
    description,
    persons: PERSONS,
    tenses: TENSES.map((t) => ({
      id: t,
      name: TENSE_LABELS[t][0],
      translation: TENSE_LABELS[t][1],
    })),
    forms: Object.entries(FORM_LABELS).map(([formId, [name, translation]]) => ({
      id: formId,
      name,
      translation,
    })),
    constructions: CONSTRUCTIONS.map(({ id: cId, pattern, meaning }) => ({
      id: cId,
      pattern,
      meaning,
    })),
    verbs: specs.map(entry),
  };
}

/** Pretty JSON, but every [text, pronunciation] pair on one line, so the files stay readable. */
function serialise(data: unknown): string {
  return `${JSON.stringify(data, null, 2).replace(
    /\[\s*("(?:[^"\\]|\\.)*"),\s*("(?:[^"\\]|\\.)*")\s*\]/g,
    "[$1, $2]",
  )}\n`;
}

mkdirSync(OUT, { recursive: true });
const outputs = [
  file(
    "es-verbs-irregular",
    10,
    "Czasowniki nieregularne",
    "100 najważniejszych czasowników nieregularnych: pełna odmiana, wymowa i konstrukcje.",
    IRREGULAR,
  ),
  file(
    "es-verbs-regular",
    20,
    "Czasowniki regularne",
    "300 czasowników regularnych na -ar, -er, -ir: pełna odmiana, wymowa i konstrukcje.",
    REGULAR,
  ),
];
for (const output of outputs) {
  writeFileSync(path.join(OUT, `${output.id}.json`), serialise(output));
  console.log(`${output.id}.json: ${output.verbs.length} verbs`);
}
