// Cumulative review of A2 units 7–9 (Spanish for Polish speakers), printed at the end of unit 9 in
// the workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/a2-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const r = kit(9, "es-a2-unit-9-future", 1000, A2);
const R = "Powtórka 7–9. ";
// Unit 7: object pronouns, se lo, personal a, shopping
r.gap(
  "es-a2-r79-lo-la",
  "review",
  `${R}Uzupełnij lo, la, los albo las.`,
  "Zaimek zgadza się z rzeczą: la bufanda → la, los libros → los.",
  "¿La bufanda? ___ compramos. ¿Los libros? ___ he leído. ¿El vino? ___ traigo yo.",
  [["La"], ["Los"], ["Lo"]],
);
r.mc("es-a2-r79-se-lo", "review", `${R}„Dam mu go (prezent).” Co wybierasz?`, "Le + lo → se lo.", [
  "Se lo doy.",
  "Le lo doy.",
  "Lo le doy.",
]);
r.mc(
  "es-a2-r79-a-personal",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Przed osobą w dopełnieniu bliższym stawiamy a.",
  ["Conozco a tu hermana.", "Conozco tu hermana.", "Conozco de tu hermana."],
);
r.mc(
  "es-a2-r79-infinitive",
  "review",
  `${R}„Czy może mi je pan wymienić?” (buty). Co wybierasz?`,
  "Zaimki przed odmienionym czasownikiem albo doklejone do bezokolicznika.",
  ["¿Me las puede cambiar?", "¿Puede me las cambiar?", "¿Las me puede cambiar?"],
);
r.mc(
  "es-a2-r79-quedar",
  "review",
  `${R}„Te spodnie są na mnie za duże.” Co wybierasz?`,
  "Quedar jak gustar: me quedan (spodnie, l. mn.).",
  [
    "Estos pantalones me quedan grandes.",
    "Estos pantalones me queda grandes.",
    "Yo quedo grandes estos pantalones.",
  ],
);
r.gap(
  "es-a2-r79-otro",
  "review",
  `${R}Uzupełnij otro, otra albo el mismo.`,
  "Otro / otra bez un; el mismo = ten sam.",
  "Este libro ya lo tengo. ¿Me lo cambia por ___? Mi hermano me ha regalado ___ libro.",
  [["otro"], ["el mismo"]],
);
r.gap(
  "es-a2-r79-le-les",
  "review",
  `${R}Uzupełnij le albo les.`,
  "Komu? Jednej osobie → le; kilku → les.",
  "¿Qué ___ regalamos a Marta? A mis padres ___ compré un libro.",
  [["le"], ["les"]],
);
// Unit 8: comparatives and superlatives
r.gap(
  "es-a2-r79-comparative",
  "review",
  `${R}Uzupełnij porównanie.`,
  "Más… que; mejor (nie: más bueno); tan… como.",
  "Madrid es ___ grande ___ Valencia. El clima de Valencia es ___ (bueno) que el de Madrid. Valencia es ___ bonita ___ Sevilla.",
  [["más"], ["que"], ["mejor"], ["tan"], ["como"]],
);
r.mc(
  "es-a2-r79-mayor",
  "review",
  `${R}„Moja siostra jest starsza ode mnie.” Co wybierasz?`,
  "O wieku: mayor / menor.",
  [
    "Mi hermana es mayor que yo.",
    "Mi hermana es más vieja que mí.",
    "Mi hermana es más mayor de yo.",
  ],
);
r.mc(
  "es-a2-r79-superlative",
  "review",
  `${R}„To najdłuższa rzeka w Hiszpanii.” Co wybierasz?`,
  "El / la más… de.",
  [
    "Es el río más largo de España.",
    "Es el río más largo en España.",
    "Es el más río largo de España.",
  ],
);
r.mc(
  "es-a2-r79-isimo",
  "review",
  `${R}„Ten tort jest przepyszny!” Co wybierasz?`,
  "-ísimo; rico → riquísimo (c → qu).",
  ["¡Esta tarta está riquísima!", "¡Esta tarta está muy riquísima!", "¡Esta tarta está ricísima!"],
);
r.gap(
  "es-a2-r79-tanto",
  "review",
  `${R}Uzupełnij tan, tanto, tanta albo tantos.`,
  "Tan + przymiotnik; tanto/a/os/as + rzeczownik.",
  "Varsovia no es ___ cara como Madrid, pero tiene ___ habitantes como Barcelona y ___ tráfico como Madrid.",
  [["tan"], ["tantos"], ["tanto"]],
);
r.mc(
  "es-a2-r79-lo-mejor",
  "review",
  `${R}„Najlepsze w Walencji jest jedzenie.” Co wybierasz?`,
  "Lo mejor de + miejsce.",
  [
    "Lo mejor de Valencia es la comida.",
    "El mejor de Valencia es la comida.",
    "Lo más bueno en Valencia es la comida.",
  ],
);
// Unit 9: future
r.gap(
  "es-a2-r79-future",
  "review",
  `${R}Uzupełnij futuro.`,
  "Tener → tendré, hacer → harás, haber → habrá.",
  "El año que viene ___ (yo, tener) más tiempo. ¿Qué ___ (tú, hacer) en verano? Mañana ___ (haber) mucha gente.",
  [["tendré"], ["harás"], ["habrá"]],
);
r.mc(
  "es-a2-r79-si",
  "review",
  `${R}„Jeśli będzie ładna pogoda, pójdziemy na plażę.” Co wybierasz?`,
  "Si + teraźniejszy, futuro.",
  [
    "Si hace buen tiempo, iremos a la playa.",
    "Si hará buen tiempo, iremos a la playa.",
    "Si hace buen tiempo, fuimos a la playa.",
  ],
);
r.mc(
  "es-a2-r79-dentro",
  "review",
  `${R}„Za tydzień wyślę ci zdjęcia.” Co wybierasz?`,
  "Za (o czasie) = dentro de.",
  [
    "Dentro de una semana te mandaré las fotos.",
    "Después de una semana te mandaré las fotos.",
    "En una semana pasada te mandaré las fotos.",
  ],
);
r.mc(
  "es-a2-r79-creo-no",
  "review",
  `${R}„Chyba nie będę mieszkać w Madrycie.” Co wybierasz?`,
  "Creo que no + futuro.",
  ["Creo que no viviré en Madrid.", "No creo que viviré en Madrid.", "Creo no viviré en Madrid."],
);
r.mc(
  "es-a2-r79-cuando",
  "review",
  `${R}„Kiedy będę miała trzydzieści lat, będę mieć dzieci.” Jak powiesz to na poziomie A2?`,
  "Bez cuando + futuro: a los… años.",
  [
    "A los treinta años tendré hijos.",
    "Cuando tendré treinta años, tendré hijos.",
    "Cuando treinta años, tendré hijos.",
  ],
);
r.order(
  "es-a2-r79-order-gift",
  "review",
  `${R}Ułóż: Kupiliśmy go dla niej wczoraj.`,
  "Se lo + czasownik.",
  ["Se lo", "compramos", "ayer."],
);
r.order(
  "es-a2-r79-order-plan",
  "review",
  `${R}Ułóż: Zamierzam zostać w Walencji.`,
  "Pensar + bezokolicznik.",
  ["Pienso", "quedarme", "en Valencia."],
);
r.ta(
  "es-a2-r79-translate-1",
  "review",
  `${R}Napisz po hiszpańsku: Czy może mi to pan zapakować?`,
  "Zaimki przed odmienionym czasownikiem.",
  ["¿Me lo puede envolver?", "¿Puede envolvérmelo?", "¿Me lo envuelve?"],
);
r.ta(
  "es-a2-r79-translate-2",
  "review",
  `${R}Napisz po hiszpańsku: Moje miasto jest mniejsze niż Madryt.`,
  "Más pequeño / menos grande + que.",
  [
    "Mi ciudad es más pequeña que Madrid.",
    "Mi ciudad es menor que Madrid.",
    "Mi ciudad es menos grande que Madrid.",
  ],
);
r.ta(
  "es-a2-r79-translate-3",
  "review",
  `${R}Napisz po hiszpańsku: Za dwa tygodnie pojadę do Polski.`,
  "Dentro de + futuro.",
  [
    "Dentro de dos semanas iré a Polonia.",
    "Dentro de dos semanas voy a ir a Polonia.",
    "Iré a Polonia dentro de dos semanas.",
  ],
);
r.write(
  "es-a2-r79-write",
  "review",
  `${R}Napisz tekst w trzech częściach: prezent, który komuś dałeś (zaimki lo/la, se lo); porównanie dwóch miast (más… que, el más…); twoje plany i przepowiednie na przyszłość (futuro, si…, creo que…).`,
  "Sprawdź: se lo regalé…, me lo dio…; es más… que…, lo mejor de…; iré…, si tengo…, creo que…",
  "Para el cumpleaños de mi madre le compré una bufanda roja y se la regalé en la cena: ¡le encantó! Mi ciudad, Lublin, es más pequeña que Varsovia, pero es más tranquila y menos cara. Lo mejor de Lublin es el casco antiguo. El año que viene iré a España. Si tengo dinero, viviré allí unos meses. Creo que aprenderé mucho español.",
  ["prezent z zaimkami", "porównanie miast", "plany i przepowiednie"],
  40,
  120,
  9,
);
console.log("review 7-9 saved", r.save(), "unit 9 total", renumber(9, A2));
