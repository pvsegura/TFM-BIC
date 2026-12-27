// Spanish for Polish speakers — C2 unit 8A (Me ha tocado a favor: academic debate, turn taking, refuting in three
// moves, una cosa es que… y otra que…, aun suponiendo que) exercises.
//   node infrastructure/content-authoring/c2-unit-8a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u8-debate.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(8, "es-c2-unit-8-debate", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u8a-listen-irony",
  "perceive",
  "Dialog: co jest zabawnego w stanowisku Pabla?",
  "Debajo de la almohada.",
  [
    "Ma bronić zakazu, choć jest uzależniony od telefonu.",
    "Nie ma telefonu i nie zna tematu.",
    "Sam wymyślił ten temat.",
  ],
);
b.mc(
  "es-c2-u8a-listen-red",
  "perceive",
  "Dialog: za co Pablo dostaje „czerwoną kartkę”?",
  "Vídeos de gatos.",
  ["Za atak na osobę zamiast na argument", "Za przekroczenie czasu", "Za używanie telefonu"],
);
b.order(
  "es-c2-u8a-listen-moves",
  "perceive",
  "Dialog: ułóż trzy ruchy profesor Vidal.",
  "Primero, segundo, tercero.",
  ["streścić uczciwie", "przyznać to, co prawdziwe", "pokazać, gdzie argument pęka"],
);
b.mc(
  "es-c2-u8a-listen-hammer",
  "perceive",
  "Dialog: co pokazuje przykład z młotkiem?",
  "Abrir nueces.",
  [
    "Możliwe użycie to nie rzeczywiste użycie.",
    "Telefon jest twardy jak młotek.",
    "Na zajęciach wolno jeść orzechy.",
  ],
);
b.mc(
  "es-c2-u8a-listen-draw",
  "perceive",
  "Dialog: po co, według Vidal, losuje się stanowisko?",
  "Me estoy convenciendo yo.",
  ["Żeby zrozumieć drugą stronę", "Żeby było szybciej", "Żeby ukarać leniwych"],
);
b.tf(
  "es-c2-u8a-listen-phone",
  "perceive",
  "Dialog: Pablo wyłączył telefon przed próbą.",
  "Lleva sonando…",
  false,
);
// CONECTAR
b.match("es-c2-u8a-match-ring", "connect", "Połącz słowo z definicją.", "Słownik ringu.", [
  ["refutar", "wykazać błąd w argumencie"],
  ["discrepar", "nie zgadzać się"],
  ["ceñirse al tema", "nie odbiegać od tematu"],
  ["ceder el turno", "oddać głos"],
]);
b.mc(
  "es-c2-u8a-replica",
  "connect",
  "Compré una réplica del barco. Co kupiłem?",
  "Drugie znaczenie.",
  ["Wierną kopię", "Ciętą odpowiedź", "Bilet powrotny"],
);
b.mc("es-c2-u8a-discrepar", "connect", "Discrepo ___ usted ___ ese punto.", "Dwa przyimki.", [
  "de … en",
  "con … de",
  "a … por",
]);
b.mc(
  "es-c2-u8a-postura",
  "connect",
  "Su postura sobre el tema es clara. O czym mowa?",
  "Nie o kręgosłupie.",
  ["O stanowisku", "O sylwetce", "O ubraniu"],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u8a-unacosa",
  "structure",
  "Una cosa es que lo ___ y otra que lo hagas.",
  "Ważysz myśli.",
  ["prometas", "prometes", "prometerás"],
);
b.mc(
  "es-c2-u8a-sigue",
  "structure",
  "De que sea legal no se sigue que ___ justo.",
  "Wniosek odrzucony.",
  ["sea", "es", "será"],
);
b.mc(
  "es-c2-u8a-aun",
  "structure",
  "Aun suponiendo que ___ razón, llegamos tarde.",
  "Hipoteza przyjęta na próbę.",
  ["tengas", "tienes", "tendrás"],
);
b.mc("es-c2-u8a-deser", "structure", "___ así, no estaríamos hoy aquí.", "Warunek bez si.", [
  "De ser",
  "De es",
  "Al ser",
]);
b.mc(
  "es-c2-u8a-obsta",
  "structure",
  "Ello no obsta ___ busquemos otra solución.",
  "Stała konstrukcja.",
  ["para que", "por que", "a que no"],
);
b.mc(
  "es-c2-u8a-precise",
  "structure",
  "Przeciwnik użył mglistego słowa „calidad”. Co powiesz?",
  "Najpierw definicja.",
  [
    "¿Podría precisar qué entiende por calidad?",
    "Usted no sabe qué es la calidad.",
    "Eso ya lo hemos oído.",
  ],
);
b.mc(
  "es-c2-u8a-interrupt",
  "structure",
  "Ktoś ci przerywa. Która reakcja jest najlepsza?",
  "Spokój.",
  ["Si me permite terminar…", "¡Cállese de una vez!", "Bueno, pues nada, siga usted."],
);
b.mc(
  "es-c2-u8a-conclusion",
  "structure",
  "Czego NIE robi się w konkluzji?",
  "Przeciwnik nie może odpowiedzieć.",
  ["Nie wprowadza się nowych argumentów.", "Nie waży się racji.", "Nie prosi się o głos."],
);
b.match(
  "es-c2-u8a-match-stage",
  "structure",
  "Połącz zdanie z etapem debaty.",
  "Kto, kiedy, po co.",
  [
    ["Entendemos por libertad…", "exposición inicial"],
    ["Se nos ha dicho que es caro. Veamos.", "refutación"],
    ["En la balanza quedan dos ideas.", "conclusión"],
    ["¿Podría precisar esa cifra?", "turno de preguntas"],
  ],
);
b.gap(
  "es-c2-u8a-gap-moves",
  "structure",
  "Uzupełnij trzy ruchy: sostiene, admitamos, ahora bien.",
  "Streszczenie, ustępstwo, zawias.",
  "El equipo contrario ___ que es barato. ___ que lo sea. ___, lo barato puede salir caro.",
  [["sostiene"], ["Admitamos"], ["Ahora bien"]],
);
b.gap(
  "es-c2-u8a-gap-subj",
  "structure",
  "Wstaw subjuntivo: querer (nosotros), poder (nosotros), funcionar.",
  "Trzy myśli na wadze.",
  "Una cosa es que ___ y otra que ___. Y aun suponiendo que ___, falta tiempo.",
  [["queramos"], ["podamos"], ["funcione"]],
);
b.tf(
  "es-c2-u8a-strongest",
  "structure",
  "Uczciwe przyznanie, że przeciwnik ma dobry argument, może wzmocnić mówcę.",
  "Tak robi Pablo w finale.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u8a-to-unacosa",
  "transform",
  "Połącz z una cosa es… y otra… (bezokoliczniki): Saber no es lo mismo que enseñar.",
  "Bez que.",
  [
    "Una cosa es saber y otra enseñar.",
    "Una cosa es saber y otra es enseñar.",
    "Una cosa es saber y otra muy distinta enseñar.",
  ],
);
b.ta(
  "es-c2-u8a-to-sigue",
  "transform",
  "Zapisz z De que… no se sigue que…: Es famoso, pero eso no significa que sea sabio.",
  "Dwa razy subjuntivo.",
  ["De que sea famoso no se sigue que sea sabio."],
);
b.ta(
  "es-c2-u8a-to-aun",
  "transform",
  "Zapisz z Aun suponiendo que: Quizá es verdad, pero no basta.",
  "Subjuntivo i przecinek.",
  ["Aun suponiendo que sea verdad, no basta."],
);
b.ta(
  "es-c2-u8a-to-summary",
  "transform",
  "Streść uczciwie, z El equipo contrario sostiene que: «¡El tren es mejor!»",
  "Fakt ich wypowiedzi: indicativo.",
  ["El equipo contrario sostiene que el tren es mejor."],
);
b.ta(
  "es-c2-u8a-to-thing",
  "transform",
  "Skieruj spór na rzecz, z Discrepo de: Usted se equivoca en la conclusión.",
  "Bez usted.",
  ["Discrepo de la conclusión.", "Discrepo de esa conclusión.", "Discrepo de su conclusión."],
);
b.ta(
  "es-c2-u8a-to-yield",
  "transform",
  "Oddaj głos koleżance z drużyny (ceder, yo, turno).",
  "Formuła.",
  ["Cedo el turno a mi compañera.", "Le cedo el turno a mi compañera."],
);
// SONAR
b.mc("es-c2-u8a-sound-sure", "sound", "Po czym słychać pewność mówcy?", "Firme, no fuerte.", [
  "Po opadających końcach zdań",
  "Po krzyku",
  "Po szybkim tempie",
]);
b.mc(
  "es-c2-u8a-sound-hinge",
  "sound",
  "Po którym wyrażeniu robisz pauzę-zawias?",
  "Między ustępstwem a ciosem.",
  ["Ahora bien", "El equipo", "Se nos"],
);
b.tf(
  "es-c2-u8a-sound-faster",
  "sound",
  "Gdy ktoś ci przerywa, najlepiej przyspieszyć i mówić głośniej.",
  "Zatrzymaj się.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u8a-culture-second",
  "culture",
  "Finał: jakiej wolności broni Pablo?",
  "La que nadie anuncia.",
  ["Wolności od patrzenia w ekran", "Wolności filmowania zajęć", "Wolności wychodzenia z sali"],
);
b.mc(
  "es-c2-u8a-culture-surgery",
  "culture",
  "Finał: do czego służy przykład sali operacyjnej?",
  "También los adultos.",
  [
    "Pokazuje, że dorośli też godzą się na zakaz.",
    "Straszy skutkami promieniowania.",
    "Opisuje zawód jego matki.",
  ],
);
b.tf(
  "es-c2-u8a-culture-order",
  "culture",
  "W wielu hiszpańskich regulaminach konkluzję zaczyna drużyna „en contra”.",
  "Kolejność się odwraca.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u8a-write-refute",
  "express",
  "Teza: „Los deberes deberían desaparecer”. Napisz refutację strony przeciwnej tezie: streść uczciwie jeden argument rywali, przyznaj część, użyj una cosa es que… y otra que… oraz aun suponiendo que…",
  "Sprawdź: zero ataków na osoby, przykład, wyraźny wniosek.",
  "Miembros del jurado: el equipo contrario sostiene que los deberes roban tiempo a la familia. Admitamos que a menudo es así. Nadie defiende aquí tres horas de fichas un domingo. Ahora bien, una cosa es que los deberes estén mal pensados y otra que sobren. Cuando una sopa sale salada, no prohibimos la sal. // Aun suponiendo que todos los niños tuvieran una tarde libre, de ahí no se sigue que la pasaran en familia. Diez minutos de lectura en voz alta, en cambio, exigen que alguien escuche. Eso también son deberes, y son para dos. Por todo ello, no pedimos más, sino mejores. Cedo el turno a mi compañera.",
  ["trzy ruchy", "gramatyka hipotezy", "szacunek"],
  70,
  180,
  12,
);
b.write(
  "es-c2-u8a-write-both",
  "express",
  "Napisz dwie krótkie konkluzje debaty „Vivir sin coche en la ciudad”: jedną za, drugą przeciw. Obie mają być równie przekonujące, a czytelnik nie może zgadnąć, która jest twoja.",
  "Sprawdź: równa długość, ważenie racji, brak nowych argumentów na końcu.",
  "A favor: En la balanza quedan veinte minutos y una calle. Los minutos que ganamos al volante se los quitamos a quien cruza, a quien duerme y a quien respira. No pedimos que nadie llegue tarde. Pedimos que la ciudad llegue antes. // En contra: En la balanza quedan una idea hermosa y una rodilla enferma. Quien vive junto al metro puede permitirse la idea. Quien cuida de su madre en el otro extremo, a las seis de la mañana, no. No defendemos el coche. Defendemos a quien todavía no tiene otra cosa.",
  ["równowaga", "obrazowość", "zwięzłość"],
  60,
  160,
  11,
);
planImages([
  {
    asset: "c2-u8-debate.webp",
    prompt:
      "University debate final in a wood-panelled Spanish hall: a tall young man of about 21 in a slightly too large blazer speaks calmly at a lectern with an open hand, a rival team listens and takes notes, a timer glows on the table, an older female teacher with grey hair and glasses in the front row hides a proud smile, a switched-off phone lies face down in front of him, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 8A", b.save(), "unit 8 total", renumber(8, C2));
