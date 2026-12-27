// Spanish for Polish speakers — B2 unit 10B (Se habrá caído la línea: complaints, compound future and conditional of
// probability, me habría gustado que) exercises.
//   node infrastructure/content-authoring/b2-unit-10b.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u10-router-pl.webp is the pl-es 10B photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(10, "es-b2-unit-10-complaints", 400, B2);
// PERCIBIR
b.mc("es-b2-u10b-listen-problem", "perceive", "Dialog: z czym dzwoni Ola?", "Internet.", [
  "Od trzech dni nie ma internetu.",
  "Dostała zły rachunek za prąd.",
  "Chce zmienić numer telefonu.",
]);
b.mc("es-b2-u10b-listen-neighbours", "perceive", "Dialog: co z sąsiadami?", "Vecinos.", [
  "Mają połączenie.",
  "Też nie mają internetu.",
  "Wyprowadzili się.",
]);
b.mc("es-b2-u10b-listen-demand", "perceive", "Dialog: czego żąda Ola?", "Factura.", [
  "Odliczenia trzech dni od rachunku.",
  "Darmowego telefonu.",
  "Rozwiązania umowy.",
]);
b.mc("es-b2-u10b-listen-visit", "perceive", "Dialog: kiedy ma przyjść technik?", "Mañana.", [
  "Jutro między dziewiątą a dwunastą.",
  "Dzisiaj wieczorem.",
  "Za tydzień.",
]);
b.tf(
  "es-b2-u10b-listen-router",
  "perceive",
  "Dialog: Ola nie próbowała uruchomić routera ponownie.",
  "Dos veces.",
  false,
);
b.tf(
  "es-b2-u10b-listen-number",
  "perceive",
  "Dialog: konsultant wyśle numer zgłoszenia mailem.",
  "Correo.",
  true,
);
// CONECTAR
b.match(
  "es-b2-u10b-match-words",
  "connect",
  "Połącz słowo z polskim odpowiednikiem.",
  "Reklamacja.",
  [
    ["la avería", "awaria"],
    ["la factura", "rachunek"],
    ["descontar", "odliczyć"],
    ["la conexión", "połączenie"],
  ],
);
b.mc(
  "es-b2-u10b-friend",
  "connect",
  "„Widziałam reklamę w telewizji.” Co wybierasz?",
  "Fałszywy przyjaciel.",
  [
    "He visto un anuncio en la tele.",
    "He visto una reclamación en la tele.",
    "He visto un reclamo de cliente en la tele.",
  ],
);
b.mc("es-b2-u10b-complaint", "connect", "Gdzie w sklepie spisuje się skargę?", "Hojas.", [
  "En las hojas de reclamaciones.",
  "En el anuncio.",
  "En el menú.",
]);
b.tf("es-b2-u10b-incident", "connect", "Warto zapisać numer zgłoszenia.", "Dane.", true);
// ESTRUCTURAR
b.mc("es-b2-u10b-habra", "structure", "Ana no contesta. ___ salido.", "Przypuszczenie.", [
  "Habrá",
  "Ha",
  "Habría de",
]);
b.mc("es-b2-u10b-habran", "structure", "Mis vecinos ___ arreglado el router.", "3. os. l. mn.", [
  "habrán",
  "habrá",
  "habrían de",
]);
b.mc(
  "es-b2-u10b-participle",
  "structure",
  "Las entradas se habrán ___.",
  "Participio nieodmienne.",
  ["agotado", "agotadas", "agotada"],
);
b.mc(
  "es-b2-u10b-habria",
  "structure",
  "„Technik mógł przyjść wczoraj (ale nie przyszedł).”",
  "Niezrealizowane.",
  [
    "El técnico habría podido venir ayer.",
    "El técnico habrá podido venir ayer.",
    "El técnico podrá haber venir ayer.",
  ],
);
b.mc(
  "es-b2-u10b-serian",
  "structure",
  "Gdy wróciłam, ___ las once.",
  "Przypuszczenie o godzinie.",
  ["serían", "son", "serán"],
);
b.gap(
  "es-b2-u10b-gap-compound",
  "structure",
  "Uzupełnij: caer (habrá), arreglar (habrán), poder (habría).",
  "Compuesto.",
  "Se ___ la línea. Ya lo ___ los vecinos. El técnico ___ venir antes.",
  [["habrá caído"], ["habrán arreglado"], ["habría podido"]],
);
b.gap(
  "es-b2-u10b-gap-phrases",
  "structure",
  "Uzupełnij: sin, exijo, paciencia.",
  "Formuły.",
  "Llevo dos días ___ luz. ___ que me devuelvan el dinero. Gracias por su ___.",
  [["sin"], ["Exijo", "exijo"], ["paciencia"]],
);
b.tf(
  "es-b2-u10b-sure",
  "structure",
  "Jeśli widziałeś coś na własne oczy, użyj „habrá”.",
  "Pewność.",
  false,
);
b.tf(
  "es-b2-u10b-habria-unreal",
  "structure",
  "„Habría podido” mówi o czymś, co się nie stało.",
  "Niezrealizowane.",
  true,
);
b.match("es-b2-u10b-match-halves", "structure", "Połącz sytuację z przypuszczeniem.", "Sens.", [
  ["La calle está mojada:", "habrá llovido."],
  ["No encuentro las llaves:", "me las habré dejado en la oficina."],
  ["No ha venido el técnico:", "habrá habido una avería."],
  ["Las luces están apagadas:", "se habrán ido a dormir."],
]);
b.order("es-b2-u10b-order-line", "structure", "Ułóż: Pewnie padła linia w okolicy.", "Habrá.", [
  "Se habrá",
  "caído",
  "la línea",
  "en la zona.",
]);
b.order(
  "es-b2-u10b-order-wish",
  "structure",
  "Ułóż: Wolałabym, żeby mnie uprzedzili.",
  "Me habría.",
  ["Me habría", "gustado", "que", "me avisaran."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u10b-to-guess-1",
  "transform",
  "Powiedz jako przypuszczenie: Probablemente ha salido.",
  "Habrá.",
  ["Habrá salido."],
);
b.ta(
  "es-b2-u10b-to-guess-2",
  "transform",
  "Powiedz jako przypuszczenie: Probablemente han cerrado.",
  "Habrán.",
  ["Habrán cerrado."],
);
b.ta(
  "es-b2-u10b-to-complaint",
  "transform",
  "Zażądaj grzecznie: Cambien el router. (użyj «me gustaría que»)",
  "Subjuntivo.",
  ["Me gustaría que cambiaran el router.", "Me gustaría que cambiasen el router."],
);
b.ta(
  "es-b2-u10b-translate",
  "transform",
  "Powiedz po hiszpańsku: Od trzech dni nie mam internetu.",
  "Llevar.",
  ["Llevo tres días sin internet."],
);
b.ta("es-b2-u10b-fix-participle", "transform", "Popraw błąd: Habrá llegada tarde.", "Participio.", [
  "Habrá llegado tarde.",
]);
b.ta(
  "es-b2-u10b-fix-friend",
  "transform",
  "Popraw: He puesto un anuncio porque no funciona el router. (chodzi o skargę)",
  "Reklamacja.",
  [
    "He puesto una reclamación porque no funciona el router.",
    "He presentado una reclamación porque no funciona el router.",
  ],
);
// SONAR
b.mc("es-b2-u10b-sound-habra", "sound", "Gdzie pada akcent w „habrá”?", "Koniec.", [
  "a-BRÁ",
  "Á-bra",
  "ha-BRA-a",
]);
b.mc("es-b2-u10b-sound-habria", "sound", "Gdzie pada akcent w „habría”?", "Środek.", [
  "a-BRÍ-a",
  "A-bri-a",
  "a-bri-Á",
]);
b.tf(
  "es-b2-u10b-sound-firm",
  "sound",
  "Stanowczy ton to wolniejsze tempo i niższy głos na końcu.",
  "Ton.",
  true,
);
// CULTURA
b.mc("es-b2-u10b-culture-cause", "culture", "Tekst: co było przyczyną awarii?", "Cable.", [
  "Uszkodzony kabel w budynku.",
  "Router Oli.",
  "Awaria w całym mieście.",
]);
b.mc(
  "es-b2-u10b-culture-office",
  "culture",
  "Gdzie szukać pomocy, gdy firma nie reaguje?",
  "Consumo.",
  ["En la oficina de consumo.", "En una agencia de viajes.", "En correos."],
);
b.tf(
  "es-b2-u10b-culture-discount",
  "culture",
  "Miesiąc później trzy dni zostały odliczone.",
  "Factura.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u10b-write-claim",
  "express",
  "Napisz reklamację do sklepu: pralka przyszła uszkodzona. Opisz, zgadnij przyczynę i zażądaj rozwiązania.",
  "Sprawdź: Estimados señores, habrá + participio, exijo / me gustaría que + subj., formuła końcowa.",
  "Estimados señores: el lunes recibí la lavadora y no funciona. Seguramente se habrá dañado durante el transporte, porque la caja estaba rota. Me habría gustado que me avisaran antes. Exijo que me la cambien o que me devuelvan el dinero. Les adjunto la factura. Atentamente, Ola Kowalska.",
  ["habrá + participio", "me habría gustado", "exijo que", "formuła końcowa"],
  35,
  100,
  9,
);
b.write(
  "es-b2-u10b-write-guess",
  "express",
  "Kolega nie przyszedł na spotkanie. Napisz, co mogło się stać (trzy przypuszczenia).",
  "Sprawdź: habrá / habrán, habría, pytanie do kolegi.",
  "Hola, ¿qué ha pasado? Te habrás quedado dormido o se habrá estropeado el metro. También habría podido ser que no leyeras el mensaje con la hora nueva. ¿Todo bien? Dime cuándo quedamos otra vez. Un abrazo.",
  ["habrá", "habrán / habrás", "habría", "pytanie"],
  25,
  90,
  9,
);
planImages([
  {
    asset: "b2-u10-router.webp",
    prompt:
      "A young blonde woman on the phone looking frustrated next to a home wifi router with blinking lights in a Valencia living room, laptop on the coffee table, late afternoon light, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u10-router-pl.webp",
    prompt:
      "A dark-haired Spanish woman on the phone looking frustrated beside a home wifi router in a Warsaw apartment, laptop on the table, snowy window behind, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 10B", b.save(), "unit 10 total", renumber(10, B2));
