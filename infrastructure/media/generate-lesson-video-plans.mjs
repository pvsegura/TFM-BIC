#!/usr/bin/env node
// Writes a lesson video plan for every lesson of the two courses from the lesson's own dialogue
// (approved by the owner on 2026-12-21: «Sí, hazlos todos»). Regenerate, never hand-edit:
//   node infrastructure/media/generate-lesson-video-plans.mjs
// Hand-written plans listed in HAND_WRITTEN are left alone. Every spoken target-language line is a
// dialogue line of the lesson (the pipeline refuses anything else), and narration in the
// instruction language never borrows a target-language word (the voice would mispronounce it).
// Also writes each course's narrators.json (Piper voices) and plan.json (lesson list + framing).
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const HAND_WRITTEN = new Set(["es-day-1-greetings", "pl-es-day-1-greetings"]);
const LEVEL_ORDER = ["a1", "a2", "b1", "b2", "c1", "c2"];

/** Speakers heard but not seen: answering machines, loudspeakers, radio, TV presenters. */
const OFFSTAGE =
  /^(contestador|megafonía|voz|locutora|cocinera \(radio\)|presentador|głos|komunikat|poczta głosowa|spikerka|kucharka \(radio\)|prezenter|prowadzący)$/i;
const FEMALE = new Set(
  (
    "agnieszka amparo ania anna carmen cocinera dependienta dueña elena empleada entrevistadora ewa " +
    "farmacéutica frutera funcionaria kasia laura locutora lucía marta médica nuria ola pilar presidenta " +
    "profesora recepcionista sara señora sofía megafonía voz halina ekspedientka farmaceutka kasjerka " +
    "kelnerka klientka kucharka lekarka magda pani poczta przewodnicząca recepcjonistka rekruterka " +
    "spikerka sprzedawczyni urzędniczka valentina komunikat głos agente"
  ).split(" "),
);
const isFemale = (name) => {
  const first = name
    .toLowerCase()
    .split(/[\s(]+/)[0]
    .replace(/\.$/, "");
  return FEMALE.has(first) || first === "sra" || first === "doña";
};

/** Fixed looks for the recurring characters, so they look the same in every lesson. */
const FIXED_LOOK = {
  ola: "woman-e",
  kasia: "woman-e",
  marta: "woman-a",
  lucia: "woman-b",
  sofia: "woman-c",
  nuria: "woman-d",
  carmen: "woman-c",
  halina: "woman-c",
  magda: "woman-a",
  ewa: "woman-d",
  javier: "man-b",
  piotr: "man-a",
  tomek: "man-a",
  marek: "man-c",
  carlos: "man-c",
};
const ROLE_LOOK = [
  [/^(camarero|kelner|kelnerka)$/i, "barista"],
  [
    /^(dependient[ae]|frutera|vendedor|sprzedawca|sprzedawczyni|ekspedientka|kasjerka)$/i,
    "shopkeeper",
  ],
];
const FEMALE_LOOKS = ["woman-a", "woman-b", "woman-c", "woman-d", "woman-e"];
const MALE_LOOKS = ["man-a", "man-b", "man-c"];

/** Piper voice profiles per course: the characters speak the target language. */
const COURSES = {
  es: {
    dir: "es",
    prefix: "es-",
    narrator: {
      id: "ania",
      displayName: "Ania",
      voices: {
        pl: { model: "pl_PL-gosia-medium" },
        es: { model: "es_ES-sharvard-medium", speaker: 1 },
      },
    },
    female: [
      { model: "es_ES-sharvard-medium", speaker: 1, lengthScale: 1.05 },
      { model: "es_ES-sharvard-medium", speaker: 1, lengthScale: 0.95 },
      { model: "es_ES-sharvard-medium", speaker: 1, lengthScale: 1.15 },
    ],
    male: [
      { model: "es_ES-davefx-medium", lengthScale: 1.05 },
      { model: "es_ES-sharvard-medium", speaker: 0, lengthScale: 1.05 },
      { model: "es_ES-davefx-medium", lengthScale: 0.95 },
    ],
    framing: {
      selfCheck: "Powiedziałeś to? Powtórz jeszcze raz, na głos.",
      yourTurn: "Twoja kolej",
      diagramNote: "Schemat pokazuje, gdzie powstaje dźwięk.",
      roughly: "mniej więcej",
      palate: "podniebienie",
    },
    listen: "Posłuchaj rozmowy.",
    prompt: (prev, tr, name) => `${prev} mówi: „${tr}”. Co odpowiada ${name}?`,
    promptShort: (name) => `Teraz ty jesteś ${name}. Co mówisz?`,
    promptAnon: "Co mówi teraz ta osoba?",
    next: {
      heading: "Twoja kolej",
      body: "Przećwicz te zdania w zadaniach pod filmem.",
      say: "Teraz twoja kolej: przećwicz te zdania w zadaniach pod filmem.",
    },
    stop: /posłuchaj|za pierwszym|za drugim|witaj/i,
  },
  pl: {
    dir: "pl",
    prefix: "pl-es-",
    narrator: {
      id: "carmen",
      displayName: "Carmen",
      voices: {
        es: { model: "es_ES-sharvard-medium", speaker: 1 },
        pl: { model: "pl_PL-gosia-medium" },
      },
    },
    female: [
      { model: "pl_PL-gosia-medium", lengthScale: 1.1 },
      { model: "pl_PL-gosia-medium", lengthScale: 1.0 },
      { model: "pl_PL-gosia-medium", lengthScale: 1.2 },
    ],
    male: [
      { model: "pl_PL-darkman-medium", lengthScale: 1.05 },
      { model: "pl_PL-darkman-medium", lengthScale: 0.95 },
      { model: "pl_PL-darkman-medium", lengthScale: 1.15 },
    ],
    framing: {
      selfCheck: "¿Lo has dicho? Dilo otra vez, en voz alta.",
      yourTurn: "Tu turno",
      diagramNote: "El esquema muestra dónde se forma el sonido.",
      roughly: "más o menos",
      palate: "paladar",
    },
    listen: "Escucha la conversación.",
    prompt: (prev, tr, name) => `${prev} dice: «${tr}». ¿Qué contesta ${name}?`,
    promptShort: (name) => `Ahora eres ${name}. ¿Qué dices?`,
    promptAnon: "¿Qué dice ahora esta persona?",
    next: {
      heading: "Tu turno",
      body: "Practica estas frases en los ejercicios debajo del vídeo.",
      say: "Ahora te toca a ti: practica estas frases en los ejercicios debajo del vídeo.",
    },
    stop: /escucha|la primera vez|la segunda vez|bienvenid/i,
  },
};

const ENVIRONMENTS = [
  ["airport", /lotnisk|aeropuerto|samolot|vuelo/],
  ["station", /dworz|estación|pociąg|tren\b|trenes|billete|bilet|autobus|metro/],
  ["cafe", /kawiar|café|cafetería|restaur|kelner|camarer|tapas|piwo|cerveza|\bbar\b|pub\b|terraz/],
  ["shop", /sklep|tienda|mercado|targ|zakup|compra|frut|aptek|farmac|ubrani|ropa/],
  ["kitchen", /kuchni|cocina|przepis|receta|gotuj|cocinar/],
  ["school", /szkoł|escuela|uniwersyt|universidad|lekcj|\bclase|kurs|egzamin|examen/],
  [
    "office",
    /biur|oficina|firm|empresa|spotkani|reunión|rekrut|entrevista|szef|jefe|prac|trabaj|klient|cliente/,
  ],
  ["park", /\bpark|parque|spacer|paseo|plaża|playa/],
  ["home", /mieszkan|\bpiso\b|\bcasa\b|\bdom\b|domu|rodzin|familia|pokój|habitación|sąsiad|vecin/],
];

const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const slug = (s) =>
  fold(s)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/^([^a-z])/, "x$1")
    .slice(0, 40) || "x";
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const words = (s) => s.toLowerCase().split(/[^\p{L}]+/u);

/** Where the dialogue happens, read lesson by lesson; the guess below is only for lessons not listed. */
const PLACES = JSON.parse(readFileSync(new URL("./lesson-places.json", import.meta.url), "utf8"));

function environmentOf(lesson) {
  if (PLACES[lesson.id]) return PLACES[lesson.id];
  const intro = lesson.blocks.find((b) => b.type === "explanation")?.text ?? "";
  for (const text of [lesson.title, intro]) {
    const t = text.toLowerCase();
    for (const [env, re] of ENVIRONMENTS) if (re.test(t)) return env;
  }
  return "street";
}
function timeOf(lesson) {
  const t = (lesson.blocks.find((b) => b.type === "explanation")?.text ?? "").toLowerCase();
  if (/wieczor|wieczór|\bnoche\b|por la noche|de noche/.test(t)) return "evening";
  return "day";
}

function planFor(course, lesson) {
  const dialogue = lesson.blocks.filter((b) => b.type === "dialogue").flatMap((b) => b.lines);
  const speakers = [...new Set(dialogue.map((l) => l.speaker))];
  // Cast: stable looks for recurring characters, distinct looks and voices inside one lesson.
  const usedLooks = new Set();
  const usedVoices = new Set();
  const cast = speakers.map((name) => {
    const id = slug(name);
    const female = isFemale(name);
    let look = FIXED_LOOK[id] ?? ROLE_LOOK.find(([re]) => re.test(name))?.[1];
    if (!look || usedLooks.has(look)) {
      const pool = female ? FEMALE_LOOKS : MALE_LOOKS;
      const start = hash(id) % pool.length;
      look = pool.map((_, i) => pool[(start + i) % pool.length]).find((l) => !usedLooks.has(l));
      look ??= pool[start];
    }
    usedLooks.add(look);
    const profiles = female ? course.female : course.male;
    const start = hash(id) % profiles.length;
    let index = [0, 1, 2]
      .map((i) => (start + i) % profiles.length)
      .find((i) => !usedVoices.has(`${female}${i}`));
    index ??= start;
    usedVoices.add(`${female}${index}`);
    return { id, name, look, voice: `${female ? "f" : "m"}${index + 1}` };
  });
  const castOf = new Map(speakers.map((name, i) => [name, cast[i]]));
  const castNames = new Set(cast.map((c) => c.name.toLowerCase()));
  const targetWords = new Set(
    dialogue.flatMap((l) => words(l.text)).filter((w) => w.length >= 4 && !castNames.has(w)),
  );
  const clean = (text) => !words(text).some((w) => targetWords.has(w));

  // Stage: on-stage actors spread out, facing the middle.
  const onStage = cast.filter((c) => !OFFSTAGE.test(c.name));
  const slots = { 1: [640], 2: [500, 780], 3: [400, 640, 880], 4: [300, 520, 760, 980] };
  const xs = slots[Math.min(onStage.length, 4)] ?? [640];
  const stage = {
    environment: environmentOf(lesson),
    time: timeOf(lesson),
    actors: cast.map((c) => {
      const i = onStage.indexOf(c);
      if (i < 0 || i >= 4) return { id: c.id, x: 1400, facing: "left", offstage: true };
      return { id: c.id, x: xs[i], facing: xs[i] < 640 ? "right" : "left" };
    }),
    props: [],
  };

  // Intro: the lesson's own scene-setting sentences, when they carry no target-language word.
  const intro = lesson.blocks.find((b) => b.type === "explanation")?.text ?? "";
  const sentences = intro.match(/[^.!?]+[.!?]+/g) ?? [];
  let say = "";
  for (const s of sentences.map((x) => x.trim())) {
    if (course.stop.test(s) || !clean(s) || /[„"«]/.test(s)) break;
    if ((say + " " + s).trim().length > 260) break;
    say = (say + " " + s).trim();
  }
  const introLines = [{ line: { say: say || course.listen, leadIn: 0.3 } }];
  if (say) introLines.push({ line: { say: course.listen } });

  // Dialogue in scenes of at most 6 lines, every line on a card.
  const beats = dialogue.map((l, i) => ({
    line: { by: castOf.get(l.speaker).id, target: l.text, leadIn: 0.3 },
    ...(i % 3 === 0 && !OFFSTAGE.test(l.speaker)
      ? {
          actions: [
            { when: "with", do: i === 0 ? "wave" : "nod", actor: castOf.get(l.speaker).id },
          ],
        }
      : {}),
    card: true,
  }));
  const scenes = [];
  for (let i = 0; i < beats.length; i += 6) {
    scenes.push({
      kind: "situation",
      segment: i === 0 ? "situation" : "conversation",
      ...(i === 0 ? { overlayTitle: true } : {}),
      stage,
      beats: i === 0 ? [...introLines, ...beats.slice(0, 6)] : beats.slice(i, i + 6),
    });
  }

  // Two "your turn" moments: lines answered by an on-stage character, one from each half.
  const candidates = dialogue
    .map((l, i) => ({ l, i, prev: dialogue[i - 1] }))
    .filter(
      ({ l, i, prev }) =>
        i > 0 &&
        !OFFSTAGE.test(l.speaker) &&
        l.text.length >= 8 &&
        l.text.length <= 90 &&
        prev &&
        prev.speaker !== l.speaker,
    );
  const half = dialogue.length / 2;
  const picks = [
    candidates.find((c) => c.i < half) ?? candidates[0],
    [...candidates].reverse().find((c) => c.i >= half) ?? candidates.at(-1),
  ].filter((c, k, all) => c && all.findIndex((o) => o?.i === c.i) === k);
  if (picks.length === 0) {
    const any =
      dialogue.find((l) => !OFFSTAGE.test(l.speaker) && l.text.length <= 120) ?? dialogue[0];
    picks.push({ l: any, i: dialogue.indexOf(any), prev: undefined });
  }
  for (const [k, { l, prev }] of picks.entries()) {
    const name = l.speaker;
    let prompt = prev
      ? course.prompt(prev.speaker, prev.translation.replace(/[„”«»"]/g, ""), name)
      : "";
    if (!prompt || prompt.length > 200 || !clean(prompt)) prompt = course.promptShort(name);
    if (!clean(prompt)) prompt = course.promptAnon;
    scenes.push({
      kind: "retrieval",
      segment: k === 0 ? "retrieval" : "recap",
      stage,
      setup: OFFSTAGE.test(name) ? [] : [{ do: "highlight", target: castOf.get(name).id }],
      prompt,
      answer: l.text,
      answerMeaning: l.translation,
      answerBy: castOf.get(name).id,
    });
  }
  scenes.push({ kind: "next-step", segment: "recap", ...course.next });

  return {
    schemaVersion: 2,
    contentId: lesson.id,
    objective: (lesson.description ?? lesson.title).slice(0, 300),
    narrator: course.narrator.id,
    cast,
    targetVocabularyIds: [],
    scenes,
  };
}

for (const course of Object.values(COURSES)) {
  const base = path.join(root, "content/languages", course.dir);
  const lessons = [];
  for (const level of LEVEL_ORDER) {
    const dir = path.join(base, "levels", level, "content");
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir)) {
      const lesson = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
      if (lesson.type === "lesson" && lesson.id.startsWith(course.prefix))
        lessons.push({ level, lesson });
    }
  }
  lessons.sort(
    (a, b) =>
      LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) ||
      (a.lesson.order ?? 0) - (b.lesson.order ?? 0),
  );
  mkdirSync(path.join(base, "media/lessons"), { recursive: true });
  for (const { lesson } of lessons) {
    if (HAND_WRITTEN.has(lesson.id)) continue;
    const file = path.join(base, "media/lessons", `${lesson.id}.json`);
    writeFileSync(file, JSON.stringify(planFor(course, lesson), null, 2) + "\n");
  }
  const priority = { a1: 1, a2: 1, b1: 2, b2: 2, c1: 3, c2: 3 };
  writeFileSync(
    path.join(base, "media/plan.json"),
    JSON.stringify(
      {
        schemaVersion: 2,
        languageId: course.dir,
        // Only published lessons: the pipeline renders what students can see (drafts wait).
        lessons: lessons
          .filter(({ lesson }) => lesson.status === "published")
          .map(({ level, lesson }) => ({ contentId: lesson.id, priority: priority[level] })),
        vocabularyCategories: [],
        vocabulary: {},
        framing: course.framing,
      },
      null,
      2,
    ) + "\n",
  );
  // Voices: the narrator, the hand-written day-1 characters and the generated profiles.
  const existing = JSON.parse(readFileSync(path.join(base, "media/narrators.json"), "utf8"));
  const keep = existing.narrators.filter(
    (n) => !/^[fm]\d$/.test(n.id) && n.id !== course.narrator.id,
  );
  const profile = (id, voice) => ({
    id,
    displayName: id.toUpperCase(),
    tts: { provider: "piper", voices: { [course.dir]: voice } },
  });
  const narrators = [
    {
      id: course.narrator.id,
      displayName: course.narrator.displayName,
      tts: { provider: "piper", voices: course.narrator.voices },
    },
    ...keep,
    ...course.female.map((v, i) => profile(`f${i + 1}`, v)),
    ...course.male.map((v, i) => profile(`m${i + 1}`, v)),
  ];
  writeFileSync(
    path.join(base, "media/narrators.json"),
    JSON.stringify({ schemaVersion: 1, languageId: course.dir, narrators }, null, 2) + "\n",
  );
  console.log(`${course.dir}: ${lessons.length} lessons`);
}
