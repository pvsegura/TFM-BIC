// Cumulative review of B2 units 4–6 (Spanish for Polish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/b2-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const r = kit(6, "es-b2-unit-6-ser-estar", 1000, B2);
const R = "Powtórka 4–6. ";
// Unit 4: periphrases (llevar + gerundio, echarse a, estar a punto de, tener + participio)
r.mc(
  "es-b2-r46-llevar",
  "review",
  `${R}„Od trzech miesięcy szukam mieszkania.” Co wybierasz?`,
  "Llevar + gerundio.",
  [
    "Llevo tres meses buscando piso.",
    "Llevo tres meses a buscar piso.",
    "Estoy tres meses buscando piso.",
  ],
);
r.mc(
  "es-b2-r46-echarse",
  "review",
  `${R}„Kiedy to usłyszała, wybuchnęła śmiechem.” Co wybierasz?`,
  "Echarse a.",
  [
    "Cuando lo oyó, se echó a reír.",
    "Cuando lo oyó, se echó de reír.",
    "Cuando lo oyó, se puso de reír.",
  ],
);
r.mc(
  "es-b2-r46-a-punto",
  "review",
  `${R}„O mało nie straciłam pociągu.” Co wybierasz?`,
  "Bez przeczenia.",
  [
    "Estuve a punto de perder el tren.",
    "Estuve a punto de no perder el tren.",
    "Estuve a punto perder el tren.",
  ],
);
r.gap(
  "es-b2-r46-gap-periphrases",
  "review",
  `${R}Uzupełnij: llevar sin (yo), tener + participio (las maletas, hacer), acabar + gerundio (él).`,
  "Peryfrazy z jednostki 4.",
  "___ sin dormir dos noches. Tengo ___ las maletas desde ayer. Al final ___ aceptando el trabajo.",
  [["Llevo"], ["hechas"], ["acabó"]],
);
r.tf(
  "es-b2-r46-dado-por",
  "review",
  `${R}Le ha dado por correr znaczy „wziął się ostatnio za bieganie”.`,
  "Darle a alguien por.",
  true,
);
r.match(
  "es-b2-r46-match-periphrases",
  "review",
  `${R}Połącz peryfrazę ze znaczeniem.`,
  "Jednostka 4.",
  [
    ["Voy entendiendo el sistema.", "Stopniowo rozumiem system."],
    ["Ando buscando trabajo.", "Szukam pracy tu i tam."],
    ["Rompió a llorar.", "Wybuchnęła płaczem."],
    ["Lo dejé dicho.", "Zostawiłam informację."],
  ],
);
// Unit 5: concessions (aunque + mood, a pesar de, por mucho que, y eso que)
r.mc(
  "es-b2-r46-aunque-possible",
  "review",
  `${R}Nie wiesz, czy jutro będzie zimno. „Nawet jeśli będzie zimno, pójdziemy na plażę.” Co wybierasz?`,
  "Możliwość.",
  [
    "Aunque haga frío, iremos a la playa.",
    "Aunque hace frío, iremos a la playa.",
    "Aunque hará frío, iremos a la playa.",
  ],
);
r.mc(
  "es-b2-r46-aunque-fact",
  "review",
  `${R}Wiesz, że restauracja jest droga, i to nowa informacja dla rozmówcy. „Chociaż jest droga, jest warta swojej ceny.” Co wybierasz?`,
  "Fakt.",
  [
    "Aunque es cara, merece la pena.",
    "Aunque fuera cara, merece la pena.",
    "Aunque será cara, merece la pena.",
  ],
);
r.mc(
  "es-b2-r46-por-muy",
  "review",
  `${R}„Choćby było nie wiem jak późno, zadzwoń do mnie.” Co wybierasz?`,
  "Por muy… que.",
  [
    "Por muy tarde que sea, llámame.",
    "Por mucho tarde que sea, llámame.",
    "Por muy que sea tarde, llámame.",
  ],
);
r.gap(
  "es-b2-r46-gap-concessions",
  "review",
  `${R}Uzupełnij: aunque + ser (nierealne, yo), por mucho que + insistir (tú), y eso que + estudiar (yo, pretérito indefinido).`,
  "Jednostka 5.",
  "Aunque ___ millonaria, no viviría en un palacio. Por mucho que ___, no voy a cambiar de opinión. Suspendí, y eso que ___ mucho.",
  [["fuera", "fuese"], ["insistas"], ["estudié"]],
);
r.mc("es-b2-r46-aun-asi", "review", `${R}Które zdanie jest poprawnie zapisane?`, "Mimo to.", [
  "Llovía; aun así, salimos.",
  "Llovía; aún así, salimos.",
  "Llovía; aun asi, salimos.",
]);
r.ta(
  "es-b2-r46-to-pase",
  "review",
  `${R}Powiedz po hiszpańsku: Cokolwiek się stanie, nie zmienię zdania.`,
  "Pase lo que pase.",
  [
    "Pase lo que pase, no voy a cambiar de opinión.",
    "Pase lo que pase, no cambiaré de opinión.",
    "No voy a cambiar de opinión, pase lo que pase.",
  ],
);
// Unit 6: verbs of change, ser / estar
r.mc(
  "es-b2-r46-change-profession",
  "review",
  `${R}„Po latach nauki została prawniczką.” Co wybierasz?`,
  "Zawód.",
  [
    "Después de años de estudio, se hizo abogada.",
    "Después de años de estudio, se quedó abogada.",
    "Después de años de estudio, se puso abogada.",
  ],
);
r.mc(
  "es-b2-r46-change-character",
  "review",
  `${R}„Od kiedy wygrał na loterii, zrobił się bardzo skąpy.” Co wybierasz?`,
  "Charakter.",
  [
    "Desde que le tocó la lotería, se ha vuelto muy tacaño.",
    "Desde que le tocó la lotería, se ha puesto en muy tacaño.",
    "Desde que le tocó la lotería, se ha convertido muy tacaño.",
  ],
);
r.match(
  "es-b2-r46-match-change",
  "review",
  `${R}Połącz zdanie z tłumaczeniem.`,
  "Czasowniki zmiany.",
  [
    ["Se puso pálido.", "Zbladł."],
    ["Se quedó sin trabajo.", "Stracił pracę."],
    ["Se convirtió en un pueblo turístico.", "Stało się turystyczną miejscowością."],
    ["Llegó a ser ministra.", "W końcu została ministrem."],
  ],
);
r.gap(
  "es-b2-r46-gap-ser-estar",
  "review",
  `${R}Uzupełnij formą ser albo estar w czasie teraźniejszym.`,
  "Cecha, stan, wydarzenie.",
  "Mi hermano ___ muy atento: siempre me ayuda. Hoy no ___ atento en clase. La fiesta ___ en mi casa.",
  [["es"], ["está"], ["es"]],
);
r.mc(
  "es-b2-r46-orgulloso",
  "review",
  `${R}„Jestem z ciebie bardzo dumny.” Co wybierasz?`,
  "Dumny z kogoś.",
  ["Estoy muy orgulloso de ti.", "Soy muy orgulloso de ti.", "Me pongo muy orgulloso de ti."],
);
r.tf(
  "es-b2-r46-verde",
  "review",
  `${R}El becario está verde znaczy, że stażysta nie ma jeszcze doświadczenia.`,
  "Estar verde.",
  true,
);
r.tf(
  "es-b2-r46-event",
  "review",
  `${R}La reunión está en la sala 3 to poprawny sposób powiedzenia, gdzie odbywa się spotkanie.`,
  "Wydarzenie.",
  false,
);
r.ta(
  "es-b2-r46-to-baja",
  "review",
  `${R}Powiedz po hiszpańsku: Carlos jest na zwolnieniu, a Nuria jest na urlopie.`,
  "Estar de + rzeczownik.",
  [
    "Carlos está de baja y Nuria está de vacaciones.",
    "Carlos está de baja, y Nuria está de vacaciones.",
    "Carlos está de baja y Nuria, de vacaciones.",
  ],
);
r.ta(
  "es-b2-r46-fix-error",
  "review",
  `${R}Popraw błąd: Se quedó médico y luego se volvió en director del hospital.`,
  "Hacerse, convertirse en / llegar a ser.",
  [
    "Se hizo médico y luego llegó a ser director del hospital.",
    "Se hizo médico y luego se convirtió en director del hospital.",
    "Se hizo médico y luego llegó a director del hospital.",
  ],
);
r.order(
  "es-b2-r46-order",
  "review",
  `${R}Ułóż: Od tygodni szukam pracy i nadal nic nie znalazłam, a przecież wysłałam pięćdziesiąt CV.`,
  "Llevar + gerundio, y eso que.",
  [
    "Llevo semanas buscando trabajo",
    "y todavía no he encontrado nada,",
    "y eso que",
    "he enviado cincuenta currículos.",
  ],
);
r.mc("es-b2-r46-mixed", "review", `${R}Które zdanie jest w pełni poprawne?`, "Jednostki 4–6.", [
  "Aunque llevo un año aquí, todavía me pongo nerviosa cuando hablo por teléfono.",
  "Aunque llevo un año aquí, todavía me vuelvo nerviosa cuando hablo por teléfono.",
  "Aunque lleve un año aquí, todavía soy nerviosa cuando hablo por teléfono ahora.",
]);
r.write(
  "es-b2-r46-write-letter",
  "review",
  `${R}Napisz maila do przyjaciela, którego dawno nie widziałeś: od jak dawna coś robisz, co prawie się stało, jak zmieniłeś się ty i ludzie wokół ciebie, i co zrobisz mimo przeszkód.`,
  "Sprawdź: llevo + gerundio, estuve a punto de…, me he vuelto / se hizo / se quedó…, ser / estar, aunque + subjuntivo, por mucho que…",
  "¡Hola, Lucas! Llevo casi cuatro meses viviendo en Valencia y estoy encantada. En mayo estuve a punto de volver a Madrid, pero al final encontré trabajo y piso. Ola dice que me he vuelto muy valenciana. Mis compañeros son muy atentos, aunque el jefe no siempre está atento en las reuniones. Nuria se ha hecho vegana y Carlos está de baja. Por mucho que me lo pidan, no vuelvo a Madrid. Aunque llueva, ven a verme en otoño. Un abrazo, Marta",
  [
    "llevo + gerundio / estuve a punto de",
    "verbos de cambio",
    "ser / estar",
    "aunque / por mucho que",
  ],
  60,
  130,
  10,
);
console.log("B2 review 4-6 saved", r.save(), "unit 6 total", renumber(6, B2));
