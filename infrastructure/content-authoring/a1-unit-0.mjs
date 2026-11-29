// Spanish for Polish speakers — unit 0 (7-day challenge) on the PUENTE template: puts the older
// day exercises in their proper phase and adds listening, culture and writing tasks for each day.
//   node infrastructure/content-authoring/a1-unit-0.mjs
import fs from "node:fs";

import { kit, planImages, renumber } from "./ex-kit.mjs";

const EX = "c:/Users/usuario/TFM-BIC/content/languages/es/levels/a1/exercises/";
const PHASES = {
  connect: [
    "1-afternoon",
    "1-buenas-noches-bye",
    "1-evening-greeting",
    "1-hasta-luego",
    "1-morning",
    "3-de-nada",
    "3-here",
    "3-tomorrow",
    "3-how-are-you",
    "4-menu",
    "4-the-bill",
    "4-just-looking",
    "4-water-cold",
    "5-desayuno",
    "5-hijos",
    "5-padres",
    "5-dedicas",
    "6-menos-cuarto",
    "6-time-half",
    "6-time-quarter",
    "6-time",
    "6-pero",
    "6-porque",
    "6-tampoco",
    "7-libre",
    "7-polite-drink",
    "7-que-bien",
    "7-sientate",
    "7-pues",
    "7-disenadora",
  ],
  structure: [
    "1-pronoun-skip",
    "1-encantada",
    "2-age-tf",
    "2-age",
    "2-estar-tired-tf",
    "3-accent-marks",
    "3-accent-que",
    "3-inverted",
    "4-agua-el",
    "4-el-dia",
    "4-polite-queria",
    "4-card-pay",
    "5-gustan-libros-tf",
    "5-profession-tf",
    "5-profession",
    "6-es-la-una",
    "6-every-word",
    "6-slow-down",
    "6-three-listens",
  ],
  sound: ["1-hola-h", "1-j-sound", "1-ll-sound", "3-intonation", "6-b-and-v", "6-linking"],
  culture: ["7-visualize-tf"],
  perceive: ["6-breakfast-time", "6-nights", "6-room-number"],
};
for (const [phase, ids] of Object.entries(PHASES)) {
  for (const id of ids) {
    const file = `${EX}es-day-${id}.json`;
    fs.writeFileSync(
      file,
      fs.readFileSync(file, "utf8").replace(/"phase": "\w+"/, `"phase": "${phase}"`),
    );
  }
}

const LESSONS = [
  "es-day-1-greetings",
  "es-day-2-building-sentences",
  "es-day-3-questions",
  "es-day-4-cafe-and-shop",
  "es-day-5-about-me",
  "es-day-6-listening",
  "es-day-7-first-conversation",
];
const k = LESSONS.map((lesson) => kit(0, lesson, 500));
const [d1, d2, d3, d4, d5, d6, d7] = k;

// DAY 1
d1.mc(
  "es-day-1-listen-city",
  "perceive",
  "Dialog: skąd jest Piotr?",
  "Soy de Polonia, de Cracovia.",
  ["Z Krakowa.", "Z Madrytu.", "Z Gdańska."],
);
d1.tf(
  "es-day-1-listen-lucia",
  "perceive",
  "Dialog: Lucía jest z Madrytu.",
  "Lucía mówi: Soy de Madrid.",
  true,
);
d1.mc(
  "es-day-1-culture-besos",
  "culture",
  "Kultura: jak często witają się znajomi w Hiszpanii?",
  "Dos besos — po jednym pocałunku w każdy policzek.",
  ["Dwoma pocałunkami w policzki.", "Ukłonem.", "Zawsze tylko podaniem ręki."],
);
d1.write(
  "es-day-1-write-intro",
  "express",
  "Napisz trzy–cztery zdania: przywitaj się, przedstaw się, powiedz, skąd jesteś, i zapytaj rozmówcę o imię.",
  "¡Hola!, me llamo…, soy de…, ¿cómo te llamas?",
  "¡Hola! Buenos días. Me llamo Anna y soy de Polonia, de Gdańsk. ¿Cómo te llamas?",
  ["powitanie", "imię", "pochodzenie", "pytanie"],
  10,
  40,
  4,
);
// DAY 2
d2.mc("es-day-2-listen-tired", "perceive", "Dialog: jak się czuje Ewa?", "Estoy un poco cansada.", [
  "Jest trochę zmęczona.",
  "Jest chora.",
  "Jest bardzo zadowolona.",
]);
d2.mc(
  "es-day-2-listen-sister",
  "perceive",
  "Dialog: gdzie jest siostra Ewy?",
  "Está en Polonia, en Gdańsk.",
  ["W Gdańsku.", "W Madrycie.", "W Krakowie."],
);
d2.mc(
  "es-day-2-culture-cortado",
  "culture",
  "Kultura: co to jest cortado?",
  "Cortado = espresso z odrobiną mleka.",
  ["Espresso z odrobiną mleka.", "Kawa z mlekiem pół na pół.", "Herbata z cytryną."],
);
d2.write(
  "es-day-2-write-four",
  "express",
  "Napisz cztery zdania o sobie, po jednym z ser, estar, tener i querer.",
  "Soy…, estoy…, tengo… años, quiero…",
  "Soy de Polonia. Estoy en casa y estoy bien. Tengo treinta y dos años. Quiero viajar a Sevilla.",
  ["ser", "estar", "tener", "querer"],
  12,
  40,
  4,
);
// DAY 3
d3.mc(
  "es-day-3-listen-train",
  "perceive",
  "Dialog: o której odjeżdża pierwszy pociąg do Toledo?",
  "A las diez.",
  ["O dziesiątej.", "O dwunastej.", "O drugiej."],
);
d3.mc(
  "es-day-3-listen-price",
  "perceive",
  "Dialog: ile mniej więcej kosztuje bilet?",
  "Unos quince euros, creo.",
  ["Około 15 euro.", "Około 50 euro.", "Około 5 euro."],
);
d3.mc(
  "es-day-3-culture-perdon",
  "culture",
  "Kultura: od czego zaczynasz, gdy zaczepiasz kogoś na ulicy?",
  "Najpierw Perdón albo Perdone, potem pytanie.",
  ["Od „Perdón” albo „Perdone”.", "Od „¿Qué?”.", "Od „Adiós”."],
);
d3.write(
  "es-day-3-write-questions",
  "express",
  "Napisz pięć pytań z różnymi słowami pytającymi (pamiętaj o ¿ i tildzie) i krótkie odpowiedzi.",
  "¿Qué…?, ¿Quién…?, ¿Dónde…?, ¿Cuándo…?, ¿Cuánto…?",
  "¿Dónde está el hotel? — Allí. ¿Cuándo sale el tren? — A las diez. ¿Cuánto cuesta? — Cinco euros. ¿Quién es? — Es Lucía. ¿Qué es esto? — Es un café.",
  ["pięć różnych pytań", "¿ i tilda", "krótkie odpowiedzi"],
  15,
  60,
  5,
);
// DAY 4
d4.mc(
  "es-day-4-listen-order",
  "perceive",
  "Dialog: co zamawia Kasia?",
  "Un café con leche, un agua fría y una tostada con tomate.",
  ["Kawę z mlekiem, wodę i tost z pomidorem.", "Piwo i tortillę.", "Herbatę i rogalika."],
);
d4.mc(
  "es-day-4-listen-price",
  "perceive",
  "Dialog: ile płaci Kasia?",
  "Son cinco euros con cincuenta.",
  ["5,50 €", "3,50 €", "15,50 €"],
);
d4.tf(
  "es-day-4-culture-pay",
  "culture",
  "Kultura: w hiszpańskim barze często płaci się na końcu, przy wyjściu.",
  "Tak, zwykle płaci się po zjedzeniu, nie od razu.",
  true,
);
d4.write(
  "es-day-4-write-order",
  "express",
  "Napisz krótki dialog w barze (4–6 kwestii): zamawiasz dwie rzeczy, pytasz o cenę i płacisz kartą.",
  "¿Qué le pongo?, un… / una…, ¿cuánto es?, ¿puedo pagar con tarjeta?",
  "—Hola, ¿qué le pongo? —Un cortado y una tostada, por favor. —Muy bien. —¿Cuánto es? —Son tres euros. —¿Puedo pagar con tarjeta? —Sí, claro.",
  ["zamówienie z rodzajnikiem", "cena", "płatność"],
  15,
  60,
  5,
);
// DAY 5
d5.mc("es-day-5-listen-job", "perceive", "Dialog: czym zajmuje się Tomasz?", "Soy contable.", [
  "Jest księgowym.",
  "Jest nauczycielem.",
  "Jest lekarzem.",
]);
d5.mc(
  "es-day-5-listen-morning",
  "perceive",
  "Dialog: o której wstaje Tomasz?",
  "Me levanto a las seis y media.",
  ["O 6:30.", "O 7:30.", "O 6:00."],
);
d5.mc(
  "es-day-5-culture-intercambio",
  "culture",
  "Kultura: czym jest intercambio?",
  "Spotkanie, na którym dwie osoby uczą się nawzajem swoich języków.",
  ["Wymianą językową.", "Kantorem wymiany walut.", "Przesiadką w metrze."],
);
d5.write(
  "es-day-5-write-about-me",
  "express",
  "Napisz krótką prezentację (5–6 zdań): praca, rodzina, dwie rzeczy, które lubisz, i twój poranek.",
  "Soy… / trabajo en…, tengo…, me gusta / me gustan…, me levanto a las…",
  "Me llamo Ewa y soy enfermera. Trabajo en un hospital en Poznań. Tengo un marido y dos hijos. Me gusta leer y me gustan las películas españolas. Me levanto a las seis, desayuno y voy al trabajo.",
  ["praca", "rodzina", "upodobania", "poranek"],
  25,
  80,
  6,
);
// DAY 6
d6.mc(
  "es-day-6-listen-lift",
  "perceive",
  "Dialog: co dziś nie działa w hotelu?",
  "Pero el ascensor no funciona hoy.",
  ["Winda.", "Wifi.", "Restauracja."],
);
d6.mc(
  "es-day-6-culture-dinner",
  "culture",
  "Kultura: o której Hiszpanie zwykle jedzą kolację?",
  "Kolacja w Hiszpanii jest późno, zwykle po 21:00.",
  ["Około 21:00–22:00.", "Około 17:00.", "Około 19:00 zawsze."],
);
d6.write(
  "es-day-6-write-times",
  "express",
  "Napisz po hiszpańsku pięć godzin, o których coś robisz w zwykły dzień (np. a las siete y media desayuno).",
  "A las…, y cuarto, y media, menos cuarto; es la una / son las…",
  "A las siete me levanto. A las siete y media desayuno. A las nueve menos cuarto voy al trabajo. A la una y media como. A las diez y cuarto me acuesto.",
  ["pięć godzin", "y cuarto / y media / menos cuarto", "czynności"],
  15,
  60,
  5,
);
d6.tf(
  "es-day-6-listen-wifi",
  "perceive",
  "Dialog: w pokoju nie ma wifi.",
  "Sí, la contraseña está en la tarjeta.",
  false,
);
// DAY 7
d7.mc(
  "es-day-7-listen-holiday",
  "perceive",
  "Dialog: jak długo Agnieszka jest w Walencji?",
  "Estoy aquí una semana.",
  ["Tydzień.", "Miesiąc.", "Dwa dni."],
);
d7.mc(
  "es-day-7-listen-order",
  "perceive",
  "Dialog: co zamawia Agnieszka?",
  "Un café con leche, por favor.",
  ["Kawę z mlekiem.", "Sok pomarańczowy.", "Małe piwo."],
);
d7.mc(
  "es-day-7-despacio",
  "connect",
  "Rozmówca mówi za szybko. Co mówisz?",
  "Más despacio = wolniej.",
  ["Más despacio, por favor.", "Más rápido, por favor.", "Hasta luego, por favor."],
);
d7.write(
  "es-day-7-write-dialogue",
  "express",
  "Napisz własną wersję rozmowy z Javierem (8–10 kwestii): powitanie, imię, pochodzenie, praca, zamówienie i pożegnanie.",
  "¿Está libre…?, me llamo…, soy de…, ¿a qué te dedicas?, ¿quieres tomar algo?, encantado / encantada",
  "—¡Hola! ¿Está libre esta silla? —Sí, claro. —Me llamo Javier. ¿Y tú? —Soy Marta, de Polonia. —¿A qué te dedicas? —Soy enfermera. ¿Y tú? —Soy profesor. ¿Quieres tomar algo? —Sí, un zumo de naranja, por favor. —Encantado, Marta. —Encantada. ¡Hasta luego!",
  ["powitanie", "imię i pochodzenie", "praca", "zamówienie", "pożegnanie"],
  30,
  100,
  8,
);
console.log(
  "unit 0 new",
  k.reduce((n, d) => n + d.save(), 0),
  "unit 0 total",
  renumber(0),
);

planImages(
  [
    "a young woman and a young man shake hands and smile at a small table in a cosy café",
    "a tired young woman sits at an office desk with a laptop while a friendly male colleague offers her a cup of coffee",
    "a young female tourist with a backpack and a folded map asks an elderly woman for directions on a sunny old street",
    "a young woman stands at a bar counter while a waiter puts a cup of coffee and a glass of water in front of her",
    "a young man sits at a laptop at home and talks on a video call with a smiling woman on the screen",
    "a man with a suitcase stands at a hotel reception desk while the receptionist hands him a key card",
    "a young woman sits at a table on a sunny café terrace while a young man politely asks if he can sit down",
  ].map((scene, i) => ({
    asset: `a1-u0-day${String(i + 1)}.png`,
    prompt: `${scene}, warm friendly mood, no text, no letters, no numbers, no signs, no logos`,
  })),
);
