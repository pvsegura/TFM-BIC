// Spanish for Polish speakers — B2 unit 11B (Cuanto más leo, menos me fío: cuanto más… más / menos, argumentative
// text, debate about media) exercises.
//   node infrastructure/content-authoring/b2-unit-11b.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u11-debate-pl.webp is the pl-es 11B photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(11, "es-b2-unit-11-debate", 400, B2);
// PERCIBIR
b.mc("es-b2-u11b-listen-topic", "perceive", "Dialog: o co toczy się spór?", "Redes.", [
  "O to, czy media społecznościowe są dobrym źródłem wiadomości.",
  "O pracę zdalną.",
  "O to, gdzie zjeść obiad.",
]);
b.mc("es-b2-u11b-listen-carlos", "perceive", "Dialog: dlaczego Carlos czyta sieci?", "Rápido.", [
  "Bo są szybkie i darmowe.",
  "Bo są zawsze dokładne.",
  "Bo nie ma gazet.",
]);
b.mc("es-b2-u11b-listen-ola", "perceive", "Dialog: co robi Ola?", "Fuentes.", [
  "Porównuje dwa źródła.",
  "Przestaje czytać.",
  "Wierzy pierwszej wiadomości.",
]);
b.mc("es-b2-u11b-listen-amparo", "perceive", "Dialog: co Amparo mówi o gazetach?", "Redactores.", [
  "Mają redaktorów i prostują błędy.",
  "Nigdy się nie mylą.",
  "Są płatne przez Carlosa.",
]);
b.tf(
  "es-b2-u11b-listen-agree",
  "perceive",
  "Dialog: na koniec Carlos w jednym się zgadza.",
  "De acuerdo.",
  true,
);
b.tf(
  "es-b2-u11b-listen-screen",
  "perceive",
  "Dialog: Ola uważa, że problemem jest ekran.",
  "Preguntarse.",
  false,
);
// CONECTAR
b.match("es-b2-u11b-match-words", "connect", "Połącz słowo z polskim odpowiednikiem.", "Media.", [
  ["la fuente", "źródło"],
  ["comprobar", "sprawdzać"],
  ["rectificar", "prostować"],
  ["fiarse de", "ufać"],
]);
b.mc("es-b2-u11b-order-word", "connect", "Który zwrot wprowadza wniosek?", "Koniec.", [
  "En definitiva",
  "En primer lugar",
  "Además",
]);
b.mc("es-b2-u11b-other-side", "connect", "Który zwrot wprowadza drugą stronę?", "Kontrast.", [
  "Por otro lado",
  "Por último",
  "En primer lugar",
]);
b.tf("es-b2-u11b-fake", "connect", "„Noticia falsa” to fałszywa wiadomość.", "Słowo.", true);
// ESTRUCTURAR
b.mc("es-b2-u11b-cuanto-verb", "structure", "___ más leo, menos me fío.", "Z czasownikiem.", [
  "Cuanto",
  "Cuanta",
  "Cuantos",
]);
b.mc("es-b2-u11b-cuantas", "structure", "___ más fuentes, mejor.", "Żeński, mnogi.", [
  "Cuantas",
  "Cuanto",
  "Cuantos",
]);
b.mc("es-b2-u11b-cuantos", "structure", "___ más amigos, mejor.", "Męski, mnogi.", [
  "Cuantos",
  "Cuanto",
  "Cuantas",
]);
b.mc("es-b2-u11b-subj", "structure", "Cuanto más ___, mejor hablarás.", "Przyszłość.", [
  "practiques",
  "practicas",
  "practicarás",
]);
b.mc(
  "es-b2-u11b-pattern",
  "structure",
  "„Im bardziej się starasz, tym lepiej.” Co wybierasz?",
  "Bez tym.",
  [
    "Cuanto más te esfuerzas, mejor.",
    "Cuanto más te esfuerzas, tanto que mejor.",
    "Cuanto te esfuerzas, el mejor.",
  ],
);
b.gap(
  "es-b2-u11b-gap-cuanto",
  "structure",
  "Uzupełnij: cuanto, cuantos, cuantas.",
  "Zgoda.",
  "___ más trabajo, más cansado estoy. ___ más libros lees, más sabes. ___ más opciones, peor.",
  [["Cuanto"], ["Cuantos"], ["Cuantas"]],
);
b.gap(
  "es-b2-u11b-gap-connectors",
  "structure",
  "Uzupełnij: primer, otro, definitiva.",
  "Porządek.",
  "En ___ lugar, es gratis. Por ___ lado, no es fiable. En ___, hay que comprobar.",
  [["primer"], ["otro"], ["definitiva"]],
);
b.tf(
  "es-b2-u11b-fuentes-agree",
  "structure",
  "„Cuanto más fuentes” to poprawne wyrażenie.",
  "Zgoda.",
  false,
);
b.tf(
  "es-b2-u11b-future",
  "structure",
  "Gdy mówimy o przyszłości, po „cuanto” często stoi subjuntivo.",
  "Subjuntivo.",
  true,
);
b.match("es-b2-u11b-match-halves", "structure", "Połącz początek z końcem.", "Sens.", [
  ["Cuanto más corro,", "más me canso."],
  ["Cuanto más estudies,", "mejores notas tendrás."],
  ["Cuantas más opiniones,", "más dudas."],
  ["Cuanto menos duermo,", "peor trabajo."],
]);
b.order(
  "es-b2-u11b-order-trust",
  "structure",
  "Ułóż: Im więcej czytam, tym mniej ufam.",
  "Cuanto.",
  ["Cuanto más", "leo,", "menos", "me fío."],
);
b.order(
  "es-b2-u11b-order-sources",
  "structure",
  "Ułóż: Im więcej źródeł, tym lepiej.",
  "Cuantas.",
  ["Cuantas", "más", "fuentes,", "mejor."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u11b-to-cuanto-1",
  "transform",
  "Połącz z „cuanto más”: Duermo poco. Trabajo mal.",
  "Menos… peor.",
  ["Cuanto menos duermo, peor trabajo."],
);
b.ta(
  "es-b2-u11b-to-cuanto-2",
  "transform",
  "Przekształć: Si lees más, sabrás más.",
  "Subjuntivo.",
  ["Cuanto más leas, más sabrás."],
);
b.ta(
  "es-b2-u11b-translate",
  "transform",
  "Powiedz po hiszpańsku: Im więcej źródeł, tym lepiej.",
  "Rodzaj.",
  ["Cuantas más fuentes, mejor."],
);
b.ta(
  "es-b2-u11b-connect",
  "transform",
  "Zacznij formalnie zamiast „yo creo”: Yo creo que es útil.",
  "En mi opinión.",
  ["En mi opinión, es útil.", "Considero que es útil."],
);
b.ta("es-b2-u11b-fix-agree", "transform", "Popraw błąd: Cuanto más amigas, mejor.", "Zgoda.", [
  "Cuantas más amigas, mejor.",
]);
b.ta(
  "es-b2-u11b-fix-tym",
  "transform",
  "Popraw błąd: Cuanto más leo, tanto que menos me fío.",
  "Prosto.",
  ["Cuanto más leo, menos me fío."],
);
// SONAR
b.mc(
  "es-b2-u11b-sound-rise",
  "sound",
  "Jak brzmi pierwsza część „Cuanto más leo,”?",
  "Przecinek.",
  ["Głos się unosi.", "Głos mocno opada.", "Bez pauzy i melodii."],
);
b.mc("es-b2-u11b-sound-fall", "sound", "Jak brzmi druga część „menos me fío”?", "Koniec.", [
  "Głos opada.",
  "Głos rośnie jak w pytaniu.",
  "Szeptem.",
]);
b.tf("es-b2-u11b-sound-pause", "sound", "Pauza na przecinku pomaga słuchaczowi.", "Pauza.", true);
// CULTURA
b.mc(
  "es-b2-u11b-culture-interrupt",
  "culture",
  "Czym często bywa przerywanie w hiszpańskiej rozmowie?",
  "Zaangażowanie.",
  ["Oznaką zaangażowania.", "Zawsze obrazą.", "Zwyczajem zakazanym."],
);
b.mc("es-b2-u11b-culture-carlos", "culture", "Tekst: co Carlos zrobił na koniec?", "Fuente.", [
  "Sprawdził wiadomość w drugim źródle.",
  "Skasował konto.",
  "Kupił gazetę.",
]);
b.tf(
  "es-b2-u11b-culture-formal",
  "culture",
  "W tekście pisemnym lepiej „en mi opinión” niż ciągłe „yo creo”.",
  "Styl.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u11b-write-essay",
  "express",
  "Napisz krótki tekst argumentacyjny: czy telefony powinny być zakazane w szkole.",
  "Sprawdź: teza, en primer lugar, por otro lado, cuanto más…, en definitiva.",
  "En mi opinión, los móviles deberían prohibirse durante las clases. En primer lugar, distraen: cuanto más se miran, menos se escucha. Además, algunos alumnos los usan para molestar. Por otro lado, pueden servir para investigar. En definitiva, lo mejor es permitirlos solo cuando el profesor lo pida.",
  ["en mi opinión", "en primer lugar / además", "por otro lado", "cuanto más", "en definitiva"],
  40,
  110,
  9,
);
b.write(
  "es-b2-u11b-write-reply",
  "express",
  "Odpowiedz koledze, który wierzy w każdą wiadomość z sieci.",
  "Sprawdź: zgoda częściowa, cuanto más…, rada ze sprawdzaniem źródeł.",
  "Entiendo que las redes son cómodas, pero cuanto más rápido llega una noticia, menos se comprueba. Antes de compartirla, busca otra fuente. Cuantas más versiones tengas, mejor podrás juzgar. ¿Quieres que lo hagamos juntos un día?",
  ["zgoda częściowa", "cuanto más / cuantas más", "fuente", "propuesta"],
  30,
  100,
  9,
);
planImages([
  {
    asset: "b2-u11-debate.webp",
    prompt:
      "Three office colleagues debating over coffee in a Valencia office kitchen: a man gesturing with a phone in hand, a middle-aged woman holding a folded newspaper, a young blonde woman listening and about to speak, spring light, photorealistic colour photograph, no readable text, no letters, no logos",
  },
  {
    asset: "b2-u11-debate-pl.webp",
    prompt:
      "Three office colleagues debating over coffee in a Warsaw office kitchen: a man holding up a smartphone, a woman with a folded newspaper, a dark-haired Spanish woman leaning in to speak, bright spring light through the window, photorealistic colour photograph, no readable text, no letters, no logos",
  },
]);
console.log("B2 11B", b.save(), "unit 11 total", renumber(11, B2));
