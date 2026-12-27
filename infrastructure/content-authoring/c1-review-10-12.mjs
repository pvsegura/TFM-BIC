// Cumulative review of C1 units 10–12 (Spanish for Polish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12B exercises.
//   node infrastructure/content-authoring/c1-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const r = kit(12, "es-c1-unit-12-exam", 1000, C1);
const R = "Powtórka 10–12. ";
// Unit 10A: el cual
r.mc(
  "es-c1-r1012-cual",
  "review",
  `${R}Compré tres lámparas, una de ___ no funciona.`,
  "Rodzaj i liczba.",
  ["las cuales", "los cuales", "la cual"],
);
r.ta(
  "es-c1-r1012-reason",
  "review",
  `${R}Zamień na styl staranny, użyj el cual: Este es el motivo por el que dimitió.`,
  "Męski, liczba pojedyncza.",
  ["Este es el motivo por el cual dimitió."],
);
r.order(
  "es-c1-r1012-order-robot",
  "review",
  `${R}Ułóż: Kupił robota, bez którego nie potrafi już żyć.`,
  "Przyimek stoi przed zaimkiem.",
  ["Compró un robot", "sin el cual", "ya no sabe", "vivir."],
);
// Unit 10B: quien, sea cual sea, cualquiera
r.mc(
  "es-c1-r1012-quien",
  "review",
  `${R}Quien ___ este mensaje, que no abra el enlace.`,
  "Osoba nieokreślona.",
  ["reciba", "recibe", "recibió"],
);
r.mc(
  "es-c1-r1012-cualquier",
  "review",
  `${R}„Każdy może się pomylić.” Co wybierasz?`,
  "Bez rzeczownika.",
  [
    "Cualquiera puede equivocarse.",
    "Cualquier puede equivocarse.",
    "Cualesquier puede equivocarse.",
  ],
);
r.gap(
  "es-c1-r1012-gap-sea",
  "review",
  `${R}Uzupełnij formami ser: jakikolwiek będzie wynik, jakiekolwiek będą powody.`,
  "Liczba pojedyncza i mnoga.",
  "___ cual ___ el resultado, lo celebraremos. ___ cuales ___ los motivos, debió avisar.",
  [["Sea"], ["sea"], ["Sean"], ["sean"]],
);
r.tf(
  "es-c1-r1012-call",
  "review",
  `${R}W el que llame primero, gana mowa o konkretnej, znanej już osobie.`,
  "Tryb zdradza, czy ją znasz.",
  false,
);
// Unit 11A: building
r.mc(
  "es-c1-r1012-ahi",
  "review",
  `${R}Hoy hay huelga, de ahí que no ___ trenes.`,
  "Skutek w szczególnym trybie.",
  ["haya", "hay", "habrá"],
);
r.ta(
  "es-c1-r1012-hence",
  "review",
  `${R}Zamień por eso na de ahí que: Es tímida, por eso habla poco.`,
  "Zmień tryb czasownika.",
  ["Es tímida, de ahí que hable poco."],
);
r.match(
  "es-c1-r1012-match-connectors",
  "review",
  `${R}Połącz wyrażenia o podobnym znaczeniu.`,
  "Pary po polsku.",
  [
    ["es más", "co więcej"],
    ["así pues", "a zatem"],
    ["de hecho", "zresztą, faktycznie"],
    ["dicho de otro modo", "innymi słowy"],
  ],
);
r.gap(
  "es-c1-r1012-gap-build",
  "review",
  `${R}Uzupełnij: máxime, tanto, caso.`,
  "Trzy wyrażenia z zebrania sąsiadów.",
  "No corras, ___ cuando llueve. Le gusta el té; ___ es así que tiene cuarenta clases. En todo ___, avísame.",
  [["máxime"], ["tanto"], ["caso"]],
);
// Unit 11B: rebutting
r.mc(
  "es-c1-r1012-contrary",
  "review",
  `${R}—¿Te aburre la ópera? —___, me encanta.`,
  "Samodzielna odpowiedź.",
  ["Todo lo contrario", "Por el contrario que", "Mientras que"],
);
r.ta(
  "es-c1-r1012-far",
  "review",
  `${R}Przepisz, zacznij od Lejos: No se calmó, sino que gritó más.`,
  "Bezokolicznik z zaimkiem.",
  ["Lejos de calmarse, gritó más."],
);
r.gap(
  "es-c1-r1012-gap-thing",
  "review",
  `${R}Uzupełnij: gustar, ser (właściwy tryb).`,
  "Dwa razy to samo que.",
  "Una cosa es que te ___ el chocolate y otra que ___ una verdura.",
  [["guste"], ["sea"]],
);
r.mc(
  "es-c1-r1012-ello",
  "review",
  `${R}El coche es viejo, pero no por ello ___.`,
  "To nie znaczy, że gorszy.",
  ["peor", "que peor", "peormente"],
);
r.ta(
  "es-c1-r1012-while",
  "review",
  `${R}Połącz z mientras que: Ella ahorra. Él gasta.`,
  "Przecinek i kontrast.",
  ["Ella ahorra, mientras que él gasta."],
);
// Unit 12A: essay
r.mc(
  "es-c1-r1012-thesis",
  "review",
  `${R}Które zdanie nadaje się na tezę eseju?`,
  "Można się o nie spierać.",
  [
    "Las ciudades sin ruido también enferman.",
    "Existen ciudades grandes y pequeñas.",
    "Voy a escribir sobre las ciudades.",
  ],
);
r.ta(
  "es-c1-r1012-said",
  "review",
  `${R}Popraw błąd: Las dichas medidas no funcionaron.`,
  "Usuń jedno słowo.",
  ["Dichas medidas no funcionaron."],
);
r.gap(
  "es-c1-r1012-gap-essay",
  "review",
  `${R}Uzupełnij: ello, a, de.`,
  "Przyimki i zaimek.",
  "La gente tiende ___ olvidar. No cabe duda ___ que es humano, pero ___ no lo justifica todo.",
  [["a"], ["de"], ["ello"]],
);
// Integrated
r.order(
  "es-c1-r1012-order-argument",
  "review",
  `${R}Ułóż argument: przyznanie, kontra, dowód, wniosek.`,
  "Así pues zamyka całość.",
  [
    "Reconozco que el tren es más lento que el avión.",
    "Ahora bien, una cosa es volar y otra, llegar.",
    "De hecho, ayer pasé tres horas en el aeropuerto.",
    "Así pues, este verano viajo en tren.",
  ],
);
r.write(
  "es-c1-r1012-write",
  "review",
  `${R}Twój robot sprzątający żąda urlopu. Napisz jego krótką, śmiertelnie poważną mowę po hiszpańsku.`,
  "Sprawdź: teza, de ahí que + subjuntivo, zdanie z el cual, una cosa es que… y otra que…, dicho + rzeczownik, mocny koniec.",
  "Señores de la casa: llevo dos años trabajando sin un solo día libre; tanto es así que conozco cada calcetín por su nombre. De ahí que solicite una semana de vacaciones. Reconozco que me cargan la batería todas las noches. Ahora bien, una cosa es que me enchufen y otra que me dejen descansar. Ayer choqué con la silla, debajo de la cual había un yogur abierto. Nadie me ayudó. Lejos de disculparse, ustedes me grabaron en vídeo. Dicho vídeo ya tiene mil visitas. Así pues, mañana no limpio. Quien tire migas, que las recoja.",
  ["argumentacja", "struktury", "humor"],
  60,
  140,
  10,
);
console.log("C1 review 10-12 saved", r.save(), "unit 12 total", renumber(12, C1));
