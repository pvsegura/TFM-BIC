// Spanish for Polish speakers — B1 unit 7B (Me preguntó si…: reported speech in the past, tense shift, time words) exercises.
//   node infrastructure/content-authoring/b1-unit-7b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u7-date.webp arrives (a missing image fails content:validate and every deploy).
// Past reported requests (que + imperfect subjunctive) are B2: here they are quoted directly.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(7, "es-b1-unit-7-conversation", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u7b-listen-food",
  "perceive",
  "Dialog: o co najpierw zapytał Diego?",
  "Me preguntó si me gustaba la comida india.",
  ["Czy Ola lubi kuchnię indyjską.", "Gdzie Ola pracuje.", "Czy Ola ma chłopaka."],
);
b.mc(
  "es-b1-u7b-listen-job",
  "perceive",
  "Dialog: co Diego opowiedział o swojej pracy?",
  "Me contó que trabajaba en un banco, pero que estaba harto y que quería ser cocinero.",
  [
    "Że pracuje w banku, ale chce zostać kucharzem.",
    "Że jest kucharzem w indyjskiej restauracji.",
    "Że szuka pracy w banku.",
  ],
);
b.tf(
  "es-b1-u7b-listen-krakow",
  "perceive",
  "Dialog: Diego nigdy nie był w Polsce.",
  "Me dijo que había estado en Cracovia una vez.",
  false,
);
b.mc(
  "es-b1-u7b-listen-promise",
  "perceive",
  "Dialog: co Diego obiecał na koniec wieczoru?",
  "Me dijo que me llamaría al día siguiente.",
  ["Że zadzwoni następnego dnia.", "Że przyjdzie po nią rano.", "Że napisze wieczorem."],
);
b.mc("es-b1-u7b-listen-cousin", "perceive", "Dialog: kim jest Diego dla Javiera?", "Es mi primo.", [
  "Jego kuzynem.",
  "Jego szefem.",
  "Jego sąsiadem.",
]);
b.mc(
  "es-b1-u7b-listen-advice",
  "perceive",
  "Dialog: co Javier poradził Diegowi?",
  "Le dije: «¡Llámala ya, hombre!».",
  ["Żeby zadzwonił od razu.", "Żeby poczekał jeden dzień.", "Żeby napisał SMS-a."],
);
// CONECTAR
b.match(
  "es-b1-u7b-match-verbs",
  "connect",
  "Połącz czasowniki z tłumaczeniem.",
  "Czasowniki do opowiadania rozmowy.",
  [
    ["me contó que", "opowiedział mi, że"],
    ["le contesté que", "odpowiedziałam mu, że"],
    ["me explicó que", "wyjaśnił mi, że"],
    ["me prometió que", "obiecał mi, że"],
  ],
);
b.match(
  "es-b1-u7b-match-dates",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Spotkania i randki.",
  [
    ["quedar con alguien", "umówić się z kimś"],
    ["estar harto de", "mieć dość"],
    ["pagar a medias", "płacić po połowie"],
    ["invitar", "postawić, zapłacić za kogoś"],
  ],
);
b.mc(
  "es-b1-u7b-cita",
  "connect",
  "W którym zdaniu cita NIE oznacza randki?",
  "Cita to każde umówione spotkanie.",
  [
    "Tengo cita con el dentista a las cinco.",
    "Mi primera cita con Diego fue en un restaurante indio.",
    "¿Qué tal tu cita de ayer? ¿Te gustó?",
  ],
);
b.mc(
  "es-b1-u7b-invito",
  "connect",
  "Kelner przynosi rachunek. Chcesz zapłacić za wszystkich. Co mówisz?",
  "Invitar w barze = stawiać.",
  ["Hoy invito yo.", "Hoy pago a medias.", "Hoy me invitas tú."],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u7b-gap-presente",
  "structure",
  "Ola opowiada, co powiedział Diego: „Trabajo en un banco.” „Estoy harto.” „Quiero ser cocinero.”",
  "Presente → imperfecto.",
  "Me dijo que ___ en un banco, que ___ harto y que ___ ser cocinero.",
  [["trabajaba"], ["estaba"], ["quería"]],
);
b.gap(
  "es-b1-u7b-gap-pasado",
  "structure",
  "Ola opowiada: „He estado en Cracovia.” „Me encantó.” „Conocí a mucha gente.”",
  "Perfecto i indefinido → pluscuamperfecto: había + participio.",
  "Dijo que ___ estado en Cracovia, que le ___ encantado y que ___ conocido a mucha gente.",
  [["había"], ["había"], ["había"]],
);
b.gap(
  "es-b1-u7b-gap-futuro",
  "structure",
  "Ola opowiada: „Te llamaré.” „Volveré en verano.” „Voy a aprender polaco.”",
  "Futuro → condicional; voy a → iba a.",
  "Me dijo que me ___, que ___ en verano y que ___ a aprender polaco.",
  [["llamaría"], ["volvería"], ["iba"]],
);
b.mc(
  "es-b1-u7b-promise",
  "structure",
  "Wczoraj Diego powiedział „te llamaré mañana”. Jak to opowiadasz dziś?",
  "Futuro → condicional, mañana → al día siguiente.",
  [
    "Me dijo que me llamaría al día siguiente.",
    "Me dijo que me llamará mañana.",
    "Me dijo que me llamaba al día siguiente.",
  ],
);
b.mc(
  "es-b1-u7b-question-si",
  "structure",
  "„¿Tienes hermanos?” Jak opowiadasz to pytanie?",
  "Pytanie tak/nie: si + imperfecto.",
  [
    "Me preguntó si tenía hermanos.",
    "Me preguntó que tenía hermanos.",
    "Me preguntó si tengo hermanos.",
  ],
);
b.gap(
  "es-b1-u7b-gap-questions",
  "structure",
  "Opowiedz pytania Diega: „¿Dónde vives?” „¿Cuándo llegaste a España?” „¿Qué te gusta hacer?”",
  "Słowo pytające zostaje, czas się przesuwa.",
  "Me preguntó dónde ___, cuándo ___ llegado a España y qué me ___ hacer.",
  [["vivía"], ["había"], ["gustaba"]],
);
b.match(
  "es-b1-u7b-match-time",
  "structure",
  "Połącz słowa z rozmowy z ich wersją w opowiadaniu.",
  "Patrzysz z innego dnia.",
  [
    ["hoy", "aquel día"],
    ["mañana", "al día siguiente"],
    ["ayer", "el día anterior"],
    ["aquí", "allí"],
  ],
);
b.mc(
  "es-b1-u7b-gusto",
  "structure",
  "Diego pytał o gust w ogóle: „¿Te gusta la comida india?” Co wybierasz?",
  "Imperfecto: ogólny stan, nie jedna sytuacja.",
  [
    "Me preguntó si me gustaba la comida india.",
    "Me preguntó si me gustó la comida india.",
    "Me preguntó si me gustará la comida india.",
  ],
);
b.tf(
  "es-b1-u7b-still-true",
  "structure",
  "Zdanie „Me dijo que trabaja en el banco de la esquina” jest możliwe, jeśli Diego nadal tam pracuje.",
  "Gdy coś jest wciąż prawdą, można zostawić presente.",
  true,
);
b.tf(
  "es-b1-u7b-imperfecto-stays",
  "structure",
  "„Estaba harto” w opowiadaniu zmienia się w „había estado harto”.",
  "Imperfecto zostaje: dijo que estaba harto.",
  false,
);
b.order(
  "es-b1-u7b-order-question",
  "structure",
  "Ułóż: Zapytał mnie, kiedy przyjechałam do Hiszpanii.",
  "Me preguntó + cuándo + pluscuamperfecto.",
  ["Me preguntó", "cuándo", "había llegado", "a España."],
);
b.order(
  "es-b1-u7b-order-promise",
  "structure",
  "Ułóż: Obiecał mi, że wróci w lecie.",
  "Prometer que + condicional.",
  ["Me prometió", "que", "volvería", "en verano."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u7b-report-statement",
  "transform",
  "Opowiedz, zaczynając od Me dijo que: „Vivo cerca de la playa.”",
  "Presente → imperfecto.",
  ["Me dijo que vivía cerca de la playa."],
);
b.ta(
  "es-b1-u7b-report-perfecto",
  "transform",
  "Opowiedz, zaczynając od Me dijo que: „He perdido las llaves.”",
  "He perdido → había perdido.",
  ["Me dijo que había perdido las llaves."],
);
b.ta(
  "es-b1-u7b-report-future",
  "transform",
  "Opowiedz, zaczynając od Me dijo que: „Llegaré tarde.”",
  "Llegaré → llegaría.",
  ["Me dijo que llegaría tarde."],
);
b.ta(
  "es-b1-u7b-report-yesno",
  "transform",
  "Opowiedz, zaczynając od Me preguntó: „¿Estás cansada?”",
  "Si + imperfecto.",
  ["Me preguntó si estaba cansada."],
);
b.ta(
  "es-b1-u7b-report-time",
  "transform",
  "Opowiedz, zaczynając od Me dijo que: „Mañana voy a Sevilla.”",
  "Voy → iba; mañana → al día siguiente.",
  ["Me dijo que al día siguiente iba a Sevilla.", "Me dijo que iba a Sevilla al día siguiente."],
);
b.ta(
  "es-b1-u7b-translate-asked",
  "transform",
  "Napisz po hiszpańsku: Zapytał, gdzie pracuję.",
  "Me preguntó dónde + imperfecto.",
  ["Me preguntó dónde trabajaba."],
);
// SONAR
b.mc(
  "es-b1-u7b-sound-llamaria",
  "sound",
  "Gdzie pada akcent w llamaría?",
  "i oraz a to dwie sylaby.",
  ["lla-ma-RÍ-a", "lla-MA-ria", "lla-ma-RIA"],
);
b.mc(
  "es-b1-u7b-sound-which",
  "sound",
  "Słyszysz lla-MA-ba. Co to za forma?",
  "Akcent w środku: imperfecto.",
  ["llamaba (dzwonił)", "llamará (zadzwoni)", "llamaría (zadzwoniłby)"],
);
b.tf(
  "es-b1-u7b-sound-habia",
  "sound",
  "Había i habría różnią się tylko jedną głoską r, a akcent pada w obu na í.",
  "a-BÍ-a, a-BRÍ-a.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u7b-culture-quedar",
  "culture",
  "Jak zwykle proponuje się spotkanie po hiszpańsku?",
  "Najczęstsze słowo to quedar.",
  ["¿Quedamos el viernes?", "¿Citamos el viernes?", "¿Encontramos el viernes?"],
);
b.tf(
  "es-b1-u7b-culture-besos",
  "culture",
  "Przy powitaniu znajomych w Hiszpanii daje się zwykle dwa pocałunki w policzki.",
  "Najpierw w prawy policzek.",
  true,
);
b.mc(
  "es-b1-u7b-read-father",
  "culture",
  "Tekst La primera cita de mis abuelos: co odpowiedział dziadek, gdy pradziadek zapytał, czego chce?",
  "«Bailar otra vez con su hija».",
  [
    "Że chce znowu zatańczyć z jego córką.",
    "Że chce się z nią ożenić.",
    "Że przyniósł ciastka dla całej rodziny.",
  ],
);
// EXPRESAR
b.write(
  "es-b1-u7b-write-chat",
  "express",
  "Wczoraj poznałeś(-aś) kogoś ciekawego. Napisz do przyjaciółki, o co cię pytał(a), co ci opowiedział(a) i co obiecał(a).",
  "Sprawdź: me dijo que + imperfecto, me preguntó si / dónde, había + participio, condicional przy obietnicach.",
  "¡Ayer conocí a un chico en la clase de salsa! Se llama Andrés. Me preguntó de dónde era y le dije que era de Polonia. Me contó que había vivido un año en Varsovia y que le encantaban los pierogi. Luego me preguntó si quería tomar algo después de clase. Fuimos a un bar y me dijo que trabajaba de enfermero en un hospital. Al final me prometió que el sábado me enseñaría a bailar mejor.",
  ["me dijo que + imperfecto", "me preguntó si / de dónde", "había + participio", "condicional"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u7b-write-interview",
  "express",
  "Wczoraj miałeś(-aś) rozmowę o pracę. Opowiedz koledze, o co cię pytali i co ci powiedzieli.",
  "Sprawdź: me preguntaron si / cuánto / por qué, me dijeron que + imperfecto, me explicaron que…, al día siguiente.",
  "La entrevista fue mejor de lo que pensaba. Primero me preguntaron por qué quería trabajar con ellos y si hablaba inglés. Les dije que había trabajado tres años en un hotel. Luego me explicaron que el horario era de nueve a cinco y que a veces había que viajar. También me preguntaron cuánto quería ganar. Al final me dijeron que me llamarían al día siguiente. Y hoy me han llamado: ¡empiezo el lunes!",
  ["me preguntaron si / por qué", "me dijeron que", "había + participio", "condicional"],
  50,
  120,
  9,
);
console.log("B1 7B", b.save(), "unit 7 total", renumber(7, B1));

planImages([
  {
    asset: "b1-u7-date.webp",
    prompt:
      "Three young friends at a kitchen table in a bright Spanish flat, coffee cups and toast, the young woman in the middle telling an exciting story with her hands while holding a ringing mobile phone and looking at it in surprise, the other woman listening with a big curious smile, the young man leaning back laughing, morning light through the window, photorealistic colour photograph, no text, no letters, no readable screen, no logos",
  },
]);
