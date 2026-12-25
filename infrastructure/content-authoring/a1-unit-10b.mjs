// Spanish for Polish speakers — A1 unit 10B (Un billete para Sevilla) exercises.
//   node infrastructure/content-authoring/a1-unit-10b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const b = kit(10, "es-unit-10-train", 700);
// PERCIBIR
b.mc(
  "es-u10b-listen-ticket",
  "perceive",
  "Dialog: jaki bilet kupuje Marek?",
  "Quería un billete de ida y vuelta para Sevilla.",
  ["W obie strony do Sewilli.", "W jedną stronę do Sewilli.", "W obie strony do Kordoby."],
);
b.mc(
  "es-u10b-listen-departure",
  "perceive",
  "Dialog: którym pociągiem jedzie Marek w sobotę?",
  "El de las ocho y media.",
  ["Tym o 8:30.", "Tym o 9:35.", "Tym o 18:45."],
);
b.mc(
  "es-u10b-listen-duration",
  "perceive",
  "Dialog: ile trwa podróż do Sewilli?",
  "Llega a las once: el viaje dura dos horas y media.",
  ["Dwie i pół godziny.", "Półtorej godziny.", "Trzy godziny."],
);
b.tf(
  "es-u10b-listen-stop",
  "perceive",
  "Dialog: pociąg jedzie bez żadnego postoju.",
  "Es directo, pero para en Córdoba.",
  false,
);
b.mc(
  "es-u10b-listen-track",
  "perceive",
  "Dialog: skąd Marek dowie się, z którego toru odjeżdża pociąg?",
  "Mírelo en las pantallas media hora antes.",
  ["Z tablic, pół godziny przed odjazdem.", "Z biletu.", "Od konduktora w pociągu."],
);
b.mc(
  "es-u10b-listen-taxi",
  "perceive",
  "Dialog: ile jedzie się taksówką do Triany?",
  "Con este tráfico, unos quince minutos.",
  ["Około kwadransa.", "Około godziny.", "Pięć minut."],
);
// CONECTAR
b.match(
  "es-u10b-match-station",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Vía (łac. droga) = tor; consigna = przechowalnia bagażu.",
  [
    ["la vía", "tor"],
    ["la taquilla", "kasa biletowa"],
    ["el retraso", "opóźnienie"],
    ["la llegada", "przyjazd"],
    ["la consigna", "przechowalnia bagażu"],
    ["la sala de espera", "poczekalnia"],
  ],
);
b.match(
  "es-u10b-match-train-taxi",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Ventanilla = małe okienko, czyli miejsce przy oknie; maletero = miejsce na walizki.",
  [
    ["ventanilla", "przy oknie"],
    ["pasillo", "przy przejściu"],
    ["el revisor", "konduktor"],
    ["el maletero", "bagażnik"],
    ["el asiento", "miejsce, siedzenie"],
  ],
);
b.mc(
  "es-u10b-libre",
  "connect",
  "Co oznacza zielone światełko z napisem „libre” na dachu taksówki?",
  "Libre = wolna, możesz ją zatrzymać.",
  ["Taksówka jest wolna.", "Taksówka jest zajęta.", "Przejazd jest za darmo."],
);
b.mc(
  "es-u10b-consigna",
  "connect",
  "Masz dwie godziny do pociągu i ciężką walizkę. Czego szukasz na dworcu?",
  "W consigna zostawiasz bagaż na przechowanie.",
  ["La consigna.", "La taquilla.", "El andén."],
);
// ESTRUCTURAR
b.match(
  "es-u10b-match-hours",
  "structure",
  "Połącz godzinę oficjalną z potoczną.",
  "Od 13:00 odejmij 12 i dodaj de la tarde / de la noche.",
  [
    ["las trece quince", "la una y cuarto"],
    ["las dieciocho cuarenta y cinco", "las siete menos cuarto"],
    ["las veintiuna treinta", "las nueve y media"],
    ["las diecisiete veinte", "las cinco y veinte"],
  ],
);
b.mc(
  "es-u10b-read-time",
  "structure",
  "Jak przeczyta tę godzinę komunikat na dworcu: 20:50?",
  "System 24-godzinny czyta się jak liczby: veinte + cincuenta.",
  ["Las veinte cincuenta.", "Las diez menos diez.", "Las veinte y media."],
);
b.gap(
  "es-u10b-gap-a-las",
  "structure",
  "Uzupełnij (a la / a las).",
  "Godzinę poprzedza a las; przy pierwszej — a la.",
  "El tren sale ___ dieciséis y llega ___ una de la madrugada.",
  [["a las"], ["a la"]],
);
b.mc(
  "es-u10b-durar",
  "structure",
  "Uzupełnij: El viaje ___ tres horas.",
  "O podróży mówi się durar: el viaje dura…",
  ["dura", "tarda en", "es"],
);
b.gap(
  "es-u10b-gap-salir-llegar",
  "structure",
  "Uzupełnij przyimki.",
  "Salir de (skąd), llegar a (dokąd), parar en (gdzie).",
  "El AVE sale ___ Madrid, para ___ Córdoba y llega ___ Sevilla.",
  [["de"], ["en"], ["a"]],
);
b.mc(
  "es-u10b-guardelo",
  "structure",
  "Kasjer daje ci bilet i mówi (usted): „Schowaj go dobrze.” Co mówi?",
  "Zaimek lo doklejasz do formy usted: guarde + lo, z tildą.",
  ["Guárdelo bien.", "Lo guarde bien.", "Guárdela bien."],
);
b.mc(
  "es-u10b-dejala",
  "structure",
  "Mówisz koledze o walizce (la maleta): „Zostaw ją tutaj.”",
  "La maleta → la; tú → deja + la.",
  ["Déjala aquí.", "Déjalo aquí.", "La deja aquí."],
);
b.mc(
  "es-u10b-lleveme",
  "structure",
  "Jak powiesz taksówkarzowi: „Proszę mnie zawieźć na dworzec”?",
  "Usted: lleve + me; zaimek na końcu i tilda.",
  [
    "Lléveme a la estación, por favor.",
    "Me lleve a la estación, por favor.",
    "Llévame en la estación, por favor.",
  ],
);
b.gap(
  "es-u10b-gap-por-para",
  "structure",
  "Uzupełnij por albo para.",
  "Para = cel, dokąd; por = przez (droga).",
  "Un billete ___ Barcelona, por favor. ¿El tren pasa ___ Zaragoza?",
  [["para"], ["por"]],
);
b.mc(
  "es-u10b-para-manana",
  "structure",
  "Jak powiesz w kasie „bilet na jutro”?",
  "Termin, na kiedy coś jest: para.",
  ["Un billete para mañana.", "Un billete por mañana.", "Un billete a mañana."],
);
b.mc(
  "es-u10b-hay-que",
  "structure",
  "Co znaczy Hay que llegar con tiempo?",
  "Hay que + bezokolicznik = trzeba.",
  ["Trzeba przyjść z zapasem czasu.", "Można przyjść później.", "Nie wolno się spóźnić na pociąg."],
);
b.order(
  "es-u10b-order-question",
  "structure",
  "Ułóż: O której odjeżdża pociąg do Walencji?",
  "¿A qué hora + sale + el tren para + miasto?",
  ["¿A qué hora", "sale", "el tren", "para Valencia?"],
);
b.order(
  "es-u10b-order-taxi",
  "structure",
  "Ułóż: Proszę mnie zawieźć na dworzec Atocha.",
  "Lléveme + a + miejsce.",
  ["Lléveme", "a la estación", "de Atocha,", "por favor."],
);
// SONAR
b.mc(
  "es-u10b-sound-va-a",
  "sound",
  "Jak w szybkim komunikacie brzmi va a salir?",
  "Synalefa: dwie a zlewają się w jedną.",
  ["[ba-sa-lir]", "[ba-a-sa-lir] z przerwą", "[bal-sa-lir]"],
);
b.tf(
  "es-u10b-sound-pause",
  "sound",
  "Po hiszpańsku między de i Atocha robi się wyraźną przerwę, jak w polskim „na_Atochę”.",
  "Nie: samogłoski się łączą — [dea-to-cha].",
  false,
);
b.mc(
  "es-u10b-sound-para-en",
  "sound",
  "Ile sylab słychać w para en w szybkiej mowie?",
  "Ra + en łączą się w jedną sylabę: [pa-raen].",
  ["Dwie: [pa-raen].", "Trzy: [pa-ra-en].", "Jedną: [praen]."],
);
// CULTURA
b.mc(
  "es-u10b-reading-speed",
  "culture",
  "Lectura: ile jedzie się szybkim pociągiem z Madrytu do Barcelony?",
  "De Madrid a Sevilla o a Barcelona se tarda unas dos horas y media.",
  ["Około dwóch i pół godziny.", "Około pięciu godzin.", "Godzinę."],
);
b.tf(
  "es-u10b-reading-control",
  "culture",
  "Lectura: na dworcach kolei dużej prędkości jest kontrola bagażu.",
  "Hay control de equipaje, como en el aeropuerto.",
  true,
);
b.mc(
  "es-u10b-reading-seat",
  "culture",
  "Lectura: gdzie siadasz w pociągu dużej prędkości?",
  "En el billete están el vagón y el asiento.",
  [
    "Na miejscu podanym na bilecie.",
    "Gdziekolwiek, jeśli jest wolne.",
    "Tam, gdzie wskaże taksówkarz.",
  ],
);
b.mc(
  "es-u10b-culture-taxi",
  "culture",
  "Kultura: jak wyglądają taksówki w Madrycie?",
  "Białe z czerwonym ukośnym pasem; w Barcelonie czarno-żółte.",
  ["Są białe z czerwonym pasem.", "Są czarno-żółte.", "Są całe zielone."],
);
b.mc(
  "es-u10b-culture-ave",
  "culture",
  "Kultura: dokąd jechała pierwsza linia AVE w 1992 roku?",
  "AVE Madryt–Sewilla na Expo 1992.",
  ["Z Madrytu do Sewilli.", "Z Madrytu do Barcelony.", "Z Walencji do Madrytu."],
);
// TRANSFORMAR
b.ta(
  "es-u10b-translate-ticket",
  "transform",
  "Napisz po hiszpańsku (grzecznie, w kasie): Chciałbym bilet do Toledo na jutro.",
  "Quería un billete para Toledo para mañana.",
  [
    "Quería un billete para Toledo para mañana.",
    "Quería un billete para mañana para Toledo.",
    "Quería un billete a Toledo para mañana.",
  ],
);
b.ta(
  "es-u10b-translate-arrive",
  "transform",
  "Napisz po hiszpańsku: O której przyjeżdża do Madrytu?",
  "¿A qué hora llega a Madrid?",
  ["¿A qué hora llega a Madrid?"],
);
b.ta(
  "es-u10b-translate-track",
  "transform",
  "Napisz po hiszpańsku: Z którego toru odjeżdża pociąg?",
  "¿De qué vía sale el tren?",
  ["¿De qué vía sale el tren?", "¿De qué vía sale?"],
);
b.ta(
  "es-u10b-translate-duration",
  "transform",
  "Napisz po hiszpańsku: Podróż trwa trzy godziny.",
  "El viaje dura tres horas.",
  ["El viaje dura tres horas."],
);
b.ta(
  "es-u10b-translate-take-me",
  "transform",
  "Napisz po hiszpańsku (do taksówkarza): Proszę mnie zawieźć do hotelu.",
  "Lléveme al hotel, por favor.",
  ["Lléveme al hotel, por favor.", "Lléveme al hotel."],
);
// EXPRESAR
b.write(
  "es-u10b-write-trip",
  "express",
  "Napisz do kolegi z Hiszpanii wiadomość o swoim weekendowym wyjeździe pociągiem: dokąd jedziesz, o której odjeżdża i przyjeżdża pociąg (podaj obie formy godziny), ile trwa podróż, przez jakie miasto przejeżdża i jak dojedziesz z dworca do hotelu.",
  "Sprawdź: sale a las… / llega a las…, dura…, pasa por…, un billete para…, taxi: lléveme a…",
  "¡Hola, Pablo! Este sábado voy a Sevilla en AVE. El tren sale de Atocha a las ocho y media y llega a Sevilla a las once: el viaje dura dos horas y media. Para en Córdoba. Vuelvo el domingo en el tren de las dieciocho cuarenta y cinco, es decir, de las siete menos cuarto de la tarde. De la estación voy a tomar un taxi al hotel, en Triana.",
  ["cel i bilet", "godziny odjazdu i przyjazdu", "czas podróży", "taksówka lub dojazd do hotelu"],
  35,
  110,
  8,
);
b.write(
  "es-u10b-write-dialogue",
  "express",
  "Napisz krótki dialog w kasie biletowej (6–8 kwestii): klient kupuje bilet w obie strony, pyta o godziny, o bezpośrednie połączenie i o tor, a kasjer wydaje bilety z poleceniem z zaimkiem.",
  "Quería…, ¿a qué hora sale / llega?, ¿es directo?, ¿de qué vía…?, tome…, guárdelos…",
  "—Buenos días. Quería un billete de ida y vuelta para Valencia. —¿Para cuándo? —Para el viernes por la mañana. ¿A qué hora sale el primer tren? —A las siete cuarenta. Llega a las nueve y media. —¿Es directo? —Sí. —¿De qué vía sale? —Mírelo en la pantalla. Tome sus billetes: guárdelos bien.",
  ["bilet w obie strony", "godziny", "pytanie o tor", "rozkaz z zaimkiem"],
  30,
  100,
  8,
);
console.log("10B", b.save(), "unit 10 total", renumber(10));

planImages([
  {
    asset: "a1-u10-train.webp",
    prompt:
      "a young man with a backpack at a ticket office window in a large modern train station, a friendly ticket clerk behind the glass hands him two tickets, a sleek high-speed train at a platform in the background, palm trees inside the hall, no text, no letters, no numbers, no signs, no maps, no logos",
  },
]);
