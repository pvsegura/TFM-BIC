// Spanish for Polish speakers — B1 unit 8B (Una reclamación por escrito: solicito que, hasta que / en cuanto + subjunctive, consumer rights) exercises.
//   node infrastructure/content-authoring/b1-unit-8b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u8-sofa.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(8, "es-b1-unit-8-complaint", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u8b-listen-problem",
  "perceive",
  "Dialog: co jest nie tak z kanapą?",
  "Llegó una semana tarde, y además tiene una mancha enorme.",
  ["Przyszła za późno i z plamą.", "Jest za mała.", "Ma zły kolor."],
);
b.tf(
  "es-b1-u8b-listen-phone",
  "perceive",
  "Dialog: sklep od razu odebrał telefon i obiecał wymianę.",
  "En la tienda nadie contesta al teléfono.",
  false,
);
b.mc(
  "es-b1-u8b-listen-wants",
  "perceive",
  "Dialog: czego chce Ola?",
  "Solicito que me cambien el sofá sin coste adicional.",
  ["Nowej kanapy bez dodatkowych kosztów.", "Zwrotu pieniędzy.", "Rabatu na następne zakupy."],
);
b.mc(
  "es-b1-u8b-listen-photos",
  "perceive",
  "Dialog: po co Ola dołącza zdjęcia?",
  "Adjunta las fotos para que comprueben el daño.",
  ["Żeby sklep sprawdził uszkodzenie.", "Żeby pokazać nowe mieszkanie.", "Żeby sprzedać kanapę."],
);
b.mc(
  "es-b1-u8b-listen-omic",
  "perceive",
  "Dialog: co zrobić, jeśli sklep nie odpowie?",
  "Entonces vas a la OMIC, la oficina del consumidor del ayuntamiento.",
  [
    "Pójść do biura konsumenta w urzędzie miasta.",
    "Napisać na forum.",
    "Zatrzymać kanapę za darmo.",
  ],
);
b.mc(
  "es-b1-u8b-listen-armchair",
  "perceive",
  "Dialog: pod jakim warunkiem Javier pożyczy Oli fotel?",
  "Con una condición: sin que comas nada encima.",
  ["Że nie będzie na nim nic jeść.", "Że odda go w piątek.", "Że zapłaci za transport."],
);
// CONECTAR
b.match(
  "es-b1-u8b-match-words",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo reklamacji.",
  [
    ["el pedido", "zamówienie"],
    ["el daño", "uszkodzenie"],
    ["el reembolso", "zwrot pieniędzy"],
    ["el archivo adjunto", "załącznik"],
  ],
);
b.match(
  "es-b1-u8b-match-formulas",
  "connect",
  "Połącz zwroty z tłumaczeniem.",
  "Formuły reklamacji.",
  [
    ["Me pongo en contacto con ustedes", "Kontaktuję się z Państwem"],
    ["Les adjunto la factura.", "W załączniku przesyłam fakturę."],
    ["a la mayor brevedad", "jak najszybciej"],
    ["De lo contrario", "W przeciwnym razie"],
  ],
);
b.mc(
  "es-b1-u8b-devolver",
  "connect",
  "„Chcę, żeby zwrócili mi pieniądze.” Jaki czasownik wybierasz?",
  "Devolver el dinero.",
  [
    "Quiero que me devuelvan el dinero.",
    "Quiero que me vuelvan el dinero.",
    "Quiero que me reclamen el dinero.",
  ],
);
b.mc("es-b1-u8b-recibo", "connect", "Co znaczy el recibo?", "Nie „odbiór”.", [
  "Paragon, pokwitowanie.",
  "Recepta.",
  "Recepcja w hotelu.",
]);
// ESTRUCTURAR
b.gap(
  "es-b1-u8b-gap-future",
  "structure",
  "Uzupełnij czasownikami llegar, cambiar, recibir (mówisz o przyszłości).",
  "Hasta que / en cuanto / cuando + subjuntivo.",
  "En cuanto ___ el sofá, te aviso. No pago hasta que me lo ___. Cuando ___ la respuesta, te llamo.",
  [["llegue"], ["cambien"], ["reciba"]],
);
b.gap(
  "es-b1-u8b-gap-past",
  "structure",
  "Uzupełnij czasownikami llegar, cambiar (mówisz o przeszłości).",
  "Przeszłość: indicativo.",
  "En cuanto ___ el sofá, te avisé. No pagué hasta que me lo ___.",
  [["llegó"], ["cambiaron"]],
);
b.mc(
  "es-b1-u8b-hasta-que",
  "structure",
  "„Nie zapłacę, dopóki nie wymienią mi kanapy.” Co wybierasz?",
  "Hasta que + subjuntivo, bez futuro.",
  [
    "No pagaré hasta que me cambien el sofá.",
    "No pagaré hasta que me cambiarán el sofá.",
    "No pagaré hasta que me cambian el sofá.",
  ],
);
b.mc(
  "es-b1-u8b-en-cuanto",
  "structure",
  "„Jak tylko otrzymam odpowiedź, napiszę.” Co wybierasz?",
  "En cuanto + subjuntivo.",
  [
    "En cuanto reciba la respuesta, les escribiré.",
    "En cuanto recibiré la respuesta, les escribiré.",
    "En cuanto recibo la respuesta, les escribiré.",
  ],
);
b.mc(
  "es-b1-u8b-solicito",
  "structure",
  "„Wnoszę o zwrot pieniędzy.” Co wybierasz?",
  "Solicito que + subjuntivo.",
  [
    "Solicito que me devuelvan el dinero.",
    "Solicito que me devuelven el dinero.",
    "Solicito que me devolverán el dinero.",
  ],
);
b.gap(
  "es-b1-u8b-gap-para-sin",
  "structure",
  "Uzupełnij czasownikami comprobar, estar.",
  "Para que / sin que + subjuntivo.",
  "Les adjunto las fotos para que ___ el daño. No quiero que se lleven el sofá sin que yo ___ en casa.",
  [["comprueben"], ["esté"]],
);
b.match(
  "es-b1-u8b-match-mood",
  "structure",
  "Przyszłość czy przeszłość? Połącz początek z końcem.",
  "Przyszłość: subjuntivo; przeszłość: indicativo.",
  [
    ["En cuanto llegue,", "te llamaré."],
    ["En cuanto llegó,", "me llamó."],
    ["Esperaré hasta que", "me contesten."],
    ["Esperé hasta que", "me contestaron."],
  ],
);
b.order(
  "es-b1-u8b-order-structure",
  "structure",
  "Ułóż części reklamacji we właściwej kolejności.",
  "Cel, fakty, żądanie, termin.",
  [
    "Me pongo en contacto con ustedes…",
    "El 2 de diciembre compré…",
    "Solicito que…",
    "De lo contrario…",
  ],
);
b.mc(
  "es-b1-u8b-facts-tense",
  "structure",
  "Opisujesz fakty w reklamacji. Który czas jest najlepszy?",
  "Fakty z datami: pretérito indefinido.",
  [
    "El 2 de diciembre compré el sofá y llegó el 16.",
    "El 2 de diciembre compraba el sofá y llegaba el 16.",
    "El 2 de diciembre compraré el sofá y llegará el 16.",
  ],
);
b.tf(
  "es-b1-u8b-no-negation",
  "structure",
  "Polskie „dopóki nie przyjdą” najprościej przetłumaczyć jako hasta que vengan, bez no.",
  "Hasta que już zawiera sens „dopóki nie”.",
  true,
);
b.order(
  "es-b1-u8b-order-until",
  "structure",
  "Ułóż: Nie będę jej używać, dopóki nie przyjadą jej odebrać.",
  "Hasta que + subjuntivo.",
  ["No voy a usarlo", "hasta que", "vengan", "a recogerlo."],
);
b.mc(
  "es-b1-u8b-despues-de-que",
  "structure",
  "„Zapłacę po tym, jak przyniosą nową kanapę.” Co wybierasz?",
  "Después de que + subjuntivo przy przyszłości.",
  [
    "Pagaré después de que traigan el sofá nuevo.",
    "Pagaré después de que traerán el sofá nuevo.",
    "Pagaré después que traen el sofá nuevo.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u8b-join-hasta",
  "transform",
  "Połącz zdania przez hasta que: No uso el sofá. Ustedes lo cambian (w przyszłości).",
  "Cambian → cambien.",
  [
    "No uso el sofá hasta que lo cambien.",
    "No voy a usar el sofá hasta que lo cambien.",
    "No usaré el sofá hasta que lo cambien.",
  ],
);
b.ta(
  "es-b1-u8b-join-en-cuanto",
  "transform",
  "Połącz zdania przez en cuanto: Recibo el dinero. Les escribo (w przyszłości).",
  "Recibo → reciba.",
  ["En cuanto reciba el dinero, les escribo.", "En cuanto reciba el dinero, les escribiré."],
);
b.ta(
  "es-b1-u8b-request",
  "transform",
  "Zamień na żądanie z Solicito que: Quiero el reembolso. → Ustedes me devuelven el dinero.",
  "Devuelven → devuelvan.",
  ["Solicito que me devuelvan el dinero."],
);
b.ta(
  "es-b1-u8b-translate-attach",
  "transform",
  "Napisz po hiszpańsku: W załączniku przesyłam fakturę.",
  "Les adjunto…",
  ["Les adjunto la factura.", "Le adjunto la factura."],
);
b.ta(
  "es-b1-u8b-translate-sheet",
  "transform",
  "Poproś w restauracji o formularz reklamacyjny, zaczynając od ¿Me da.",
  "Hoja de reclamaciones.",
  [
    "¿Me da una hoja de reclamaciones?",
    "¿Me da la hoja de reclamaciones?",
    "¿Me da una hoja de reclamaciones, por favor?",
  ],
);
b.ta(
  "es-b1-u8b-translate-otherwise",
  "transform",
  "Napisz po hiszpańsku: W przeciwnym razie zwrócę się do OMIC.",
  "De lo contrario, acudiré…",
  ["De lo contrario, acudiré a la OMIC."],
);
// SONAR
b.mc(
  "es-b1-u8b-sound-plural",
  "sound",
  "Jak piszemy liczbę mnogą od reclamación?",
  "Tylda znika.",
  ["reclamaciones", "reclamaciónes", "reclamacions"],
);
b.mc(
  "es-b1-u8b-sound-stress",
  "sound",
  "Gdzie pada akcent w habitaciones?",
  "Na tej samej sylabie co w habitación.",
  ["ha-bi-ta-CIO-nes", "HA-bi-ta-cio-nes", "ha-bi-ta-cio-NES"],
);
b.tf(
  "es-b1-u8b-sound-same",
  "sound",
  "W condición i condiciones akcent pada na tę samą sylabę: -CIÓN / -CIO-.",
  "Zmienia się tylko pisownia.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u8b-culture-hojas",
  "culture",
  "Co to są hojas de reclamaciones?",
  "Każdy lokal musi je mieć.",
  [
    "Oficjalne formularze reklamacyjne, które sklep musi dać klientowi.",
    "Ulotki z promocjami.",
    "Rachunki z restauracji.",
  ],
);
b.mc(
  "es-b1-u8b-culture-days",
  "culture",
  "Ile dni masz zwykle w UE na odstąpienie od zakupu przez internet bez podawania powodu?",
  "Derecho de desistimiento.",
  ["14 dni od otrzymania towaru.", "3 dni od zamówienia.", "30 dni od zapłaty."],
);
b.tf(
  "es-b1-u8b-read-price",
  "culture",
  "Tekst Reclamación: pedido 48213: Ola żąda zwrotu 640 euro.",
  "Solicito que me cambien el sofá por uno nuevo.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u8b-write-flight",
  "express",
  "Linia lotnicza zgubiła twoją walizkę i po tygodniu nadal jej nie ma. Napisz reklamację.",
  "Sprawdź: formuła początkowa, fakty z datami, solicito que + subjuntivo, hasta que / en cuanto, załączniki, de lo contrario.",
  "Estimados señores: Me pongo en contacto con ustedes para presentar una reclamación. El 3 de marzo viajé de Varsovia a Málaga en el vuelo IB3215 y mi maleta no llegó. Ese mismo día rellené el formulario en el aeropuerto, pero una semana después todavía no sé nada. Les adjunto el formulario y las facturas de la ropa que tuve que comprar. Solicito que me devuelvan esos gastos y que me envíen la maleta a casa en cuanto la encuentren. Les ruego que me respondan a la mayor brevedad. De lo contrario, acudiré a la oficina del consumidor. Atentamente, Piotr Wiśniewski",
  [
    "Me pongo en contacto…",
    "pretérito indefinido z datami",
    "solicito que + subjuntivo",
    "en cuanto / hasta que",
  ],
  60,
  130,
  9,
);
b.write(
  "es-b1-u8b-write-hotel",
  "express",
  "Pokój hotelowy był zupełnie inny niż na zdjęciach. Napisz krótką reklamację do hotelu po powrocie.",
  "Sprawdź: fakty, para que + subjuntivo przy załącznikach, solicito que…, formuła końcowa.",
  "Estimada señora: Le escribo para presentar una reclamación sobre mi estancia en su hotel del 10 al 13 de agosto, reserva número 7720. En su página web la habitación tenía vistas al mar y terraza, pero me dieron una habitación interior, sin ventana y con mucho ruido. Pedí un cambio en recepción, pero me dijeron que no había otras habitaciones. Le adjunto fotos para que compruebe la diferencia. Solicito que me devuelvan la diferencia de precio. Quedo a la espera de su respuesta. Atentamente, Agata Lewandowska",
  ["Le escribo para…", "fakty z datami", "para que + subjuntivo", "solicito que"],
  50,
  120,
  9,
);
console.log("B1 8B", b.save(), "unit 8 total", renumber(8, B1));

planImages([
  {
    asset: "b1-u8-sofa.webp",
    prompt:
      "A young woman sitting on the floor of a bright Spanish living room next to a brand-new grey sofa with a big visible stain on the middle seat, typing on a laptop on her knees with a determined face, her male friend standing next to her holding a phone up to take a photo of the stain, cardboard packaging and plastic wrap on the floor, daylight, photorealistic colour photograph, no text, no letters, no readable screen, no logos",
  },
]);
