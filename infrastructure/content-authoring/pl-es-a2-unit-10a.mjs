// Polish for Spanish speakers — A2 unit 10A (W kuchni: imperative) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-10a.mjs
// Images are supplied by the owner (no paid API): a2-pl-u10-placki.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(10, "pl-es-a2-unit-10-recipe", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u10a-listen-dish",
  "perceive",
  "Diálogo: ¿qué cocinan en casa de Kasia?",
  "Dziś robimy placki ziemniaczane!",
  ["Tortitas de patata.", "Pierogi.", "Sopa de pepino."],
);
b.mc(
  "pl-es-a2-u10a-listen-onion",
  "perceive",
  "Diálogo: ¿por qué protesta Tomek?",
  "Dlaczego zawsze ja? Od cebuli płaczę!",
  ["Porque la cebolla le hace llorar.", "Porque no sabe cocinar.", "Porque tiene prisa."],
);
b.mc(
  "pl-es-a2-u10a-listen-javier",
  "perceive",
  "Diálogo: ¿qué hace Javier con las patatas después de pelarlas?",
  "Javier, teraz zetrzyj ziemniaki na tarce.",
  ["Las ralla.", "Las corta en dados.", "Las cuece."],
);
b.tf(
  "pl-es-a2-u10a-listen-water",
  "perceive",
  "Diálogo: Kasia dice que hay que tirar toda el agua de las patatas.",
  "No: Ale nie wylewaj całej wody! En el fondo queda el almidón.",
  false,
);
b.mc(
  "pl-es-a2-u10a-listen-flour",
  "perceive",
  "Diálogo: ¿cuánta harina lleva la masa?",
  "Wsyp dwie łyżki mąki.",
  ["Dos cucharadas.", "Un kilo.", "Media taza."],
);
b.mc(
  "pl-es-a2-u10a-listen-turn",
  "perceive",
  "Diálogo: ¿cuándo se da la vuelta a las tortitas?",
  "Po dwóch, trzech minutach.",
  ["A los dos o tres minutos.", "Enseguida.", "A los diez minutos."],
);
b.tf(
  "pl-es-a2-u10a-listen-dishes",
  "perceive",
  "Diálogo: Kasia le dará la receta a Tomek si friega los platos.",
  "Dam ci go, jak pozmywasz!",
  true,
);
// CONECTAR
b.match(
  "pl-es-a2-u10a-match-actions",
  "connect",
  "Relaciona cada verbo con su traducción.",
  "Obrać = pelar, zetrzeć = rallar.",
  [
    ["obrać", "pelar"],
    ["zetrzeć", "rallar"],
    ["wymieszać", "mezclar"],
    ["smażyć", "freír"],
    ["przewrócić", "dar la vuelta"],
  ],
);
b.match(
  "pl-es-a2-u10a-match-kitchen",
  "connect",
  "Relaciona ingredientes y utensilios con su traducción.",
  "Tarka = rallador, łyżka = cuchara.",
  [
    ["tarka", "rallador"],
    ["łyżka", "cuchara"],
    ["mąka", "harina"],
    ["śmietana", "nata agria"],
    ["garnek", "olla"],
  ],
);
b.mc(
  "pl-es-a2-u10a-mc-patelnia",
  "connect",
  "¿Qué palabra española tiene el mismo origen latino (patella) que patelnia?",
  "La paella valenciana fue primero el nombre de la sartén.",
  ["paella", "pala", "pastel"],
);
b.mc(
  "pl-es-a2-u10a-mc-olej",
  "connect",
  "¿Cómo pides aceite de oliva en Polonia?",
  "Oliwa es el aceite de oliva; olej, el aceite en general.",
  ["oliwa", "olej słonecznikowy", "ocet"],
);
b.ta(
  "pl-es-a2-u10a-ta-pinch",
  "connect",
  "Escribe en polaco: una pizca de sal.",
  "Szczypta soli.",
  ["szczypta soli"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u10a-gap-ty",
  "structure",
  "Completa con el imperativo para ty.",
  "Forma oni sin -ą: dodadzą → dodaj, pokroją → pokrój, wymieszają → wymieszaj.",
  "___ (dodać) jajko, ___ (pokroić) cebulę i wszystko ___ (wymieszać).",
  [["Dodaj"], ["pokrój"], ["wymieszaj"]],
);
b.match(
  "pl-es-a2-u10a-match-irregular",
  "structure",
  "Relaciona el infinitivo con el imperativo.",
  "Imperativos que hay que aprender de memoria.",
  [
    ["wziąć", "weź"],
    ["obrać", "obierz"],
    ["dać", "daj"],
    ["zetrzeć", "zetrzyj"],
    ["iść", "idź"],
  ],
);
b.gap(
  "pl-es-a2-u10a-gap-wy",
  "structure",
  "Completa con el imperativo para wy.",
  "Ty + -cie: umyj → umyjcie, smaż → smażcie.",
  "___ (umyć) ręce i ___ (chodzić) do kuchni. Potem ___ (smażyć) placki z obu stron.",
  [["Umyjcie"], ["chodźcie"], ["smażcie"]],
);
b.mc(
  "pl-es-a2-u10a-mc-my",
  "structure",
  "«¡Hagamos tortitas!» ¿Qué eliges?",
  "Para nosotros: imperativo + -my.",
  ["Zróbmy placki!", "Zróbcie placki!", "Robimy placki?"],
);
b.mc(
  "pl-es-a2-u10a-mc-negation",
  "structure",
  "«¡No les des la vuelta demasiado pronto!» ¿Qué eliges?",
  "Con nie, imperativo imperfectivo y genitivo: ich.",
  [
    "Nie przewracaj ich za wcześnie!",
    "Nie przewróć je za wcześnie!",
    "Nie przewracaj je za wcześnie!",
  ],
);
b.mc(
  "pl-es-a2-u10a-mc-aspect",
  "structure",
  "«Remueve todo el tiempo.» ¿Qué eliges?",
  "Acción que dura → imperfectivo: mieszaj.",
  ["Mieszaj cały czas.", "Wymieszaj cały czas.", "Mieszasz cały czas."],
);
b.gap(
  "pl-es-a2-u10a-gap-negation",
  "structure",
  "Completa con el imperativo negativo (imperfectivo).",
  "Wylać → nie wylewaj; dodać → nie dodawaj.",
  "Nie ___ (wylać) całej wody! Nie ___ (dodać) za dużo soli!",
  [["wylewaj"], ["dodawaj"]],
);
b.mc(
  "pl-es-a2-u10a-mc-pronouns",
  "structure",
  "«Dámelo» (el cuchillo). ¿Qué eliges?",
  "Primero el dativo (mi), luego el acusativo (go), separados del verbo.",
  ["Daj mi go.", "Daj go mi.", "Dajmigo."],
);
b.gap(
  "pl-es-a2-u10a-gap-pronouns",
  "structure",
  "Completa con el pronombre (je, ją, go).",
  "Ziemniaki → je; cebula → ją; olej → go.",
  "Ziemniaki? Obierz ___. Cebulę? Zetrzyj ___. Olej? Podgrzej ___.",
  [["je"], ["ją"], ["go"]],
);
b.mc(
  "pl-es-a2-u10a-mc-infinitive",
  "structure",
  "¿Cómo se escribe normalmente un paso en un libro de cocina polaco?",
  "Las recetas suelen ir en infinitivo.",
  ["Ogórki obrać i pokroić.", "Ogórki obrałem i pokroiłem.", "Ogórki obrali i pokroili."],
);
b.order(
  "pl-es-a2-u10a-order-add",
  "structure",
  "Ordena: Añádelo a las patatas y casca un huevo.",
  "Dodaj ją + do ziemniaków + i wbij jajko (skrobia → ją).",
  ["Dodaj ją", "do ziemniaków", "i wbij", "jajko."],
);
// SONAR
b.mc("pl-es-a2-u10a-sound-pokroj", "sound", "¿Cómo se pronuncia pokrój?", "Ó suena u: [pokruj].", [
  "[pokruj]",
  "[pokroj]",
  "[pokrui]",
]);
b.tf(
  "pl-es-a2-u10a-sound-wez",
  "sound",
  "La ź final de weź suena sorda, como [ś].",
  "Sí: consonante final ensordecida, [weś].",
  true,
);
b.mc(
  "pl-es-a2-u10a-sound-closed-syllable",
  "sound",
  "¿Cuál es el imperativo de zrobić?",
  "La o pasa a ó en sílaba cerrada.",
  ["zrób", "zrob", "zrub"],
);
// CULTURA
b.mc(
  "pl-es-a2-u10a-culture-obiad",
  "culture",
  "Cultura: ¿qué se come tradicionalmente en el obiad del domingo?",
  "Primero caldo, luego filete empanado con patatas y mizeria.",
  ["Rosół y kotlet schabowy.", "Placki y café.", "Pescado frito y ensalada."],
);
b.mc(
  "pl-es-a2-u10a-culture-pyry",
  "culture",
  "Cultura: ¿dónde se dice pyry en lugar de ziemniaki?",
  "En la región de Poznań.",
  ["En Wielkopolska.", "En Podhale.", "En Gdańsk."],
);
b.tf(
  "pl-es-a2-u10a-culture-wegiersku",
  "culture",
  "Cultura: placek po węgiersku es un plato típico de Hungría.",
  "No: a pesar del nombre, es un plato polaco con gulasz.",
  false,
);
b.mc(
  "pl-es-a2-u10a-reading-salt",
  "culture",
  "Lectura: ¿qué se hace con los pepinos después de cortarlos?",
  "Posolić i odstawić na piętnaście minut.",
  ["Se salan y se dejan reposar.", "Se fríen.", "Se meten en el horno."],
);
b.tf(
  "pl-es-a2-u10a-reading-serve",
  "culture",
  "Lectura: la mizeria se sirve enseguida.",
  "Podawać od razu.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u10a-translate-peel",
  "transform",
  "Escribe en polaco (ty): Coge las patatas y pélalas.",
  "Weź ziemniaki i obierz je.",
  ["Weź ziemniaki i obierz je.", "Weź kartofle i obierz je."],
);
b.ta(
  "pl-es-a2-u10a-translate-wash",
  "transform",
  "Escribe en polaco (wy): Lavaos las manos.",
  "Umyjcie ręce.",
  ["Umyjcie ręce.", "Umyjcie ręce!"],
);
b.ta(
  "pl-es-a2-u10a-translate-salt",
  "transform",
  "Escribe en polaco: No eches demasiada sal (ty).",
  "Nie dodawaj za dużo soli.",
  ["Nie dodawaj za dużo soli.", "Nie sól za dużo.", "Nie dosypuj za dużo soli."],
);
b.ta(
  "pl-es-a2-u10a-translate-fry",
  "transform",
  "Escribe en polaco (wy): Freíd las tortitas por los dos lados.",
  "Smażcie placki z obu stron.",
  ["Smażcie placki z obu stron.", "Smażcie placki z dwóch stron."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u10a-write-recipe",
  "express",
  "Escribe la receta de un plato español sencillo para un amigo polaco: ingredientes y pasos en imperativo (ty), con pronombres y un consejo con nie.",
  "Składniki: …; obierz…, pokrój je…, dodaj…, wymieszaj…, smaż…; nie mieszaj…",
  "Tortilla de patatas. Składniki: kilogram ziemniaków, cebula, sześć jajek, oliwa i sól. Obierz ziemniaki i cebulę i pokrój je w cienkie plasterki. Smaż je na oliwie dwadzieścia minut. Potem wbij jajka do miski, posól i dodaj ziemniaki. Wszystko wymieszaj i wlej na patelnię. Po pięciu minutach przewróć tortillę talerzem. Nie smaż jej za długo!",
  ["składniki", "tryb rozkazujący z zaimkami", "rada z nie"],
  40,
  120,
  9,
);
console.log("10A", b.save(), "unit 10 total", renumber(10, PL));

planImages([
  {
    asset: "a2-pl-u10-placki.webp",
    prompt:
      "Three young friends, a woman and two men, making Polish potato pancakes in a cosy home kitchen: one man grates potatoes on a box grater over a bowl, the other man fries golden pancakes in a frying pan, the woman gives instructions with a wooden spoon, a plate of pancakes with sour cream on the table, cheerful mood, photorealistic colour photograph, natural warm light, no text, no letters, no numbers, no labels, no logos",
  },
]);
