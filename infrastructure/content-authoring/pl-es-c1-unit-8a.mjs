// Polish for Spanish speakers — C1 unit 8A (Kot, który leci: puns — zamek (zamku / zamka), pobierać / pobrać się,
// coinciding forms piła, damy, bez, stali; hidden words kotlecik; joke formats Przychodzi…, czym się różni… od,
// różnica między… a… + instrumental) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-8a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u8-kitchen-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(8, "pl-es-c1-unit-8-puns", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u8a-listen-ewa",
  "perceive",
  "Diálogo: ¿qué opina Ewa de los chistes de Tomek?",
  "Błagam cię.",
  [
    "Que son insoportables, y más a las nueve.",
    "Que son los mejores de la oficina.",
    "Que no los entiende.",
  ],
);
b.mc(
  "pl-es-c1-u8a-listen-cat",
  "perceive",
  "Diálogo: ¿qué dos cosas se oyen en kotlecik?",
  "Dilo despacio.",
  [
    "Una chuletita y un gato que vuela.",
    "Una cama y un gato que duerme.",
    "Un cuchillo y un gato pequeño.",
  ],
);
b.mc(
  "pl-es-c1-u8a-listen-tractor",
  "perceive",
  "Diálogo: ¿por qué funciona el chiste del tractor?",
  "Sustantivo y verbo.",
  [
    "Porque warkocze son trenzas y también «ruge».",
    "Porque los tractores llevan peluca.",
    "Porque fryzjer significa también «mecánico».",
  ],
);
b.tf(
  "pl-es-c1-u8a-listen-priest",
  "perceive",
  "Diálogo: Lucía necesita que le expliquen el chiste de la boda.",
  "Tego nikt mi nie musiał tłumaczyć.",
  false,
);
b.mc(
  "pl-es-c1-u8a-listen-own",
  "perceive",
  "Diálogo: ¿en qué palabra se basa el chiste de Lucía?",
  "Zaciął się!",
  ["zamek", "wyjść", "wczoraj"],
);
b.mc(
  "pl-es-c1-u8a-listen-end",
  "perceive",
  "Diálogo: ¿qué dice Ewa al final?",
  "Está harta, en broma.",
  ["Que dimite.", "Que se casa.", "Que quiere contar uno."],
);
// CONECTAR
b.match(
  "pl-es-c1-u8a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["suchar", "chiste muy malo"],
    ["warkocz", "trenza"],
    ["błagać", "suplicar"],
    ["zaciąć się", "atascarse"],
  ],
);
b.mc("pl-es-c1-u8a-kawal", "connect", "¿Qué significa Zrobili mi kawał?", "Hacer, no contar.", [
  "Me gastaron una broma.",
  "Me contaron un chiste.",
  "Me dieron un trozo.",
]);
b.mc(
  "pl-es-c1-u8a-married",
  "connect",
  "«Kasia se casó en junio.» ¿Qué eliges?",
  "Una sola persona, mujer.",
  [
    "Kasia wyszła za mąż w czerwcu.",
    "Kasia pobrała się w czerwcu.",
    "Kasia ożeniła się w czerwcu.",
  ],
);
b.tf(
  "pl-es-c1-u8a-pobrac",
  "connect",
  "Pobrać plik significa «descargar un archivo».",
  "Informática.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u8a-zamka",
  "structure",
  "«La llave de la cerradura» ¿Qué eliges?",
  "El genitivo decide.",
  ["klucz do zamka", "klucz do zamku", "klucz do zamkiem"],
);
b.mc(
  "pl-es-c1-u8a-zamku",
  "structure",
  "Zwiedzaliśmy ruiny zamku. ¿Qué visitaron?",
  "Terminación -u.",
  ["Las ruinas de un castillo.", "Los restos de una cerradura.", "Una fábrica de cremalleras."],
);
b.mc("pl-es-c1-u8a-damy", "structure", "¿En qué frase damy es un verbo?", "Dar, en futuro.", [
  "Damy ci znać jutro.",
  "Damy w kapeluszach piły herbatę.",
  "Na obrazie są dwie damy.",
]);
b.mc(
  "pl-es-c1-u8a-pila",
  "structure",
  "¿En qué frase piła NO es un verbo?",
  "Herramienta o acción.",
  ["Ta piła jest bardzo ostra.", "Babcia piła herbatę.", "Dawniej nie piła kawy."],
);
b.mc(
  "pl-es-c1-u8a-bez",
  "structure",
  "Pod oknem kwitnie bez. ¿Qué florece?",
  "No es la preposición.",
  ["Una lila", "Nada", "Un cerezo"],
);
b.mc(
  "pl-es-c1-u8a-difference",
  "structure",
  "¿Qué pregunta es correcta?",
  "Dos instrumentales y una conjunción.",
  [
    "Jaka jest różnica między dżemem a konfiturą?",
    "Jaka jest różnica między dżem a konfitura?",
    "Jaka jest różnica między dżemu a konfitury?",
  ],
);
b.mc(
  "pl-es-c1-u8a-opening",
  "structure",
  "¿Cómo empieza un chiste polaco clásico?",
  "Verbo delante, en presente.",
  [
    "Przychodzi facet do lekarza…",
    "Facet będzie przychodził do lekarza…",
    "Do lekarza facet by przyszedł…",
  ],
);
b.match(
  "pl-es-c1-u8a-match-double",
  "structure",
  "Une cada palabra con su par de sentidos.",
  "Material para suchary.",
  [
    ["zamek", "castillo / cerradura"],
    ["pilot", "aviador / mando a distancia"],
    ["para", "pareja / vapor"],
    ["babka", "bizcocho / mujer"],
  ],
);
b.gap(
  "pl-es-c1-u8a-gap-cases",
  "structure",
  "Completa con el caso correcto: pies (gen.), lato (instr.), zima (instr.).",
  "Od + genitivo; między + instrumental.",
  "Czym się różni wilk od ___? Jaka jest różnica między ___ a ___?",
  [["psa"], ["latem"], ["zimą"]],
);
b.gap(
  "pl-es-c1-u8a-gap-zamek",
  "structure",
  "Completa con zamek en el caso correcto: castillo (locativo), cremallera (nominativo), cerradura (genitivo).",
  "Tres sentidos, tres formas.",
  "Król mieszkał w ___. W mojej kurtce zepsuł się ___. Ten klucz nie pasuje do ___.",
  [["zamku"], ["zamek"], ["zamka"]],
);
b.tf(
  "pl-es-c1-u8a-ambiguous",
  "structure",
  "Para que el chiste de zamek funcione, hay que usar una forma en la que no se note la diferencia, como el nominativo.",
  "Zamku y zamka se delatan.",
  true,
);
b.order(
  "pl-es-c1-u8a-order-question",
  "structure",
  "Ordena: ¿En qué se diferencia un gato de una coma?",
  "Czym… od…",
  ["Czym", "się różni", "kot", "od przecinka?"],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u8a-to-roznica",
  "transform",
  "Reformula con różnica między: Czym się różni pociąg od tramwaju?",
  "Dos instrumentales.",
  ["Jaka jest różnica między pociągiem a tramwajem?"],
);
b.ta(
  "pl-es-c1-u8a-to-rozni",
  "transform",
  "Reformula con czym się różni: Jaka jest różnica między herbatą a kawą?",
  "Od + genitivo.",
  ["Czym się różni herbata od kawy?", "Czym różni się herbata od kawy?"],
);
b.ta(
  "pl-es-c1-u8a-to-opening",
  "transform",
  "Conviértelo en inicio de chiste (presente, verbo delante): Koń wszedł do baru i zamówił piwo.",
  "Wchodzi… i zamawia…",
  ["Wchodzi koń do baru i zamawia piwo."],
);
b.ta(
  "pl-es-c1-u8a-fix-pobrac",
  "transform",
  "Corrige el error: Marek pobrał się w sierpniu.",
  "Un hombre solo.",
  ["Marek ożenił się w sierpniu.", "Marek się ożenił w sierpniu."],
);
b.ta(
  "pl-es-c1-u8a-translate-stuck",
  "transform",
  "Di en polaco: Se ha atascado la cremallera.",
  "Zamek + zaciąć się.",
  ["Zamek się zaciął.", "Zaciął się zamek.", "Zaciął mi się zamek.", "Zamek mi się zaciął."],
);
b.ta(
  "pl-es-c1-u8a-translate-got",
  "transform",
  "Di en polaco (hombre): No he pillado ese chiste.",
  "Załapać; la negación pide genitivo.",
  [
    "Nie załapałem tego dowcipu.",
    "Nie załapałem tego kawału.",
    "Nie załapałem tego żartu.",
    "Nie załapałem tego sucharu.",
    "Nie załapałem tego suchara.",
  ],
);
// SONAR
b.mc(
  "pl-es-c1-u8a-sound-stress",
  "sound",
  "¿Por qué kot leci cabe dentro de kotlecik?",
  "Sílaba fuerte.",
  [
    "Porque el acento cae en le en los dos casos.",
    "Porque las dos se escriben igual.",
    "Porque kotlecik se acentúa en la última.",
  ],
);
b.mc("pl-es-c1-u8a-sound-zacial", "sound", "¿Cómo suena el final de zaciął?", "ą ante ł.", [
  "«-ou», sin nasal.",
  "«-onl», con las tres letras.",
  "«-an», como en español.",
]);
b.tf(
  "pl-es-c1-u8a-sound-laugh",
  "sound",
  "Un buen suchar se cuenta riéndose antes de la respuesta.",
  "Cara seria.",
  false,
);
// CULTURA
b.mc("pl-es-c1-u8a-culture-win", "culture", "Texto: ¿qué chiste gana cada mes?", "Jęczeć.", [
  "El que provoca los gemidos más fuertes.",
  "El que hace reír a más gente.",
  "El más largo.",
]);
b.mc(
  "pl-es-c1-u8a-culture-ewa",
  "culture",
  "Texto: ¿qué hizo Ewa al leer el chiste de Lucía?",
  "Przez zamknięte drzwi…",
  ["Se escondió en el baño para reírse.", "Lo tachó de la hoja.", "Votó por Tomek sin leerlo."],
);
b.tf(
  "pl-es-c1-u8a-culture-baba",
  "culture",
  "Baba es una forma cortés de dirigirse a una mujer desconocida.",
  "Solo dentro del chiste.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c1-u8a-write-suchar",
  "express",
  "Escribe en polaco dos suchary: uno con Co robi…? o Czym się różni…? y otro que empiece con Przychodzi… Añade una frase que explique el doble sentido de uno de ellos.",
  "Comprueba: verbo delante y en presente, od + genitivo o między + instrumental, los dos sentidos existen de verdad, respuesta corta.",
  "Co robi pilot na kanapie? Leży między poduszkami i nikt nie może go znaleźć. Przychodzi facet do lekarza i mówi: „Panie doktorze, mam w kurtce zamek”. „To pan jest bogaty!”. W pierwszym żarcie pilot to człowiek, który prowadzi samolot, ale też urządzenie do telewizora.",
  ["doble sentido", "molde del chiste", "gramática"],
  25,
  80,
  9,
);
b.write(
  "pl-es-c1-u8a-write-story",
  "express",
  "Cuenta en polaco una situación real en la que no entendiste un chiste o en la que tu error en polaco hizo reír a todos. ¿Qué palabra tuvo la culpa?",
  "Comprueba: pasado con aspecto correcto, la palabra y sus dos sentidos, reacción de la gente, final con humor.",
  "Kiedy przyjechałam do Warszawy, chciałam kupić klucz do nowego zamka w drzwiach. Powiedziałam sprzedawcy: „Potrzebuję klucza do zamku”. Popatrzył na mnie poważnie i zapytał, czy jestem księżniczką. Nie załapałam żartu, więc odpowiedziałam, że nie, że jestem z Alicante. Cały sklep się śmiał. Dopiero w domu sprawdziłam w słowniku, że zamek ma dwa dopełniacze. Klucz działa, a sprzedawca do dziś mówi do mnie „wasza wysokość”.",
  ["relato en pasado", "explicación de la palabra", "humor"],
  45,
  110,
  9,
);
planImages([
  {
    asset: "c1-u8-kitchen-pl.webp",
    prompt:
      "Bright office kitchen in Warsaw in the morning: a cheerful man in his thirties with a mug tells a joke with arms wide open, a young dark-haired Spanish woman writes in a small notebook and laughs, a woman in her forties covers her ears and rolls her eyes with a hidden smile, a blank sheet of paper hangs on the fridge, warm comic mood, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 8A", b.save(), "unit 8 total", renumber(8, PL));
