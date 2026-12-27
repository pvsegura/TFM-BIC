// Cumulative review of C1 units 1–3 (Polish for Spanish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/pl-es-c1-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const r = kit(3, "pl-es-c1-unit-3-booking", 9900, PL);
const R = "Repaso 1–3. ";
// Unit 1A: narrative present and aspect
r.mc(
  "pl-es-c1-r13-narrative",
  "review",
  `${R}En un relato en presente, ¿qué frase es correcta?`,
  "Presente narrativo: imperfectivo.",
  [
    "Wsiadam do tramwaju i od razu zasypiam.",
    "Wsiądę do tramwaju i od razu zasnę.",
    "Wsiadłam do tramwaju i od razu zasypiam.",
  ],
);
r.tf(
  "pl-es-c1-r13-zasne",
  "review",
  `${R}Zasnę es presente: «me duermo».`,
  "Perfectivo = futuro.",
  false,
);
r.gap(
  "pl-es-c1-r13-gap-po",
  "review",
  `${R}Completa con po + locativo: koncert, praca.`,
  "Po + locativo.",
  "Po ___ poszliśmy na pizzę, a po ___ wróciłam do domu.",
  [["koncercie"], ["pracy"]],
);
// Unit 1B: frequentatives
r.match(
  "pl-es-c1-r13-match-freq",
  "review",
  `${R}Une cada verbo con su frecuentativo.`,
  "Frecuentativos.",
  [
    ["być", "bywać"],
    ["jeść", "jadać"],
    ["widzieć", "widywać"],
    ["spać", "sypiać"],
  ],
);
r.mc("pl-es-c1-r13-single", "review", `${R}Elige la frase correcta.`, "Hecho único.", [
  "Wczoraj byłam u babci.",
  "Wczoraj bywałam u babci.",
  "Wczoraj bywam u babci.",
]);
r.ta("pl-es-c1-r13-widujemy", "review", `${R}Di en polaco: Ahora nos vemos poco.`, "Widywać się.", [
  "Teraz rzadko się widujemy.",
  "Teraz widujemy się rzadko.",
]);
// Unit 2A: particles
r.mc(
  "pl-es-c1-r13-przeciez",
  "review",
  `${R}Tu amigo dice que no sabía nada. Protestas:`,
  "Przecież.",
  ["Przecież ci mówiłam!", "Chyba ci mówiłam.", "Bynajmniej ci mówiłam."],
);
r.mc(
  "pl-es-c1-r13-bynajmniej",
  "review",
  `${R}Elige la frase correcta.`,
  "Por lo menos = przynajmniej.",
  [
    "Zadzwoń przynajmniej raz w tygodniu.",
    "Zadzwoń bynajmniej raz w tygodniu.",
    "Bynajmniej zadzwoń raz w tygodniu.",
  ],
);
r.match(
  "pl-es-c1-r13-match-particles",
  "review",
  `${R}Une cada partícula con su sentido.`,
  "Partículas.",
  [
    ["niby", "en teoría"],
    ["raczej", "más bien"],
    ["w sumie", "bien pensado"],
    ["akurat!", "¡sí, hombre!"],
  ],
);
// Unit 2B: reproaches
r.mc(
  "pl-es-c1-r13-powinnam",
  "review",
  `${R}Una mujer dice «Debería haber esperado». ¿Qué eliges?`,
  "Concordancia.",
  ["Powinnam była poczekać.", "Powinnam był poczekać.", "Powinnam mieć poczekane."],
);
r.ta("pl-es-c1-r13-trzeba", "review", `${R}Di en polaco: ¡Haberlo dicho!`, "Trzeba było…", [
  "Trzeba było powiedzieć!",
  "Trzeba było to powiedzieć!",
]);
r.mc(
  "pl-es-c1-r13-nie-musiales",
  "review",
  `${R}«No tenías por qué pagar.» ¿Qué eliges?`,
  "Imperfectivo tras la negación.",
  ["Nie musiałeś płacić.", "Nie musiałeś zapłacisz.", "Nie powinieneś był zapłacony."],
);
r.tf(
  "pl-es-c1-r13-mial",
  "review",
  `${R}Miałem zadzwonić significa «iba a llamar» (y no lo hice).`,
  "Mieć + infinitivo.",
  true,
);
// Unit 3A: numerals and agreement
r.mc("pl-es-c1-r13-five", "review", `${R}Elige la frase correcta.`, "5 o más.", [
  "Na szkolenie zapisało się dziewięć osób.",
  "Na szkolenie zapisały się dziewięć osób.",
  "Na szkolenie zapisali się dziewięć osoby.",
]);
r.mc(
  "pl-es-c1-r13-masc",
  "review",
  `${R}«Seis programadores.» ¿Qué eliges?`,
  "Masculino personal.",
  ["sześciu programistów", "sześć programistów", "sześciu programiści"],
);
r.gap(
  "pl-es-c1-r13-gap-agreement",
  "review",
  `${R}Completa con przyjść en pasado.`,
  "2–4 / 5+.",
  "Najpierw ___ trzy osoby, a potem ___ jeszcze siedem osób.",
  [["przyszły"], ["przyszło"]],
);
// Unit 3B: declension and collectives
r.mc(
  "pl-es-c1-r13-dla",
  "review",
  `${R}«Una mesa para siete personas.» ¿Qué eliges?`,
  "Dla + genitivo.",
  ["stolik dla siedmiu osób", "stolik dla siedem osób", "stolik dla siedmioma osobami"],
);
r.mc("pl-es-c1-r13-collective", "review", `${R}«Tienen dos hijos.» ¿Qué eliges?`, "Dzieci.", [
  "Mają dwoje dzieci.",
  "Mają dwa dzieci.",
  "Mają dwóch dzieci.",
]);
r.ta(
  "pl-es-c1-r13-dwiema",
  "review",
  `${R}Di en polaco (registro cuidado): He ido con dos amigas.`,
  "Z dwiema.",
  [
    "Poszłam z dwiema przyjaciółkami.",
    "Poszłam z dwiema koleżankami.",
    "Byłam z dwiema przyjaciółkami.",
  ],
);
// Mixed
r.ta(
  "pl-es-c1-r13-mixed-fix",
  "review",
  `${R}Corrige los dos errores: Wczoraj bywałam na kolacji z dwoma koleżankami.`,
  "Hecho único; dwiema.",
  ["Wczoraj byłam na kolacji z dwiema koleżankami."],
);
r.write(
  "pl-es-c1-r13-write",
  "review",
  `${R}Cuenta en polaco una anécdota de una cena o una reunión que salió mal. Usa al menos seis construcciones de las unidades 1–3.`,
  "Comprueba: presente narrativo con imperfectivos, un frecuentativo, partículas (przecież, chyba, w sumie), reproches (powinienem był, trzeba było, miałem), números con concordancia y declinación (dla dziesięciu osób, przyszło nas…).",
  "W zeszłym roku organizowałam kolację dla dziesięciu osób. Zwykle jadamy w tej samej pizzerii, ale tym razem wybrałam nową restaurację. Przychodzimy na dziewiętnastą, a kelner mówi, że rezerwacji nie ma. Przecież dzwoniłam tydzień wcześniej! Chyba zapisali ją na zły dzień. Powinnam była poprosić o potwierdzenie mailem. Miałam to zrobić, ale zapomniałam. W końcu przyszło nas dziesięcioro do pizzerii obok i w sumie było bardzo miło. Trzeba było od razu tam iść.",
  ["seis construcciones", "anécdota con final", "concordancia correcta"],
  60,
  140,
  10,
);
console.log("C1 review 1-3 saved", r.save(), "unit 3 total", renumber(3, PL));
