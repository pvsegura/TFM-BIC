// Spanish for Polish speakers — C1 unit 9A (La parte compradora deberá…: reading a contract — future of obligation,
// comprometerse a, quedar obligado a, correr a cargo de, dicho / el citado / el presente) exercises.
//   node infrastructure/content-authoring/c1-unit-9a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u9-contract.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(9, "es-c1-unit-9-contract", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u9a-listen-rosa",
  "perceive",
  "Dialog: dlaczego Ola prosi o pomoc właśnie Rosę?",
  "Doświadczenie zawodowe.",
  [
    "Bo Rosa pracowała kiedyś u notariusza.",
    "Bo Rosa jest adwokatką.",
    "Bo Rosa sprzedaje to mieszkanie.",
  ],
);
b.mc(
  "es-c1-u9a-listen-deposit",
  "perceive",
  "Dialog: co stanie się z 18 000 euro, jeśli Ola kupi mieszkanie?",
  "Se descontará.",
  [
    "Zostaną odliczone od ceny.",
    "Trzeba je będzie zapłacić dodatkowo.",
    "Wrócą na jej konto po roku.",
  ],
);
b.mc("es-c1-u9a-listen-withdraw", "perceive", "Dialog: co jeśli wycofa się Ola?", "Adiós dinero.", [
  "Straci wpłaconą kwotę.",
  "Zapłaci dwa razy tyle.",
  "Nic, odzyska całość.",
]);
b.mc(
  "es-c1-u9a-listen-seller",
  "perceive",
  "Dialog: co jeśli wycofa się sprzedający?",
  "Duplicada.",
  ["Odda Oli podwójną kwotę.", "Odda Oli połowę.", "Przeprosi na piśmie."],
);
b.mc(
  "es-c1-u9a-listen-missing",
  "perceive",
  "Dialog: czego Rosa nie znajduje w umowie?",
  "La hipoteca.",
  ["Co się stanie, gdy bank odmówi kredytu.", "Ceny mieszkania.", "Daty przeprowadzki."],
);
b.tf(
  "es-c1-u9a-listen-lawyer",
  "perceive",
  "Dialog: Rosa mówi, że prawnik nie jest już potrzebny.",
  "Yo solo sé leer.",
  false,
);
// CONECTAR
b.match(
  "es-c1-u9a-match-register",
  "connect",
  "Połącz słowo z umowy ze słowem z rozmowy.",
  "Dwa rejestry.",
  [
    ["abonar", "pagar"],
    ["desistir", "echarse atrás"],
    ["los enseres", "los trastos"],
    ["el inmueble", "el piso"],
  ],
);
b.mc(
  "es-c1-u9a-concepto",
  "connect",
  "Co znaczy 300 € en concepto de fianza?",
  "Na co są te pieniądze?",
  ["300 euro tytułem kaucji.", "300 euro za pomysł na kaucję.", "300 euro zniżki od kaucji."],
);
b.mc("es-c1-u9a-partes", "connect", "Co znaczy w umowie ambas partes?", "Parte = strona.", [
  "Obie strony.",
  "Obie części mieszkania.",
  "Dwie raty.",
]);
b.tf(
  "es-c1-u9a-senal",
  "connect",
  "Dejar una señal może znaczyć „wpłacić zadatek”.",
  "Señal ma kilka znaczeń.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u9a-future",
  "structure",
  "El inquilino entregará las llaves el día 30. Co to znaczy w umowie?",
  "Czas przyszły w dokumencie.",
  [
    "Najemca ma obowiązek oddać klucze 30.",
    "Najemca być może odda klucze 30.",
    "Najemca oddał klucze 30.",
  ],
);
b.mc("es-c1-u9a-dicho", "structure", "Które zdanie jest poprawne?", "Bez rodzajnika, ze zgodą.", [
  "Dichas facturas se pagarán en mayo.",
  "Las dichas facturas se pagarán en mayo.",
  "Dicho facturas se pagarán en mayo.",
]);
b.mc(
  "es-c1-u9a-citado",
  "structure",
  "Które zdanie jest poprawne?",
  "Tu rodzajnik jest potrzebny.",
  [
    "La citada vivienda tiene dos habitaciones.",
    "Citada vivienda tiene dos habitaciones.",
    "La citado vivienda tiene dos habitaciones.",
  ],
);
b.mc(
  "es-c1-u9a-comprometerse",
  "structure",
  "„Firma zobowiązuje się naprawić szkody.” Co wybierasz?",
  "Czasownik + przyimek.",
  [
    "La empresa se compromete a reparar los daños.",
    "La empresa se compromete de reparar los daños.",
    "La empresa compromete a reparar los daños.",
  ],
);
b.mc(
  "es-c1-u9a-correr",
  "structure",
  "Los gastos de notaría correrán a cargo del comprador. Kto płaci?",
  "Koszty obciążają…",
  ["Kupujący", "Notariusz", "Sprzedający"],
);
b.mc(
  "es-c1-u9a-prohibido",
  "structure",
  "„Zabrania się palenia.” Która wersja pasuje do regulaminu?",
  "Quedar + imiesłów.",
  ["Queda prohibido fumar.", "Queda prohibida fumar.", "Quedan prohibidos fumar."],
);
b.mc(
  "es-c1-u9a-presente",
  "structure",
  "Co to jest el presente contrato?",
  "Dokument mówi o sobie.",
  ["Ta umowa, którą właśnie czytasz.", "Umowa darowizny.", "Umowa z poprzedniego roku."],
);
b.match(
  "es-c1-u9a-match-verbs",
  "structure",
  "Połącz początek z zakończeniem.",
  "Przyimki z umów.",
  [
    ["Los gastos correrán", "a cargo del vendedor."],
    ["Queda obligada", "a devolver el dinero."],
    ["La cantidad se descontará", "del precio total."],
    ["El comprador podrá desistir", "de la compra."],
  ],
);
b.gap(
  "es-c1-u9a-gap-future",
  "structure",
  "Uzupełnij w czasie przyszłym: deber, entregar, correr.",
  "Obowiązek w umowie.",
  "El comprador ___ abonar 10.000 euros. El vendedor ___ las llaves ante notario. Los gastos ___ a cargo de ambas partes.",
  [["deberá"], ["entregará"], ["correrán"]],
);
b.gap(
  "es-c1-u9a-gap-dicho",
  "structure",
  "Uzupełnij formą dicho.",
  "Rodzaj i liczba.",
  "Se entregan dos copias. ___ copias deberán firmarse. Existe un plazo de tres meses. ___ plazo no podrá ampliarse.",
  [["Dichas"], ["Dicho"]],
);
b.tf(
  "es-c1-u9a-dicho-back",
  "structure",
  "Dicho odnosi się do czegoś, co w tekście zostało już wymienione.",
  "Wskazuje wstecz.",
  true,
);
b.order(
  "es-c1-u9a-order-clause",
  "structure",
  "Ułóż: Strona sprzedająca zobowiązuje się wydać klucze w terminie trzech miesięcy.",
  "Podmiot, zobowiązanie, termin.",
  ["La parte vendedora", "se compromete a", "entregar las llaves", "en un plazo de tres meses."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u9a-to-contract-pay",
  "transform",
  "Przepisz stylem umowy (deber w czasie przyszłym + abonar): El comprador tiene que pagar mil euros.",
  "Dwie zmiany.",
  ["El comprador deberá abonar mil euros."],
);
b.ta(
  "es-c1-u9a-to-contract-pets",
  "transform",
  "Przepisz stylem regulaminu z quedar: No se puede tener animales.",
  "Prohibido + bezokolicznik.",
  ["Queda prohibido tener animales."],
);
b.ta(
  "es-c1-u9a-to-plain",
  "transform",
  "Powiedz zwyczajnie, z tener que i pagar: El inquilino deberá abonar el agua.",
  "Z umowy do kuchni.",
  ["El inquilino tiene que pagar el agua."],
);
b.ta(
  "es-c1-u9a-to-costs",
  "transform",
  "Przepisz z correr a cargo de (czas przyszły): Los gastos los paga el vendedor.",
  "De + el = del.",
  ["Los gastos correrán a cargo del vendedor."],
);
b.ta(
  "es-c1-u9a-fix-dicha",
  "transform",
  "Popraw błąd: La dicha vivienda está en el centro.",
  "Rodzajnik jest zbędny.",
  ["Dicha vivienda está en el centro."],
);
b.ta(
  "es-c1-u9a-translate-clause",
  "transform",
  "Zapytaj po hiszpańsku: Czy możemy dodać klauzulę?",
  "Poder + añadir.",
  ["¿Podemos añadir una cláusula?", "¿Podríamos añadir una cláusula?"],
);
// SONAR
b.mc("es-c1-u9a-sound-stress", "sound", "Gdzie pada akcent w correrán?", "Czas przyszły.", [
  "co-rre-RÁN",
  "co-RRE-rán",
  "CO-rre-rán",
]);
b.mc(
  "es-c1-u9a-sound-groups",
  "sound",
  "Jak podzielić zdanie przy czytaniu?",
  "Grupy znaczeniowe.",
  [
    "La parte compradora | deberá abonar | dicha cantidad.",
    "La parte | compradora deberá | abonar dicha | cantidad.",
    "La | parte | compradora | deberá | abonar | dicha | cantidad.",
  ],
);
b.tf(
  "es-c1-u9a-sound-ch",
  "sound",
  "Ch w dicha wymawia się jak polskie „ch” w „dach”.",
  "Ch = cz.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u9a-culture-fourth",
  "culture",
  "Tekst: co gwarantuje Oli klauzula czwarta?",
  "Dopisana na prośbę kupującej.",
  [
    "Zwrot zadatku, jeśli bank odmówi kredytu.",
    "Niższą cenę po trzech miesiącach.",
    "Podwójny zwrot w każdej sytuacji.",
  ],
);
b.mc(
  "es-c1-u9a-culture-nota",
  "culture",
  "Po co zamawia się nota simple?",
  "Registro de la Propiedad.",
  [
    "Żeby sprawdzić właściciela i długi mieszkania.",
    "Żeby umówić wizytę u notariusza.",
    "Żeby zapisać dziecko do szkoły.",
  ],
);
b.tf(
  "es-c1-u9a-culture-notary",
  "culture",
  "Tekst: escritura pública zostanie podpisana u notariusza w ciągu najwyżej trzech miesięcy.",
  "Klauzula druga.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u9a-write-contract",
  "express",
  "Napisz żartobliwą umowę między współlokatorami: trzy klauzule stylem prawnym. Użyj deberá, se compromete a, queda prohibido, correr a cargo de i dicho.",
  "Sprawdź: czas przyszły dla obowiązków, a po comprometerse, dicho bez rodzajnika, konsekwencje za niedotrzymanie.",
  "PRIMERA. La parte cocinera se compromete a preparar la cena los lunes y los jueves. La parte comensal deberá fregar los platos antes de medianoche. SEGUNDA. Queda prohibido comerse el último yogur sin autorización escrita. Dicho yogur pertenece a quien lo compró. TERCERA. Los gastos de pizza correrán a cargo de quien pierda al parchís. En caso de incumplimiento, la parte culpable limpiará el baño durante un mes.",
  ["styl umowy", "pięć zwrotów", "poprawność"],
  40,
  110,
  9,
);
b.write(
  "es-c1-u9a-write-email",
  "express",
  "Napisz mail do agencji: dostałeś projekt umowy najmu i prosisz o wyjaśnienie jednej klauzuli oraz o dodanie innej. Bądź uprzejmy i konkretny.",
  "Sprawdź: forma usted, wskazanie numeru klauzuli, solicitar albo pedir que + subjuntivo, prośba o odpowiedź przed podpisaniem.",
  "Estimada señora Gil: He leído el borrador del contrato y tengo dos dudas. En la cláusula tercera se dice que las reparaciones correrán a cargo del inquilino. ¿Se refiere dicha cláusula a todas las reparaciones o solo a las pequeñas? Por otra parte, le pido que añadan una cláusula sobre la devolución de la fianza en un plazo de treinta días. Le agradecería una respuesta antes de la firma. Un cordial saludo, Aleksandra Nowak",
  ["uprzejmość", "precyzja", "tryb"],
  45,
  110,
  9,
);
planImages([
  {
    asset: "c1-u9-contract.webp",
    prompt:
      "A kitchen table in Valencia in autumn light: a woman in her late forties with dark curly hair and reading glasses points with a pen at a printed contract (text not readable), a young blonde woman next to her holds her head in her hands with a comic worried smile, coffee cups, a set of old keys and a slice of cake on the table, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 9A", b.save(), "unit 9 total", renumber(9, C1));
