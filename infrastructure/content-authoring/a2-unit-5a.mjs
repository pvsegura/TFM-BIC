// Spanish for Polish speakers — A2 unit 5A (Quería reservar una habitación) exercises.
//   node infrastructure/content-authoring/a2-unit-5a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u5-hotel.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(5, "es-a2-unit-5-hotel", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u5a-listen-room",
  "perceive",
  "Dialog: jaki pokój rezerwuje Ola?",
  "Quería reservar una habitación doble del 3 al 6 de enero… Con cama de matrimonio.",
  ["Dwuosobowy z łóżkiem małżeńskim.", "Jednoosobowy.", "Dwuosobowy z dwoma łóżkami."],
);
b.mc(
  "es-a2-u5a-listen-nights",
  "perceive",
  "Dialog: na ile nocy jest rezerwacja?",
  "Del 3 al 6 de enero: son tres noches.",
  ["Na trzy noce.", "Na sześć nocy.", "Na dwie noce."],
);
b.mc(
  "es-a2-u5a-listen-price",
  "perceive",
  "Dialog: ile kosztuje cały pobyt?",
  "Noventa euros por noche… en total doscientos setenta euros.",
  ["270 euro.", "90 euro.", "300 euro."],
);
b.tf(
  "es-a2-u5a-listen-breakfast",
  "perceive",
  "Dialog: śniadanie trzeba dopłacić.",
  "Sí, el desayuno está incluido.",
  false,
);
b.mc(
  "es-a2-u5a-listen-name",
  "perceive",
  "Dialog: na czyje nazwisko jest rezerwacja?",
  "A nombre de Krystyna Nowak.",
  ["Na mamę Oli, Krystynę Nowak.", "Na Olę.", "Na tatę Oli."],
);
b.mc(
  "es-a2-u5a-listen-problem",
  "perceive",
  "Dialog: jakie problemy są w pokoju 214?",
  "La calefacción no funciona… el baño no está muy limpio y falta una toalla… hay mucho ruido.",
  [
    "Nie działa ogrzewanie, łazienka jest brudna, brakuje ręcznika i jest głośno.",
    "Nie ma ciepłej wody i nie działa telewizor.",
    "Pokój jest za mały i nie ma okna.",
  ],
);
b.tf(
  "es-a2-u5a-listen-new-room",
  "perceive",
  "Dialog: nowy pokój 305 wychodzi na cichy dziedziniec.",
  "Es interior y da a un patio muy tranquilo.",
  true,
);
// CONECTAR
b.match(
  "es-a2-u5a-match-hotel",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "La almohada = poduszka; la toalla = ręcznik.",
  [
    ["la cama de matrimonio", "łóżko małżeńskie"],
    ["la almohada", "poduszka"],
    ["la toalla", "ręcznik"],
    ["la calefacción", "ogrzewanie"],
    ["la llave", "klucz"],
  ],
);
b.match(
  "es-a2-u5a-match-problems",
  "connect",
  "Połącz problemy z tłumaczeniem.",
  "Typowe usterki w hotelu.",
  [
    ["no funciona", "nie działa"],
    ["está roto", "jest zepsuty"],
    ["está sucio", "jest brudny"],
    ["no hay agua caliente", "nie ma ciepłej wody"],
  ],
);
b.mc(
  "es-a2-u5a-mc-pension",
  "connect",
  "Co oznacza media pensión?",
  "Nocleg ze śniadaniem i jednym głównym posiłkiem (obiadem albo kolacją).",
  ["Śniadanie i jeden główny posiłek.", "Pół ceny za pokój.", "Pokój na pół doby."],
);
b.mc(
  "es-a2-u5a-mc-da",
  "connect",
  "Co znaczy La habitación da a la calle?",
  "Dar a = wychodzić na: okno pokoju wychodzi na ulicę.",
  ["Pokój wychodzi na ulicę.", "Pokój jest na ulicy.", "Pokój daje się wynająć."],
);
b.ta("es-a2-u5a-ta-word-pillow", "connect", "Napisz po hiszpańsku: poduszka.", "La almohada.", [
  "la almohada",
  "almohada",
]);
// ESTRUCTURAR
b.mc(
  "es-a2-u5a-mc-queria",
  "structure",
  "Dzwonisz do hotelu. Jak najgrzeczniej zaczniesz?",
  "Imperfecto quería łagodzi prośbę.",
  [
    "Quería reservar una habitación, por favor.",
    "Quise reservar una habitación.",
    "Reservo una habitación.",
  ],
);
b.gap(
  "es-a2-u5a-gap-dates",
  "structure",
  "Uzupełnij rezerwację.",
  "Del… al…, para… noches, a nombre de…",
  "Quería una habitación ___ 10 ___ 13 de marzo, ___ tres noches, a ___ de Jan Kowalski.",
  [["del"], ["al"], ["para"], ["nombre"]],
);
b.mc(
  "es-a2-u5a-mc-day",
  "structure",
  "Jak powiesz „trzeciego stycznia”?",
  "Dni miesiąca to liczby główne: el tres de enero.",
  ["el tres de enero", "el tercero de enero", "el tres enero"],
);
b.gap(
  "es-a2-u5a-gap-ser-estar",
  "structure",
  "Uzupełnij ser albo estar.",
  "Cecha → es; stan → está.",
  "La habitación ___ muy bonita y ___ exterior, pero hoy ___ sucia y la cama ___ rota.",
  [["es"], ["es"], ["está"], ["está"]],
);
b.mc("es-a2-u5a-mc-sucio", "structure", "Które zdanie jest poprawne?", "Brud to stan: estar.", [
  "El baño está sucio.",
  "El baño es sucio.",
  "El baño hay sucio.",
]);
b.gap(
  "es-a2-u5a-gap-faltar",
  "structure",
  "Uzupełnij falta albo faltan.",
  "Faltar zgadza się z rzeczą: una toalla → falta; dos almohadas → faltan.",
  "En la habitación ___ una toalla y ___ dos almohadas.",
  [["falta"], ["faltan"]],
);
b.mc(
  "es-a2-u5a-mc-faltar",
  "structure",
  "„Brakuje nam koca.” Co wybierasz?",
  "Osoba w zaimku: nos falta + una manta.",
  ["Nos falta una manta.", "Faltamos una manta.", "Nos faltan una manta."],
);
b.mc(
  "es-a2-u5a-mc-funciona",
  "structure",
  "Które zdanie jest poprawne?",
  "Funcionar to zwykły czasownik: no funciona.",
  [
    "El aire acondicionado no funciona.",
    "El aire acondicionado está no funciona.",
    "El aire acondicionado no está funciona.",
  ],
);
b.order(
  "es-a2-u5a-order-change",
  "structure",
  "Ułóż: Czy może nas pan przenieść do innego pokoju?",
  "¿Nos puede + cambiar + de habitación?",
  ["¿Nos puede", "cambiar", "de habitación,", "por favor?"],
);
b.order(
  "es-a2-u5a-order-breakfast",
  "structure",
  "Ułóż: Czy śniadanie jest wliczone?",
  "¿Está incluido + el desayuno?",
  ["¿Está", "incluido", "el desayuno?"],
);
// SONAR
b.mc(
  "es-a2-u5a-sound-w",
  "sound",
  "Jak po hiszpańsku nazywa się litera w?",
  "W to uve doble („podwójne v”).",
  ["uve doble", "uve", "doble be"],
);
b.mc(
  "es-a2-u5a-sound-j",
  "sound",
  "Literujesz imię Jan. Jak nazwiesz pierwszą literę?",
  "J to jota.",
  ["jota", "i griega", "ge"],
);
b.ta(
  "es-a2-u5a-sound-spell",
  "sound",
  "Przeliteruj nazwisko Nowak po hiszpańsku (nazwy liter oddzielone przecinkami).",
  "Ene, o, uve doble, a, ka.",
  ["ene, o, uve doble, a, ka", "ene o uve doble a ka"],
);
// CULTURA
b.mc(
  "es-a2-u5a-culture-parador",
  "culture",
  "Kultura: czym jest parador?",
  "Hotelem z państwowej sieci, w zabytkowym budynku: zamku, klasztorze, pałacu.",
  ["Hotelem w zabytkowym budynku.", "Tanim schroniskiem dla pielgrzymów.", "Domem na wsi."],
);
b.tf(
  "es-a2-u5a-culture-id",
  "culture",
  "Kultura: przy meldunku w hiszpańskim hotelu trzeba pokazać dokument tożsamości.",
  "Tak, hotele muszą rejestrować dane gości.",
  true,
);
b.mc(
  "es-a2-u5a-culture-interior",
  "culture",
  "Kultura: jaki jest zwykle pokój interior?",
  "Wychodzi na wewnętrzny dziedziniec: ciemniejszy, ale cichszy.",
  [
    "Cichszy, z oknem na dziedziniec.",
    "Bez okna i bez łazienki.",
    "Najdroższy, z widokiem na ulicę.",
  ],
);
b.mc(
  "es-a2-u5a-reading-patio",
  "culture",
  "Lectura: co jest w patio hotelu?",
  "Tiene un patio precioso con naranjos.",
  ["Drzewka pomarańczowe.", "Basen.", "Restauracja."],
);
b.tf(
  "es-a2-u5a-reading-lift",
  "culture",
  "Lectura: hotel ma windę.",
  "Lo único malo: el hotel no tiene ascensor.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u5a-translate-book",
  "transform",
  "Napisz po hiszpańsku (grzecznie): Chciałbym zarezerwować pokój jednoosobowy.",
  "Quería reservar una habitación individual.",
  [
    "Quería reservar una habitación individual.",
    "Quería reservar una habitación individual, por favor.",
  ],
);
b.ta(
  "es-a2-u5a-translate-price",
  "transform",
  "Napisz po hiszpańsku: Ile kosztuje noc?",
  "¿Cuánto cuesta la noche?",
  ["¿Cuánto cuesta la noche?", "¿Cuánto cuesta por noche?"],
);
b.ta(
  "es-a2-u5a-translate-heating",
  "transform",
  "Napisz po hiszpańsku: Ogrzewanie nie działa.",
  "La calefacción no funciona.",
  ["La calefacción no funciona."],
);
b.ta(
  "es-a2-u5a-translate-towel",
  "transform",
  "Napisz po hiszpańsku: Brakuje ręcznika.",
  "Falta una toalla.",
  ["Falta una toalla.", "Falta la toalla."],
);
b.ta(
  "es-a2-u5a-translate-noise",
  "transform",
  "Napisz po hiszpańsku: Pokój wychodzi na ulicę i jest bardzo głośno.",
  "La habitación da a la calle y hay mucho ruido.",
  ["La habitación da a la calle y hay mucho ruido."],
);
// EXPRESAR
b.write(
  "es-a2-u5a-write-email",
  "express",
  "Napisz mail do hotelu z rezerwacją: jaki pokój, w jakie dni, dla ilu osób, i zadaj dwa pytania (cena, śniadanie, parking…).",
  "Sprawdź: Estimados señores: Quería reservar…, del… al…, para… personas, ¿Está incluido…?, ¿Tienen…?, Un saludo.",
  "Estimados señores: Quería reservar una habitación doble con dos camas del 14 al 17 de abril, para dos personas. ¿Cuánto cuesta la noche? ¿Está incluido el desayuno? ¿Tienen aparcamiento? Mi nombre es Marta Wiśniewska. Muchas gracias. Un saludo.",
  ["quería reservar", "daty del… al…", "dwa pytania", "grzeczne pożegnanie"],
  30,
  100,
  8,
);
b.write(
  "es-a2-u5a-write-complaint",
  "express",
  "Jesteś przy recepcji. Napisz, co powiesz: dwa albo trzy problemy w pokoju i grzeczna prośba o rozwiązanie.",
  "Perdone, tenemos un problema…, no funciona…, está sucio…, falta(n)…, ¿Nos puede…?",
  "Perdone, tengo un problema con la habitación 112. El aire acondicionado no funciona y hace mucho calor. Además, falta una almohada y la ducha está sucia. ¿Me puede cambiar de habitación, por favor? Muchas gracias.",
  ["dwa lub trzy problemy", "faltar albo estar", "grzeczna prośba"],
  25,
  80,
  6,
);
console.log("5A", b.save(), "unit 5 total", renumber(5, A2));

planImages([
  {
    asset: "a2-u5-hotel.png",
    prompt:
      "A young woman with her two older parents and their suitcases at the reception desk of a small charming hotel in an old building, a smiling receptionist behind the counter handing over a key card, warm interior with tiles and plants, photorealistic colour photograph, natural warm light, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
