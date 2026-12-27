// Cumulative review of C2 units 7–9 (Spanish for Polish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/c2-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const r = kit(9, "es-c2-unit-9-book-review", 1000, C2);
const R = "Powtórka 7–9. ";
// Unit 7A: a speech
r.mc(
  "es-c2-r79-sirvan",
  "review",
  `${R}___ estas flores de agradecimiento.`,
  "Uroczyste życzenie.",
  ["Sirvan", "Sirven", "Servirán"],
);
r.order(
  "es-c2-r79-parts",
  "review",
  `${R}Ułóż części przemówienia.`,
  "Od zaciekawienia do wzruszenia.",
  ["exordio", "narración", "argumentación", "peroración"],
);
// Unit 7B: persuasion
r.mc(
  "es-c2-r79-acaso",
  "review",
  `${R}¿Acaso no somos vecinos? Co ma pomyśleć słuchacz?`,
  "Zna odpowiedź.",
  ["Jesteśmy sąsiadami.", "Nie jesteśmy sąsiadami.", "Trudno powiedzieć."],
);
r.ta(
  "es-c2-r79-sirve",
  "review",
  `${R}Zapisz z ¿De qué sirve que…?: Hay parque, pero está cerrado.`,
  "Subjuntivo, potem si.",
  [
    "¿De qué sirve que haya parque si está cerrado?",
    "¿De qué sirve que haya un parque si está cerrado?",
  ],
);
r.match("es-c2-r79-figures", "review", `${R}Połącz przykład z figurą.`, "Ucho pamięta.", [
  ["Aquí nací, aquí crecí, aquí me quedo.", "anáfora"],
  ["Mucho ruido, pocas nueces.", "antítesis"],
  ["No mencionaré tus deudas.", "preterición"],
  ["Una gota, un charco, un mar.", "gradación"],
]);
// Unit 8A: debate
r.mc(
  "es-c2-r79-unacosa",
  "review",
  `${R}Una cosa es que te ___ y otra que te crea.`,
  "Myśl na wadze.",
  ["escuche", "escucha", "escuchará"],
);
r.ta(
  "es-c2-r79-aun",
  "review",
  `${R}Zacznij od Aun suponiendo que: Quizá tiene razón, pero llega tarde.`,
  "Hipoteza przyjęta na próbę.",
  ["Aun suponiendo que tenga razón, llega tarde."],
);
r.gap(
  "es-c2-r79-turn",
  "review",
  `${R}Uzupełnij: palabra, turno, terminar.`,
  "Ruch głosu.",
  "Pido la ___. Si me permite ___… Cedo el ___ a mi compañero.",
  [["palabra"], ["terminar"], ["turno"]],
);
// Unit 8B: fallacies
r.match("es-c2-r79-fallacies", "review", `${R}Połącz zdanie z chwytem.`, "Karta do bingo.", [
  ["O firmas, o no te importa el barrio.", "falso dilema"],
  ["¿Qué sabrás tú, si no tienes hijos?", "ataque personal"],
  ["Si hoy cedemos un banco, mañana perderemos la plaza.", "pendiente resbaladiza"],
  ["Llevé paraguas y no llovió: funciona.", "causa falsa"],
]);
r.ta(
  "es-c2-r79-nopor",
  "review",
  `${R}Zapisz z No por + bezokolicznik: Corres, pero no llegarás antes.`,
  "Przeczenie obejmuje całość.",
  ["No por correr llegarás antes."],
);
r.mc(
  "es-c2-r79-hecho",
  "review",
  `${R}Das por hecho ___ me gusta el café.`,
  "Uwaga na zbędny przyimek.",
  ["que", "de que", "en que"],
);
// Unit 9A: reports
r.mc(
  "es-c2-r79-points",
  "review",
  `${R}Z 20 % na 30 %. Co napiszesz w raporcie?`,
  "Dwie różne miary.",
  ["Sube diez puntos.", "Sube un 10 %.", "Sube un 30 %."],
);
r.gap(
  "es-c2-r79-report",
  "review",
  `${R}Uzupełnij: asciende, se desprende, procede.`,
  "Dane, wniosek, zalecenie.",
  "El gasto ___ a 90 euros. De ello ___ que es barato. ___ mantenerlo.",
  [["asciende"], ["se desprende"], ["Procede"]],
);
r.ta(
  "es-c2-r79-gerund",
  "review",
  `${R}Popraw, z por lo que: Se rompió la caldera, cerrándose la escuela. (se cerró)`,
  "Skutek nie lubi gerundio.",
  ["Se rompió la caldera, por lo que se cerró la escuela."],
);
// Unit 9B: book reviews
r.mc("es-c2-r79-tanto", "review", `${R}No es tanto un viaje ___ una huida.`, "Dwa człony.", [
  "como",
  "que",
  "cuando",
]);
r.ta(
  "es-c2-r79-dista",
  "review",
  `${R}Zapisz z distar de: El plan no es perfecto.`,
  "Odległość od ideału.",
  ["El plan dista de ser perfecto."],
);
r.mc("es-c2-r79-quien", "review", `${R}Quien ___ silencio, que venga en enero.`, "Ktokolwiek.", [
  "busque",
  "busca",
  "buscó",
]);
r.tf(
  "es-c2-r79-spoil",
  "review",
  `${R}Destripar el final to opowiedzieć zakończenie komuś, kto go nie zna.`,
  "Patroszenie.",
  true,
);
r.write(
  "es-c2-r79-write",
  "review",
  `${R}Miasto chce zamknąć małą bibliotekę. Napisz trzy krótkie teksty: początek przemówienia (anafora i pytanie retoryczne), refutację argumentu „nikt już nie czyta” i rekomendację do raportu.`,
  "Sprawdź: trzy rejestry, uczciwe streszczenie rywala, zalecenie z terminem.",
  "Aquí aprendí a leer. Aquí esperé a mi madre. Aquí, un invierno, hacía más calor que en casa. ¿Quién de nosotros no ha entrado alguna vez solo para estar? // Se nos ha dicho que nadie lee ya. Admitamos que se prestan menos libros. Ahora bien, una cosa es que se presten menos y otra que no venga nadie. Ayer, a las seis, no quedaba una silla libre. De que una biblioteca cambie no se sigue que sobre. // A la vista del recuento de marzo, 74 usuarios diarios, se recomienda mantener la biblioteca abierta hasta el 31 de diciembre y ampliar el horario de tarde antes de junio.",
  ["trzy rejestry", "gramatyka", "argumentacja"],
  70,
  180,
  13,
);
console.log("C2 review 7–9", r.save(), "unit 9 total", renumber(9, C2));
