/**
 * Writes the verb tables of the Polish course — every form of each aspect pair and its
 * pronunciation — into content/languages/pl/verbs/. The app only serves these files (ADR-018):
 * conjugation rules live here, offline, never in application code.
 *
 *   packages/data/node_modules/.bin/tsx infrastructure/verbs/generate-verbs-pl.mts
 *
 * Checks the engine against known forms first and refuses to write anything if one differs.
 * `--list` prints the principal parts of every verb, for review, instead of writing.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { checkPolishEngine } from "./check-engine-pl.mts";
import {
  BEDE,
  type Cell,
  conjugateAspect,
  type AspectForms,
  type PairSpec,
  withSie,
} from "./conjugate-pl.mts";
import { pronounce } from "./pronounce-pl.mts";
import { IRREGULAR, REGULAR } from "./verbs-pl.source.mts";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(REPO, "content", "languages", "pl", "verbs");

const PERSONS = ["ja", "ty", "on / ona / ono", "my", "wy", "oni / one"];

const TENSES = [
  {
    id: "presente",
    name: "Czas teraźniejszy",
    translation: "presente (imperfectivo): robię = hago, estoy haciendo",
  },
  {
    id: "pasadoImpf",
    name: "Czas przeszły niedokonany",
    translation:
      "pasado imperfectivo: acción en curso o repetida (robiłem = hacía, estuve haciendo); forma masculina / femenina",
  },
  {
    id: "pasadoPf",
    name: "Czas przeszły dokonany",
    translation:
      "pasado perfectivo: acción terminada, con resultado (zrobiłem = hice, he hecho); forma masculina / femenina",
  },
  {
    id: "futuroImpf",
    name: "Czas przyszły złożony",
    translation: "futuro imperfectivo: będę + infinitivo (będę robić = haré, estaré haciendo)",
  },
  {
    id: "futuroPf",
    name: "Czas przyszły prosty",
    translation:
      "futuro perfectivo: el verbo perfectivo con las terminaciones del presente (zrobię = lo haré, lo tendré hecho)",
  },
  {
    id: "condicionalImpf",
    name: "Tryb przypuszczający niedokonany",
    translation: "condicional imperfectivo (robiłbym = haría)",
  },
  {
    id: "condicionalPf",
    name: "Tryb przypuszczający dokonany",
    translation: "condicional perfectivo (zrobiłbym = lo haría, lo terminaría)",
  },
  {
    id: "imperativoImpf",
    name: "Tryb rozkazujący niedokonany",
    translation:
      "imperativo imperfectivo: invitación, costumbre o prohibición (rób! = ¡haz!, nie rób! = ¡no hagas!)",
  },
  {
    id: "imperativoPf",
    name: "Tryb rozkazujący dokonany",
    translation: "imperativo perfectivo: una acción concreta (zrób to! = ¡hazlo!)",
  },
] as const;

const FORMS = [
  {
    id: "participioActivo",
    name: "Imiesłów przymiotnikowy czynny",
    translation: "participio activo: que hace (robiący = que hace)",
  },
  {
    id: "gerundio",
    name: "Imiesłów przysłówkowy współczesny",
    translation: "gerundio: mientras se hace (robiąc = haciendo)",
  },
  {
    id: "participioAnterior",
    name: "Imiesłów przysłówkowy uprzedni",
    translation: "gerundio compuesto (zrobiwszy = habiendo hecho); propio de la lengua escrita",
  },
  {
    id: "participioPasivo",
    name: "Imiesłów przymiotnikowy bierny",
    translation: "participio pasivo (robiony / zrobiony = hecho)",
  },
];

/** The construction's verb: the perfective for one result, the imperfective after zaczynam. */
const CONSTRUCTIONS = [
  { id: "chce", pattern: "chcę + bezokolicznik", meaning: "quiero + infinitivo", aspect: "pf" },
  {
    id: "musze",
    pattern: "muszę + bezokolicznik",
    meaning: "tengo que + infinitivo",
    aspect: "pf",
  },
  { id: "moge", pattern: "mogę + bezokolicznik", meaning: "puedo + infinitivo", aspect: "pf" },
  {
    id: "zaczynam",
    pattern: "zaczynam + bezokolicznik niedokonany",
    meaning: "empiezo a + infinitivo (solo con el imperfectivo)",
    aspect: "impf",
  },
] as const;

checkPolishEngine();

const FOLD: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ź: "z",
  ż: "z",
};
const slug = (text: string) => text.replace(/[ąćęłńóśźż]/g, (c) => FOLD[c]!);

type Spoken = [string, string];
const spoken = (text: string): Spoken => [text, pronounce(text)];

function cellText(cell: Cell, sie: boolean): string | null {
  if (cell === null) return null;
  return cell.map((v) => (sie ? withSie(v) : v)).join(" / ");
}

function row(cells: Cell[], sie: boolean): (Spoken | null)[] {
  return cells.map((cell) => {
    const text = cellText(cell, sie);
    return text === null ? null : spoken(text);
  });
}

/** pl-robic, pl-uczyc-sie; two pairs that fold alike (ładować, lądować) add their perfective. */
const baseId = (spec: PairSpec) =>
  `pl-${slug(spec.impf?.inf ?? spec.pf!.inf)}${spec.sie ? "-sie" : ""}`;
const BASE_COUNT = new Map<string, number>();
for (const spec of [...IRREGULAR, ...REGULAR]) {
  BASE_COUNT.set(baseId(spec), (BASE_COUNT.get(baseId(spec)) ?? 0) + 1);
}
function idOf(spec: PairSpec): string {
  const base = baseId(spec);
  return BASE_COUNT.get(base)! > 1 && spec.pf ? `${base}-${slug(spec.pf.inf)}` : base;
}

function entry(spec: PairSpec) {
  const sie = spec.sie === true;
  const impf = spec.impf ? conjugateAspect(spec.impf, "impf", spec.tr === true) : null;
  const pf = spec.pf ? conjugateAspect(spec.pf, "pf", spec.tr === true) : null;
  const infs = [impf, pf].filter((a): a is AspectForms => a !== null).map((a) => a.inf);
  const withS = (text: string) => (sie ? withSie(text) : text);
  const infinitive = infs.map(withS).join(" / ");

  const tenses: Record<string, (Spoken | null)[]> = {};
  if (impf) {
    tenses.presente = row(
      impf.present.map((f) => [f]),
      sie,
    );
    tenses.pasadoImpf = row(impf.past, sie);
    const bede = spec.futImpf ? spec.futImpf.split(" ") : BEDE.map((b) => `${b} ${impf.inf}`);
    tenses.futuroImpf = row(
      bede.map((f) => [f]),
      sie,
    );
  }
  if (pf) {
    tenses.pasadoPf = row(pf.past, sie);
    tenses.futuroPf = row(
      pf.present.map((f) => [f]),
      sie,
    );
  }
  if (impf) tenses.condicionalImpf = row(impf.conditional, sie);
  if (pf) tenses.condicionalPf = row(pf.conditional, sie);
  if (impf && impf.imperative.some((c) => c !== null))
    tenses.imperativoImpf = row(impf.imperative, sie);
  if (pf && pf.imperative.some((c) => c !== null)) tenses.imperativoPf = row(pf.imperative, sie);
  // Keep the declared order.
  const ordered = Object.fromEntries(
    TENSES.flatMap((t) => (tenses[t.id] ? [[t.id, tenses[t.id]!]] : [])),
  );

  const forms: Record<string, Spoken> = {};
  const add = (id: string, text: string | null | undefined) => {
    if (text) forms[id] = spoken(withS(text));
  };
  add("participioActivo", impf?.activeParticiple);
  add("gerundio", impf?.adverbialPresent);
  add("participioAnterior", pf?.adverbialAnterior);
  const passives = [impf?.passive, pf?.passive].filter((p): p is string => !!p);
  if (passives.length > 0) forms.participioPasivo = spoken(passives.join(" / "));

  const constructions: Record<string, Spoken> = {};
  if (!spec.noConstructions) {
    for (const k of CONSTRUCTIONS) {
      if (k.id === "zaczynam" && (spec.noStart || !impf)) continue;
      const verb = k.aspect === "pf" ? (pf ?? impf)! : impf!;
      const aux = k.pattern.split(" ")[0]!;
      constructions[k.id] = spoken(withS(`${aux} ${verb.inf}`));
    }
  }

  return {
    id: idOf(spec),
    infinitive,
    translation: spec.es,
    pronunciation: pronounce(infinitive),
    forms,
    tenses: ordered,
    ...(Object.keys(constructions).length > 0 ? { constructions } : {}),
  };
}

function file(id: string, order: number, title: string, description: string, specs: PairSpec[]) {
  return {
    schemaVersion: 1,
    id,
    languageId: "pl",
    status: "published",
    order,
    instructionLanguage: "es",
    title,
    description,
    persons: PERSONS,
    tenses: TENSES.map(({ id: t, name, translation }) => ({ id: t, name, translation })),
    forms: FORMS,
    constructions: CONSTRUCTIONS.map(({ id: c, pattern, meaning }) => ({
      id: c,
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

if (process.argv.includes("--list")) {
  for (const spec of [...IRREGULAR, ...REGULAR]) {
    for (const [aspect, s] of [
      ["impf", spec.impf],
      ["pf", spec.pf],
    ] as const) {
      if (!s) continue;
      let f: AspectForms;
      try {
        f = conjugateAspect(s, aspect, spec.tr === true);
      } catch (error) {
        console.log(`ERROR ${String(error)}`);
        continue;
      }
      const imp = f.imperative[1]?.[0] ?? "-";
      console.log(
        [
          f.inf.padEnd(16),
          f.present.join(" ").padEnd(64),
          f.past[2]!.join(" "),
          f.past[5]![0],
          f.past[0]![0],
          `!${imp}`,
          f.passive ?? "",
          f.adverbialAnterior ?? "",
        ].join(" | "),
      );
    }
  }
  process.exit(0);
}

const all = [...IRREGULAR, ...REGULAR].map(entry);
const ids = new Set<string>();
for (const verb of all) {
  if (ids.has(verb.id)) throw new Error(`"${verb.id}" is listed twice.`);
  ids.add(verb.id);
}
console.log(`irregular: ${IRREGULAR.length}, regular: ${REGULAR.length}`);
if (IRREGULAR.length !== 100) throw new Error(`Expected 100 irregular pairs.`);
if (REGULAR.length !== 300) throw new Error(`Expected 300 regular pairs.`);

mkdirSync(OUT, { recursive: true });
const outputs = [
  file(
    "pl-verbs-irregular",
    10,
    "Verbos irregulares",
    "Los 100 verbos irregulares más útiles, en parejas de aspecto (imperfectivo / perfectivo): conjugación completa, pronunciación y construcciones.",
    IRREGULAR,
  ),
  file(
    "pl-verbs-regular",
    20,
    "Verbos regulares",
    "300 verbos regulares (-am, -uję, -ę / -isz) en parejas de aspecto: conjugación completa, pronunciación y construcciones con chcę, muszę, mogę y zaczynam.",
    REGULAR,
  ),
];
for (const output of outputs) {
  const text = serialise(output);
  writeFileSync(path.join(OUT, `${output.id}.json`), text);
  console.log(
    `${output.id}.json: ${output.verbs.length} verbs, ${(text.length / 1024).toFixed(0)} KiB`,
  );
}
