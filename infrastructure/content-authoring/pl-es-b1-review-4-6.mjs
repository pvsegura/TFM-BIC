// Cumulative review of B1 units 4–6 (Polish for Spanish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/pl-es-b1-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const r = kit(6, "pl-es-b1-unit-6-guesses", 9900, PL);
const R = "Repaso 4–6. ";
// Unit 4: emotions and their cases, się / siebie / sobie / sobą, character
r.gap(
  "pl-es-b1-r46-emotions",
  "review",
  `${R}Completa: cieszyć się z (prezent), bać się (pies), tęsknić za (rodzina).`,
  "Z + genitivo, bać się + genitivo, za + instrumental.",
  "Cieszę się z ___. Boję się ___. Tęsknię za ___.",
  [["prezentu"], ["psa"], ["rodziną"]],
);
r.mc(
  "pl-es-b1-r46-cieszy-ze",
  "review",
  `${R}«Me alegro de que estés aquí.» ¿Qué eliges?`,
  "Cieszyć się, że + indicativo.",
  ["Cieszę się, że tu jesteś.", "Cieszę się, żebyś tu był.", "Cieszę się z tu jesteś."],
);
r.gap(
  "pl-es-b1-r46-siebie",
  "review",
  `${R}Completa con się, siebie, sobie o sobą.`,
  "Cada caso tiene su forma.",
  "Dobrze ___ dogadujemy. Myślą tylko o ___. Kupiłem ___ nowy telefon. Rozmawiamy ze ___ codziennie.",
  [["się"], ["sobie"], ["sobie"], ["sobą"]],
);
r.mc(
  "pl-es-b1-r46-bored",
  "review",
  `${R}«Estoy aburrido» (ahora, porque la película es aburrida). ¿Qué eliges?`,
  "Estado: znudzony; carácter: nudny.",
  ["Jestem znudzony.", "Jestem nudny.", "Jestem nudzony."],
);
r.mc(
  "pl-es-b1-r46-podobny",
  "review",
  `${R}«Te pareces a tu madre.» ¿Qué eliges?`,
  "Podobny do + genitivo.",
  ["Jesteś podobny do mamy.", "Jesteś podobny mamie.", "Jesteś podobny z mamą."],
);
// Unit 5: opinions, debate, masculine personal plural
r.gap(
  "pl-es-b1-r46-opinion",
  "review",
  `${R}Completa con że o żeby.`,
  "Afirmo con że; dudo con żeby + pasado.",
  "Uważam, ___ to dobry pomysł. Nie sądzę, ___ to był dobry pomysł. Myślę, ___ masz rację.",
  [["że"], ["żeby"], ["że"]],
);
r.mc(
  "pl-es-b1-r46-racji",
  "review",
  `${R}«No tienes razón.» ¿Qué eliges?`,
  "Tras negación: genitivo.",
  ["Nie masz racji.", "Nie masz rację.", "Nie masz racja."],
);
r.mc(
  "pl-es-b1-r46-virile-adj",
  "review",
  `${R}«Los polacos están cansados en invierno.» ¿Qué eliges?`,
  "Plural masculino personal: zmęczeni.",
  ["Polacy są zimą zmęczeni.", "Polacy są zimą zmęczone.", "Polaki są zimą zmęczeni."],
);
r.gap(
  "pl-es-b1-r46-connectors",
  "review",
  `${R}Completa con jednak, natomiast, dlatego, poza tym.`,
  "Oposición, contraste entre personas, consecuencia, añadido.",
  "To drogie. ___ tego potrzebujemy. Ty mieszkasz na czwartym, ja ___ na parterze. Nie ma windy, ___ nie wychodzę. ___ mieszkanie z windą jest więcej warte.",
  [["Jednak", "jednak"], ["natomiast"], ["dlatego"], ["Poza tym", "poza tym"]],
);
r.mc(
  "pl-es-b1-r46-mimo",
  "review",
  `${R}«A pesar de la lluvia, salimos.» ¿Qué eliges?`,
  "Mimo + genitivo, sin że.",
  ["Mimo deszczu wyszliśmy.", "Mimo że deszczu wyszliśmy.", "Mimo deszcz wyszliśmy."],
);
r.gap(
  "pl-es-b1-r46-za-przeciw",
  "review",
  `${R}Completa: za + instrumental, przeciw + dativo (winda, remont).`,
  "Dos casos distintos.",
  "Jestem za ___. Sąsiad jest przeciw ___.",
  [["windą"], ["remontowi"]],
);
r.gap(
  "pl-es-b1-r46-past-plural",
  "review",
  `${R}Completa en pasado: głosować (sąsiedzi), głosować (sąsiadki), mieć (Kasia i Tomek).`,
  "-li con algún hombre; -ły solo mujeres.",
  "Sąsiedzi ___ za. Sąsiadki ___ przeciw. Kasia i Tomek ___ rację.",
  [["głosowali"], ["głosowały"], ["mieli"]],
);
// Unit 6: conditional, gdyby, guesses
r.gap(
  "pl-es-b1-r46-conditional",
  "review",
  `${R}Completa con el condicional: zrobić (ty, hombre), kupić (ja, mujer), móc (my, grupo mixto).`,
  "Pasado + by + persona.",
  "Co ___ z milionem? ___ sobie mieszkanie. ___ zrobić imprezę.",
  [["zrobiłbyś"], ["Kupiłabym", "kupiłabym"], ["Moglibyśmy", "moglibyśmy"]],
);
r.mc(
  "pl-es-b1-r46-gdyby",
  "review",
  `${R}«Si tuviera tiempo, te ayudaría.» (habla un hombre) ¿Qué eliges?`,
  "Gdybym + pasado, sin otro by.",
  [
    "Gdybym miał czas, pomógłbym ci.",
    "Gdybym miałbym czas, pomógłbym ci.",
    "Jeśli mam czas, pomógłbym ci.",
  ],
);
r.mc(
  "pl-es-b1-r46-mobile-by",
  "review",
  `${R}La pregunta más natural para «¿Qué harías?» (a una mujer):`,
  "By se pega a co.",
  ["Co byś zrobiła?", "Co zrobiła byś?", "Co byś zrobiłabyś?"],
);
r.mc(
  "pl-es-b1-r46-advice",
  "review",
  `${R}«Yo que tú, no diría nada.» (habla una mujer) ¿Qué eliges?`,
  "Na twoim miejscu + condicional.",
  [
    "Na twoim miejscu nic bym nie mówiła.",
    "Na twoim miejscu nic nie powiem.",
    "Na twoje miejsce nic nie mówiłam.",
  ],
);
r.gap(
  "pl-es-b1-r46-guess",
  "review",
  `${R}Completa con na pewno, pewnie, chyba.`,
  "100 %, probable, creo que sí.",
  "Widziałam go przed chwilą, ___ jest w domu. O tej porze zwykle śpi, więc ___ śpi. Nie wiem, ale ___ wyszedł.",
  [["na pewno"], ["pewnie"], ["chyba"]],
);
r.mc(
  "pl-es-b1-r46-musial",
  "review",
  `${R}«Se habrá dormido, seguro.» (él) ¿Qué eliges?`,
  "Deducción sobre el pasado: musiał + infinitivo.",
  ["Musiał zaspać.", "Musi zaspał.", "Będzie zaspał."],
);
// Transform
r.ta(
  "pl-es-b1-r46-to-doubt",
  "review",
  `${R}Pasa a duda con Nie sądzę, żeby: To jest dobry pomysł.`,
  "Żeby + pasado: to był.",
  ["Nie sądzę, żeby to był dobry pomysł."],
);
r.ta(
  "pl-es-b1-r46-to-masculine",
  "review",
  `${R}Pasa al plural masculino personal: Sąsiadki były zmęczone.`,
  "Sąsiedzi; były → byli; zmęczone → zmęczeni.",
  ["Sąsiedzi byli zmęczeni."],
);
r.ta(
  "pl-es-b1-r46-translate-if",
  "review",
  `${R}Escribe en polaco (habla una mujer): Si ganara, viajaría.`,
  "Gdybym wygrała, …łabym.",
  ["Gdybym wygrała, podróżowałabym.", "Gdybym wygrała, to podróżowałabym."],
);
r.ta(
  "pl-es-b1-r46-translate-age",
  "review",
  `${R}Escribe en polaco: Tendrá unos cuarenta años. (empieza por Może)`,
  "Może mieć ze…",
  ["Może mieć ze czterdzieści lat."],
);
r.ta(
  "pl-es-b1-r46-translate-miss",
  "review",
  `${R}Escribe en polaco: Echo de menos a mi madre.`,
  "Tęsknić za + instrumental.",
  ["Tęsknię za mamą.", "Tęsknię za matką.", "Tęsknię za moją mamą."],
);
r.write(
  "pl-es-b1-r46-write",
  "review",
  `${R}Un amigo te escribe: «Me han ofrecido trabajo en Gdańsk, pero aquí tengo a mis amigos. ¿Qué harías tú?». Contéstale en polaco.`,
  "Comprueba: una emoción (cieszę się, że…), una opinión y una duda con żeby, z jednej / z drugiej strony, condicional con na twoim miejscu y una suposición con pewnie o chyba.",
  "Bardzo się cieszę, że dostałeś taką propozycję! Z jednej strony to prawda, że tutaj masz przyjaciół. Z drugiej strony nie sądzę, żeby taka okazja szybko się powtórzyła. Na twoim miejscu przyjąłbym tę pracę. Mógłbyś przyjeżdżać do nas w weekendy, a my moglibyśmy odwiedzać cię latem nad morzem. Pewnie szybko poznasz nowych ludzi. I chyba ja przyjadę pierwszy.",
  ["emoción", "opinión y duda", "dos caras", "condicional y suposición"],
  45,
  120,
  10,
);
console.log("B1 review 4-6 saved", r.save(), "unit 6 total", renumber(6, PL));
