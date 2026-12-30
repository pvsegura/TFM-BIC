// Turns a lesson's video plan into the script of its 3D opening clip: who speaks, which lines, how
// the camera cuts and what the hands do. Pure functions, no files — see make-clips.mjs.

const LEAD = 0.7;
const GAP = 0.4;
const TAIL = 1;
const MAX_SPEECH = 13;
const ENOUGH_SPEECH = 6.5;
/** Cuts and durations fall on whole frames at both 12 and 30 frames a second. */
const GRID = 6;
const grid = (t) => Math.ceil(t * GRID - 1e-6) / GRID;

const HELLO = /^[¡\s]*(hola|hey|cześć|hej|siema|no cześć)(?!\p{L})/iu;
const ABOUT_ME =
  /(me llamo|yo soy|soy de|encantad[oa]|mam na imię|nazywam się|jestem z|miło mi|lo siento|przepraszam|gracias|dziękuję|perdon|perdona)/iu;

function hash(s) {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** The first run of lines that is short enough and has two people talking to each other. */
export function pickLines(lines) {
  for (let i = 0; i < lines.length; i += 1) {
    const run = [];
    let total = 0;
    for (let k = i; k < lines.length && run.length < 4; k += 1) {
      const l = lines[k];
      const who = new Set([...run, l].map((x) => x.by));
      if (!l.visible || who.size > 2 || total + l.dur > MAX_SPEECH) break;
      if (
        total >= ENOUGH_SPEECH &&
        who.size === new Set(run.map((x) => x.by)).size &&
        who.size === 2
      )
        break;
      run.push(l);
      total += l.dur;
    }
    if (new Set(run.map((x) => x.by)).size === 2 && total >= 2.5) return run;
  }
  return undefined;
}

/** Wide shot first, then whoever speaks in close-up; long lines get a second angle. */
export function cutShots(lines, duration) {
  const cuts = [];
  const cut = (at, cam) => {
    const last = cuts.at(-1);
    if (last && last.cam === cam) return;
    if (last && at - last.at < 1.3) return;
    cuts.push({ at: grid(at), cam });
  };
  cut(0, "W");
  lines.forEach((l, i) => {
    if (i === 0) {
      if (l.dur > 4.2) cut(l.start + 2.6, l.side);
    } else if (i === 1 || cuts.at(-1).cam !== l.side) {
      const wide = i > 1 && cuts.at(-1).cam !== "W" && l.dur < 2.4;
      cut(l.start - 0.2, wide ? "W" : l.side);
    }
    if (i > 0 && l.dur > 5.2) cut(l.start + l.dur * 0.58, "W");
  });
  return cuts
    .map((c, i) => ({ cam: c.cam, end: cuts[i + 1]?.at ?? duration }))
    .filter((s, i, all) => s.end > (all[i - 1]?.end ?? 0));
}

const LOOKS = { barista: ["barista-m", "barista-f"], shopkeeper: ["shopkeeper-m", "shopkeeper-f"] };
const SPARE = {
  m: ["man-a", "man-b", "man-c"],
  f: ["woman-a", "woman-c", "woman-e", "woman-d", "woman-b"],
};
function lookOf(member) {
  const female =
    /^f\d$/.test(member.voice) || (!/^m\d$/.test(member.voice) && /^woman/.test(member.look));
  const pair = LOOKS[member.look];
  return { look: pair ? pair[female ? 1 : 0] : member.look, sex: female ? "f" : "m" };
}

export function planClip(plan, lesson, clipOf) {
  const first = plan.scenes.find((s) => s.kind === "situation");
  if (!first) return undefined;
  const cast = new Map(plan.cast.map((c) => [c.id, c]));
  const onStage = new Map(first.stage.actors.filter((a) => a.x < 1280).map((a) => [a.id, a]));
  const meanings = new Map(
    lesson.blocks
      .filter((b) => b.type === "dialogue")
      .flatMap((b) => b.lines)
      .map((l) => [l.text, l.translation]),
  );
  const spoken = plan.scenes
    .filter((s) => s.kind === "situation")
    .flatMap((s) => s.beats)
    .filter((b) => b.line.by)
    .map((b) => {
      const clip = clipOf(cast.get(b.line.by).voice, b.line.target);
      if (!clip) throw new Error(`no voice clip for "${b.line.target}" — run "media voices" first`);
      return {
        by: b.line.by,
        text: b.line.target,
        tr: meanings.get(b.line.target) ?? "",
        dur: clip.durationSeconds,
        clip: clip.path,
        visible: onStage.has(b.line.by),
      };
    });
  const run = pickLines(spoken);
  if (!run) return undefined;
  const [left, right] = [...new Set(run.map((l) => l.by))].sort(
    (a, b) => onStage.get(a).x - onStage.get(b).x,
  );
  const looks = { L: lookOf(cast.get(left)), R: lookOf(cast.get(right)) };
  if (looks.L.look === looks.R.look)
    looks.R.look = SPARE[looks.R.sex].find((l) => l !== looks.L.look);
  let t = LEAD;
  let explained = false;
  const lines = run.map((l, i) => {
    const start = Math.round(t * 1000) / 1000;
    t += l.dur + GAP;
    let act = "none";
    if (HELLO.test(l.text)) act = "wave";
    else if (ABOUT_ME.test(l.text)) act = "chest";
    else if (l.dur > 1.7 && (!explained || i % 2 === 1)) {
      act = "explain";
      explained = true;
    }
    return {
      side: l.by === left ? "L" : "R",
      start,
      dur: l.dur,
      text: l.text,
      tr: l.tr,
      clip: l.clip,
      do: act,
      ask: /\?\s*$/.test(l.text),
    };
  });
  const duration = grid(t - GAP + TAIL);
  const shots = cutShots(lines, duration);
  const camAt = (time) => shots.find((s) => time < s.end)?.cam ?? "W";
  // In the right-hand close-up the caption would hide the gesturing hand.
  for (const l of lines)
    if (l.do === "explain" && camAt(l.start + l.dur / 2) === "R") l.do = "none";
  const captions = lines.map((l, line) => {
    const cam = camAt(l.start + l.dur / 2);
    const x = l.text.length > 34 || cam === "W" ? 640 : cam === "L" ? 880 : 400;
    return {
      line,
      side: l.side,
      name: cast.get(run[line].by).name,
      text: l.text,
      tr: l.tr,
      x,
      a: l.start - 0.12,
      b: lines[line + 1]
        ? Math.min(l.start + l.dur + 0.32, lines[line + 1].start - 0.12)
        : duration + 1,
    };
  });
  return {
    id: plan.contentId,
    level: lesson.level,
    env: first.stage.environment,
    time: first.stage.time ?? "day",
    looks: { L: looks.L.look, R: looks.R.look },
    seed: hash(plan.contentId) % 100000,
    duration,
    lines,
    shots,
    captions,
  };
}

const VOWEL = /[aeiouyąęóáéíúü]/i;
const ROUND = /[ouóúü]/i;
const RATE = 30;

/** Mouth track of one voice clip (15 kHz 16-bit mono): how open and how round, 30 times a second. */
export function soundTrack(pcm, line) {
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
  const size = 15000 / RATE;
  const rms = [];
  for (let i = 0; i < samples.length; i += size) {
    let e = 0;
    for (const s of samples.subarray(i, i + size)) e += s * s;
    rms.push(Math.sqrt(e / size));
  }
  const peak = [...rms].sort((a, b) => a - b)[Math.floor(rms.length * 0.93)] || 1;
  const loud = rms.map((v) => Math.min(1, v / peak));
  const from = Math.max(
    0,
    loud.findIndex((v) => v > 0.08),
  );
  const to = Math.max(
    from + 1,
    loud.findLastIndex((v) => v > 0.08),
  );
  // Letters are spread over the voiced frames only, so pauses inside a line stay silent.
  const voiced = [];
  for (let i = from; i <= to; i += 1) if (loud[i] > 0.07) voiced.push(i);
  const chars = [...line.text];
  const weight = chars.map((c) => (VOWEL.test(c) ? 1.5 : /\p{L}|\d/u.test(c) ? 1 : 0.15));
  const sum = weight.reduce((a, b) => a + b, 0);
  const at = [];
  let acc = 0;
  for (const w of weight) {
    at.push(voiced[Math.min(voiced.length - 1, Math.floor((acc / sum) * voiced.length))] ?? 0);
    acc += w;
  }
  const round = loud.map(() => 0);
  chars.forEach((c, i) => {
    if (ROUND.test(c))
      for (let k = -3; k <= 4; k += 1) {
        const j = at[i] + k;
        if (j >= 0 && j < round.length)
          round[j] = Math.max(round[j], 0.85 * Math.exp(-((k - 0.5) ** 2) / 5));
      }
  });
  const smooth = (z) => z.map((v, i) => (z[i - 1] ?? 0) * 0.25 + v * 0.5 + (z[i + 1] ?? 0) * 0.25);
  const open = smooth(loud.map((v) => (v < 0.1 ? 0 : 0.95 * v ** 0.75))).map(
    (v, i) => v * (1 - 0.45 * round[i]),
  );
  const r2 = (v) => Math.round(v * 100) / 100;
  const words = [];
  let pos = 0;
  for (const w of line.text.split(" ")) {
    words.push([w, r2((at[pos] ?? 0) / RATE)]);
    pos += [...w].length + 1;
  }
  return {
    rate: RATE,
    open: open.map(r2),
    round: smooth(round).map((v, i) => r2(v * Math.min(1, loud[i] * 3))),
    words,
  };
}
