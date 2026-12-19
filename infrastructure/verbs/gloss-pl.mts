/**
 * Polish glosses for the Spanish verb tables: every Spanish form ("yo hago") gets its Polish
 * equivalent ("ja robię"). The Polish verb is the first Polish infinitive of the verb's
 * translation ("robić" for hacer). Offline only: the app serves the generated text (ADR-018).
 *
 * Polish forms come from the Polish engine (conjugate-pl.mts). Where that engine cannot derive a
 * form safely, the hand-checked data in gloss-overrides-pl.mts is used — deliberately, so difficult
 * verbs are reviewed by hand instead of guessed.
 */
import { GLOSS_OVERRIDES } from "./gloss-overrides-pl.mts";
import {
  type AspectSpec,
  BEDE,
  conjugateAspect,
  imperativeOf,
  pastOf,
  presentOf,
  withSie,
} from "./conjugate-pl.mts";

/** The Polish pronouns, in the order of every six-form row (as PERSONS in the Spanish tables). */
export const POLISH_PERSONS = ["ja", "ty", "on / ona / ono", "my", "wy", "oni / one"] as const;

const ZEBY = ["żebym", "żebyś", "żeby", "żebyśmy", "żebyście", "żeby"] as const;
const GDYBY = ["gdybym", "gdybyś", "gdyby", "gdybyśmy", "gdybyście", "gdyby"] as const;

/** Hand-checked Polish data for one Spanish verb (see gloss-overrides-pl.mts). */
export type PolishOverride = Partial<AspectSpec>;

export interface PolishGloss {
  /** Polish infinitive used for the gloss, without "się". */
  infinitive: string;
  /** Polish equivalent of each Spanish tense: six slots, null where the Spanish form is null. */
  tenses: Record<string, (string | null)[]>;
  gerundio: string;
  participio: string | null;
}

const SIE = /\s+się$/;

/**
 * Primary Polish infinitive of a translation: "mówić, powiedzieć" → "mówić"; "być (kim)" → "być";
 * "uczyć się (czegoś)" → "uczyć się".
 */
export function primaryPolish(translation: string): string {
  return translation
    .normalize("NFC")
    .replace(/\([^)]*\)/g, "")
    .split(/[,;]/)[0]!
    .trim();
}

/**
 * Present of the -ywać / -iwać verbs (pokazywać → pokazuję), which the engine does not derive:
 * the -yw- / -iw- before -ać is -uj- in every form.
 */
function presentOfYwac(inf: string): string | null {
  // odkrywać, przykrywać, zdobywać, nabywać… keep -am; the rest take -uję.
  if (/(kryw|dobyw|nabyw)ać$/.test(inf)) {
    const stem = inf.slice(0, -1);
    return `${stem}m ${stem}sz`;
  }
  if (!/[yi]wać$/.test(inf)) return null;
  const base = `${inf.slice(0, -4)}uj`;
  return `${base}ę ${base}esz`;
}

/** dawać → daję, sprzedawać → sprzedaję, zostawać → zostaję (-awać verbs take -aję). */
function presentOfAwac(inf: string): string | null {
  if (!/awać$/.test(inf)) return null;
  const stem = inf.slice(0, -4);
  return `${stem}aję ${stem}ajesz`;
}

/** Puts "się" where Polish wants it: "ja się zgadzam", "nie zgódź się". */
function reflexiveText(text: string): string {
  if (text.startsWith("nie ")) return `${text} się`;
  return withSie(text);
}

/** Subjunctive-type forms: żebym / gdybym + the past stem ("robił / robiła", "robili"). */
function subjunctive(prefixes: readonly string[], m3: string, f3: string, vir: string): string[] {
  return prefixes.map((p, i) => (i < 3 ? `${p} ${m3} / ${f3}` : `${p} ${vir}`));
}

/** The gloss of a Spanish verb from its Polish translation and its hand-checked overrides. */
export function glossOf(translation: string, override: PolishOverride = {}): PolishGloss {
  const source = override.inf ?? primaryPolish(translation);
  const reflexive = SIE.test(source);
  const infinitive = source.replace(SIE, "");
  const derived = presentOfYwac(infinitive) ?? presentOfAwac(infinitive);
  const awac = presentOfAwac(infinitive);
  const spec: AspectSpec = {
    ...(derived ? { pres: derived } : {}),
    // dawać → dawaj: the engine cannot derive -aję imperatives.
    ...(awac ? { imp: `${infinitive.slice(0, -1)}j` } : {}),
    ...override,
    inf: infinitive,
  };
  const sie = (text: string) => (reflexive ? reflexiveText(text) : text);
  const present = presentOf(spec);
  const forms = conjugateAspect(spec, "impf", false);
  const { m3, f3, vir } = pastOf(spec);
  const imp = imperativeOf(spec, present);
  const pronouns = POLISH_PERSONS;
  const none = [null, null, null, null, null, null] as (string | null)[];
  const base = spec.inf;

  const past = (forms.past as string[][]).map((variants, i) =>
    sie(`${pronouns[i]} ${variants.join(" / ")}`),
  );
  const conditional = (forms.conditional as string[][]).map((variants, i) =>
    sie(`${pronouns[i]} ${variants.join(" / ")}`),
  );
  const imperative = (text: string | null) => (text === null ? null : sie(text));

  const tenses: Record<string, (string | null)[]> = {
    presente: present.map((text, i) => sie(`${pronouns[i]} ${text}`)),
    indefinido: past,
    imperfecto: past,
    perfecto: past,
    pluscuamperfecto: past,
    futuro: BEDE.map((b) => sie(`${b} ${base}`)),
    condicional: conditional,
    subjuntivo: subjunctive(ZEBY, m3, f3, vir).map(sie),
    subjuntivoImperfecto: subjunctive(GDYBY, m3, f3, vir).map(sie),
    imperativo:
      imp === null
        ? none
        : [
            null,
            imperative(imp),
            imperative(`niech ${present[2]}`),
            imperative(`${imp}my`),
            imperative(`${imp}cie`),
            imperative(`niech ${present[5]}`),
          ],
    imperativoNegativo:
      imp === null
        ? none
        : [
            null,
            imperative(`nie ${imp}`),
            imperative(`niech nie ${present[2]}`),
            imperative(`nie ${imp}my`),
            imperative(`nie ${imp}cie`),
            imperative(`niech nie ${present[5]}`),
          ],
  };

  // The passive participle is only right for transitive verbs, which the source does not mark yet:
  // the Polish form is written by hand in the overrides (pp), otherwise the row shows no gloss.
  const passive = override.pp ?? null;
  return {
    infinitive,
    tenses,
    gerundio: sie(forms.adverbialPresent ?? ""),
    participio: passive === null ? null : sie(passive),
  };
}

/** The gloss of one Spanish verb, with its hand-checked overrides; null when it is skipped. */
export function glossForVerb(spanishInf: string, translation: string): PolishGloss | null {
  const override: PolishOverride & { skip?: boolean } = GLOSS_OVERRIDES[spanishInf] ?? {};
  if (override.skip) return null;
  return glossOf(translation, override);
}
