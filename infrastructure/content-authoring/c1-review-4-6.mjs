// Cumulative review of C1 units 4–6 (Spanish for Polish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/c1-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const r = kit(6, "es-c1-unit-6-reunion", 1000, C1);
const R = "Powtórka 4–6. ";
// Unit 4A: nominalisation
r.match(
  "es-c1-r46-match-nouns",
  "review",
  `${R}Połącz czasownik z rzeczownikiem.`,
  "Nominalizacja.",
  [
    ["cerrar", "el cierre"],
    ["perder", "la pérdida"],
    ["crecer", "el crecimiento"],
    ["abrir", "la apertura"],
  ],
);
r.ta(
  "es-c1-r46-nominalize",
  "review",
  `${R}Znominalizuj: Los precios suben rápidamente.`,
  "Czasownik → rzeczownik, przysłówek → przymiotnik.",
  [
    "La rápida subida de los precios.",
    "La subida rápida de los precios.",
    "El rápido aumento de los precios.",
  ],
);
r.gap(
  "es-c1-r46-gap-hecho",
  "review",
  `${R}Uzupełnij w subjuntivo: cerrar, haber.`,
  "El hecho de que + subjuntivo.",
  "El hecho de que la librería ___ preocupa a los vecinos. El hecho de que nadie ___ protestado resulta extraño.",
  [["cierre"], ["haya"]],
);
// Unit 4B: academic formulas
r.mc("es-c1-r46-se-plural", "review", `${R}Które zdanie jest poprawne?`, "Zgoda liczby.", [
  "En el segundo capítulo se comparan tres barrios.",
  "En el segundo capítulo se compara tres barrios.",
  "En el segundo capítulo se comparamos tres barrios.",
]);
r.mc(
  "es-c1-r46-en-cuanto",
  "review",
  `${R}„Jeśli chodzi o wyniki…” Co wybierasz?`,
  "Temat, nie czas.",
  ["En cuanto a los resultados…", "En cuanto los resultados…", "Cuanto los resultados…"],
);
r.ta(
  "es-c1-r46-resulta",
  "review",
  `${R}Zacznij od Resulta curioso que: Nadie lo sabe.`,
  "Ocena + que + subjuntivo.",
  ["Resulta curioso que nadie lo sepa."],
);
// Unit 5A: conditions without si
r.match(
  "es-c1-r46-match-conditions",
  "review",
  `${R}Połącz spójnik z tłumaczeniem.`,
  "Warunki bez si.",
  [
    ["a no ser que", "chyba że"],
    ["con tal de que", "byle tylko"],
    ["en caso de que", "na wypadek gdyby"],
    ["con que", "wystarczy, że"],
  ],
);
r.mc("es-c1-r46-como", "review", `${R}Które zdanie jest groźbą?`, "Como + subjuntivo.", [
  "Como llegues tarde otra vez, me voy sola.",
  "Como llegas tarde siempre, me voy sola.",
  "Como llegaste tarde, me fui sola.",
]);
r.gap(
  "es-c1-r46-gap-subj",
  "review",
  `${R}Uzupełnij w presente de subjuntivo: perder, ser.`,
  "Po tych spójnikach nie ma indicativo.",
  "¿Qué pasa en caso de que ___ las llaves (yo)? Compraremos el coche, a menos que ___ demasiado caro.",
  [["pierda"], ["sea"]],
);
r.ta(
  "es-c1-r46-de-inf",
  "review",
  `${R}Zamień si na de + bezokolicznik: Si sigue lloviendo, cancelarán el concierto.`,
  "De + bezokolicznik.",
  ["De seguir lloviendo, cancelarán el concierto."],
);
// Unit 5B: everyday conditions
r.mc(
  "es-c1-r46-por-si",
  "review",
  `${R}„Na wypadek gdyby zadzwonili.” Co wybierasz?`,
  "Tryb po por si.",
  ["por si llaman", "por si llamen", "por si llamarán"],
);
r.mc(
  "es-c1-r46-mientras",
  "review",
  `${R}W którym zdaniu mientras wyraża warunek?`,
  "Subjuntivo = warunek.",
  [
    "Mientras no hagas ruido, puedes quedarte.",
    "Mientras cocinaba, escuchaba la radio.",
    "Mientras tú duermes, yo trabajo.",
  ],
);
r.ta(
  "es-c1-r46-llego-a",
  "review",
  `${R}Powiedz potocznie z si llego a…: Si lo hubiera sabido, no habría venido.`,
  "Presente w obu częściach.",
  ["Si llego a saberlo, no vengo."],
);
r.tf(
  "es-c1-r46-de-no-ser",
  "review",
  `${R}De no ser por ti znaczy „gdyby nie ty”.`,
  "De no ser por + osoba.",
  true,
);
// Unit 6A: change verbs and prepositions
r.match(
  "es-c1-r46-match-change",
  "review",
  `${R}Połącz wyrażenie z jednym czasownikiem.`,
  "Zmiany.",
  [
    ["hacerse viejo", "envejecer"],
    ["ponerse triste", "entristecerse"],
    ["quedarse mudo", "enmudecer"],
    ["ponerse gordo", "engordar"],
  ],
);
r.gap(
  "es-c1-r46-gap-prep",
  "review",
  `${R}Uzupełnij przyimkami.`,
  "Rekcja.",
  "Se enamoró ___ su vecina. Sueña ___ ser actriz. No te preocupes ___ mí. Se empeñó ___ pagar.",
  [["de"], ["con"], ["por"], ["en"]],
);
r.mc("es-c1-r46-enfadarse", "review", `${R}Które zdanie jest poprawne?`, "Osoba i powód.", [
  "Se enfadó con su jefe por el horario.",
  "Se enfadó a su jefe por el horario.",
  "Se enfadó por su jefe con el horario.",
]);
// Unit 6B: prepositions that change meaning
r.mc(
  "es-c1-r46-negarse",
  "review",
  `${R}„Odmówiła podpisania umowy.” Co wybierasz?`,
  "Odmowa, nie zaprzeczenie.",
  ["Se negó a firmar el contrato.", "Negó firmar el contrato.", "Se negó firmar el contrato."],
);
r.ta(
  "es-c1-r46-acordarse",
  "review",
  `${R}Przepisz z acordarse: No recuerdo tu dirección.`,
  "Se + de.",
  ["No me acuerdo de tu dirección."],
);
r.mc(
  "es-c1-r46-tratarse",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Bezosobowe, zawsze w lp.",
  [
    "Se trata de tres casos distintos.",
    "Se tratan de tres casos distintos.",
    "Tratan de tres casos distintos aquí.",
  ],
);
// Integrated
r.order(
  "es-c1-r46-order",
  "review",
  `${R}Ułóż: Warto podkreślić, że wzrost cen się zmniejszył.`,
  "Conviene + nominalizacja.",
  ["Conviene destacar", "que la subida", "de los precios", "se ha reducido."],
);
r.write(
  "es-c1-r46-write",
  "review",
  `${R}Twoje miasto chce zamknąć stare kino. Napisz list do redakcji gazety: przedstaw sprawę w stylu nominalnym, postaw warunki i nazwij uczucia mieszkańców.`,
  "Sprawdź: rzeczowniki (el cierre, la pérdida…), el hecho de que + subjuntivo, dwa spójniki warunkowe bez si, dwa czasowniki uczuć z przyimkiem, wyraźne zakończenie.",
  "Señora directora: El cierre del cine Lumen, anunciado esta semana, supone una pérdida para todo el barrio. El hecho de que el ayuntamiento no haya consultado a los vecinos resulta difícil de entender. Muchos nos hemos enamorado de películas, y de personas, en esas butacas, y nos negamos a verlo convertido en un aparcamiento. Aceptaríamos una reforma, con tal de que se conservara la sala principal. En caso de que falte dinero, los vecinos estamos dispuestos a colaborar. No se trata de vivir en el pasado, sino de cuidar lo que nos une.",
  ["styl nominalny", "warunki bez si", "rekcja czasowników"],
  60,
  140,
  10,
);
console.log("C1 review 4-6 saved", r.save(), "unit 6 total", renumber(6, C1));
