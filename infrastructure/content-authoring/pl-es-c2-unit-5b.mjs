// Polish for Spanish speakers — C2 unit 5B (Babcia mówi „sztos”: slang of three generations, -ować + prefixes,
// -owy/-owo, declined loans, government of slang verbs) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-5b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u5-soup-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(5, "pl-es-c2-unit-5-slang", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u5b-listen-scooter",
  "perceive",
  "Diálogo: ¿qué es un kukiriniarz para la abuela?",
  "Bez kasku.",
  ["Alguien que va como loco en patinete", "Un vendedor de kebabs", "Un locutor de radio"],
);
b.mc(
  "pl-es-c2-u5b-listen-bikini",
  "perceive",
  "Diálogo: ¿qué era un bikiniarz?",
  "Lata pięćdziesiąte.",
  ["Un joven vistoso aficionado al jazz", "Un bañista", "Un funcionario del régimen"],
);
b.mc(
  "pl-es-c2-u5b-listen-silence",
  "perceive",
  "Diálogo: ¿por qué se hizo un silencio en la oficina?",
  "Dwudziesty pierwszy.",
  [
    "Lucía usó una palabra de plebiscito que casi nadie dice.",
    "Lucía insultó a un compañero.",
    "Lucía habló en español.",
  ],
);
b.mc(
  "pl-es-c2-u5b-listen-dziaders",
  "perceive",
  "Diálogo: según Kasia, ¿qué define a un dziaders?",
  "No es la edad.",
  ["Que alecciona a los demás", "Que tiene más de sesenta años", "Que viste mal"],
);
b.mc(
  "pl-es-c2-u5b-listen-obciach",
  "perceive",
  "Diálogo: ¿qué dice Kasia de la palabra obciach?",
  "Nie zestarzało się.",
  ["Que sigue viva", "Que es un anglicismo", "Que solo la dice Zbyszek"],
);
b.tf(
  "pl-es-c2-u5b-listen-broth",
  "perceive",
  "Diálogo: la abuela usa sztos para quejarse del caldo.",
  "Dolewka?",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u5b-match-meaning",
  "connect",
  "Une la palabra con su sentido.",
  "Tres cajones.",
  [
    ["sztos", "algo genial"],
    ["obciach", "algo que da corte"],
    ["prywatka", "guateque"],
    ["rel", "me pasa lo mismo"],
  ],
);
b.mc(
  "pl-es-c2-u5b-stary",
  "connect",
  "Mój stary znowu śpiewa pod prysznicem. ¿Quién canta?",
  "Falta el sustantivo.",
  ["Mi padre", "Mi viejo amigo", "Mi abuelo, con respeto"],
);
b.mc("pl-es-c2-u5b-klawo", "connect", "¿A quién le pega más decir Klawo!?", "Tendencia, no ley.", [
  "A un señor jubilado",
  "A una adolescente",
  "A un presentador del telediario",
]);
b.mc(
  "pl-es-c2-u5b-essa",
  "connect",
  "Zdałam egzamin, essa! ¿Qué expresa essa?",
  "Brazos al cielo.",
  ["Triunfo", "Cansancio", "Ironía amarga"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u5b-perfective",
  "structure",
  "Po trzeciej randce po prostu mnie ___.",
  "Hecho consumado.",
  ["zghostował", "ghostował", "ghostuje"],
);
b.mc(
  "pl-es-c2-u5b-prefix-prze",
  "structure",
  "___ cały wieczór i nic nie zjadłam.",
  "Atravesar un tiempo.",
  ["Przescrollowałam", "Wyscrollowałam", "Zascrollowałam"],
);
b.mc(
  "pl-es-c2-u5b-prefix-wy",
  "structure",
  "«Encontró su cuenta a base de cotillear»: ___ jego konto.",
  "Sacar un resultado.",
  ["Wystalkowała", "Stalkowała", "Przestalkowała"],
);
b.mc("pl-es-c2-u5b-jarac", "structure", "Od tygodnia jaram się ___.", "Como interesować się.", [
  "nową płytą",
  "nową płytę",
  "nowej płyty",
]);
b.mc("pl-es-c2-u5b-beka", "structure", "Cała klasa miała bekę z ___.", "Z + genitivo.", [
  "tej reklamy",
  "tą reklamą",
  "tę reklamę",
]);
b.mc("pl-es-c2-u5b-jarac-sie", "structure", "On jara od liceum. ¿Qué hace?", "Falta się.", [
  "Fuma",
  "Se entusiasma",
  "Se ríe",
]);
b.mc("pl-es-c2-u5b-adverb", "structure", "Po jego żarcie zrobiło się ___.", "Adverbio.", [
  "krindżowo",
  "krindżowy",
  "krindżu",
]);
b.mc("pl-es-c2-u5b-univerb", "structure", "¿De qué sale domówka?", "Dos palabras en una.", [
  "impreza domowa",
  "dom i główka",
  "praca domowa",
]);
b.match(
  "pl-es-c2-u5b-match-case",
  "structure",
  "Une el verbo con su complemento.",
  "El slang también rige casos.",
  [
    ["jarać się", "tym zespołem"],
    ["mieć bekę", "z tego filmu"],
    ["ogarnąć", "całą kuchnię"],
    ["nie robić", "krindżu"],
  ],
);
b.gap(
  "pl-es-c2-u5b-gap-decline",
  "structure",
  "Completa con formas de krindż: genitivo, adjetivo femenino.",
  "El préstamo se declina.",
  "Pełno ___ w tym odcinku. A ta ___ piosenka na koniec!",
  [["krindżu"], ["krindżowa"]],
);
b.gap(
  "pl-es-c2-u5b-gap-aspect",
  "structure",
  "Completa con postować / zapostować en pasado (ella).",
  "¿Costumbre o hecho único?",
  "Kiedyś ___ codziennie, a w tym roku ___ tylko jedno zdjęcie.",
  [["postowała"], ["zapostowała"]],
);
b.tf(
  "pl-es-c2-u5b-sztos-fixed",
  "structure",
  "En Koncert był sztos, la palabra sztos queda sin cambios.",
  "Detrás del verbo.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u5b-to-neutral-1",
  "transform",
  "Dilo sin slang, con bez słowa y zniknąć: Zghostował mnie.",
  "Tres palabras.",
  ["Zniknął bez słowa."],
);
b.ta(
  "pl-es-c2-u5b-to-neutral-2",
  "transform",
  "Dilo sin slang, con interesować się (yo): Jaram się tym zespołem.",
  "El caso no cambia.",
  ["Interesuję się tym zespołem."],
);
b.ta(
  "pl-es-c2-u5b-to-slang-1",
  "transform",
  "Dilo como Kasia, con sztos: Koncert był wspaniały.",
  "Cambia solo la valoración.",
  ["Koncert był sztos.", "Koncert to był sztos."],
);
b.ta(
  "pl-es-c2-u5b-to-slang-2",
  "transform",
  "Responde con una palabra que dé la razón: —Nie znoszę poniedziałków.",
  "Seca y grave.",
  ["Rel."],
);
b.ta("pl-es-c2-u5b-fix-case", "transform", "Corrige: Mam bekę z ten mem.", "Genitivo.", [
  "Mam bekę z tego mema.",
  "Mam bekę z tego memu.",
]);
b.ta("pl-es-c2-u5b-fuse", "transform", "Funde en una palabra: telefon komórkowy.", "Con -ka.", [
  "komórka",
]);
// SONAR
b.mc("pl-es-c2-u5b-sound-final", "sound", "¿Cómo suena el final de krindż?", "Sonora al final.", [
  "como cz",
  "como ż en żaba",
  "como g en guerra",
]);
b.mc("pl-es-c2-u5b-sound-stress", "sound", "¿Dónde se acentúa zghostował?", "Penúltima.", [
  "zghosTOwał",
  "ZGHOstował",
  "zghostoWAŁ",
]);
b.tf(
  "pl-es-c2-u5b-sound-sztos",
  "sound",
  "Sztos tiene dos sílabas: esh-tos.",
  "Nada de vocal de apoyo.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c2-u5b-culture-soup",
  "culture",
  "Cuaderno: ¿por qué a la abuela sí le queda bien sztos?",
  "Chwali zupę.",
  ["Porque no finge ser joven", "Porque lo pronuncia en broma", "Porque nadie la oye"],
);
b.mc(
  "pl-es-c2-u5b-culture-conclusion",
  "culture",
  "Cuaderno: ¿qué tiene edad, según Lucía?",
  "Wniosek.",
  ["Las caras con que decimos las palabras", "Las palabras", "Los cuadernos"],
);
b.tf(
  "pl-es-c2-u5b-culture-plebiscite",
  "culture",
  "La ganadora de Młodzieżowe Słowo Roku es siempre la palabra más usada por los jóvenes.",
  "Divierte o llama la atención.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u5b-write-double",
  "express",
  "Cuenta en polaco la misma fiesta fallida dos veces: a un amigo, con slang, y a babcia Zofia, sin él. Los hechos deben coincidir.",
  "Comprueba: mismos hechos, casos correctos con el slang, tono cálido en la segunda versión.",
  "Stary, ale domówka! Prąd padł po godzinie, Bartek zaczął śpiewać i zrobiło się tak krindżowo, że połowa ludzi zwiała. Mam z tego bekę do dziś. Tylko pizza była sztos. // Kochana Babciu, w sobotę byłam na przyjęciu u znajomych. Niestety po godzinie zgasło światło. Bartek chciał ratować nastrój i śpiewał, ale chyba tylko on był z tego zadowolony, bo wielu gości wyszło wcześniej. Do dziś się śmieję, kiedy o tym myślę. Za to pizza była znakomita. Prawie tak dobra jak Babci rosół.",
  ["coincidencia de hechos", "registro", "casos"],
  50,
  160,
  11,
);
b.write(
  "pl-es-c2-u5b-write-entry",
  "express",
  "Escribe en polaco una ficha para el cuaderno de Lucía sobre una palabra de slang, polaca o española: quién la usa, con qué cara y si sobrevivirá.",
  "Comprueba: abreviaturas de diccionario, un ejemplo, humor sin desprecio.",
  "BRO (rz., r. m., nieodm.). Hiszpańskie słowo z angielskim paszportem. Używa go mój młodszy brat, gdy chce pożyczyć pieniądze, oraz mój ojciec, gdy chce, żeby brat wyszedł z pokoju. Mina: brwi w górę, ręce szeroko. Nie oznacza brata, bo do mnie nikt tak nie mówi. Przykład: „Bro, to nie moja wina, to autobus”. Czy przetrwa? Myślę, że tak, ale za trzydzieści lat będzie pachniało naftaliną jak „klawo”. I wtedy ja zacznę go używać, z kwiatami i na imieninach.",
  ["definición", "observación", "humor"],
  45,
  150,
  10,
);
planImages([
  {
    asset: "c2-u5-soup-pl.webp",
    prompt:
      "Sunday lunch in an old Warsaw flat: an elegant Polish grandmother of about 80 ladles golden broth with noodles and tells a story with a mischievous smile, an elderly neighbour in a cardigan laughs, a young Polish woman hides her face in amusement, a dark-haired young Spanish woman writes in a notebook with total seriousness, embroidered tablecloth, winter light through net curtains, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 5B", b.save(), "unit 5 total", renumber(5, PL));
