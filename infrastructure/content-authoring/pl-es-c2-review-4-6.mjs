// Cumulative review of C2 units 4–6 (Polish for Spanish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/pl-es-c2-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const r = kit(6, "pl-es-c2-unit-6-courtesy", 9900, PL);
const R = "Repaso 4–6. ";
// Unit 4A: Poznań and Podhale
r.match(
  "pl-es-c2-r46-regional",
  "review",
  `${R}Une la palabra regional con la general.`,
  "Poznań y Podhale.",
  [
    ["pyry", "ziemniaki"],
    ["bimba", "tramwaj"],
    ["laczki", "kapcie"],
    ["watra", "ognisko pasterskie"],
  ],
);
r.ta("pl-es-c2-r46-mazurzenie", "review", `${R}Pasa al polaco general: Cego chcecie?`, "c → cz.", [
  "Czego chcecie?",
]);
r.mc(
  "pl-es-c2-r46-capital",
  "review",
  `${R}Ortografía vigente desde 2026: ¿cuál es correcta?`,
  "Ciudad y montaña.",
  ["Poznaniak i góral", "poznaniak i Góral", "poznaniak i góral"],
);
// Unit 4B: norm and loans
r.mc("pl-es-c2-r46-apostrophe", "review", `${R}Nie zdążymy przed ___.`, "La e final es muda.", [
  "deadline'em",
  "deadlinem",
  "deadline",
]);
r.ta("pl-es-c2-r46-error", "review", `${R}Corrige: Poszłem wziąść książkę.`, "Dos errores.", [
  "Poszedłem wziąć książkę.",
]);
r.tf(
  "pl-es-c2-r46-kazdym",
  "review",
  `${R}W każdym bądź razie es una mezcla de dos fórmulas correctas.`,
  "Fuera de las dos normas.",
  true,
);
// Unit 5A: fast speech
r.mc(
  "pl-es-c2-r46-ci",
  "review",
  `${R}Ale ci wczoraj lało! ¿A quién va dirigido ese ci?`,
  "Adorno.",
  ["A nadie: implica al oyente", "A quien se mojó", "A la lluvia"],
);
r.ta(
  "pl-es-c2-r46-indirect",
  "review",
  `${R}Pásalo a estilo indirecto con odpowiedziała mi: A ona mi tu: „Nie wiem”.`,
  "Verbo de decir + że.",
  ["Odpowiedziała mi, że nie wie."],
);
r.match(
  "pl-es-c2-r46-chat",
  "review",
  `${R}Une la abreviatura con la forma completa.`,
  "Chat y papel.",
  [
    ["wgl", "w ogóle"],
    ["nwm", "nie wiem"],
    ["m.in.", "między innymi"],
    ["tzn.", "to znaczy"],
  ],
);
// Unit 5B: slang
r.mc("pl-es-c2-r46-jarac", "review", `${R}Jaram się ___.`, "Instrumental.", [
  "tą grą",
  "tę grę",
  "tej gry",
]);
r.gap(
  "pl-es-c2-r46-ghost",
  "review",
  `${R}Completa con el perfectivo de ghostować (él, pasado) y el genitivo de krindż.`,
  "El préstamo obedece.",
  "Najpierw mnie ___, a potem wysłał wiersz. Pełno ___.",
  [["zghostował"], ["krindżu"]],
);
r.mc(
  "pl-es-c2-r46-stary",
  "review",
  `${R}Mój stary nie używa internetu. ¿Quién?`,
  "Sin sustantivo.",
  ["Mi padre", "Mi viejo amigo", "Mi antiguo jefe"],
);
// Unit 6A: implied meaning
r.mc("pl-es-c2-r46-aspect", "review", `${R}—Zdałeś? —Zdawałem. ¿Qué confiesa?`, "Aspecto.", [
  "Que no aprobó",
  "Que aprobó con nota",
  "Que no se presentó",
]);
r.gap(
  "pl-es-c2-r46-niezeby",
  "review",
  `${R}Completa (habla una mujer): żeby + persona, narzekać.`,
  "Falsa negación.",
  "Nie ___ ___, ale ta kawa jest zimna.",
  [["żebym"], ["narzekała"]],
);
r.ta("pl-es-c2-r46-aluzja", "review", `${R}Corrige: To aluzja na mój wiek.`, "Do + genitivo.", [
  "To aluzja do mojego wieku.",
]);
// Unit 6B: address
r.mc("pl-es-c2-r46-prosze", "review", `${R}___, zostawiła pani parasol!`, "Llamada.", [
  "Proszę pani",
  "Proszę panią",
  "Pani Nowak",
]);
r.ta(
  "pl-es-c2-r46-panstwo",
  "review",
  `${R}Hazlo cuidado, con państwo: Czy macie rezerwację?`,
  "Tercera del plural.",
  ["Czy państwo mają rezerwację?", "Czy mają państwo rezerwację?"],
);
r.mc(
  "pl-es-c2-r46-propose",
  "review",
  `${R}Tienes 25 años y ella 60. ¿Quién propone el ty?`,
  "Privilegio.",
  ["Ella", "Tú", "Nadie: es automático"],
);
r.write(
  "pl-es-c2-r46-write",
  "review",
  `${R}Se te ha roto el jarrón de la señora Zofia. Escribe tres versiones en polaco: audio a un amigo, indirecta en la mesa y nota de disculpa a Zofia.`,
  "Comprueba: oralidad con partículas, indirecta sin decir wazon, nota con Pani en mayúscula.",
  "Stary, no bo słuchaj: wazon babci Zofii… to znaczy, już nie wazon. Ale ci huknęło! Jak ona się dowie, to… // Pani Zofio, jak tu teraz przestronnie na tej półce! Aż miło popatrzeć. Bez aluzji, oczywiście. // Szanowna Pani Zofio, bardzo mi przykro, ale wczoraj stłukłam Pani niebieski wazon. To wyłącznie moja wina. Wiem, że był pamiątką po mężu i że żaden sklep go nie zastąpi. Znalazłam pracownię, która skleja porcelanę, i jeśli Pani zechce, zaniosę tam wszystkie kawałki jeszcze dziś. Z wyrazami szacunku, Lucía",
  ["tres registros", "gramática oral", "tacto"],
  50,
  150,
  12,
);
console.log("C2 review 4–6", r.save(), "unit 6 total", renumber(6, PL));
