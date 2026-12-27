// Cumulative review of B1 units 1–3 (Spanish for Polish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/b1-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const r = kit(3, "es-b1-unit-3-rules", 1000, B1);
const R = "Powtórka 1–3. ";
// Unit 1: past tenses, pluperfect, linking a story
r.gap(
  "es-b1-r13-pluperfect",
  "review",
  `${R}Uzupełnij pluscuamperfecto: salir (el tren), ver (yo), romper (ellos).`,
  "Había, habían + imiesłów; dwa z nich są nieregularne.",
  "Cuando llegamos, el tren ya ___. Nunca ___ tanta nieve. Los niños ___ un vaso, pero no dijeron nada.",
  [["había salido"], ["había visto"], ["habían roto"]],
);
r.mc(
  "es-b1-r13-earlier",
  "review",
  `${R}„Wróciłem do domu, bo zapomniałem telefonu.” Co wybierasz?`,
  "Przyczyna jest wcześniejsza niż powrót.",
  [
    "Volví a casa porque había olvidado el móvil.",
    "Había vuelto a casa porque olvidaba el móvil.",
    "Volvía a casa porque olvidaré el móvil.",
  ],
);
r.gap(
  "es-b1-r13-story",
  "review",
  `${R}Uzupełnij: llover (imperfecto), caminar (yo, estaba + gerundio), ver (yo, indefinido), perder (él, pluscuamperfecto).`,
  "Tło, czynność w toku, nagłe wydarzenie i wcześniejsza przyczyna.",
  "___ mucho. ___ por el parque cuando, de repente, ___ a un perro. Estaba solo porque ___ a su dueño.",
  [["Llovía"], ["Estaba caminando"], ["vi"], ["había perdido"]],
);
r.mc(
  "es-b1-r13-estuve",
  "review",
  `${R}„Wczoraj pracowałam do dziewiątej.” Co wybierasz?`,
  "Podana granica zamyka czynność.",
  [
    "Ayer estuve trabajando hasta las nueve.",
    "Ayer estaba trabajando hasta las nueve.",
    "Ayer estoy trabajando hasta las nueve.",
  ],
);
r.mc(
  "es-b1-r13-about-to",
  "review",
  `${R}„Już miałem wyjść, kiedy przyszłaś.” Co wybierasz?`,
  "Ostatnia chwila przed wydarzeniem.",
  [
    "Estaba a punto de salir cuando llegaste.",
    "Estuve en punto de salir cuando llegabas.",
    "Iba salir cuando llegaste.",
  ],
);
r.gap(
  "es-b1-r13-linkers",
  "review",
  `${R}Uzupełnij: al, hasta que, mientras, después de.`,
  "Dwa z nich łączą się z bezokolicznikiem.",
  "___ cenar, jugamos a las cartas. ___ entrar en casa, oí música. ___ yo cocinaba, Marta leía. Nos quedamos allí ___ dejó de llover.",
  [["Después de"], ["Al"], ["Mientras"], ["hasta que"]],
);
r.mc(
  "es-b1-r13-reaction",
  "review",
  `${R}Kolega mówi: Perdí la cartera, pero la encontró mi vecina. Jak reagujesz?`,
  "Historia skończyła się dobrze.",
  ["¡Menos mal!", "¡Qué vergüenza!", "¡Que aproveche!"],
);
r.order(
  "es-b1-r13-order-wrong-train",
  "review",
  `${R}Ułóż: Okazało się, że pomyliłem pociąg.`,
  "Resulta que + pluscuamperfecto z zaimkiem.",
  ["Resulta", "que", "me había", "equivocado", "de tren."],
);
// Unit 2: wishes, present subjunctive, time clauses
r.gap(
  "es-b1-r13-subjunctive",
  "review",
  `${R}Uzupełnij subjuntivo: venir (tú), ser (ellos), poder (nosotros), hacer (el tiempo).`,
  "Po querer que, esperar que i ojalá.",
  "Quiero que ___ a mi boda. Espero que ___ felices. Ojalá ___ ir juntos. Ojalá ___ buen tiempo.",
  [["vengas"], ["sean"], ["podamos"], ["haga"]],
);
r.mc(
  "es-b1-r13-same-person",
  "review",
  `${R}„Mam nadzieję, że cię zobaczę w sobotę.” Co wybierasz?`,
  "Ta sama osoba w obu częściach.",
  ["Espero verte el sábado.", "Espero que te veo el sábado.", "Espero te vea el sábado."],
);
r.match(
  "es-b1-r13-match-wishes",
  "review",
  `${R}Połącz sytuację z życzeniem.`,
  "Każde życzenie to que + subjuntivo.",
  [
    ["Ktoś wyjeżdża na wakacje.", "¡Que lo pases bien!"],
    ["Ktoś ma grypę.", "¡Que te mejores!"],
    ["Ktoś zaczyna nową pracę.", "¡Que te vaya bien!"],
    ["Ktoś idzie spać.", "¡Que descanses!"],
  ],
);
r.gap(
  "es-b1-r13-cuando",
  "review",
  `${R}Uzupełnij czasownikiem llegar (yo) w odpowiedniej formie.`,
  "Zwyczaj, przeszłość, przyszłość.",
  "Cuando ___ a casa, siempre me ducho. Ayer, cuando ___ a casa, no había luz. Mañana, cuando ___ a casa, te escribiré.",
  [["llego"], ["llegué"], ["llegue"]],
);
r.mc(
  "es-b1-r13-si-cuando",
  "review",
  `${R}„Jeśli będziesz miał czas, zadzwoń.” Co wybierasz?`,
  "Po si nie ma subjuntivo presente.",
  ["Si tienes tiempo, llámame.", "Si tengas tiempo, llámame.", "Si tendrás tiempo, llámame."],
);
r.mc(
  "es-b1-r13-indirect",
  "review",
  `${R}„Nie wiem, kiedy wróci Ana.” Co wybierasz?`,
  "Ukryte pytanie ma akcent i zwykłe futuro.",
  ["No sé cuándo volverá Ana.", "No sé cuando vuelva Ana.", "No sé cuando volver Ana."],
);
r.ta(
  "es-b1-r13-translate-soon",
  "review",
  `${R}Napisz po hiszpańsku: Gdy tylko skończę, przyjdę. (terminar, ir)`,
  "En cuanto + subjuntivo, potem futuro.",
  ["En cuanto termine, iré.", "En cuanto termine iré."],
);
r.ta(
  "es-b1-r13-translate-return",
  "review",
  `${R}Napisz po hiszpańsku: Chcę, żebyś szybko wróciła.`,
  "Volver w subjuntivo.",
  ["Quiero que vuelvas pronto."],
);
// Unit 3: advice, negative imperative
r.gap(
  "es-b1-r13-advice",
  "review",
  `${R}Uzupełnij czasownikiem descansar: bezokolicznik albo subjuntivo (tú / usted).`,
  "Sprawdź, czy jest que i do kogo mówisz.",
  "Te recomiendo que ___. Es importante ___ bien. Doña Pilar, le aconsejo que ___.",
  [["descanses"], ["descansar"], ["descanse"]],
);
r.mc(
  "es-b1-r13-better",
  "review",
  `${R}„Lepiej, żebyś nie jadł kolacji tak późno.” Co wybierasz?`,
  "Rada dla konkretnej osoby.",
  [
    "Es mejor que no cenes tan tarde.",
    "Es mejor que no cenar tan tarde.",
    "Es mejor que no cenas tan tarde.",
  ],
);
r.gap(
  "es-b1-r13-negative",
  "review",
  `${R}Uzupełnij zakaz: hablar (tú), abrir (vosotros), preocuparse (usted).`,
  "No + zaimek, jeśli jest, + subjuntivo.",
  "No ___ con la boca llena. No ___ ese paquete. No ___, señora.",
  [["hables"], ["abráis"], ["se preocupe"]],
);
r.match(
  "es-b1-r13-match-negative",
  "review",
  `${R}Połącz rozkaz z zakazem.`,
  "Zaimki zmieniają miejsce.",
  [
    ["Dáselo.", "No se lo des."],
    ["Siéntate ahí.", "No te sientes ahí."],
    ["Hazlo ahora.", "No lo hagas ahora."],
    ["Dímelo.", "No me lo digas."],
  ],
);
r.ta(
  "es-b1-r13-to-negative",
  "review",
  `${R}Zamień rozkaz na zakaz: Cómpralo.`,
  "Zaimek wraca przed czasownik.",
  ["No lo compres."],
);
r.mc(
  "es-b1-r13-sign",
  "review",
  `${R}Na drzwiach wisi No molestar. Co to znaczy?`,
  "Bezokolicznik po no to język znaków.",
  ["Nie przeszkadzać.", "Nie wchodzić z psem.", "Nie palić."],
);
r.tf(
  "es-b1-r13-tf-vosotros",
  "review",
  `${R}Zakaz od Venid aquí to No venid aquí.`,
  "Po no potrzebne jest subjuntivo: no vengáis.",
  false,
);
r.write(
  "es-b1-r13-write-friend",
  "review",
  `${R}Przyjaciel opisał ci swój pechowy dzień i prosi o radę. Odpisz: opowiedz podobną historię, doradź mu i złóż życzenia.`,
  "Sprawdź: indefinido, imperfecto i pluscuamperfecto w historii; te recomiendo que…; jeden zakaz; cuando + subjuntivo; życzenie z que albo ojalá.",
  "¡Hola, Nico! ¡Qué día! A mí me pasó algo parecido. Iba a una entrevista y, cuando llegué, me di cuenta de que me había puesto dos zapatos distintos. Al final me dieron el trabajo. Así que no te preocupes tanto. Te recomiendo que llames a tu jefe y se lo expliques todo con humor. No le mandes un correo: es mejor que hables con él. Cuando lo tengas solucionado, cuéntamelo. ¡Que te vaya muy bien y ojalá mañana sea un día aburrido! Un abrazo, Iga.",
  ["historia w czasach przeszłych", "rada z que + subjuntivo", "zakaz", "życzenie"],
  60,
  140,
  10,
);
console.log("B1 review 1-3 saved", r.save(), "unit 3 total", renumber(3, B1));
