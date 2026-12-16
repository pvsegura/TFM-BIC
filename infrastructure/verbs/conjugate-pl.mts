/**
 * Polish conjugation for the verb tables of the Polish course (taught in Spanish). Offline only:
 * the app serves the generated files and never conjugates (ADR-018).
 *
 * A verb is given by a few principal parts; everything else follows from them:
 *  - present (or simple future, for a perfective): 1st and 2nd person singular ("piszę pisze sz"),
 *    derived for the regular classes -ować (-uję), -ać (-am) and -ić / -yć / -eć (-ę, -isz);
 *  - past: 3rd person masculine, feminine and virile plural ("szedł szła szli"), plus the 1st person
 *    masculine when it is not the feminine stem + -em ("szedłem"); derived for infinitives in
 *    vowel + -ć and -ąć;
 *  - imperative (2nd person singular), derived where the rule is safe;
 *  - passive participle, derived for transitive verbs.
 * A derivation that is not safe throws, so the source list has to state the form.
 */

export type Six = (string | null)[];

export interface AspectSpec {
  /** Infinitive, without "się". */
  inf: string;
  /** "1sg 2sg", or all six forms. */
  pres?: string;
  /** "m3 f3 vir" or "m3 f3 vir m1". */
  past?: string;
  /** 2nd person singular imperative; "-" when there is none. */
  imp?: string;
  /** Passive participle (masculine singular); "-" when there is none. */
  pp?: string;
}

export interface PairSpec {
  /** Spanish translation. */
  es: string;
  impf?: AspectSpec;
  pf?: AspectSpec;
  /** Reflexive: "się" goes with every form. */
  sie?: boolean;
  /** Transitive: has a passive participle. */
  tr?: boolean;
  /** Its own compound future (być: będę, będziesz…). */
  futImpf?: string;
  noConstructions?: boolean;
  /** No "zaczynam + infinitive" (zaczynam wiedzieć is not said). */
  noStart?: boolean;
}

export const BEDE = ["będę", "będziesz", "będzie", "będziemy", "będziecie", "będą"];

const VOWELS = "aąeęioóuy";
const isVowel = (c: string | undefined) => c !== undefined && VOWELS.includes(c);

/** The stem of a -ić / -yć / -eć (2nd conjugation) infinitive: robić → rob, widzieć → widz. */
function secondStem(inf: string): string {
  if (inf.endsWith("ieć")) return inf.slice(0, -3);
  if (inf.endsWith("eć") || inf.endsWith("ić") || inf.endsWith("yć")) return inf.slice(0, -2);
  throw new Error(`${inf}: not a 2nd-conjugation infinitive.`);
}

/** robi → robię, pros → proszę, chodz → chodzę, płac → płacę, wieź → wiozę (not handled). */
function firstPersonOfSecond(stem: string, inf: string): string {
  if (!/[aąeęioóuy]/.test(stem)) throw new Error(`${inf}: give the present.`);
  const rules: [RegExp, string][] = [
    [/źdz$/, "żdżę"],
    [/śc$/, "szczę"],
    [/dz$/, "dzę"],
    [/(cz|sz|rz|ż|dż)$/, "$1ę"],
    [/s$/, "szę"],
    [/z$/, "żę"],
    [/c$/, "cę"],
    [/l$/, "lę"],
    [/([bpwmfn])$/, "$1ię"],
  ];
  for (const [re, to] of rules) if (re.test(stem)) return stem.replace(re, to);
  throw new Error(`${inf}: give the present (stem "${stem}").`);
}

function secondPersonOfSecond(stem: string): string {
  return /(cz|sz|rz|ż|dż)$/.test(stem) ? `${stem}ysz` : `${stem}isz`;
}

export function presentOf(spec: AspectSpec): string[] {
  const { inf } = spec;
  let s1: string;
  let s2: string;
  if (spec.pres) {
    const words = spec.pres.split(" ");
    if (words.length === 6) return words;
    if (words.length !== 2) throw new Error(`${inf}: pres needs 2 or 6 forms.`);
    [s1, s2] = words as [string, string];
  } else if (inf.endsWith("ywać") || inf.endsWith("iwać")) {
    throw new Error(`${inf}: -ywać / -iwać — give the present (-uję or -am).`);
  } else if (inf.endsWith("ować")) {
    const base = inf.slice(0, -4);
    s1 = `${base}uję`;
    s2 = `${base}ujesz`;
  } else if (inf.endsWith("ać")) {
    s1 = `${inf.slice(0, -1)}m`;
    s2 = `${inf.slice(0, -1)}sz`;
  } else if (/(ić|yć|eć)$/.test(inf)) {
    const stem = secondStem(inf);
    s1 = firstPersonOfSecond(stem, inf);
    s2 = secondPersonOfSecond(stem);
  } else {
    throw new Error(`${inf}: give the present.`);
  }
  if (!s2.endsWith("sz")) throw new Error(`${inf}: 2sg "${s2}" must end in -sz.`);
  const third = s2.slice(0, -2);
  let pl3: string;
  if (s1.endsWith("m")) pl3 = `${third}ją`;
  else if (s1.endsWith("ę")) pl3 = `${s1.slice(0, -1)}ą`;
  else throw new Error(`${inf}: 1sg "${s1}" must end in -m or -ę.`);
  return [s1, s2, third, `${third}my`, `${third}cie`, pl3];
}

export interface PastParts {
  m3: string;
  f3: string;
  vir: string;
  m1: string;
}

export function pastOf(spec: AspectSpec): PastParts {
  const { inf } = spec;
  if (spec.past) {
    const [m3, f3, vir, m1] = spec.past.split(" ") as [string, string, string, string?];
    if (!f3 || !vir) throw new Error(`${inf}: past needs "m3 f3 vir [m1]".`);
    return { m3, f3, vir, m1: m1 ?? `${f3.slice(0, -1)}em` };
  }
  if (inf.endsWith("eć")) {
    const base = inf.slice(0, -2);
    return { m3: `${base}ał`, f3: `${base}ała`, vir: `${base}eli`, m1: `${base}ałem` };
  }
  if (inf.endsWith("ąć")) {
    const base = inf.slice(0, -1);
    const soft = `${base.slice(0, -1)}ę`;
    return { m3: `${base}ł`, f3: `${soft}ła`, vir: `${soft}li`, m1: `${base}łem` };
  }
  if (isVowel(inf.at(-2)) && inf.endsWith("ć")) {
    const base = inf.slice(0, -1);
    return { m3: `${base}ł`, f3: `${base}ła`, vir: `${base}li`, m1: `${base}łem` };
  }
  throw new Error(`${inf}: give the past.`);
}

const SOFT_END: [RegExp, string][] = [
  [/dz$/, "dź"],
  [/s$/, "ś"],
  [/z$/, "ź"],
  [/c$/, "ć"],
  [/n$/, "ń"],
];

function soften(stem: string): string {
  if (/(cz|sz|rz)$/.test(stem)) return stem;
  for (const [re, to] of SOFT_END) if (re.test(stem)) return stem.replace(re, to);
  return stem;
}

/** The 2nd person singular imperative, where a rule gives it safely. */
export function imperativeOf(spec: AspectSpec, present: string[]): string | null {
  if (spec.imp === "-") return null;
  if (spec.imp) return spec.imp;
  const { inf } = spec;
  const [s1] = present as [string];
  if (s1.endsWith("m")) return present[5]!.slice(0, -1); // czytają → czytaj
  if (s1.endsWith("uję")) return s1.slice(0, -1); // kupuję → kupuj
  if (!spec.pres && /(ić|yć|eć)$/.test(inf)) {
    const stem = secondStem(inf);
    // An o in the last syllable may become ó (rób, pozwól): say which.
    if (/o[^aąeęioóuy]{1,2}$/.test(stem)) throw new Error(`${inf}: give the imperative (o/ó).`);
    if (/[^aąeęioóuy]{2}$/.test(stem) && !/(cz|sz|rz|dz|śc|śl|rs|rd|rt|rn|ńcz)$/.test(stem)) {
      throw new Error(`${inf}: give the imperative (cluster "${stem}").`);
    }
    return soften(stem);
  }
  throw new Error(`${inf}: give the imperative.`);
}

/** The passive participle of a transitive verb. */
export function passiveOf(spec: AspectSpec, present: string[]): string | null {
  if (spec.pp === "-") return null;
  if (spec.pp) return spec.pp;
  const { inf } = spec;
  const [s1] = present as [string];
  if (inf.endsWith("nąć")) return `${inf.slice(0, -3)}nięty`;
  if (inf.endsWith("ąć")) return `${inf.slice(0, -2)}ęty`;
  if (inf.endsWith("ać")) return `${inf.slice(0, -1)}ny`;
  if (inf.endsWith("eć") && !s1.endsWith("m")) return `${inf.slice(0, -2)}any`;
  if (/(ić|yć)$/.test(inf) && s1.endsWith("ję")) return `${inf.slice(0, -1)}ty`;
  if (/(ić|yć)$/.test(inf) && s1.endsWith("ę")) return `${s1.slice(0, -1)}ony`;
  throw new Error(`${inf}: give the passive participle.`);
}

/** Each cell: its variants (masculine / feminine / neuter…), joined with " / " when shown. */
export type Cell = string[] | null;

export interface AspectForms {
  inf: string;
  present: string[];
  past: Cell[];
  conditional: Cell[];
  imperative: Cell[];
  /** Imperfective: -ący, -ąc. Perfective: -wszy. */
  activeParticiple: string | null;
  adverbialPresent: string | null;
  adverbialAnterior: string | null;
  passive: string | null;
}

export function conjugateAspect(
  spec: AspectSpec,
  aspect: "impf" | "pf",
  transitive: boolean,
): AspectForms {
  const present = presentOf(spec);
  const { m3, f3, vir, m1 } = pastOf(spec);
  const fstem = f3.slice(0, -1);
  if (!m1.endsWith("em")) throw new Error(`${spec.inf}: 1sg past "${m1}" must end in -em.`);
  const m1stem = m1.slice(0, -2);
  const past: Cell[] = [
    [m1, `${fstem}am`],
    [`${m1stem}eś`, `${fstem}aś`],
    [m3, f3, `${fstem}o`],
    [`${vir}śmy`, `${fstem}yśmy`],
    [`${vir}ście`, `${fstem}yście`],
    [vir, `${fstem}y`],
  ];
  const conditional: Cell[] = [
    [`${m3}bym`, `${f3}bym`],
    [`${m3}byś`, `${f3}byś`],
    [`${m3}by`, `${f3}by`, `${fstem}oby`],
    [`${vir}byśmy`, `${fstem}ybyśmy`],
    [`${vir}byście`, `${fstem}ybyście`],
    [`${vir}by`, `${fstem}yby`],
  ];
  const imp = imperativeOf(spec, present);
  const imperative: Cell[] =
    imp === null
      ? [null, null, null, null, null, null]
      : [
          null,
          [imp],
          [`niech ${present[2]}`],
          [`${imp}my`],
          [`${imp}cie`],
          [`niech ${present[5]}`],
        ];
  const pl3 = present[5]!;
  const anterior = /[aąeęioóuy]ł$/.test(m3) ? `${m3.slice(0, -1)}wszy` : `${m3}szy`;
  return {
    inf: spec.inf,
    present,
    past,
    conditional,
    imperative,
    activeParticiple: aspect === "impf" ? `${pl3}cy` : null,
    adverbialPresent: aspect === "impf" ? `${pl3}c` : null,
    adverbialAnterior: aspect === "pf" ? anterior : null,
    passive: transitive ? passiveOf(spec, present) : null,
  };
}

/** Puts "się" in its place: after the verb, but before it after niech / będę / chcę… */
export function withSie(text: string): string {
  const words = text.split(" ");
  if (words.length > 1) return [words[0], "się", ...words.slice(1)].join(" ");
  return `${text} się`;
}
