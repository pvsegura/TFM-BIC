// Polish for Spanish speakers — cumulative review of A2 units 7–9, printed at the end of unit 9 in
// the workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/pl-es-a2-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";
const PL = { language: "pl", instruction: "es", level: "a2" };
const r = kit(9, "pl-es-a2-unit-9-future", 9900, PL);
const R = "Repaso 7–9. ";
// Unit 7: dative, pronouns, shopping
r.gap(
  "pl-es-a2-r79-dative",
  "review",
  `${R}Completa con el dativo.`,
  "Dativo: mama → mamie, brat → bratu, rodzice → rodzicom.",
  "Kupię szalik ___ (mama), książkę ___ (brat) i wino ___ (rodzice).",
  [["mamie"], ["bratu"], ["rodzicom"]],
);
r.gap(
  "pl-es-a2-r79-mu-jej",
  "review",
  `${R}Completa con mu, jej o im.`,
  "A él → mu; a ella → jej; a ellos → im.",
  "Tomek ma urodziny. Co ___ kupimy? Kasia lubi kwiaty, damy ___ róże. Rodzice? Wyślemy ___ zdjęcia.",
  [["mu"], ["jej"], ["im"]],
);
r.mc(
  "pl-es-a2-r79-go",
  "review",
  `${R}«¿El jersey? Me lo regaló Tomek.» ¿Qué eliges?`,
  "Sweter (masculino, acusativo) → go.",
  ["Sweter? Dał mi go Tomek.", "Sweter? Dał mi ją Tomek.", "Sweter? Dał mnie go Tomek."],
);
r.mc(
  "pl-es-a2-r79-podobac",
  "review",
  `${R}«¿Te gusta este bolso?» ¿Qué eliges?`,
  "Podobać się + dativo: ci.",
  ["Podoba ci się ta torebka?", "Podobasz się ta torebka?", "Lubisz się ta torebka?"],
);
r.mc(
  "pl-es-a2-r79-wymienic",
  "review",
  `${R}«¿Puedo cambiarlo por otro?» (el libro) ¿Qué eliges?`,
  "Wymienić na + acusativo: na inną (książka).",
  [
    "Czy mogę ją wymienić na inną?",
    "Czy mogę ją wymienić za inną?",
    "Czy mogę ją wymienić do innej?",
  ],
);
r.mc(
  "pl-es-a2-r79-pasowac",
  "review",
  `${R}«Estos zapatos me quedan pequeños.» ¿Qué eliges?`,
  "Pasować + dativo; za + adjetivo.",
  [
    "Te buty nie pasują mi, są za małe.",
    "Te buty nie pasuję, są za małe.",
    "Te buty mnie pasują małe za.",
  ],
);
r.gap(
  "pl-es-a2-r79-ten-sam",
  "review",
  `${R}Completa con ten sam en acusativo.`,
  "Concuerda con el sustantivo: książkę → tę samą; sweter → ten sam.",
  "Brat dał mi ___ ___ książkę co mama! A Tomek ma ___ ___ sweter co ja.",
  [["tę"], ["samą"], ["ten"], ["sam"]],
);
// Unit 8: comparatives and superlatives
r.gap(
  "pl-es-a2-r79-comparative",
  "review",
  `${R}Completa con el comparativo.`,
  "Duży → większy; drogi → droższy; dobry → lepszy.",
  "Warszawa jest ___ (duży) niż Kraków, a mieszkania w Warszawie są ___ (drogi). Klimat w Hiszpanii jest ___ (dobry).",
  [["większa"], ["droższe"], ["lepszy"]],
);
r.mc(
  "pl-es-a2-r79-niz-od",
  "review",
  `${R}«Varsovia es más grande que Cracovia.» ¿Qué frase es correcta?`,
  "Niż + nominativo; od + genitivo.",
  [
    "Warszawa jest większa od Krakowa.",
    "Warszawa jest większa niż Krakowa.",
    "Warszawa jest większa od Kraków.",
  ],
);
r.mc(
  "pl-es-a2-r79-bardziej",
  "review",
  `${R}«Este barrio es más interesante.» ¿Qué eliges?`,
  "Adjetivos largos: bardziej + adjetivo.",
  [
    "Ta dzielnica jest bardziej interesująca.",
    "Ta dzielnica jest interesującejsza.",
    "Ta dzielnica jest więcej interesująca.",
  ],
);
r.mc(
  "pl-es-a2-r79-naj",
  "review",
  `${R}«Es el río más largo de Polonia.» ¿Qué eliges?`,
  "Naj- + comparativo: najdłuższa (rzeka).",
  [
    "To najdłuższa rzeka w Polsce.",
    "To najbardziej długa rzeka w Polsce.",
    "To najdłuższy rzeka z Polski.",
  ],
);
r.gap(
  "pl-es-a2-r79-jeden-z",
  "review",
  `${R}Completa con jedno z + genitivo plural.`,
  "Jedno z najpiękniejszych miast.",
  "Gdańsk to jedno ___ ___ (najpiękniejsze) ___ (miasta) w Polsce.",
  [["z"], ["najpiękniejszych"], ["miast"]],
);
r.mc(
  "pl-es-a2-r79-najbardziej",
  "review",
  `${R}«Lo que más me gusta es el mar.» ¿Qué eliges?`,
  "Gustos → najbardziej (adverbio).",
  ["Najbardziej lubię morze.", "Najlepiej lubię morze.", "Najwięcej lubię morze."],
);
// Unit 9: future
r.gap(
  "pl-es-a2-r79-bede",
  "review",
  `${R}Completa con el futuro imperfectivo (będę + infinitivo).`,
  "Actividad que dura: będę pracować, będziemy odpoczywać.",
  "Latem ___ (ja) dużo pracować, a we wrześniu ___ (my) odpoczywać.",
  [["będę"], ["będziemy"]],
);
r.mc(
  "pl-es-a2-r79-perfective",
  "review",
  `${R}«Mañana te llamaré (una vez).» ¿Qué eliges?`,
  "Un hecho → perfectivo: zadzwonię.",
  ["Jutro do ciebie zadzwonię.", "Jutro będę do ciebie zadzwonić.", "Jutro do ciebie zadzwoniłem."],
);
r.mc(
  "pl-es-a2-r79-jesli",
  "review",
  `${R}«Si tengo tiempo, iré a verte.» ¿Qué eliges? (habla un hombre)`,
  "Jeśli + futuro con sentido de futuro.",
  [
    "Jeśli będę miał czas, przyjdę do ciebie.",
    "Jeśli miałem czas, przyjdę do ciebie.",
    "Jeśli będę miał czas, przyszedłem do ciebie.",
  ],
);
r.mc("pl-es-a2-r79-za", "review", `${R}«Dentro de un mes.» ¿Qué eliges?`, "Za + acusativo.", [
  "za miesiąc",
  "w miesiąc",
  "po miesiąc",
]);
r.mc(
  "pl-es-a2-r79-kiedy",
  "review",
  `${R}«Cuando vengas a Polonia, te enseñaré Gdańsk.» ¿Qué eliges?`,
  "Kiedy + futuro perfectivo.",
  [
    "Kiedy przyjedziesz do Polski, pokażę ci Gdańsk.",
    "Kiedy przyjeżdżasz do Polski, pokazałem ci Gdańsk.",
    "Kiedy przyjechałeś do Polski, pokażę ci Gdańsk.",
  ],
);
r.order(
  "pl-es-a2-r79-order-gift",
  "review",
  `${R}Ordena: Se lo daremos mañana (a ella).`,
  "Damy + jej + go + jutro.",
  ["Damy", "jej", "go", "jutro."],
);
r.order(
  "pl-es-a2-r79-order-hope",
  "review",
  `${R}Ordena: Espero que nos veamos pronto.`,
  "Mam nadzieję, że + futuro perfectivo.",
  ["Mam nadzieję,", "że niedługo", "się", "zobaczymy."],
);
r.ta(
  "pl-es-a2-r79-translate-1",
  "review",
  `${R}Escribe en polaco: Este regalo es para ti.`,
  "Dla + genitivo: dla ciebie.",
  ["Ten prezent jest dla ciebie.", "To prezent dla ciebie."],
);
r.ta(
  "pl-es-a2-r79-translate-2",
  "review",
  `${R}Escribe en polaco: Mi ciudad es más pequeña que Varsovia.`,
  "Mniejszy + niż / od.",
  ["Moje miasto jest mniejsze niż Warszawa.", "Moje miasto jest mniejsze od Warszawy."],
);
r.ta(
  "pl-es-a2-r79-translate-3",
  "review",
  `${R}Escribe en polaco: Dentro de dos semanas iré a España.`,
  "Za + acusativo; pojechać → pojadę.",
  ["Za dwa tygodnie pojadę do Hiszpanii.", "Pojadę do Hiszpanii za dwa tygodnie."],
);
r.write(
  "pl-es-a2-r79-write",
  "review",
  `${R}Escribe un texto en tres partes: un regalo que hiciste a alguien (dativo y pronombres); una comparación de dos ciudades (-szy, niż, naj-); tus planes y predicciones (futuro, jeśli…, myślę, że…).`,
  "Comprueba: kupiłem mamie…, dałem jej go…; jest większy niż…, najładniejszy…; pojadę…, będę…, jeśli…, myślę, że…",
  "Na urodziny kupiłem mamie czerwony szalik i dałem go jej przy kolacji: bardzo jej się podobał! Moje miasto, Saragossa, jest mniejsze niż Madryt, ale jest spokojniejsze i tańsze. Najpiękniejsze miejsce to bazylika nad rzeką. W przyszłym roku pojadę do Polski. Jeśli będę miał pieniądze, będę tam mieszkał kilka miesięcy. Myślę, że nauczę się dużo polskiego.",
  ["regalo con dativo", "comparación de ciudades", "planes y predicciones"],
  40,
  120,
  9,
);
console.log("review 7-9 saved", r.save(), "unit 9 total", renumber(9, PL));
