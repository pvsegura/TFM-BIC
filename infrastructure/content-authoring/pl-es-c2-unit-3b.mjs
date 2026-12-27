// Polish for Spanish speakers — C2 unit 3B (Kaj żeście byli?: understanding Silesian, movable past endings, respectful
// wy) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-3b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u3-silesia-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(3, "pl-es-c2-unit-3-silesia", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u3b-listen-drink",
  "perceive",
  "Diálogo: ¿qué manda ofrecer el abuelo a Lucía?",
  "Szolka.",
  ["Una taza de té", "Un vaso de cerveza", "Un plato de sopa"],
);
b.mc(
  "pl-es-c2-u3b-listen-job",
  "perceive",
  "Diálogo: ¿dónde trabajó el abuelo?",
  "Na grubie, na dole.",
  ["En una mina", "En el ferrocarril", "En una panadería"],
);
b.mc(
  "pl-es-c2-u3b-listen-plural",
  "perceive",
  "Diálogo: ¿por qué dice Tomek mówcie a una sola persona?",
  "Z szacunku.",
  ["Por respeto hacia los mayores", "Porque habla también con Lucía", "Porque se equivoca"],
);
b.mc(
  "pl-es-c2-u3b-listen-hole",
  "perceive",
  "Diálogo: ¿para qué sirve el agujero de los kluski?",
  "Zołza.",
  ["Para que quepa la salsa", "Para que se cuezan antes", "Para colgarlos"],
);
b.mc(
  "pl-es-c2-u3b-listen-spain",
  "perceive",
  "Diálogo: ¿qué recuerda el abuelo de España?",
  "Wczasy.",
  ["El calor y la comida", "Las minas de Asturias", "El mar frío"],
);
b.tf(
  "pl-es-c2-u3b-listen-topic",
  "perceive",
  "Diálogo: Tomek recomienda hablar durante la comida de si el silesio es una lengua.",
  "Lepiej nie pytaj.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u3b-match-lexis",
  "connect",
  "Une la palabra silesia con la del polaco general.",
  "El diccionario del abuelo.",
  [
    ["kaj", "gdzie"],
    ["gruba", "kopalnia"],
    ["zołza", "sos"],
    ["gryfny", "ładny"],
  ],
);
b.mc(
  "pl-es-c2-u3b-yes",
  "connect",
  "En silesio, a la pregunta Idziesz? te responden: Ja. ¿Qué significa?",
  "Herencia alemana.",
  ["Sí", "Yo", "Nunca"],
);
b.mc(
  "pl-es-c2-u3b-fajrant",
  "connect",
  "Koledzy, fajrant! ¿Qué anuncia el jefe?",
  "Se dice en todo el país.",
  ["El final de la jornada", "Un incendio", "Una reunión urgente"],
);
b.mc(
  "pl-es-c2-u3b-german",
  "connect",
  "¿Qué palabra polaca NO viene del alemán?",
  "Fíjate en las otras dos.",
  ["miasto", "ratusz", "szlafrok"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u3b-moved",
  "structure",
  "¿Qué frase equivale a Kiedy wróciłeś?",
  "Una sola terminación.",
  ["Kiedyś wrócił?", "Kiedyś wróciłeś?", "Kiedy wrócił?"],
);
b.mc(
  "pl-es-c2-u3b-shock",
  "structure",
  "Tu amiga se ha cortado el pelo al cero. ¿Qué exclamas?",
  "Susto familiar.",
  ["Coś ty zrobiła?!", "Coś ty zrobiłaś?!", "Co ty zrobił?!"],
);
b.mc(
  "pl-es-c2-u3b-somewhere",
  "structure",
  "Klucze gdzieś były, tylko nie pamiętam gdzie. ¿Qué es aquí gdzieś?",
  "No es una pregunta.",
  ["«En algún sitio»", "«Dónde» + segunda persona", "«Nunca»"],
);
b.mc(
  "pl-es-c2-u3b-mother",
  "structure",
  "Con el wy de respeto, a tu abuela: Babciu, ___ dobrze?",
  "Vale para hombre y mujer.",
  ["spaliście", "spałyście", "spałaście"],
);
b.mc(
  "pl-es-c2-u3b-third",
  "structure",
  "Trato cariñoso en tercera persona: Niech dziadek ___.",
  "Niech + 3.ª del singular.",
  ["odpocznie", "odpocznijcie", "odpoczniesz"],
);
b.mc(
  "pl-es-c2-u3b-comrade",
  "structure",
  "Towarzyszu, przeczytaliście raport? ¿A qué suena hoy?",
  "Otra época.",
  ["A parodia de la época comunista", "A cortesía de oficina actual", "A habla de montaña"],
);
b.mc(
  "pl-es-c2-u3b-zech",
  "structure",
  "Jo żech czekoł. ¿Quién esperaba?",
  "La persona va en żech.",
  ["Yo", "Él", "Vosotros"],
);
b.mc(
  "pl-es-c2-u3b-vowel",
  "structure",
  "Si gadać es godać, ¿qué será en polaco general trowa?",
  "La o esconde otra vocal.",
  ["trawa", "trowa", "trwa"],
);
b.match(
  "pl-es-c2-u3b-match-moved",
  "structure",
  "Une la pregunta neutra con su versión movida.",
  "La terminación cambia de casa.",
  [
    ["Gdzie byliście?", "Gdzieście byli?"],
    ["Gdzie byłaś?", "Gdzieś była?"],
    ["Po co przyszedłeś?", "Po coś przyszedł?"],
  ],
);
b.gap(
  "pl-es-c2-u3b-gap-moved",
  "structure",
  "Mueve la terminación a la primera palabra.",
  "El verbo se queda desnudo.",
  "Dlaczego płakałaś? → Dlaczegoś ___? Kiedy skończyliście? → ___ skończyli? Co kupiłeś? → ___ kupił?",
  [["płakała"], ["Kiedyście"], ["Coś"]],
);
b.gap(
  "pl-es-c2-u3b-gap-respect",
  "structure",
  "Trata de wy a la abuela: usiąść, zjeść (imperativo), wziąć (pasado).",
  "Segunda persona del plural.",
  "Babciu, ___ przy oknie i ___ coś. ___ już lekarstwo?",
  [["usiądźcie", "siądźcie"], ["zjedzcie"], ["Wzięliście"]],
);
b.tf(
  "pl-es-c2-u3b-zem",
  "structure",
  "Żem zapomniał es una forma recomendable en un texto formal en polaco general.",
  "Popular, no normativa.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u3b-to-moved-1",
  "transform",
  "Mueve la terminación y añade ty: Gdzie byłeś?",
  "Tres palabras.",
  ["Gdzieś ty był?"],
);
b.ta(
  "pl-es-c2-u3b-to-moved-2",
  "transform",
  "Mueve la terminación: Dlaczego nie zadzwoniliście?",
  "Se pega a dlaczego.",
  ["Dlaczegoście nie zadzwonili?"],
);
b.ta(
  "pl-es-c2-u3b-to-neutral",
  "transform",
  "Vuelve a la forma neutra: Kiedyś przyjechała?",
  "La terminación regresa al verbo.",
  ["Kiedy przyjechałaś?"],
);
b.ta(
  "pl-es-c2-u3b-to-respect",
  "transform",
  "Pásalo al wy de respeto: Dziadku, opowiedz coś.",
  "Imperativo plural.",
  ["Dziadku, opowiedzcie coś."],
);
b.ta(
  "pl-es-c2-u3b-to-third",
  "transform",
  "Pásalo a la tercera persona cariñosa, con niech: Babciu, usiądź.",
  "Babcia pasa a nominativo.",
  ["Niech babcia usiądzie."],
);
b.ta(
  "pl-es-c2-u3b-to-general",
  "transform",
  "Traduce del silesio al polaco general (neutro, vosotros): Kaj żeście byli?",
  "Dos palabras.",
  ["Gdzie byliście?"],
);
// SONAR
b.mc(
  "pl-es-c2-u3b-sound-verb",
  "sound",
  "En silesio oyes ida do dom. ¿Qué verbo es ida?",
  "La ę final se abre.",
  ["idę", "idą", "idzie"],
);
b.mc(
  "pl-es-c2-u3b-sound-stress",
  "sound",
  "En Coś ty zrobił?, dicho con susto, ¿qué palabra recibe el golpe?",
  "La más corta.",
  ["ty", "coś", "zrobił"],
);
b.tf(
  "pl-es-c2-u3b-sound-babcia",
  "sound",
  "En babciu, la b suena como p.",
  "La consonante siguiente es sorda.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u3b-culture-answer",
  "culture",
  "Carta: ¿cómo resuelve el abuelo la pregunta «¿lengua o dialecto?»?",
  "Mama śpiewała.",
  ["Con lo que esa habla significa para él", "Con datos del censo", "Con el veto del presidente"],
);
b.mc(
  "pl-es-c2-u3b-culture-status",
  "culture",
  "A comienzos de 2026, ¿qué lengua regional estaba reconocida por ley en Polonia?",
  "Norte del país.",
  ["El casubio", "El silesio", "El gorali de Podhale"],
);
b.tf(
  "pl-es-c2-u3b-culture-barborka",
  "culture",
  "La Barbórka es la fiesta de los mineros y cae en diciembre.",
  "Santa Bárbara.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u3b-write-visit",
  "express",
  "Cuenta en polaco una visita a una persona mayor que habla de otra manera (dialecto, acento, palabras antiguas). Incluye dos preguntas con la terminación movida y un tratamiento de respeto.",
  "Comprueba: terminación en un solo sitio, respeto coherente, una palabra regional explicada.",
  "Pojechałam do ciotecznej babci na wieś. Stała w drzwiach z rękami na biodrach. „Gdzieś ty była pięć lat?”, zapytała zamiast powitania. Usiadłyśmy w kuchni. „Babciu, siądźcie i wy”, mówił jej syn, a ona nigdy nie siadała. Na stodołę mówiła „szopa”, na szopę „komora”, więc długo szukałam roweru. „Coś ty znowu zgubiła?”, śmiała się. Nie poprawiałam jej ani razu. Zapisałam za to dwadzieścia słów. W domu sprawdziłam w słowniku. Nie było żadnego.",
  ["terminaciones móviles", "respeto", "corrección"],
  50,
  150,
  10,
);
b.write(
  "pl-es-c2-u3b-write-opinion",
  "express",
  "Explica en polaco a un lector que no conoce Polonia por qué el estatuto del silesio despierta emociones. Presenta las dos posturas con justicia y termina con tu propia observación.",
  "Comprueba: ambas posturas, datos sin exagerar, opinión claramente separada.",
  "Po śląsku mówi kilkaset tysięcy osób, ale nie ma zgody, czym jest to mówienie. Jedni twierdzą, że to dialekt polszczyzny, bo gramatyka jest wspólna, a jednej normy brakuje. Drudzy odpowiadają, że o języku decyduje także wspólnota: są książki, tłumaczenia, teatr, i są ludzie, którzy czują, że mówią po swojemu. Spór ma też wymiar polityczny, bo za uznaniem idą pieniądze na szkoły. Moim zdaniem nazwa jest ważna, ale jeszcze ważniejsze jest to, żeby wnuki rozumiały dziadków.",
  ["equilibrio", "claridad", "registro"],
  50,
  150,
  10,
);
planImages([
  {
    asset: "c2-u3-silesia-pl.webp",
    prompt:
      "Sunday-style lunch in an old red-brick miners' flat in Katowice on a December day: a sturdy retired miner in his eighties in a white shirt laughs and points with a fork at a round potato dumpling with a dimple in the middle, a young dark-haired Spanish woman examines another dumpling with great curiosity, a young man in his late twenties grins, plates with beef roulade, gravy and red cabbage, a ceremonial black miner's hat with a feather plume on the sideboard, warm light, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 3B", b.save(), "unit 3 total", renumber(3, PL));
