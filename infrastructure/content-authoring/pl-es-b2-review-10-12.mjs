// Cumulative review of B2 units 10–12 (Polish for Spanish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12A exercises.
//   node infrastructure/content-authoring/pl-es-b2-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const r = kit(12, "pl-es-b2-unit-12-article", 9900, PL);
const R = "Repaso 10–12. ";
// Unit 10: politeness, supposition, -wszy
r.mc(
  "pl-es-b2-r1012-wdzieczny",
  "review",
  `${R}¿Cuál es la petición más cortés? (habla un hombre)`,
  "Negociación.",
  ["Byłbym wdzięczny, gdyby pan przysłał umowę.", "Chcę umowę.", "Daj umowę."],
);
r.mc(
  "pl-es-b2-r1012-warunek",
  "review",
  `${R}Zgadzamy się, pod warunkiem ___ dotrzymacie terminu.`,
  "Condición.",
  ["że", "żeby nie", "czy"],
);
r.mc("pl-es-b2-r1012-pewnie", "review", `${R}«Se habrán ido ya.» ¿Qué eliges?`, "Suposición.", [
  "Pewnie już wyszli.",
  "Czy już wyszli?",
  "Wyjdźcie już.",
]);
r.mc("pl-es-b2-r1012-musial", "review", `${R}«Habrá fallado el router.» ¿Qué eliges?`, "Musiał.", [
  "Musiał zawieść router.",
  "Musi zawieść routera.",
  "Musiał zawiedzie router.",
]);
r.mc("pl-es-b2-r1012-wszy", "review", `${R}Participio anterior de «zapisać»:`, "-wszy.", [
  "zapisawszy",
  "zapisując",
  "zapisany",
]);
r.gap(
  "pl-es-b2-r1012-gap-wszy",
  "review",
  `${R}Completa con -wszy: przeczytać, wrócić.`,
  "Participio.",
  "___ list, zadzwoniłem. ___ do domu, zjadłem kolację.",
  [["Przeczytawszy"], ["Wróciwszy"]],
);
r.mc("pl-es-b2-r1012-friend", "review", `${R}«Reklamacja» significa…`, "Falso amigo.", [
  "reclamación.",
  "publicidad.",
  "aclamación.",
]);
r.ta(
  "pl-es-b2-r1012-translate-internet",
  "review",
  `${R}Di en polaco: Llevo tres días sin internet.`,
  "Od.",
  ["Od trzech dni nie mam internetu."],
);
// Unit 11: nuance and debate
r.mc("pl-es-b2-r1012-chodzi", "review", `${R}Nie ___ o to, że nie chcę.`, "Chodzić.", [
  "chodzi",
  "chodzę",
  "chodzą",
]);
r.mc("pl-es-b2-r1012-acc", "review", `${R}Nie chodzi o ___.`, "Acusativo.", [
  "pieniądze",
  "pieniądzach",
  "pieniędzy",
]);
r.mc("pl-es-b2-r1012-sprawa", "review", `${R}«Lo de la moto» es…`, "Sprawa z.", [
  "ta sprawa z motorem",
  "ta sprawa o motor",
  "to motoru",
]);
r.gap(
  "pl-es-b2-r1012-gap-im",
  "review",
  `${R}Completa: Im, tym.`,
  "Proporción.",
  "___ więcej czytam, ___ mniej wierzę.",
  [["Im"], ["tym"]],
);
r.ta(
  "pl-es-b2-r1012-join-im",
  "review",
  `${R}Une con «im… tym…»: Ćwiczę dużo. Mniej się boję. Empieza: Im więcej…`,
  "Segunda marca.",
  ["Im więcej ćwiczę, tym mniej się boję."],
);
r.mc("pl-es-b2-r1012-dwoje", "review", `${R}Mam ___ dzieci (niño y niña).`, "Colectivo.", [
  "dwoje",
  "dwóch",
  "dwie",
]);
r.match(
  "pl-es-b2-r1012-match-connectors",
  "review",
  `${R}Une cada expresión con su función.`,
  "Texto argumentativo.",
  [
    ["po pierwsze", "primer argumento"],
    ["z drugiej strony", "la otra postura"],
    ["krótko mówiąc", "conclusión"],
    ["moim zdaniem", "opinión"],
  ],
);
r.order(
  "pl-es-b2-r1012-order-nuance",
  "review",
  `${R}Ordena: No es que esté enfadada.`,
  "To nie tak.",
  ["To nie tak,", "że", "się", "gniewam."],
);
// Unit 12: integration
r.mc("pl-es-b2-r1012-choc", "review", `${R}___ jest wygodny, nie wystarcza.`, "Concesión.", [
  "Choć",
  "Więc",
  "Żeby",
]);
r.mc(
  "pl-es-b2-r1012-gdyby",
  "review",
  `${R}Gdybym ___ czas, uczyłabym się japońskiego.`,
  "Forma en -ł.",
  ["miała", "mam", "mieć"],
);
r.mc("pl-es-b2-r1012-zeby", "review", `${R}Chcę, żebyście ___ to sami.`, "Żeby.", [
  "spróbowali",
  "spróbujecie",
  "spróbować",
]);
r.tf(
  "pl-es-b2-r1012-ale",
  "review",
  `${R}Tras una frase con «choć» se añade «ale» en la lengua cuidada.`,
  "Choć.",
  false,
);
r.tf(
  "pl-es-b2-r1012-rzecznik",
  "review",
  `${R}El «rzecznik konsumentów» ayuda a los consumidores.`,
  "Consumo.",
  true,
);
r.ta(
  "pl-es-b2-r1012-translate-nuance",
  "review",
  `${R}Di en polaco: No es para tanto.`,
  "Wielkiego.",
  ["To nic wielkiego."],
);
r.gap(
  "pl-es-b2-r1012-gap-article",
  "review",
  `${R}Completa: zdaniem, mówiąc.`,
  "Artículo.",
  "Moim ___ warto. Krótko ___, trzeba spróbować.",
  [["zdaniem"], ["mówiąc"]],
);
r.write(
  "pl-es-b2-r1012-write-mix",
  "review",
  `${R}Escribe un mensaje breve: aclaras un malentendido y pides algo con cortesía.`,
  "Comprueba: nie chodzi o to, że…, musiał / pewnie, byłbym / byłabym wdzięczn…, despedida.",
  "Dzień dobry, panie Wiśniewski. Nie chodzi o to, że nie chcę przyjąć terminu, tylko tekst jest dłuższy, niż myśleliśmy. Musiał być jakiś błąd w liczeniu stron. Byłabym wdzięczna, gdyby dał mi pan jeszcze tydzień. Pozdrawiam, Kasia",
  ["nie chodzi o to, że", "musiał / pewnie", "byłbym wdzięczny, gdyby", "despedida"],
  25,
  90,
  9,
);
console.log("review", r.save(), "unit 12 total", renumber(12, PL));
