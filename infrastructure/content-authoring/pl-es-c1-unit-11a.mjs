// Polish for Spanish speakers — C1 unit 11A (Otóż nie!: building an argument — otóż, mianowicie, skoro, bowiem in
// second position, zatem, toteż, co więcej, tym bardziej że, innymi słowy) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-11a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u11-yard-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(11, "pl-es-c1-unit-11-garden", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u11a-listen-topic",
  "perceive",
  "Diálogo: ¿qué se decide en la reunión?",
  "Jeden temat.",
  ["Qué hacer con el patio", "Quién limpia la escalera", "Cuánto cuesta el ascensor"],
);
b.mc(
  "pl-es-c1-u11a-listen-tree",
  "perceive",
  "Diálogo: ¿por qué el señor Zbyszek defiende el árbol?",
  "Mój ojciec.",
  ["Lo plantó su padre.", "Da muchas manzanas.", "Vale mucho dinero."],
);
b.mc(
  "pl-es-c1-u11a-listen-offended",
  "perceive",
  "Diálogo: según él, ¿por qué el árbol no da fruta?",
  "Obrażona.",
  ["Porque Tomek toca el claxon", "Porque tiene poca agua", "Porque es demasiado joven"],
);
b.mc(
  "pl-es-c1-u11a-listen-numbers",
  "perceive",
  "Diálogo: ¿qué dato cambia la opinión de Tomek?",
  "Liczby są takie.",
  [
    "Que habría tres plazas para doce pisos",
    "Que el aparcamiento cuesta doce mil",
    "Que el jardín ya está hecho",
  ],
);
b.tf(
  "pl-es-c1-u11a-listen-vote",
  "perceive",
  "Diálogo: al final, Tomek vota por el jardín.",
  "Dwanaście.",
  true,
);
b.mc(
  "pl-es-c1-u11a-listen-lucia",
  "perceive",
  "Diálogo: ¿sobre qué tiene Lucía una opinión muy firme?",
  "Un postre.",
  ["La tarta de manzana", "El aparcamiento", "La aspiradora"],
);
// CONECTAR
b.match(
  "pl-es-c1-u11a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["zebranie", "reunión"],
    ["podwórko", "patio"],
    ["jabłoń", "manzano"],
    ["łopata", "pala"],
  ],
);
b.mc(
  "pl-es-c1-u11a-for",
  "connect",
  "«Estoy a favor del jardín.» ¿Qué eliges?",
  "Za + instrumental.",
  ["Jestem za ogrodem.", "Jestem za ogród.", "Jestem przed ogrodem."],
);
b.mc(
  "pl-es-c1-u11a-against",
  "connect",
  "Jestem przeciwko temu pomysłowi. ¿Qué piensa?",
  "Con dativo.",
  ["Está en contra de la idea.", "Está a favor de la idea.", "No conoce la idea."],
);
b.tf(
  "pl-es-c1-u11a-glos",
  "connect",
  "Głos puede ser la voz y también el voto.",
  "De ahí głosować.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u11a-bowiem",
  "structure",
  "¿Qué frase coloca bien bowiem?",
  "Nunca abre su frase.",
  [
    "Nie idę, jestem bowiem zmęczony.",
    "Nie idę, bowiem jestem zmęczony.",
    "Bowiem nie idę, jestem zmęczony.",
  ],
);
b.mc(
  "pl-es-c1-u11a-skoro",
  "structure",
  "«Ya que has cocinado tú, friego yo.» ¿Qué eliges?",
  "Hecho conocido.",
  [
    "Skoro ty gotowałeś, ja pozmywam.",
    "Gdyby ty gotowałeś, ja pozmywam.",
    "Toteż ty gotowałeś, ja pozmywam.",
  ],
);
b.mc(
  "pl-es-c1-u11a-jesli",
  "structure",
  "___ jutro będzie padać, zostaniemy w domu. (nadie lo sabe aún)",
  "Hipótesis.",
  ["Jeśli", "Skoro", "Otóż"],
);
b.mc(
  "pl-es-c1-u11a-mianowicie",
  "structure",
  "Mam dwa problemy, ___ brak czasu i brak pieniędzy.",
  "Concreta.",
  ["mianowicie", "zatem", "toteż"],
);
b.mc(
  "pl-es-c1-u11a-totez",
  "structure",
  "Sklep był zamknięty, ___ wróciłam bez chleba.",
  "Consecuencia.",
  ["toteż", "bowiem", "skoro"],
);
b.mc(
  "pl-es-c1-u11a-bardziej",
  "structure",
  "Weź parasol, ___ zapowiadali burzę.",
  "Una razón de más.",
  ["tym bardziej że", "innymi słowy", "a zatem"],
);
b.mc(
  "pl-es-c1-u11a-otoz",
  "structure",
  "—Na pewno nie zdałeś. —Otóż zdałem! ¿Qué efecto tiene otóż?",
  "Contra lo esperado.",
  ["Contradice con énfasis.", "Pide disculpas.", "Expresa duda."],
);
b.match(
  "pl-es-c1-u11a-match-register",
  "structure",
  "Une la forma coloquial con la formal.",
  "Mismo sentido.",
  [
    ["bo", "bowiem"],
    ["więc", "zatem"],
    ["i jeszcze", "co więcej"],
    ["czyli", "innymi słowy"],
  ],
);
b.gap(
  "pl-es-c1-u11a-gap-connectors",
  "structure",
  "Completa con skoro, zatem, co więcej.",
  "Hecho, refuerzo, conclusión.",
  "___ wszyscy już są, możemy zacząć. Pomysł jest dobry, a ___, tani. Proponuję ___ głosowanie.",
  [["Skoro"], ["co więcej"], ["zatem"]],
);
b.gap(
  "pl-es-c1-u11a-gap-case",
  "structure",
  "Completa en el caso correcto: ogród (za), parking (przeciwko).",
  "Instrumental y dativo.",
  "Głosuję za ___. Moja sąsiadka jest przeciwko ___.",
  [["ogrodem"], ["parkingowi"]],
);
b.tf(
  "pl-es-c1-u11a-skoro-if",
  "structure",
  "Skoro wygram na loterii, kupię jacht es la forma normal de decir «Si gano la lotería, compraré un yate».",
  "Hecho o hipótesis.",
  false,
);
b.order(
  "pl-es-c1-u11a-order-bowiem",
  "structure",
  "Ordena: Cerramos la reunión, pues es tarde.",
  "Bowiem, en segundo lugar.",
  ["Zamykamy zebranie,", "jest", "bowiem", "późno."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u11a-to-bowiem",
  "transform",
  "Pasa a estilo formal con bowiem: Nie kupił biletu, bo był chory.",
  "Tras el verbo.",
  ["Nie kupił biletu, był bowiem chory."],
);
b.ta(
  "pl-es-c1-u11a-to-totez",
  "transform",
  "Une con toteż: Było gorąco. Otworzyliśmy okna.",
  "Coma delante.",
  ["Było gorąco, toteż otworzyliśmy okna."],
);
b.ta(
  "pl-es-c1-u11a-to-skoro",
  "transform",
  "Une empezando por Skoro: Masz czas. Pomóż mi.",
  "Coma en medio.",
  ["Skoro masz czas, pomóż mi.", "Skoro masz czas, to mi pomóż.", "Skoro masz czas, to pomóż mi."],
);
b.ta(
  "pl-es-c1-u11a-fix-skoro",
  "transform",
  "Corrige el conector: Skoro kiedyś będę bogata, kupię dom nad morzem. (es un sueño)",
  "Condición.",
  [
    "Jeśli kiedyś będę bogata, kupię dom nad morzem.",
    "Jeżeli kiedyś będę bogata, kupię dom nad morzem.",
  ],
);
b.ta(
  "pl-es-c1-u11a-to-spoken",
  "transform",
  "Dilo como entre amigos, con więc: Padało, toteż zostaliśmy w domu.",
  "Cambia una palabra.",
  ["Padało, więc zostaliśmy w domu."],
);
b.ta(
  "pl-es-c1-u11a-translate-words",
  "transform",
  "Di en polaco: en otras palabras",
  "Instrumental plural.",
  ["innymi słowy"],
);
// SONAR
b.mc("pl-es-c1-u11a-sound-otoz", "sound", "¿Cómo acaba otóż?", "Final de palabra.", [
  "[sh]",
  "[s]",
  "[z] sonora",
]);
b.mc(
  "pl-es-c1-u11a-sound-pause",
  "sound",
  "¿Dónde puedes hacer una pausa con efecto?",
  "Expectación.",
  ["Tras otóż", "Entre bardziej y że", "Antes de bowiem"],
);
b.tf(
  "pl-es-c1-u11a-sound-bowiem",
  "sound",
  "Bowiem se pronuncia siempre con mucha fuerza, como la palabra principal.",
  "Rápido y sin subrayar.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c1-u11a-culture-stairs",
  "culture",
  "Acta: ¿por qué la reunión fue en la escalera?",
  "Było bowiem zimno.",
  ["Porque en el sótano hacía frío", "Porque el patio estaba en obras", "Porque eran demasiados"],
);
b.mc("pl-es-c1-u11a-culture-trzepak", "culture", "¿Qué es un trzepak?", "En el patio.", [
  "Una barra para sacudir alfombras",
  "Un árbol frutal",
  "Una plaza de aparcamiento",
]);
b.tf(
  "pl-es-c1-u11a-culture-request",
  "culture",
  "Acta: se pide a los vecinos que no toquen el claxon.",
  "O nietrąbienie.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u11a-write-proposal",
  "express",
  "Escribe en polaco una propuesta para tu comunidad de vecinos. Usa mianowicie, skoro, tym bardziej że, co więcej y zatem o toteż.",
  "Comprueba: un tema claro, razones ordenadas de menor a mayor, comas, una conclusión concreta.",
  "Szanowni Sąsiedzi! Mam jedną propozycję, mianowicie ławkę przed wejściem. Skoro i tak rozmawiamy godzinami na schodach, możemy to robić na siedząco. Ławka przyda się starszym osobom, tym bardziej że winda często nie działa. Co więcej, znam stolarza, który zrobi ją za pół ceny. Proponuję zatem krótkie głosowanie w piątek o osiemnastej. Przyniosę ciasto, żeby nikt nie zapomniał. Lucía z trzeciego piętra",
  ["conectores", "orden", "tono"],
  40,
  110,
  9,
);
b.write(
  "pl-es-c1-u11a-write-cake",
  "express",
  "¿Quién se comió el último trozo de tarta? Escribe en polaco tu defensa, muy seria, ante tus compañeros de piso. Usa otóż, bowiem, skoro e innymi słowy.",
  "Comprueba: bowiem en segunda posición, skoro con un hecho, tono solemne, final cómico.",
  "Drodzy współlokatorzy! Oskarżacie mnie o zjedzenie ostatniego kawałka szarlotki. Otóż jestem niewinny. W chwili zbrodni byłem bowiem w pracy, a widziało mnie dziesięć osób. Skoro talerz stał na podłodze, sprawca musi być niski. Skoro na podłodze były ślady łap, ma też futro. Innymi słowy, proszę zapytać kota. Kot nie odpowiada na pytania, ale od rana śpi i jest wyraźnie szerszy.",
  ["lógica", "conectores", "humor"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u11-yard-pl.webp",
    prompt:
      "Neighbours' meeting on the staircase of an old Warsaw apartment building on a January evening: people in coats sit on the steps, a cheerful man in his seventies with a moustache stands holding a garden spade like a flag, a man in his thirties with car keys in his hand looks defeated, a woman in her forties takes notes, a young dark-haired Spanish woman raises her hand, through a window a bare old apple tree in a snowy yard, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 11A", b.save(), "unit 11 total", renumber(11, PL));
