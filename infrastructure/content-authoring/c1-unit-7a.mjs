// Spanish for Polish speakers — C1 unit 7A (Cerraría en otoño: press language — condicional de rumor
// cerraría / habría vendido / estaría negociando, presunto, reporting verbs asegurar, señalar, admitir,
// advertir de, desmentir que + subj.) exercises.
//   node infrastructure/content-authoring/c1-unit-7a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u7-bakery.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(7, "es-c1-unit-7-headline", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u7a-listen-queue",
  "perceive",
  "Dialog: dlaczego przed piekarnią jest kolejka?",
  "Según internet…",
  [
    "Bo w internecie napisano, że Nuria zamyka.",
    "Bo Nuria rozdaje chleb za darmo.",
    "Bo zamknięto sąsiednią piekarnię.",
  ],
);
b.mc(
  "es-c1-u7a-listen-buyer",
  "perceive",
  "Dialog: kto według artykułu miał kupić lokal?",
  "Habría vendido el local a…",
  ["Sieć siłowni.", "Apteka.", "Sąsiadka z trzeciego piętra."],
);
b.tf(
  "es-c1-u7a-listen-owner",
  "perceive",
  "Dialog: lokal należy do Nurii.",
  "Llevo treinta años pagando alquiler.",
  false,
);
b.mc("es-c1-u7a-listen-origin", "perceive", "Dialog: skąd wzięła się plotka?", "La del tercero.", [
  "Nuria powiedziała sąsiadce, że zapisała się na siłownię.",
  "Nuria szukała kupca przez agencję.",
  "Carlos zażartował w pracy.",
]);
b.mc(
  "es-c1-u7a-listen-warning",
  "perceive",
  "Dialog: co radzi Carlos?",
  "Mañana nadie se fiará de ti.",
  [
    "Uprzedzić ludzi, że to nieprawda.",
    "Nic nie mówić i dalej sprzedawać.",
    "Pozwać dziennikarza.",
  ],
);
b.mc(
  "es-c1-u7a-listen-admits",
  "perceive",
  "Dialog: do czego Nuria „przyznaje się” w notce Oli?",
  "Admite, eso sí…",
  [
    "Do tego, że zaczęła ćwiczyć pilates.",
    "Do tego, że negocjuje od maja.",
    "Do tego, że podniosła ceny chleba.",
  ],
);
// CONECTAR
b.match(
  "es-c1-u7a-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el titular", "nagłówek"],
    ["la fuente", "źródło"],
    ["la dueña", "właścicielka"],
    ["la cola", "kolejka"],
  ],
);
b.mc("es-c1-u7a-bulo", "connect", "Czym bulo różni się od rumor?", "Prawda czy fałsz?", [
  "Bulo jest fałszywy, a rumor może się potwierdzić.",
  "Bulo dotyczy tylko polityków.",
  "Niczym, to pełne synonimy.",
]);
b.mc(
  "es-c1-u7a-la-del",
  "connect",
  "Sąsiad mówi: Se ha quejado la del quinto. Kto się poskarżył?",
  "Domyślne słowo: vecina.",
  ["Sąsiadka z piątego piętra.", "Piąta osoba w kolejce.", "Kobieta, która przyszła o piątej."],
);
b.tf(
  "es-c1-u7a-fiarse",
  "connect",
  "No me fío de esa web znaczy „nie ufam tej stronie”.",
  "Fiarse de.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u7a-rumour-future",
  "structure",
  "Która wersja nagłówka sygnalizuje niepotwierdzoną wiadomość?",
  "Autor nie ręczy za treść.",
  [
    "El festival se celebraría en julio.",
    "El festival se celebra en julio.",
    "El festival se celebrará en julio.",
  ],
);
b.mc(
  "es-c1-u7a-rumour-past",
  "structure",
  "„Aktor miał podobno odrzucić rolę.” Co napisze gazeta?",
  "Pogłoska o przeszłości.",
  [
    "El actor habría rechazado el papel.",
    "El actor rechazaría el papel ayer.",
    "El actor había rechazado el papel.",
  ],
);
b.mc(
  "es-c1-u7a-rumour-meaning",
  "structure",
  "Co znaczy w wiadomościach: Habría tres heridos?",
  "Haber w condicional.",
  [
    "Podobno są trzy osoby ranne.",
    "Na pewno są trzy osoby ranne.",
    "Były kiedyś trzy osoby ranne.",
  ],
);
b.mc(
  "es-c1-u7a-plan-or-rumour",
  "structure",
  "W którym zdaniu „ma” oddasz przez condicional de rumor?",
  "Plan czy pogłoska?",
  ["Prezes ma podobno odejść w maju.", "Mam jutro zadzwonić do banku.", "Ona ma dwa psy."],
);
b.mc(
  "es-c1-u7a-presunto",
  "structure",
  "W którym zdaniu presunto jest użyte poprawnie?",
  "Zarzut bez wyroku.",
  [
    "La policía busca al presunto autor del robo.",
    "La policía habló con un presunto testigo del robo.",
    "El presunto ladrón fue condenado y ya está en la cárcel.",
  ],
);
b.mc(
  "es-c1-u7a-desmentir",
  "structure",
  "Które zdanie jest poprawne?",
  "Zaprzeczenie wymaga trybu łączącego.",
  [
    "El club desmiente que haya fichado al jugador.",
    "El club desmiente que ha fichado al jugador.",
    "El club desmiente de haber fichado al jugador.",
  ],
);
b.mc(
  "es-c1-u7a-admitir",
  "structure",
  "Firma mówi o własnym błędzie. Który czasownik najlepiej pasuje?",
  "Coś niewygodnego.",
  [
    "La empresa reconoce que se equivocó.",
    "La empresa advierte de que se equivocó.",
    "La empresa desmiente que se equivocara.",
  ],
);
b.match(
  "es-c1-u7a-match-verbs",
  "structure",
  "Połącz czasownik z tym, co dodaje do cytatu.",
  "Czasowniki przytaczające.",
  [
    ["asegurar", "zapewnia"],
    ["advertir", "ostrzega"],
    ["admitir", "przyznaje"],
    ["desmentir", "zaprzecza"],
  ],
);
b.gap(
  "es-c1-u7a-gap-rumour",
  "structure",
  "Uzupełnij jako niepotwierdzone wiadomości: costar (przyszłość), haber comprado (przeszłość), estar (teraz).",
  "Trzy formy condicional.",
  "Las obras ___ dos millones. Una empresa polaca ___ el hotel la semana pasada. El director ___ buscando otro trabajo.",
  [["costarían"], ["habría comprado"], ["estaría"]],
);
b.gap(
  "es-c1-u7a-gap-mood",
  "structure",
  "Uzupełnij czasownikiem ir w dobrym trybie.",
  "Kto zapewnia, a kto zaprzecza?",
  "El alcalde asegura que el metro ___ a funcionar en mayo. El alcalde desmiente que los precios ___ a subir.",
  [["va"], ["vayan"]],
);
b.tf(
  "es-c1-u7a-advertir-de",
  "structure",
  "W znaczeniu „ostrzegać” mówi się advertir de que: Advierten de que habrá tormentas.",
  "Advertir + przyimek.",
  true,
);
b.order(
  "es-c1-u7a-order-rumour",
  "structure",
  "Ułóż: Właścicielka miała podobno sprzedać lokal sieci hoteli.",
  "Habría + imiesłów.",
  ["La propietaria", "habría vendido", "el local", "a una cadena de hoteles."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u7a-to-rumour-close",
  "transform",
  "Zamień fakt w pogłoskę prasową: El cine cierra en enero.",
  "Condicional simple.",
  ["El cine cerraría en enero."],
);
b.ta(
  "es-c1-u7a-to-rumour-signed",
  "transform",
  "Zamień fakt w pogłoskę prasową: La cantante ha firmado un contrato.",
  "Condicional compuesto.",
  ["La cantante habría firmado un contrato."],
);
b.ta(
  "es-c1-u7a-to-fact",
  "transform",
  "Policja potwierdziła. Zamień pogłoskę w fakt (indefinido): Dos hombres habrían entrado por el garaje.",
  "Koniec wątpliwości.",
  ["Dos hombres entraron por el garaje."],
);
b.ta(
  "es-c1-u7a-to-desmentir",
  "transform",
  "Zacznij od: La actriz desmiente que… — Se va a casar.",
  "Subjuntivo po desmentir.",
  ["La actriz desmiente que se vaya a casar.", "La actriz desmiente que vaya a casarse."],
);
b.ta(
  "es-c1-u7a-fix-presunto",
  "transform",
  "Popraw zdanie, wiedząc, że zapadł wyrok: El presunto estafador fue condenado a un año.",
  "Po wyroku nie ma domniemania.",
  ["El estafador fue condenado a un año."],
);
b.ta(
  "es-c1-u7a-translate-source",
  "transform",
  "Powiedz po hiszpańsku: Sąsiad zapewnia, że nic nie widział. (użyj asegurar i pretérito perfecto)",
  "Asegurar que + indicativo.",
  ["Un vecino asegura que no ha visto nada.", "El vecino asegura que no ha visto nada."],
);
// SONAR
b.mc("es-c1-u7a-sound-stress", "sound", "Gdzie pada akcent w cerraría?", "Samogłoska z kreską.", [
  "ce-rra-RÍ-a",
  "ce-RRA-rí-a",
  "ce-rra-rí-A",
]);
b.mc(
  "es-c1-u7a-sound-pair",
  "sound",
  "Lektor mówi [ben-de-RI-a]. Które to słowo?",
  "Policz sylaby.",
  ["vendería", "vendía", "vendida"],
);
b.tf(
  "es-c1-u7a-sound-habria",
  "sound",
  "W habría słychać na początku polskie „h”.",
  "Litera h po hiszpańsku.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u7a-culture-mistake",
  "culture",
  "Tekst: jaki błąd popełniła redakcja?",
  "Una sola fuente.",
  [
    "Nikt nie zadzwonił do właścicielki przed publikacją.",
    "Pomyliła nazwę ulicy.",
    "Opublikowała zdjęcie bez zgody.",
  ],
);
b.mc(
  "es-c1-u7a-culture-clients",
  "culture",
  "Tekst: co zrobili klienci po przeczytaniu wiadomości?",
  "«El último pan».",
  [
    "Stali godzinami w kolejce po chleb.",
    "Przestali kupować u Nurii.",
    "Napisali petycję do ratusza.",
  ],
);
b.tf(
  "es-c1-u7a-culture-style",
  "culture",
  "Niektóre podręczniki stylu odradzają dziennikarzom condicional de rumor, choć gramatycznie jest poprawny.",
  "Gramatyka a dobre dziennikarstwo.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u7a-write-rumour",
  "express",
  "Napisz krótką wiadomość na portal: niepotwierdzona pogłoska o znanym miejscu w twoim mieście. Dodaj nagłówek, trzy formy condicional i jedno źródło.",
  "Sprawdź: condicional simple dla teraźniejszości i przyszłości, habría + imiesłów dla przeszłości, asegurar albo señalar przy źródle, żadnego zdania, które udaje pewność.",
  "El Café Central se convertiría en un banco. El café más conocido de la ciudad cerraría sus puertas después del verano. Según ha podido saber este periódico, los dueños habrían recibido una oferta de un banco extranjero y estarían negociando el precio. Un camarero asegura que no sabe nada, pero señala que hace un mes visitaron el local dos hombres con traje. El ayuntamiento no ha querido hacer comentarios.",
  ["trzy formy condicional", "źródło", "styl prasowy"],
  45,
  110,
  9,
);
b.write(
  "es-c1-u7a-write-correction",
  "express",
  "Jesteś właścicielem miejsca z tej pogłoski. Napisz do gazety prośbę o sprostowanie. Użyj desmentir que, admitir que i słowa fuente.",
  "Sprawdź: subjuntivo po desmentir que, indicativo po admitir que, grzeczna forma usted, konkretna prośba na końcu.",
  "Señor director: Soy la dueña del Café Central y desmiento que vayamos a cerrar. No hemos recibido ninguna oferta. Admito que dos señores visitaron el local, pero eran los técnicos del aire acondicionado. Me sorprende que nadie me llamara antes de publicar la noticia: una sola fuente no es suficiente. Le ruego que publique una rectificación mañana mismo. Un saludo, Marta Gil.",
  ["tryby", "forma usted", "prośba"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u7-bakery.webp",
    prompt:
      "A small traditional bakery in Valencia on a sunny July morning with a long queue of neighbours stretching down the pavement: at the counter a friendly baker in her late fifties in a white apron holds a bunch of flowers and shrugs, laughing, in front of her a young blonde woman shows her a phone (screen not readable) and a man in his late forties laughs, shelves of golden bread behind, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 7A", b.save(), "unit 7 total", renumber(7, C1));
