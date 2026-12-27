// Spanish for Polish speakers — B2 unit 10A (Quisiera proponerle…: advanced politeness, negotiating a contract,
// le agradecería que + imperfect subjunctive, siempre que, false friends) exercises. Complaints and the compound
// future / conditional of probability are 10B.
//   node infrastructure/content-authoring/b2-unit-10a.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u10-deal-pl.webp is the pl-es 10A photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(10, "es-b2-unit-10-negotiating", 0, B2);
// PERCIBIR
b.mc(
  "es-b2-u10a-listen-job",
  "perceive",
  "Dialog: co Marta ma przetłumaczyć?",
  "Catálogo, páginas.",
  ["Katalog liczący dwieście stron.", "List motywacyjny.", "Instrukcję na dwie strony."],
);
b.mc(
  "es-b2-u10a-listen-date",
  "perceive",
  "Dialog: co Marta proponuje zamiast piętnastego?",
  "Termin.",
  ["Oddać całość dwudziestego drugiego.", "Oddać całość trzydziestego.", "Nie tłumaczyć wcale."],
);
b.mc("es-b2-u10a-listen-deal", "perceive", "Dialog: na co się w końcu zgadzają?", "Mitad.", [
  "Połowa piętnastego, jeśli klient sprawdzi glosariusz.",
  "Wszystko piętnastego za tę samą cenę.",
  "Wszystko w lutym.",
]);
b.mc("es-b2-u10a-listen-price", "perceive", "Dialog: o ile Marta podnosi stawkę?", "Porcentaje.", [
  "O dziesięć procent.",
  "O pięć procent.",
  "O połowę.",
]);
b.tf(
  "es-b2-u10a-listen-free",
  "perceive",
  "Dialog: w zamian Marta dołącza darmową korektę.",
  "A cambio.",
  true,
);
b.tf(
  "es-b2-u10a-listen-send",
  "perceive",
  "Dialog: umowę Marta wyśle za tydzień.",
  "Esta tarde.",
  false,
);
// CONECTAR
b.match(
  "es-b2-u10a-match-words",
  "connect",
  "Połącz słowo z polskim odpowiednikiem.",
  "Negocjacje.",
  [
    ["el plazo", "termin"],
    ["la tarifa", "stawka"],
    ["la firma", "podpis"],
    ["el acuerdo", "porozumienie"],
  ],
);
b.mc(
  "es-b2-u10a-friend-firm",
  "connect",
  "Pracujesz w firmie tłumaczeniowej. Co mówisz?",
  "Fałszywy przyjaciel.",
  [
    "Trabajo en una empresa de traducción.",
    "Trabajo en una firma de traducción y sello.",
    "Trabajo en un firmamento de traducción.",
  ],
);
b.mc(
  "es-b2-u10a-friend-compromise",
  "connect",
  "„Zawarli kompromis.” Co wybierasz?",
  "Fałszywy przyjaciel.",
  ["Llegaron a un acuerdo.", "Llegaron a un compromiso de matrimonio.", "Hicieron una firma."],
);
b.tf("es-b2-u10a-polite", "connect", "„Lo veo complicado” bywa grzeczną odmową.", "Kultura.", true);
// ESTRUCTURAR
b.mc("es-b2-u10a-quisiera", "structure", "___ proponerle otra fecha.", "Grzecznie.", [
  "Quisiera",
  "Quiera",
  "Quise",
]);
b.mc(
  "es-b2-u10a-send",
  "structure",
  "Le agradecería que me ___ el contrato.",
  "Imperfecto de subjuntivo.",
  ["enviara", "envía", "enviar"],
);
b.mc(
  "es-b2-u10a-ready",
  "structure",
  "Quisiera que la traducción ___ lista el viernes.",
  "Imperfecto de subjuntivo.",
  ["estuviera", "está", "estará"],
);
b.mc(
  "es-b2-u10a-condition",
  "structure",
  "Acepto, siempre que me ___ la mitad antes.",
  "Warunek.",
  ["paguen", "pagan", "pagarán"],
);
b.mc("es-b2-u10a-importaria", "structure", "¿Le importaría ___ la fecha?", "Bezokolicznik.", [
  "repetir",
  "repita",
  "repitiendo",
]);
b.gap(
  "es-b2-u10a-gap-subj",
  "structure",
  "Uzupełnij w imperfecto de subjuntivo: hacer, poder, contestar.",
  "Po warunkowym.",
  "Le agradecería que ___ un esfuerzo. Me gustaría que ___ venir. Quisiera que me ___ hoy.",
  [
    ["hiciera", "hiciese"],
    ["pudiera", "pudiese"],
    ["contestara", "contestase"],
  ],
);
b.gap(
  "es-b2-u10a-gap-phrases",
  "structure",
  "Uzupełnij: cambio, posible, mucho.",
  "Formuły.",
  "¿Sería ___ el lunes? A ___, incluyo una revisión. Sintiéndolo ___, no puedo.",
  [["posible"], ["cambio"], ["mucho"]],
);
b.tf("es-b2-u10a-quiero", "structure", "„Quisiera” brzmi grzeczniej niż „quiero”.", "Ton.", true);
b.tf(
  "es-b2-u10a-indicative",
  "structure",
  "Po „le agradecería que” stoi presente de indicativo.",
  "Subjuntivo.",
  false,
);
b.match("es-b2-u10a-match-halves", "structure", "Połącz początek z końcem.", "Sens.", [
  ["¿Sería posible", "aplazar la reunión?"],
  ["Le agradecería que", "me respondiera pronto."],
  ["Acepto siempre que", "firmen antes."],
  ["Sintiéndolo mucho,", "no puedo bajar el precio."],
]);
b.order(
  "es-b2-u10a-order-possible",
  "structure",
  "Ułóż: Czy byłoby możliwe oddać to w piątek?",
  "Sería.",
  ["¿Sería posible", "entregarlo", "el", "viernes?"],
);
b.order(
  "es-b2-u10a-order-thanks",
  "structure",
  "Ułóż: Byłabym wdzięczna, gdyby Pan potwierdził termin.",
  "Agradecería.",
  ["Le agradecería", "que", "confirmara", "el plazo."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u10a-soften-1",
  "transform",
  "Zmień na grzeczniej z „quisiera”: Quiero otra fecha.",
  "Quisiera.",
  ["Quisiera otra fecha."],
);
b.ta(
  "es-b2-u10a-soften-2",
  "transform",
  "Zmień z „le agradecería que”: Envíeme el presupuesto.",
  "Imperfecto.",
  [
    "Le agradecería que me enviara el presupuesto.",
    "Le agradecería que me enviase el presupuesto.",
  ],
);
b.ta(
  "es-b2-u10a-soften-3",
  "transform",
  "Zmień z „¿le importaría…?”: Repita la cifra.",
  "Bezokolicznik.",
  ["¿Le importaría repetir la cifra?"],
);
b.ta(
  "es-b2-u10a-condition-ta",
  "transform",
  "Połącz z „siempre que”: Acepto. Me pagan antes.",
  "Subjuntivo.",
  ["Acepto siempre que me paguen antes.", "Acepto, siempre que me paguen antes."],
);
b.ta(
  "es-b2-u10a-fix-subj",
  "transform",
  "Popraw błąd: Le agradecería que me envía el contrato.",
  "Subjuntivo.",
  ["Le agradecería que me enviara el contrato.", "Le agradecería que me enviase el contrato."],
);
b.ta(
  "es-b2-u10a-fix-friend",
  "transform",
  "Popraw: Trabajo en una firma de abogados. (chodzi o przedsiębiorstwo)",
  "Firma.",
  [
    "Trabajo en una empresa de abogados.",
    "Trabajo en un despacho de abogados.",
    "Trabajo en un bufete de abogados.",
  ],
);
// SONAR
b.mc("es-b2-u10a-sound-quisiera", "sound", "Gdzie pada akcent w „quisiera”?", "IE.", [
  "qui-SIE-ra",
  "QUI-sie-ra",
  "qui-sie-RA",
]);
b.mc("es-b2-u10a-sound-thanks", "sound", "Gdzie pada akcent w „agradecería”?", "Koniec.", [
  "a-gra-de-ce-RÍ-a",
  "a-GRA-de-ce-ria",
  "a-gra-DE-ce-ria",
]);
b.tf(
  "es-b2-u10a-sound-rise",
  "sound",
  "W prośbie głos na końcu pytania lekko się unosi.",
  "Intonacja.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u10a-culture-smalltalk",
  "culture",
  "Tekst: od czego często zaczynają się negocjacje w Hiszpanii?",
  "Rozmowa.",
  [
    "Od krótkiej rozmowy o weekendzie czy pogodzie.",
    "Od podpisania umowy.",
    "Od podania ostatecznej ceny.",
  ],
);
b.mc("es-b2-u10a-culture-confirm", "culture", "Co Marta robi po ustaleniach?", "Mail.", [
  "Potwierdza je mailem.",
  "Zapomina o nich.",
  "Dzwoni do szefa klienta.",
]);
b.tf(
  "es-b2-u10a-culture-usted",
  "culture",
  "Z nowym klientem zwykle zaczyna się od usted.",
  "Usted.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u10a-write-offer",
  "express",
  "Napisz mail do klienta: proponujesz inny termin i wyższą stawkę, stawiasz warunek i proponujesz coś w zamian.",
  "Sprawdź: Estimado/a…, quisiera, ¿sería posible?, siempre que + subj., a cambio, formuła końcowa.",
  "Estimado señor Ferrer: quisiera proponerle una nueva fecha de entrega. ¿Sería posible retrasarla al veintidós? Podríamos mantener el día quince para la primera parte, siempre que ustedes nos envíen el glosario antes. La tarifa subiría un diez por ciento; a cambio, incluiremos una revisión sin coste. Quedo a la espera de su respuesta. Atentamente, Marta Nowak.",
  ["quisiera", "¿sería posible?", "siempre que", "a cambio"],
  45,
  110,
  9,
);
b.write(
  "es-b2-u10a-write-reply",
  "express",
  "Odpisz jako klient: odmawiasz grzecznie części propozycji i prosisz o coś.",
  "Sprawdź: sintiéndolo mucho, le agradecería que + imperfecto de subj., formuła końcowa.",
  "Estimada Marta: gracias por su propuesta. Sintiéndolo mucho, no podemos aceptar el día veintidós. Le agradecería que nos enviara la primera parte el quince y el resto el dieciocho. En cuanto al precio, estamos de acuerdo. Un cordial saludo, Luis Ferrer.",
  ["sintiéndolo mucho", "le agradecería que", "acuerdo", "saludo"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "b2-u10-deal.webp",
    prompt:
      "A young dark-haired Spanish woman negotiating with a middle-aged businessman across a small meeting table in a bright Valencia office, printed contract and coffee cups between them, both calm and attentive, winter daylight, photorealistic colour photograph, no readable text, no letters, no logos",
  },
  {
    asset: "b2-u10-deal-pl.webp",
    prompt:
      "A blonde Polish woman negotiating with a middle-aged man in a suit across a meeting table in a modern Warsaw office, documents and tea cups between them, polite concentrated expressions, snow visible through the window, photorealistic colour photograph, no readable text, no letters, no logos",
  },
]);
console.log("B2 10A", b.save(), "unit 10 total", renumber(10, B2));
