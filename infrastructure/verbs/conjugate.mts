/**
 * Offline conjugation engine for the verb tables in content/languages/es/verbs/.
 *
 * The app never conjugates anything (ADR-018: application code is language-agnostic, content is
 * data): this script runs on a developer machine, writes every form into the content files, and
 * the API serves them as they are. Rules are the regular -ar/-er/-ir paradigms plus the usual
 * irregularity classes (stem changes, -zco, strong preterites, irregular future stems and
 * participles, -uir, í/ú accents); anything that fits no class is written out in `over`.
 */

export const TENSES = [
  "presente",
  "perfecto",
  "indefinido",
  "imperfecto",
  "pluscuamperfecto",
  "futuro",
  "condicional",
  "subjuntivo",
  "subjuntivoImperfecto",
  "imperativo",
  "imperativoNegativo",
] as const;
export type Tense = (typeof TENSES)[number];

/** Six slots: yo, tú, él, nosotros, vosotros, ellos. `null` where the form does not exist. */
export type Six = (string | null)[];

export interface VerbSpec {
  inf: string;
  /** Translation shown next to the infinitive. */
  pl: string;
  /** Stem change in the stressed persons: e→ie, o→ue (u→ue in jugar), e→i. */
  stem?: "ie" | "ue" | "i";
  /** í/ú written on the stem in the stressed persons (envío, continúo, prohíbo). */
  accent?: boolean;
  /** Irregular first person of the present (hago, tengo); the present subjunctive follows it. */
  yo?: string;
  /** -zco verbs (conozco, traduzco). */
  zc?: boolean;
  /** Strong preterite stem (hic-, tuv-, dij-). */
  pret?: string;
  /** Irregular future/conditional stem (har-, tendr-). */
  fut?: string;
  part?: string;
  ger?: string;
  /** Irregular affirmative tú imperative (haz, pon, ven). */
  imp?: string;
  /** Whole tenses written out by hand. */
  over?: Partial<Record<Tense, Six>>;
  /** Tenses the verb does not use (soler, haber). */
  omit?: Tense[];
  /** No periphrases for this verb (haber, soler). */
  noConstructions?: boolean;
}

export interface Conjugation {
  tenses: Partial<Record<Tense, Six>>;
  gerundio: string;
  participio: string;
}

type Cls = "ar" | "er" | "ir";

const STRESSED = new Set([0, 1, 2, 5]);
const HABER_PRESENT = ["he", "has", "ha", "hemos", "habéis", "han"];
const HABER_IMPERFECT = ["había", "habías", "había", "habíamos", "habíais", "habían"];

const PRESENT: Record<Cls, string[]> = {
  ar: ["o", "as", "a", "amos", "áis", "an"],
  er: ["o", "es", "e", "emos", "éis", "en"],
  ir: ["o", "es", "e", "imos", "ís", "en"],
};
const SUBJUNCTIVE: Record<Cls, string[]> = {
  ar: ["e", "es", "e", "emos", "éis", "en"],
  er: ["a", "as", "a", "amos", "áis", "an"],
  ir: ["a", "as", "a", "amos", "áis", "an"],
};
const PRETERITE: Record<Cls, string[]> = {
  ar: ["é", "aste", "ó", "amos", "asteis", "aron"],
  er: ["í", "iste", "ió", "imos", "isteis", "ieron"],
  ir: ["í", "iste", "ió", "imos", "isteis", "ieron"],
};
const IMPERFECT: Record<Cls, string[]> = {
  ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"],
  er: ["ía", "ías", "ía", "íamos", "íais", "ían"],
  ir: ["ía", "ías", "ía", "íamos", "íais", "ían"],
};
const FUTURE = ["é", "ás", "á", "emos", "éis", "án"];
const CONDITIONAL = ["ía", "ías", "ía", "íamos", "íais", "ían"];

/** Drops acute accents only (keeps ñ and ü). */
export function plain(text: string): string {
  return text.normalize("NFD").replace(/́/g, "").normalize("NFC");
}

function classOf(inf: string): Cls {
  const ending = plain(inf).slice(-2);
  if (ending !== "ar" && ending !== "er" && ending !== "ir") {
    throw new Error(`"${inf}" is not an -ar/-er/-ir infinitive.`);
  }
  return ending;
}

function isUir(inf: string): boolean {
  const p = plain(inf);
  return p.endsWith("uir") && !/[gq]uir$/.test(p);
}

/** Joins stem and ending, keeping the spelling of the sound (busqué, cojo, sigo, leyó, leíste). */
function attach(stem: string, ending: string, cls: Cls, uir: boolean): string {
  if (ending === "") return stem;
  const first = plain(ending[0]!);
  let s = stem;
  let e = ending;
  if (cls === "ar") {
    if (first === "e") {
      if (s.endsWith("gu")) s = `${s.slice(0, -2)}gü`;
      else if (s.endsWith("c")) s = `${s.slice(0, -1)}qu`;
      else if (s.endsWith("g")) s = `${s.slice(0, -1)}gu`;
      else if (s.endsWith("z")) s = `${s.slice(0, -1)}c`;
    }
    return s + e;
  }
  if (first === "a" || first === "o") {
    if (s.endsWith("gu")) s = s.slice(0, -1);
    else if (s.endsWith("g")) s = `${s.slice(0, -1)}j`;
    else if (s.endsWith("c") && !s.endsWith("zc")) s = `${s.slice(0, -1)}z`;
  }
  if (uir && s.endsWith("u") && (first === "a" || first === "e" || first === "o")) {
    s += "y";
  } else if (/[aeiou]$/.test(s) && !/[gq]u$/.test(s) && e.startsWith("i")) {
    if (e.length > 1 && /[aeiouáéíóú]/.test(e[1]!)) e = `y${e.slice(1)}`;
    else if (/[aeo]$/.test(s)) e = `í${e.slice(1)}`;
  }
  return s + e;
}

/** Strong (stressed) or weak (-ir: sintió, durmiendo) stem change on the last matching vowel. */
function changeStem(stem: string, kind: "ie" | "ue" | "i", weak: boolean): string {
  let target: string;
  if (kind === "ue") target = stem.includes("o") ? "o" : "u";
  else target = stem.includes("e") ? "e" : "i";
  const at = stem.lastIndexOf(target);
  if (at < 0) throw new Error(`No "${target}" to change in "${stem}".`);
  let replacement: string;
  if (weak) {
    if (target === "i") return stem; // adquirir: no weak change
    replacement = kind === "ue" ? "u" : "i";
  } else {
    replacement = kind === "i" ? "i" : kind;
  }
  return stem.slice(0, at) + replacement + stem.slice(at + 1);
}

/** envi → enví, continu → continú, prohib → prohíb: the last i/u of the stem takes the accent. */
function accentStem(stem: string): string {
  const at = Math.max(stem.lastIndexOf("i"), stem.lastIndexOf("u"));
  if (at < 0) throw new Error(`No i/u to accent in "${stem}".`);
  const accented = stem[at] === "i" ? "í" : "ú";
  return stem.slice(0, at) + accented + stem.slice(at + 1);
}

function accentLastVowel(text: string): string {
  const map: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
  const last = text.at(-1)!;
  const accented = map[last];
  if (!accented) throw new Error(`Cannot accent "${text}".`);
  return text.slice(0, -1) + accented;
}

export function conjugate(v: VerbSpec): Conjugation {
  const cls = classOf(v.inf);
  const stem = v.inf.slice(0, -2);
  const uir = isUir(v.inf);
  const over = v.over ?? {};
  const weakStem = cls === "ir" && v.stem ? changeStem(stem, v.stem, true) : stem;

  const personStem = (person: number, mood: "ind" | "subj"): string => {
    if (STRESSED.has(person)) {
      let s = stem;
      if (v.stem) s = changeStem(s, v.stem, false);
      if (v.accent) s = accentStem(s);
      return s;
    }
    return mood === "subj" ? weakStem : stem;
  };

  // Presente
  let presente: Six;
  if (over.presente) presente = over.presente;
  else {
    presente = PRESENT[cls].map((e, p) => attach(personStem(p, "ind"), e, cls, uir));
    if (v.yo) presente[0] = v.yo;
    else if (v.zc) presente[0] = `${stem.slice(0, -1)}zco`;
  }

  // Presente de subjuntivo
  let subjuntivo: Six;
  if (over.subjuntivo) subjuntivo = over.subjuntivo;
  else if (v.yo || v.zc || over.presente) {
    const yo = presente[0]!;
    if (!yo.endsWith("o")) throw new Error(`${v.inf}: subjunctive needs a yo form in -o.`);
    const base = yo.slice(0, -1);
    subjuntivo = SUBJUNCTIVE[cls].map((e) => base + e);
  } else {
    subjuntivo = SUBJUNCTIVE[cls].map((e, p) => attach(personStem(p, "subj"), e, cls, uir));
  }

  // Pretérito indefinido
  let indefinido: Six;
  if (over.indefinido) indefinido = over.indefinido;
  else if (v.pret) {
    const strong = v.pret;
    const endings = ["e", "iste", "o", "imos", "isteis", strong.endsWith("j") ? "eron" : "ieron"];
    indefinido = endings.map((e) =>
      e === "o" && strong.endsWith("c") ? `${strong.slice(0, -1)}zo` : strong + e,
    );
  } else {
    indefinido = PRETERITE[cls].map((e, p) =>
      attach(p === 2 || p === 5 ? weakStem : stem, e, cls, uir),
    );
  }

  const imperfecto: Six = over.imperfecto ?? IMPERFECT[cls].map((e) => attach(stem, e, cls, uir));

  const futureStem = v.fut ?? plain(v.inf);
  const futuro: Six = over.futuro ?? FUTURE.map((e) => futureStem + e);
  const condicional: Six = over.condicional ?? CONDITIONAL.map((e) => futureStem + e);

  const participio = v.part ?? (cls === "ar" ? `${stem}ado` : attach(stem, "ido", cls, false));
  const gerundio = v.ger ?? (cls === "ar" ? `${stem}ando` : attach(weakStem, "iendo", cls, uir));

  const theyPast = indefinido[5]!;
  if (!theyPast.endsWith("ron")) throw new Error(`${v.inf}: odd preterite "${theyPast}".`);
  const sBase = theyPast.slice(0, -3);
  const subjuntivoImperfecto: Six = over.subjuntivoImperfecto ?? [
    `${sBase}ra`,
    `${sBase}ras`,
    `${sBase}ra`,
    `${accentLastVowel(sBase)}ramos`,
    `${sBase}rais`,
    `${sBase}ran`,
  ];

  const imperativo: Six = over.imperativo ?? [
    null,
    v.imp ?? presente[2]!,
    subjuntivo[2]!,
    subjuntivo[3]!,
    `${v.inf.slice(0, -1)}d`,
    subjuntivo[5]!,
  ];
  const imperativoNegativo: Six = over.imperativoNegativo ?? [
    null,
    ...subjuntivo.slice(1).map((form) => `no ${form!}`),
  ];

  const perfecto = HABER_PRESENT.map((h) => `${h} ${participio}`);
  const pluscuamperfecto = HABER_IMPERFECT.map((h) => `${h} ${participio}`);

  const all: Record<Tense, Six> = {
    presente,
    perfecto,
    indefinido,
    imperfecto,
    pluscuamperfecto,
    futuro,
    condicional,
    subjuntivo,
    subjuntivoImperfecto,
    imperativo,
    imperativoNegativo,
  };
  const tenses: Partial<Record<Tense, Six>> = {};
  for (const tense of TENSES) {
    if (!(v.omit ?? []).includes(tense)) tenses[tense] = all[tense];
  }
  return { tenses, gerundio, participio };
}
