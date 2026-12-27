// Spanish for Polish speakers — C1 unit 3B (No es eso, sino…: contrast connectors in an appraisal — pero vs sino,
// sino que, no solo… sino también, ahora bien, sin embargo, no obstante, en cambio, aun así, de todos modos) exercises.
//   node infrastructure/content-authoring/c1-unit-3b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u3-appraisal.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(3, "es-c1-unit-3-feedback", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u3b-listen-overall",
  "perceive",
  "Dialog: jak Amparo ocenia ogólnie pracę Oli?",
  "En general…",
  ["Jako świetną, z kilkoma rzeczami do poprawy.", "Jako słabą.", "Nie ocenia jej wcale."],
);
b.mc(
  "es-c1-u3b-listen-problem1",
  "perceive",
  "Dialog: jaki jest pierwszy problem?",
  "Muy al final.",
  [
    "Ola mówi o problemach w ostatniej chwili.",
    "Ola oddaje prace po terminie.",
    "Ola spóźnia się do biura.",
  ],
);
b.mc("es-c1-u3b-listen-why", "perceive", "Dialog: dlaczego Ola tak robi?", "Prefiero…", [
  "Bo woli rozwiązywać problemy sama.",
  "Bo chce coś ukryć.",
  "Bo Amparo nie odpisuje na maile.",
]);
b.tf(
  "es-c1-u3b-listen-spanish",
  "perceive",
  "Dialog: Amparo uważa, że prezentacje Oli są słabe z powodu jej hiszpańskiego.",
  "No es el idioma, sino…",
  false,
);
b.mc(
  "es-c1-u3b-listen-raise",
  "perceive",
  "Dialog: jaka jest w tym roku ogólna podwyżka?",
  "Subida general.",
  ["Trzy procent.", "Trzydzieści procent.", "Nie ma podwyżki."],
);
b.mc("es-c1-u3b-listen-request", "perceive", "Dialog: o co prosi Ola?", "No más dinero, sino…", [
  "O jeden dzień pracy zdalnej więcej.",
  "O większą podwyżkę.",
  "O dłuższy urlop.",
]);
// CONECTAR
b.match(
  "es-c1-u3b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el sueldo", "pensja"],
    ["la subida", "podwyżka"],
    ["ensayar", "przećwiczyć"],
    ["la dirección", "zarząd"],
  ],
);
b.mc("es-c1-u3b-corto", "connect", "Co znaczy Me quedé corta con la comida?", "Quedarse corto.", [
  "Zrobiłam za mało jedzenia.",
  "Zjadłam za mało.",
  "Jedzenie było za krótko w piekarniku.",
]);
b.mc("es-c1-u3b-ya-que", "connect", "Kiedy mówisz ya que estamos?", "Nowy temat.", [
  "Kiedy przy okazji otwierasz nowy temat.",
  "Kiedy kończysz rozmowę.",
  "Kiedy przepraszasz za spóźnienie.",
]);
b.tf("es-c1-u3b-bajada", "connect", "Przeciwieństwem subida jest bajada.", "Subir / bajar.", true);
// ESTRUCTURAR
b.match(
  "es-c1-u3b-match-connectors",
  "structure",
  "Połącz łącznik z polskim odpowiednikiem.",
  "Łączniki kontrastu.",
  [
    ["sino", "tylko, lecz (po przeczeniu)"],
    ["en cambio", "natomiast"],
    ["aun así", "mimo to"],
    ["de todos modos", "tak czy inaczej"],
  ],
);
b.mc("es-c1-u3b-pero-sino", "structure", "Które zdanie jest poprawne?", "Poprawka po przeczeniu.", [
  "No es mi hermano, sino mi primo.",
  "No es mi hermano, pero mi primo.",
  "No es mi hermano, sino que mi primo.",
]);
b.mc("es-c1-u3b-pero-ok", "structure", "Które zdanie jest poprawne?", "Pero dodaje informację.", [
  "No tengo coche, pero tengo bici.",
  "No tengo coche, sino tengo bici.",
  "No tengo coche, sino que bici.",
]);
b.mc(
  "es-c1-u3b-sino-que",
  "structure",
  "Uzupełnij: No es que no quiera, ___ no puedo.",
  "Zdanie po sino.",
  ["sino que", "sino", "pero que"],
);
b.mc("es-c1-u3b-no-solo", "structure", "Które zdanie jest poprawne?", "No solo… sino también.", [
  "No solo habla inglés, sino también árabe.",
  "No solo habla inglés, pero también árabe.",
  "No solo habla inglés, sino que también árabe.",
]);
b.mc(
  "es-c1-u3b-en-cambio",
  "structure",
  "Gdzie en cambio pasuje najlepiej?",
  "Dwie różne rzeczy.",
  [
    "Mi hermana es muy ordenada; en cambio, yo soy un desastre.",
    "Llovía mucho; en cambio, salimos a pasear.",
    "Estudió mucho; en cambio, aprobó.",
  ],
);
b.mc("es-c1-u3b-formal", "structure", "Który łącznik jest najbardziej formalny?", "Rejestr.", [
  "no obstante",
  "pero",
  "de todos modos",
]);
b.tf(
  "es-c1-u3b-ahora-bien",
  "structure",
  "Ahora bien często wprowadza zastrzeżenie po pochwale: El informe es bueno. Ahora bien, es largo.",
  "Staranne.",
  true,
);
b.gap(
  "es-c1-u3b-gap-sino",
  "structure",
  "Uzupełnij pero, sino albo sino que.",
  "Dodanie czy poprawka?",
  "No vino Carlos, ___ Amparo. No llegó tarde, ___ se perdió. Es caro, ___ merece la pena.",
  [["sino"], ["sino que"], ["pero"]],
);
b.gap(
  "es-c1-u3b-gap-connectors",
  "structure",
  "Uzupełnij: sin embargo, en cambio, aun así.",
  "Jednak, natomiast, mimo to.",
  "El proyecto era difícil; ___, lo terminamos a tiempo. Ola prefiere el diseño; Carlos, ___, prefiere los números. Me dijeron que no; ___, volví a intentarlo.",
  [["sin embargo", "aun así"], ["en cambio"], ["aun así", "sin embargo"]],
);
b.order(
  "es-c1-u3b-order-problem",
  "structure",
  "Ułóż: Problemem nie jest czas, tylko pieniądze.",
  "No A, sino B.",
  ["El problema", "no es el tiempo,", "sino el dinero."],
);
b.order(
  "es-c1-u3b-order-nosolo",
  "structure",
  "Ułóż: Nie tylko dla mnie, ale też dla zespołu.",
  "No solo… sino también.",
  ["No solo", "para mí,", "sino también", "para el equipo."],
);
// TRANSFORMAR
b.ta("es-c1-u3b-fix-pero", "transform", "Popraw błąd: No quiero té, pero café.", "Sino.", [
  "No quiero té, sino café.",
]);
b.ta(
  "es-c1-u3b-to-sino-que",
  "transform",
  "Połącz z no es que…, sino que…: No llegas tarde. Me avisas tarde.",
  "No es que + subjuntivo, sino que + indicativo.",
  [
    "No es que llegues tarde, sino que me avisas tarde.",
    "No es que llegues tarde, sino que avisas tarde.",
  ],
);
b.ta(
  "es-c1-u3b-translate-natomiast",
  "transform",
  "Powiedz po hiszpańsku: Moja siostra mieszka w Madrycie, natomiast ja mieszkam w Walencji.",
  "En cambio.",
  [
    "Mi hermana vive en Madrid; en cambio, yo vivo en Valencia.",
    "Mi hermana vive en Madrid, en cambio yo vivo en Valencia.",
    "Mi hermana vive en Madrid; yo, en cambio, vivo en Valencia.",
  ],
);
b.ta(
  "es-c1-u3b-translate-not-only",
  "transform",
  "Powiedz po hiszpańsku: Nie tylko projektuje, ale też prezentuje.",
  "Przed odmienionym czasownikiem: sino que también.",
  ["No solo diseña, sino que también presenta.", "No solo diseña sino que también presenta."],
);
b.ta(
  "es-c1-u3b-formalize",
  "transform",
  "Zamień pero na bardziej formalny łącznik i zacznij nowe zdanie: El resultado es bueno, pero hay que mejorar el plazo.",
  "Sin embargo / no obstante.",
  [
    "El resultado es bueno. Sin embargo, hay que mejorar el plazo.",
    "El resultado es bueno. No obstante, hay que mejorar el plazo.",
    "El resultado es bueno. Ahora bien, hay que mejorar el plazo.",
  ],
);
b.ta(
  "es-c1-u3b-translate-aun-asi",
  "transform",
  "Powiedz po hiszpańsku: Powiedzieli nie. Mimo to spróbuję jeszcze raz.",
  "Aun así.",
  [
    "Dijeron que no. Aun así, lo voy a intentar otra vez.",
    "Dijeron que no. Aun así, voy a intentarlo otra vez.",
    "Me dijeron que no. Aun así, lo intentaré otra vez.",
  ],
);
// SONAR
b.mc(
  "es-c1-u3b-sound-contrast",
  "sound",
  "Gdzie padają mocne akcenty w no es el idioma, sino los nervios?",
  "Kontrast w głosie.",
  ["Na idioma i nervios.", "Na no i sino.", "Na es i los."],
);
b.mc("es-c1-u3b-sound-pause", "sound", "Co robisz po sin embargo w mowie?", "Sygnał.", [
  "Krótką pauzę: teraz przychodzi ważna część.",
  "Przyspieszam bez pauzy.",
  "Ściszam głos do szeptu.",
]);
b.tf(
  "es-c1-u3b-sound-sino",
  "sound",
  "W sino akcent pada na pierwszą sylabę: [SI-no].",
  "Sino.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u3b-culture-pagas",
  "culture",
  "Tekst: ile pag rocznie dostaje wielu Hiszpanów?",
  "Catorce.",
  [
    "Czternaście: dwanaście miesięcznych i dwie dodatkowe.",
    "Dwanaście, bez dodatkowych.",
    "Trzynaście, z jedną na urodziny.",
  ],
);
b.mc(
  "es-c1-u3b-culture-ask",
  "culture",
  "Tekst: o co warto dopytać, kiedy ktoś podaje swoją pensję?",
  "Bruto, pagas…",
  [
    "Czy to brutto rocznie, ile pag i przed czy po podatkach.",
    "Czy pensja jest w euro.",
    "W jakim banku ma konto.",
  ],
);
b.tf(
  "es-c1-u3b-culture-remote",
  "culture",
  "Tekst: według prawa z 2021 roku praca zdalna musi być dobrowolna i uzgodniona na piśmie.",
  "Trabajo a distancia.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u3b-write-appraisal",
  "express",
  "Jesteś szefem. Napisz krótką ocenę pracownika: pochwała, dwie rzeczy do poprawy i propozycja. Użyj co najmniej pięciu różnych łączników kontrastu.",
  "Sprawdź: ahora bien albo sin embargo po pochwale, no es que…, sino que…, en cambio, no solo…, sino también, aun así albo de todos modos; interpunkcja po łącznikach.",
  "Marta, este año tu trabajo ha sido muy bueno: no solo has cumplido los plazos, sino que también has ayudado a los nuevos. Ahora bien, hay dos cosas que mejorar. No es que tus informes estén mal, sino que son demasiado largos. Por otro lado, con los clientes hablas con mucha seguridad; en cambio, en las reuniones internas casi no participas. Sé que te cuesta. Aun así, me gustaría que el próximo trimestre presentaras tú el resumen mensual. De todos modos, lo hablamos con calma la semana que viene.",
  ["pochwała", "dwie uwagi", "pięć łączników", "propozycja"],
  60,
  130,
  9,
);
b.write(
  "es-c1-u3b-write-negotiate",
  "express",
  "Napisz maila do szefa: podwyżka jest już ustalona, ale chcesz wynegocjować inne warunki (praca zdalna, szkolenie, elastyczne godziny).",
  "Sprawdź: rozumiem sytuację + no obstante / aun así, no…, sino…, no solo…, sino también, uprzejmy ton, konkretna propozycja.",
  "Hola, Amparo: Entiendo que la subida de este año es igual para todos y me parece justo. Aun así, me gustaría proponerte algo: no más sueldo, sino un curso de presentaciones en inglés. No solo me ayudaría a mí, sino también al equipo, porque cada vez tenemos más clientes extranjeros. No obstante, si este año no es posible, ¿podríamos hablar de un horario más flexible los viernes? Gracias de antemano. Un saludo, Ola.",
  ["kontekst", "propozycja z no…, sino…", "uprzejme zakończenie"],
  45,
  110,
  9,
);
planImages([
  {
    asset: "c1-u3-appraisal.webp",
    prompt:
      "An annual appraisal conversation in a bright small office in Valencia: a woman manager in her fifties with reading glasses smiles encouragingly across a desk at a young blonde woman who listens attentively with a notebook, two coffee cups and a laptop with a blank screen on the desk, plants and a window with winter sun, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 3B", b.save(), "unit 3 total", renumber(3, C1));
