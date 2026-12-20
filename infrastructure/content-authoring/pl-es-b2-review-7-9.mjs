// Cumulative review of B2 units 7–9 (Polish for Spanish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/pl-es-b2-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const r = kit(9, "pl-es-b2-unit-9-reporting", 9900, PL);
const R = "Repaso 7–9. ";
// Unit 7: registers
r.mc(
  "pl-es-b2-r79-formal",
  "review",
  `${R}¿Cuál sirve para un escrito a la administración?`,
  "Rejestr.",
  [
    "Uprzejmie proszę o informację o terminie.",
    "Hej, to do kiedy to jest?",
    "No i kiedy termin, co?",
  ],
);
r.mc("pl-es-b2-r79-connector", "review", `${R}¿Qué conector es formal?`, "Pismo.", [
  "Jednakże",
  "No to",
  "W sensie",
]);
r.mc(
  "pl-es-b2-r79-muletilla",
  "review",
  `${R}«O sea» en el habla coloquial polaca es…`,
  "Muletilla.",
  ["w sensie", "ponadto", "w związku z powyższym"],
);
// Unit 8: idioms and proverbs
r.mc("pl-es-b2-r79-kon", "review", `${R}«¿Me estás tomando el pelo?» ¿Qué eliges?`, "Koń.", [
  "Robisz mnie w konia?",
  "Robisz mnie w kota?",
  "Ciągniesz mnie za konia?",
]);
r.mc("pl-es-b2-r79-gafa", "review", `${R}Has metido la pata. ¿Qué dices?`, "Gafa.", [
  "Strzeliłem gafę.",
  "Kupiłem gafę.",
  "Zjadłem gafę.",
]);
r.mc(
  "pl-es-b2-r79-proverb",
  "review",
  `${R}Ha llegado tarde, pero ha llegado. ¿Qué refrán?`,
  "Czas.",
  ["Lepiej późno niż wcale.", "Szewc bez butów chodzi.", "Apetyt rośnie w miarę jedzenia."],
);
// Unit 9: relatives and reporting
r.mc(
  "pl-es-b2-r79-whose",
  "review",
  `${R}Autor, ___ powieść czytałem, mieszka w Gdańsku.`,
  "Jak «cuyo».",
  ["którego", "który", "któremu"],
);
r.mc("pl-es-b2-r79-without", "review", `${R}Narzędzie, bez ___ nie można pracować.`, "Bez.", [
  "którego",
  "które",
  "którym",
]);
r.mc(
  "pl-es-b2-r79-se",
  "review",
  `${R}«Se alquilan dos habitaciones.» ¿Qué eliges?`,
  "Liczba pojedyncza.",
  ["Wynajmuje się dwa pokoje.", "Wynajmują się dwa pokoje.", "Wynajmują się dwóch pokoi."],
);
r.mc("pl-es-b2-r79-doubt", "review", `${R}¿Qué palabra expresa duda?`, "Dystans.", [
  "rzekomo",
  "na pewno",
  "oczywiście",
]);
r.gap(
  "pl-es-b2-r79-gap-relative",
  "review",
  `${R}Completa: którym, którą, co.`,
  "Zdania względne.",
  "Mieszkanie, w ___ mieszkam, jest małe. Sąsiadka, z ___ rozmawiam, jest miła. Nie zadzwonił, ___ mnie zdziwiło.",
  [["którym"], ["którą"], ["co"]],
);
r.gap(
  "pl-es-b2-r79-gap-idiom",
  "review",
  `${R}Completa: pojęcia, kciuki, nosie.`,
  "Frazeologizmy.",
  "Nie mam zielonego ___. Trzymam za ciebie ___. Mam tego po dziurki w ___.",
  [["pojęcia"], ["kciuki"], ["nosie"]],
);
r.gap(
  "pl-es-b2-r79-gap-proverb",
  "review",
  `${R}Completa: nie jedna, daje, złego.`,
  "Przysłowia.",
  "Co dwie głowy, to ___. Kto rano wstaje, temu Pan Bóg ___. Nie ma tego ___, co by na dobre nie wyszło.",
  [["nie jedna"], ["daje"], ["złego"]],
);
r.match(
  "pl-es-b2-r79-match-register",
  "review",
  `${R}Une el coloquial con el formal.`,
  "Rejestr.",
  [
    ["ale", "jednakże"],
    ["dlatego", "w związku z powyższym"],
    ["też", "ponadto"],
    ["chcę", "zwracam się z prośbą"],
  ],
);
r.match("pl-es-b2-r79-match-idioms", "review", `${R}Une la expresión con su sentido.`, "Sens.", [
  ["czarna owca", "oveja negra"],
  ["bułka z masłem", "pan comido"],
  ["kupić kota w worku", "comprar a ciegas"],
  ["mieć dwie lewe ręce", "ser un manazas"],
]);
r.tf(
  "pl-es-b2-r79-tf-formal",
  "review",
  `${R}«Robisz mnie w konia» vale en un escrito a la administración.`,
  "Rejestr.",
  false,
);
r.tf("pl-es-b2-r79-tf-genitive", "review", `${R}Después de «według» va genitivo.`, "Według.", true);
r.order(
  "pl-es-b2-r79-order-whose",
  "review",
  `${R}Ordena: Conozco a alguien cuyo hermano es médico.`,
  "Którego.",
  ["Znam kogoś,", "którego brat", "jest", "lekarzem."],
);
r.order(
  "pl-es-b2-r79-order-rumour",
  "review",
  `${R}Ordena: Al parecer, buscan un nuevo director.`,
  "Podobno.",
  ["Podobno", "szuka się", "nowego", "dyrektora."],
);
r.ta(
  "pl-es-b2-r79-to-formal",
  "review",
  `${R}Escríbelo en formal con «uprzejmie proszę o»: Chcę zwrotu pieniędzy.`,
  "Proszę o.",
  ["Uprzejmie proszę o zwrot pieniędzy."],
);
r.ta(
  "pl-es-b2-r79-join",
  "review",
  `${R}Une con «której»: To dzielnica. Jej ulice są spokojne.`,
  "Której.",
  ["To dzielnica, której ulice są spokojne."],
);
r.ta(
  "pl-es-b2-r79-translate",
  "review",
  `${R}Di en polaco: Más vale tarde que nunca.`,
  "Przysłowie.",
  ["Lepiej późno niż wcale."],
);
r.ta(
  "pl-es-b2-r79-report",
  "review",
  `${R}Di con «według»: Gazeta pisze, że ceny wzrosną.`,
  "Genitivo.",
  ["Według gazety ceny wzrosną."],
);
r.write(
  "pl-es-b2-r79-write",
  "review",
  `${R}Escribe a un amigo sobre un rumor de tu trabajo o barrio: cita la fuente, usa un modismo, un refrán y una frase con którego o w którym.`,
  "Comprueba: według / podobno, frase relativa, modismo, refrán.",
  "Słyszałeś? Według Ewy zamkną kawiarnię, w której jemy obiad. Nie miałam o tym zielonego pojęcia, bo właściciel, którego syn studiuje z moją kuzynką, nic nie mówił. Podobno to prawda, ale nie ma tego złego, co by na dobre nie wyszło. Może zjemy tam w piątek na wszelki wypadek?",
  ["według / podobno", "zdanie względne", "frazeologizm", "przysłowie"],
  40,
  130,
  10,
);
console.log("B2 review 7-9 saved", r.save(), "unit 9 total", renumber(9, PL));
