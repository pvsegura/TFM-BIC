/**
 * Broad phonemic transcription of written Polish (standard pronunciation), with the stressed
 * syllable marked by ˈ — the bracket style of the Spanish tables ([ˈrɔbʲit͡ɕ] is written
 * [ˈrɔbit͡ɕ] here: palatalised labials before i are not marked). No audio: text only.
 *
 * Spelling → segments (digraphs, soft consonants, i as softness mark or glide), nasal vowels by
 * the next sound, voicing assimilation inside the word and final devoicing, then stress: the
 * penultimate syllable, except in the past and conditional forms, where it stays on the syllable
 * before the -ł- / -l- suffix (robiliśmy [rɔˈbiliɕmɨ], zrobiłabym [zrɔˈbiwabɨm]).
 */

interface Seg {
  s: string;
  v: boolean;
}

const VOWEL_SOUND: Record<string, string> = {
  a: "a",
  e: "ɛ",
  i: "i",
  o: "ɔ",
  ó: "u",
  u: "u",
  y: "ɨ",
  ą: "ą",
  ę: "ę",
};

const SOFT_BEFORE_I: Record<string, string> = {
  dz: "d͡ʑ",
  c: "t͡ɕ",
  s: "ɕ",
  z: "ʑ",
  n: "ɲ",
};

const SIMPLE: Record<string, string> = {
  b: "b",
  c: "t͡s",
  ć: "t͡ɕ",
  d: "d",
  f: "f",
  g: "ɡ",
  h: "x",
  j: "j",
  k: "k",
  l: "l",
  ł: "w",
  m: "m",
  n: "n",
  ń: "ɲ",
  p: "p",
  r: "r",
  s: "s",
  ś: "ɕ",
  t: "t",
  w: "v",
  z: "z",
  ź: "ʑ",
  ż: "ʐ",
};

const isLetterVowel = (c: string | undefined) => c !== undefined && "aąeęioóuy".includes(c);

/** Prefixes ending in d before z: od-zyskać is [ɔdˈzɨskat͡ɕ], not [ɔˈd͡zɨskat͡ɕ]. */
const D_PREFIX = /^od(?=zy|zw)/;

function segments(word: string): Seg[] {
  const w = word.toLowerCase();
  const out: Seg[] = [];
  const prefix = D_PREFIX.exec(w)?.[0].length ?? -1;
  let i = 0;
  while (i < w.length) {
    const c = w[i]!;
    const two = w.slice(i, i + 2);
    const three = w.slice(i, i + 3);
    if (isLetterVowel(c)) {
      out.push({ s: VOWEL_SOUND[c]!, v: true });
      i++;
      continue;
    }
    // Soft consonants spelt with i: ci, si, zi, ni, dzi.
    const softKey = three === "dzi" && i + 1 !== prefix ? "dz" : SOFT_BEFORE_I[c] ? c : null;
    if (softKey && w[i + softKey.length] === "i") {
      const after = w[i + softKey.length + 1];
      out.push({ s: SOFT_BEFORE_I[softKey]!, v: false });
      i += softKey.length + (isLetterVowel(after) ? 1 : 0);
      continue;
    }
    if (two === "ch") out.push({ s: "x", v: false });
    else if (two === "cz") out.push({ s: "t͡ʂ", v: false });
    else if (two === "sz") out.push({ s: "ʂ", v: false });
    else if (two === "rz") out.push({ s: "ʐ", v: false });
    else if (two === "dż") out.push({ s: "d͡ʐ", v: false });
    else if (two === "dź") out.push({ s: "d͡ʑ", v: false });
    else if (two === "dz" && i + 1 !== prefix) out.push({ s: "d͡z", v: false });
    else {
      const sound = SIMPLE[c];
      if (sound === undefined) throw new Error(`Cannot transcribe "${c}" in "${word}".`);
      out.push({ s: sound, v: false });
      // i between a consonant and a vowel is a glide: biorę [ˈbjɔrɛ].
      if (w[i + 1] === "i" && isLetterVowel(w[i + 2])) {
        out.push({ s: "j", v: false });
        i += 2;
        continue;
      }
      i++;
      continue;
    }
    i += 2;
  }
  return out;
}

const VOICED_TO_VOICELESS: Record<string, string> = {
  b: "p",
  d: "t",
  ɡ: "k",
  v: "f",
  z: "s",
  ʐ: "ʂ",
  ʑ: "ɕ",
  d͡z: "t͡s",
  d͡ʐ: "t͡ʂ",
  d͡ʑ: "t͡ɕ",
};
const VOICELESS_TO_VOICED = Object.fromEntries(
  Object.entries(VOICED_TO_VOICELESS).map(([a, b]) => [b, a]),
);
const isObstruent = (s: string) =>
  s in VOICED_TO_VOICELESS || s in VOICELESS_TO_VOICED || s === "x";
const isVoiceless = (s: string) => s in VOICELESS_TO_VOICED || s === "x";

function assimilate(segs: Seg[]): void {
  // w and rz after a voiceless consonant lose their voice: twój [tfuj], przy [pʂɨ].
  for (let k = 1; k < segs.length; k++) {
    const cur = segs[k]!;
    if ((cur.s === "v" || cur.s === "ʐ") && isVoiceless(segs[k - 1]!.s)) {
      cur.s = VOICED_TO_VOICELESS[cur.s]!;
    }
  }
  // Right to left: a cluster takes the voicing of its last obstruent; the word end is voiceless.
  let next: "voiced" | "voiceless" | null = "voiceless";
  for (let k = segs.length - 1; k >= 0; k--) {
    const seg = segs[k]!;
    if (seg.v || !isObstruent(seg.s)) {
      next = null;
      continue;
    }
    if (next === "voiceless" && seg.s in VOICED_TO_VOICELESS) seg.s = VOICED_TO_VOICELESS[seg.s]!;
    else if (next === "voiced" && seg.s in VOICELESS_TO_VOICED) seg.s = VOICELESS_TO_VOICED[seg.s]!;
    // v (w) and ʐ (rz) do not pass their voicing on: swój [sfuj], but wszystko [ˈfʂɨstkɔ].
    if (seg.s === "v" || seg.s === "ʐ") next = next === "voiceless" ? "voiceless" : null;
    else next = isVoiceless(seg.s) ? "voiceless" : "voiced";
  }
}

const NASAL_BEFORE: [RegExp, string][] = [
  [/^[pb]/, "m"],
  [/^(t|d|t͡s|d͡z|t͡ʂ|d͡ʐ)$/, "n"],
  [/^(t͡ɕ|d͡ʑ)$/, "ɲ"],
  [/^[kɡ]$/, "ŋ"],
];

function nasals(segs: Seg[]): Seg[] {
  const out: Seg[] = [];
  for (let k = 0; k < segs.length; k++) {
    const seg = segs[k]!;
    if (seg.s !== "ą" && seg.s !== "ę") {
      out.push(seg);
      continue;
    }
    const oral = seg.s === "ą" ? "ɔ" : "ɛ";
    const next = segs[k + 1];
    if (next === undefined) {
      out.push({ s: seg.s === "ę" ? "ɛ" : "ɔ̃", v: true });
      continue;
    }
    if (next.s === "l" || next.s === "w") {
      out.push({ s: oral, v: true });
      continue;
    }
    const nasal = NASAL_BEFORE.find(([re]) => re.test(next.s))?.[1];
    if (nasal) {
      out.push({ s: oral, v: true }, { s: nasal, v: false });
      continue;
    }
    out.push({ s: `${oral}̃`, v: true });
  }
  return out;
}

/** Past and conditional endings that leave the stress where it was: -liśmy, -łabym… */
const SUFFIX_STRESS = /[łl][aoyi]?(śmy|ście|bym|byś|by|byśmy|byście)$/;

/** A consonant followed by r, l, w (ł) or j starts the syllable together with it: ro-ˈbjɔ-nɨ, za-ˈpwa-t͡ɕit͡ɕ. */
const SECOND_OF_ONSET = new Set(["r", "l", "w", "j"]);

function transcribeWord(word: string): string {
  const segs = segments(word);
  assimilate(segs);
  const all = nasals(segs);
  const nuclei = all.flatMap((seg, k) => (seg.v ? [k] : []));
  if (nuclei.length === 0) return all.map((seg) => seg.s).join("");
  if (nuclei.length === 1) return all.map((seg) => seg.s).join("");

  let stressed = nuclei.length - 2;
  const suffix = SUFFIX_STRESS.exec(word.toLowerCase());
  if (suffix) {
    // The syllable before the ł / l of the suffix: count the vowel letters before it.
    const before = word.slice(0, suffix.index).toLowerCase();
    const vowelsBefore = [...before].filter((c) => isLetterVowel(c)).length;
    // An i that only softens (ci, si, zi, ni, dzi + vowel) or glides is not a vowel.
    const silentI = (before.match(/(?:dz|[csznbpmwfkglrh])i(?=[aąeęoóuy])/g) ?? []).length;
    stressed = Math.max(0, vowelsBefore - silentI - 1);
  }

  // The stressed syllable starts at its onset: one consonant, or an inseparable pair.
  const v = nuclei[stressed]!;
  let start = v;
  const prev = nuclei[stressed - 1] ?? -1;
  if (v - 1 > prev && !all[v - 1]!.v) {
    start = v - 1;
    const first = all[v - 2];
    if (
      v - 2 > prev &&
      first &&
      !first.v &&
      SECOND_OF_ONSET.has(all[v - 1]!.s) &&
      !SECOND_OF_ONSET.has(first.s)
    ) {
      start = v - 2;
    }
  }
  if (stressed === 0) start = 0;
  return all.map((seg, k) => (k === start ? `ˈ${seg.s}` : seg.s)).join("");
}

/** "będę robić" → "[ˈbɛndɛ ˈrɔbit͡ɕ]"; variants keep their slash: "[… / …]". */
export function pronounce(text: string): string {
  const parts = text.split(" / ").map((part) =>
    part
      .split(/\s+/)
      .filter((w) => w !== "")
      .map(transcribeWord)
      .join(" "),
  );
  return `[${parts.join(" / ")}]`;
}
