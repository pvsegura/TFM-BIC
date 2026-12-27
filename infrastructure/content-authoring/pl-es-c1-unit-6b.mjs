// Polish for Spanish speakers — C1 unit 6B (Pudełko z listami: government of nouns and adjectives — miłość do,
// zaufanie do, strach / lęk przed, tęsknota za, wiara w; dumny z, zazdrosny o, zły na, wdzięczny komuś za,
// zakochany w, wierny + dat., pewny + gen.) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-6b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u6-letters-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(6, "pl-es-c1-unit-6-letters", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u6b-listen-sad",
  "perceive",
  "Diálogo: ¿por qué está triste Kasia?",
  "W sierpniu wyjeżdża.",
  ["Porque Kuba se va en agosto.", "Porque ha roto con Kuba.", "Porque su abuela está enferma."],
);
b.mc("pl-es-c1-u6b-listen-box", "perceive", "Diálogo: ¿qué hay en la caja?", "Listy od dziadka.", [
  "Las cartas que escribió el abuelo.",
  "Las joyas de la abuela.",
  "Fotos de Kasia de pequeña.",
]);
b.mc(
  "pl-es-c1-u6b-listen-job",
  "perceive",
  "Diálogo: ¿en qué trabajaba el abuelo?",
  "Pływał na statkach.",
  ["Era mecánico en barcos.", "Era poeta.", "Era soldado."],
);
b.tf(
  "pl-es-c1-u6b-listen-jealous",
  "perceive",
  "Diálogo: la abuela Zofia nunca tuvo celos.",
  "Na początku byłam.",
  false,
);
b.mc(
  "pl-es-c1-u6b-listen-angry",
  "perceive",
  "Diálogo: ¿cuándo se enfadaba la abuela con su marido?",
  "Byłam na niego zła…",
  [
    "Cuando los niños estaban enfermos y él no estaba.",
    "Cuando no le escribía.",
    "Cuando gastaba demasiado dinero.",
  ],
);
b.mc(
  "pl-es-c1-u6b-listen-advice",
  "perceive",
  "Diálogo: ¿qué consejo da la abuela a Kasia?",
  "Napisz pierwsza.",
  [
    "Que escriba ella primero y esté orgullosa de Kuba.",
    "Que obligue a Kuba a escribir cartas.",
    "Que se vaya a Berlín con él.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u6b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["rozłąka", "separación"],
    ["marynarz", "marinero"],
    ["wierny", "fiel"],
    ["tęsknota", "nostalgia"],
  ],
);
b.mc("pl-es-c1-u6b-zal", "connect", "¿Qué significa Mam do niego żal?", "Żal do kogoś.", [
  "Le guardo rencor.",
  "Me da pena.",
  "Lo echo de menos.",
]);
b.mc(
  "pl-es-c1-u6b-kazac",
  "connect",
  "«El jefe me mandó esperar.» ¿Qué eliges?",
  "Kazać + dativo + infinitivo.",
  ["Szef kazał mi czekać.", "Szef kazał mnie czekać.", "Szef kazał mi, że czekam."],
);
b.tf(
  "pl-es-c1-u6b-plywac",
  "connect",
  "Pływać significa tanto «nadar» como «navegar».",
  "Un verbo, dos usos.",
  true,
);
// ESTRUCTURAR
b.match(
  "pl-es-c1-u6b-match-nouns",
  "structure",
  "Une cada sustantivo con su construcción.",
  "Sustantivos con régimen.",
  [
    ["zaufanie", "do + genitivo"],
    ["strach", "przed + instrumental"],
    ["wiara", "w + acusativo"],
    ["tęsknota", "za + instrumental"],
  ],
);
b.mc(
  "pl-es-c1-u6b-strach",
  "structure",
  "«El miedo a los perros» ¿Qué eliges?",
  "Przed + instrumental.",
  ["strach przed psami", "strach psów", "strach do psów"],
);
b.mc("pl-es-c1-u6b-zaufanie", "structure", "Ufam lekarzowi → ¿qué eliges?", "El caso cambia.", [
  "zaufanie do lekarza",
  "zaufanie lekarzowi",
  "zaufanie na lekarza",
]);
b.mc(
  "pl-es-c1-u6b-zakochany",
  "structure",
  "«Está enamorado de Ewa.» ¿Qué eliges?",
  "W + locativo.",
  ["Jest zakochany w Ewie.", "Jest zakochany z Ewy.", "Jest zakochany do Ewy."],
);
b.mc(
  "pl-es-c1-u6b-dumny",
  "structure",
  "«Estamos orgullosos de ti.» ¿Qué eliges?",
  "Z + genitivo.",
  ["Jesteśmy z ciebie dumni.", "Jesteśmy o ciebie dumni.", "Jesteśmy tobie dumni."],
);
b.mc(
  "pl-es-c1-u6b-jealousy",
  "structure",
  "¿Qué frase habla de celos, no de envidia?",
  "Celos: o + acusativo.",
  [
    "Marek jest zazdrosny o żonę.",
    "Marek zazdrości mi pracy.",
    "Marek zazdrości sąsiadowi samochodu.",
  ],
);
b.mc(
  "pl-es-c1-u6b-wdzieczny",
  "structure",
  "«Te agradezco la ayuda.» ¿Qué eliges? (mujer)",
  "Dativo + za + acusativo.",
  [
    "Jestem ci wdzięczna za pomoc.",
    "Jestem cię wdzięczna za pomoc.",
    "Jestem ci wdzięczna o pomoc.",
  ],
);
b.tf(
  "pl-es-c1-u6b-pewny",
  "structure",
  "Pewny pide genitivo: Jestem tego pewna.",
  "Pewny + genitivo.",
  true,
);
b.gap(
  "pl-es-c1-u6b-gap-prep",
  "structure",
  "Completa con la preposición: do, na, o, z.",
  "Cada adjetivo o sustantivo, la suya.",
  "Jest zazdrosna ___ męża. Jestem ___ ciebie zła! Rodzice są dumni ___ syna. To była miłość ___ muzyki.",
  [["o"], ["na"], ["z", "ze"], ["do"]],
);
b.gap(
  "pl-es-c1-u6b-gap-case",
  "structure",
  "Completa con la forma correcta: egzamin (instrumental), dom (instrumental), ludzie (acusativo).",
  "Przed, za, w.",
  "Mam strach przed ___. Czuję tęsknotę za ___. Straciłam wiarę w ___.",
  [["egzaminem"], ["domem"], ["ludzi"]],
);
b.order(
  "pl-es-c1-u6b-order-letters",
  "structure",
  "Ordena: Le estoy agradecida por cada una de estas cartas.",
  "El pronombre corto va pronto.",
  ["Jestem", "mu wdzięczna", "za każdy", "z tych listów."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u6b-noun-fear",
  "transform",
  "Convierte en sustantivo con su complemento: bać się ciemności.",
  "Strach / lęk przed + instrumental.",
  ["strach przed ciemnością", "lęk przed ciemnością"],
);
b.ta(
  "pl-es-c1-u6b-noun-love",
  "transform",
  "Convierte en sustantivo con su complemento: kochać dzieci.",
  "Miłość do + genitivo.",
  ["miłość do dzieci"],
);
b.ta(
  "pl-es-c1-u6b-fix-dumny",
  "transform",
  "Corrige el error: Babcia jest dumna o wnuczkę.",
  "Z + genitivo.",
  ["Babcia jest dumna z wnuczki."],
);
b.ta(
  "pl-es-c1-u6b-fix-zakochany",
  "transform",
  "Corrige el error: Tomek jest zakochany do Asi.",
  "W + locativo.",
  ["Tomek jest zakochany w Asi."],
);
b.ta(
  "pl-es-c1-u6b-translate-angry",
  "transform",
  "Di en polaco: ¿Estás enfadado conmigo?",
  "Zły na + acusativo.",
  [
    "Jesteś na mnie zły?",
    "Czy jesteś na mnie zły?",
    "Jesteś zły na mnie?",
    "Czy jesteś zły na mnie?",
  ],
);
b.ta(
  "pl-es-c1-u6b-translate-sure",
  "transform",
  "Di en polaco (hombre): Estoy seguro de eso.",
  "Pewny / pewien + genitivo.",
  ["Jestem tego pewny.", "Jestem tego pewien.", "Jestem pewny tego.", "Jestem pewien tego."],
);
// SONAR
b.mc(
  "pl-es-c1-u6b-sound-z-ciebie",
  "sound",
  "¿Cómo suena z ciebie en Jestem z ciebie dumna?",
  "La z se ensordece.",
  ["[SHCHE-bie]", "[ze-THIE-bie]", "[ZKIE-bie]"],
);
b.mc("pl-es-c1-u6b-sound-na-niego", "sound", "¿Dónde va el acento en na niego?", "Penúltima.", [
  "na NIE-go",
  "NA nie-go",
  "na nie-GO",
]);
b.tf(
  "pl-es-c1-u6b-sound-zaufanie",
  "sound",
  "En zaufanie, la a y la u se pronuncian en dos sílabas: za-u-FA-nie.",
  "Prefijo za- + ufanie.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u6b-culture-fear",
  "culture",
  "Texto: ¿a qué tiene miedo Staszek?",
  "Strach przed powrotem.",
  ["A volver y que su hijo no lo reconozca.", "Al mar.", "A perder el trabajo."],
);
b.mc(
  "pl-es-c1-u6b-culture-capital",
  "culture",
  "¿Por qué escribe Staszek «Ciebie» y «Twój» con mayúscula?",
  "Convención de las cartas.",
  [
    "Por respeto y cariño hacia quien lee la carta.",
    "Porque en polaco siempre se escriben así.",
    "Por un error de ortografía.",
  ],
);
b.tf(
  "pl-es-c1-u6b-culture-grandma",
  "culture",
  "En Polonia, el Día de la Abuela se celebra el 21 de enero.",
  "Dzień Babci.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u6b-write-letter",
  "express",
  "Escribe en polaco una carta a alguien a quien quieres y que está lejos. Usa al menos cinco construcciones: strach / lęk przed, tęsknota za, dumny z, wdzięczny za, zły na, zaufanie do.",
  "Comprueba: la preposición y el caso de cada palabra, el saludo en vocativo, Ty / Ciebie / Ci / Twój con mayúscula, una despedida cariñosa.",
  "Kochany Kubo! Piszę do Ciebie z tramwaju, bo w domu jest za cicho. Pierwszego dnia byłam na Ciebie zła, że wyjechałeś, ale teraz jestem z Ciebie dumna. Mój lęk przed rozłąką jest już mniejszy, za to tęsknota za Tobą rośnie z każdym dniem. Mam do Ciebie zaufanie i jestem Ci wdzięczna za wczorajszy telefon. Kiedy przyjedziesz w październiku, pójdziemy na nasze pierogi. Całuję Cię mocno. Twoja Kasia",
  ["cinco construcciones", "casos correctos", "convenciones de la carta"],
  50,
  120,
  9,
);
b.write(
  "pl-es-c1-u6b-write-portrait",
  "express",
  "Describe en polaco a una persona de tu familia a través de sus emociones: qué ama, qué teme, de qué está orgullosa. Usa sustantivos y adjetivos con su preposición.",
  "Comprueba: miłość do, strach przed, dumny z, wdzięczny komuś za, wierny + dativo; concordancia de género de los adjetivos.",
  "Mój dziadek ma dziewięćdziesiąt lat i wielką miłość do ogrodu. Jest dumny ze swoich pomidorów i trochę zły na sąsiada, którego kot śpi w jego kwiatach. Nie ma strachu przed niczym oprócz dentysty. Jest wierny swoim zasadom: codziennie wstaje o szóstej. Jestem mu wdzięczny za cierpliwość do mnie, kiedy byłem mały.",
  ["cuatro construcciones", "concordancia", "coherencia"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u6-letters-pl.webp",
    prompt:
      "A cosy living room in an old Warsaw flat: an elderly Polish grandmother with white hair in a bun and a cardigan holds a yellowed handwritten letter (text not readable) over an open tin box full of old envelopes tied with a ribbon, a young blonde woman and a young dark-haired Spanish woman sit on either side of her listening, tea in glasses and a black and white photo of a young sailor in a frame on the table, soft afternoon light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 6B", b.save(), "unit 6 total", renumber(6, PL));
