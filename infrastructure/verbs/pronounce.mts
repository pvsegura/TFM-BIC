/**
 * Broad phonemic transcription of written Spanish (Castilian standard: c/z = θ, as the course's
 * audio voice), with the stressed syllable marked by ˈ — the same bracket style the course uses
 * for sounds ([graθjas]). No audio: text only.
 *
 * Spanish spelling maps almost one-to-one onto sounds, so rules suffice: graphemes → segments,
 * segments → syllables (diphthongs, hiatus, inseparable onset clusters), then the stress rules
 * (written accent, else penultimate for words ending in a vowel, n or s, else last).
 */

interface Segment {
  sound: string;
  vowel: boolean;
  /** a, e, o, or an accented vowel: always a syllable nucleus. */
  strong: boolean;
  accented: boolean;
}

const FRONT = /^[eiéí]/;

function consonant(sound: string): Segment {
  return { sound, vowel: false, strong: false, accented: false };
}

function vowel(letter: string): Segment {
  const accented = /[áéíóú]/.test(letter);
  const base = letter.normalize("NFD").replace(/[́̈]/g, "");
  const strong = accented || /[aeo]/.test(base);
  return { sound: base, vowel: true, strong, accented };
}

function segments(word: string): Segment[] {
  const w = word.toLowerCase();
  const out: Segment[] = [];
  let i = 0;
  while (i < w.length) {
    const c = w[i]!;
    const next = w[i + 1] ?? "";
    const rest = w.slice(i + 1);
    if (c === "c" && next === "h") {
      out.push(consonant("tʃ"));
      i += 2;
    } else if (c === "l" && next === "l") {
      out.push(consonant("ʝ"));
      i += 2;
    } else if (c === "r" && next === "r") {
      out.push(consonant("r"));
      i += 2;
    } else if (c === "q" && next === "u") {
      out.push(consonant("k"));
      i += 2;
    } else if (c === "g" && next === "u" && FRONT.test(w.slice(i + 2))) {
      out.push(consonant("g"));
      i += 2;
    } else if (c === "c") {
      out.push(consonant(FRONT.test(rest) ? "θ" : "k"));
      i += 1;
    } else if (c === "g") {
      out.push(consonant(FRONT.test(rest) ? "x" : "g"));
      i += 1;
    } else if (c === "j") {
      out.push(consonant("x"));
      i += 1;
    } else if (c === "z") {
      out.push(consonant("θ"));
      i += 1;
    } else if (c === "h") {
      i += 1;
    } else if (c === "ñ") {
      out.push(consonant("ɲ"));
      i += 1;
    } else if (c === "v") {
      out.push(consonant("b"));
      i += 1;
    } else if (c === "x") {
      out.push(consonant("k"), consonant("s"));
      i += 1;
    } else if (c === "y") {
      if (/^[aeiouáéíóú]/.test(rest)) out.push(consonant("ʝ"));
      else out.push({ sound: "i", vowel: true, strong: false, accented: false });
      i += 1;
    } else if (c === "r") {
      const previous = w[i - 1];
      out.push(
        consonant(i === 0 || previous === "l" || previous === "n" || previous === "s" ? "r" : "ɾ"),
      );
      i += 1;
    } else if (/[aeiouáéíóúü]/.test(c)) {
      out.push(vowel(c));
      i += 1;
    } else if (/[a-z]/.test(c)) {
      out.push(consonant(c));
      i += 1;
    } else {
      throw new Error(`Unexpected character "${c}" in "${word}".`);
    }
  }
  return out;
}

/** A vowel group that makes one syllable nucleus (with its glides). */
interface Nucleus {
  vowels: Segment[];
}

const INSEPARABLE = new Set([
  "pl",
  "pɾ",
  "bl",
  "bɾ",
  "fl",
  "fɾ",
  "kl",
  "kɾ",
  "gl",
  "gɾ",
  "tɾ",
  "dɾ",
]);

function splitVowels(run: Segment[]): Nucleus[] {
  const groups: Nucleus[] = [];
  let current: Segment[] = [];
  const hasStrong = () => current.some((s) => s.strong);
  for (const seg of run) {
    if (seg.strong) {
      if (hasStrong()) {
        groups.push({ vowels: current });
        current = [seg];
      } else current.push(seg);
    } else {
      current.push(seg);
    }
  }
  if (current.length > 0) groups.push({ vowels: current });
  return groups;
}

function renderNucleus(n: Nucleus): string {
  const nucleusIndex = n.vowels.findIndex((s) => s.strong);
  const centre = nucleusIndex >= 0 ? nucleusIndex : n.vowels.length - 1;
  return n.vowels
    .map((s, i) => {
      if (i === centre) return s.sound;
      return s.sound === "i" ? "j" : s.sound === "u" ? "w" : s.sound;
    })
    .join("");
}

function transcribeWord(word: string): string {
  const segs = segments(word);
  // Alternate consonant clusters and vowel runs.
  const clusters: string[][] = [[]];
  const nuclei: Nucleus[] = [];
  let i = 0;
  while (i < segs.length) {
    if (segs[i]!.vowel) {
      const run: Segment[] = [];
      while (i < segs.length && segs[i]!.vowel) run.push(segs[i++]!);
      for (const [k, group] of splitVowels(run).entries()) {
        if (k > 0) clusters.push([]);
        nuclei.push(group);
      }
      clusters.push([]);
    } else {
      clusters.at(-1)!.push(segs[i++]!.sound);
    }
  }
  if (nuclei.length === 0) return segs.map((s) => s.sound).join("");

  // clusters[0] = onset of the first syllable; clusters[k] sits between nuclei k-1 and k;
  // the last cluster is the coda of the last syllable.
  const onsets: string[][] = nuclei.map(() => []);
  const codas: string[][] = nuclei.map(() => []);
  onsets[0] = clusters[0]!;
  codas[nuclei.length - 1] = clusters[nuclei.length] ?? [];
  for (let k = 1; k < nuclei.length; k++) {
    const between = clusters[k]!;
    let split: number;
    if (between.length <= 1) split = 0;
    else {
      const lastTwo = between.slice(-2).join("");
      split = INSEPARABLE.has(lastTwo) ? between.length - 2 : between.length - 1;
    }
    codas[k - 1] = between.slice(0, split);
    onsets[k] = between.slice(split);
  }
  const syllables = nuclei.map(
    (n, k) => onsets[k]!.join("") + renderNucleus(n) + codas[k]!.join(""),
  );

  let stressed = nuclei.findIndex((n) => n.vowels.some((s) => s.accented));
  if (stressed < 0) {
    const last = word.toLowerCase().at(-1)!;
    stressed = /[aeiouns]/.test(last) && nuclei.length > 1 ? nuclei.length - 2 : nuclei.length - 1;
  }
  if (syllables.length === 1) return syllables[0]!;
  return syllables.map((s, k) => (k === stressed ? `ˈ${s}` : s)).join("");
}

/** "estoy aprendiendo" → "[esˈtoj apɾenˈdjendo]". */
export function pronounce(text: string): string {
  const words = text.split(/\s+/).filter((w) => w !== "");
  return `[${words.map(transcribeWord).join(" ")}]`;
}
