// Polish for Spanish speakers — C2 unit 2B (Drzwi otworzył Staszek: known-to-new word order, order as article, narrative
// tempo, jak nie + perfective future, the old pluperfect) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-2b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u2-candle-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(2, "pl-es-c2-unit-2-storytelling", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u2b-listen-change",
  "perceive",
  "Diálogo: ¿qué ha cambiado Lucía en el relato?",
  "Kolejność.",
  ["Solo el orden de las palabras", "El nombre del protagonista", "El final de la historia"],
);
b.mc(
  "pl-es-c2-u2b-listen-dessert",
  "perceive",
  "Diálogo: ¿por qué compara Kasia a Staszek con un postre?",
  "Na koniec.",
  [
    "Porque hay que servirlo al final de la frase",
    "Porque trajo una tarta",
    "Porque era muy dulce",
  ],
);
b.mc(
  "pl-es-c2-u2b-listen-look",
  "perceive",
  "Diálogo: ¿cómo apareció Staszek en la puerta?",
  "Świeca i wąsy.",
  ["Con una vela y nieve en el bigote", "Con uniforme y flores", "Con una caja de fusibles"],
);
b.mc(
  "pl-es-c2-u2b-listen-laugh",
  "perceive",
  "Diálogo: ¿se rio Zofia o no?",
  "To „nie” dodaje gazu.",
  ["Sí, y a carcajadas", "No, se contuvo", "No se sabe"],
);
b.mc(
  "pl-es-c2-u2b-listen-last",
  "perceive",
  "Diálogo: ¿qué dos cosas «arregló» Staszek?",
  "Minuta i czterdzieści lat.",
  ["La luz y a Zofia", "La puerta y la radio", "El motor y la casa"],
);
b.tf(
  "pl-es-c2-u2b-listen-known",
  "perceive",
  "Diálogo: los invitados de la fiesta ya conocían a Staszek.",
  "Obcy chłopak.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u2b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Una noche sin luz.",
  [
    ["świeca", "vela"],
    ["bezpiecznik", "fusible"],
    ["wąsy", "bigote"],
    ["pukanie", "golpes en la puerta"],
  ],
);
b.mc(
  "pl-es-c2-u2b-order-word",
  "connect",
  "«Ponlos por orden alfabético»: Ustaw je w ___ alfabetycznej.",
  "El orden de una serie.",
  ["kolejności", "porządku", "kolejce"],
);
b.mc(
  "pl-es-c2-u2b-nye",
  "connect",
  "Co robicie w sylwestra? ¿Por qué noche preguntan?",
  "San Silvestre.",
  ["La del 31 de diciembre", "La de san Juan", "La del cumpleaños de Sylwester"],
);
b.mc(
  "pl-es-c2-u2b-gas",
  "connect",
  "Dodaj gazu, bo się spóźnimy! ¿Qué te piden?",
  "El pie derecho.",
  ["Que aceleres", "Que enciendas la cocina", "Que pares a repostar"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u2b-question",
  "structure",
  "¿A qué pregunta responde Kawę zrobiła Ewa?",
  "Mira la última palabra.",
  ["¿Quién ha hecho el café?", "¿Qué ha hecho Ewa?", "¿Cuándo ha hecho Ewa el café?"],
);
b.mc(
  "pl-es-c2-u2b-article-new",
  "structure",
  "«Llamó UNA mujer» (no sabemos quién es).",
  "Lo nuevo al final.",
  ["Zadzwoniła kobieta.", "Kobieta zadzwoniła.", "Ta kobieta zadzwoniła."],
);
b.mc(
  "pl-es-c2-u2b-article-known",
  "structure",
  "Na stole leżały klucz i list. «LA carta estaba abierta».",
  "Ya la conocemos.",
  ["List był otwarty.", "Otwarty był list.", "Był list otwarty."],
);
b.mc("pl-es-c2-u2b-double", "structure", "«La sopa la ha cocinado mi hermano».", "Sin duplicar.", [
  "Zupę ugotował brat.",
  "Zupę ją ugotował brat.",
  "Zupa ją ugotował brat.",
]);
b.mc(
  "pl-es-c2-u2b-jaknie",
  "structure",
  "Pies leżał spokojnie, a kot jak nie skoczy! ¿Qué hizo el gato?",
  "Intensifica.",
  ["Pegó un salto tremendo.", "No saltó.", "Quizá salte."],
);
b.mc("pl-es-c2-u2b-jaknie-form", "structure", "A szef jak nie ___!", "Futuro perfectivo.", [
  "wrzaśnie",
  "wrzeszczał",
  "wrzeszczeć",
]);
b.mc(
  "pl-es-c2-u2b-slow",
  "structure",
  "¿Qué frase frena el relato?",
  "Que el lector se canse un poco.",
  ["Jechaliśmy i jechaliśmy.", "Wsiadł, ruszył, zniknął.", "Huk. Cisza."],
);
b.mc(
  "pl-es-c2-u2b-pluperfect",
  "structure",
  "Ojciec wyjechał był przed świtem. ¿Qué es esta forma?",
  "Una reliquia.",
  ["Un pluscuamperfecto antiguo", "Una pasiva", "Un condicional"],
);
b.match(
  "pl-es-c2-u2b-match-tempo",
  "structure",
  "Une el recurso con su efecto.",
  "Acelerador y freno.",
  [
    ["Krzyk. Ciemność.", "golpe seco, sin verbo"],
    ["wstał, spojrzał, wyszedł", "cadena rápida de hechos"],
    ["czekał i czekał", "tiempo que se estira"],
    ["a on jak nie krzyknie", "sorpresa cómica o brusca"],
  ],
);
b.order(
  "pl-es-c2-u2b-order-scene",
  "structure",
  "Ordena la escena: calma, ruptura, espera, revelación.",
  "El personaje nuevo cierra.",
  [
    "Siedzieliśmy przy stole i rozmawialiśmy.",
    "Nagle huk.",
    "Wszyscy spojrzeli na okno.",
    "Na parapecie siedział kot sąsiada.",
  ],
);
b.gap(
  "pl-es-c2-u2b-gap-moved",
  "structure",
  "Pega la terminación al pronombre: my staliśmy → a myśmy stali.",
  "La terminación viaja, el verbo se queda en tercera persona.",
  "Wy czekaliście → a wyście ___. My śpiewaliśmy → a ___ śpiewali.",
  [["czekali"], ["myśmy"]],
);
b.tf(
  "pl-es-c2-u2b-free",
  "structure",
  "Como el polaco tiene casos, cambiar el orden de las palabras no cambia nada en el mensaje.",
  "Pregúntale a la abuela Zofia.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u2b-to-focus",
  "transform",
  "Reordena para responder a ¿quién?: Marek napisał tę piosenkę.",
  "El autor, al final.",
  ["Tę piosenkę napisał Marek."],
);
b.ta(
  "pl-es-c2-u2b-to-new",
  "transform",
  "Reordena para que el perro sea nuevo en la historia: Pies wbiegł do kuchni.",
  "Empieza por el lugar.",
  ["Do kuchni wbiegł pies."],
);
b.ta(
  "pl-es-c2-u2b-to-known",
  "transform",
  "Reordena para que el paquete ya sea conocido: Pod drzwiami stała paczka.",
  "Empieza por el sujeto.",
  ["Paczka stała pod drzwiami."],
);
b.ta(
  "pl-es-c2-u2b-to-jaknie",
  "transform",
  "Dale gas con jak nie: A ona krzyknęła! (empieza por A ona)",
  "Pasado perfectivo a futuro perfectivo.",
  ["A ona jak nie krzyknie!"],
);
b.ta(
  "pl-es-c2-u2b-to-modern",
  "transform",
  "Moderniza el pluscuamperfecto, usa już: Goście przyszli byli.",
  "Sobra una palabra.",
  ["Goście już przyszli."],
);
b.ta(
  "pl-es-c2-u2b-fix-double",
  "transform",
  "Corrige el calco: Klucze je znalazła Ewa.",
  "Sobra el pronombre.",
  ["Klucze znalazła Ewa."],
);
// SONAR
b.mc(
  "pl-es-c2-u2b-sound-pause",
  "sound",
  "Drzwi otworzył Staszek. ¿Dónde pones la pausa dramática?",
  "Antes de la noticia.",
  ["Antes de Staszek", "Después de drzwi", "En mitad de otworzył"],
);
b.mc(
  "pl-es-c2-u2b-sound-hit",
  "sound",
  "En A ja jak nie parsknę!, ¿dónde va el golpe de voz?",
  "No en la partícula.",
  ["En parsknę", "En nie", "En ja"],
);
b.tf(
  "pl-es-c2-u2b-sound-swi",
  "sound",
  "En światło y świeca, la w suena como f.",
  "La consonante anterior es sorda.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u2b-culture-matches",
  "culture",
  "Relato: ¿qué revela la frase Miałam je w kieszeni?",
  "Zapałki.",
  [
    "Que Zofia alargó la búsqueda a propósito",
    "Que Staszek era ladrón",
    "Que hacía frío en el pasillo",
  ],
);
b.mc(
  "pl-es-c2-u2b-culture-wishes",
  "culture",
  "¿Qué hacen los polacos a medianoche en sylwester?",
  "Składać życzenia.",
  ["Brindan y se desean cosas unos a otros.", "Comen doce uvas.", "Reparten los regalos."],
);
b.tf(
  "pl-es-c2-u2b-culture-pluperfect",
  "culture",
  "El czas zaprzeszły se usa a diario en el polaco actual.",
  "Novelas antiguas y bromas.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u2b-write-meeting",
  "express",
  "Cuenta en polaco cómo se conocieron dos personas. Haz entrar a una de ellas al final de la frase, frena con una repetición, acelera con una frase sin verbo y usa jak nie + futuro perfectivo.",
  "Comprueba: lo nuevo va al final, objeto sin duplicar, dos ritmos, cierre breve.",
  "Padało od rana. Moja ciotka stała na przystanku i czekała, czekała, czekała. Autobusu nie było, za to pod wiatą leżał parasol. Niczyj. Rozejrzała się, wzięła go i ruszyła do domu. Kroki. Coraz szybsze. Za nią biegł mężczyzna, cały mokry. A ona jak nie zacznie uciekać! Dogonił ją dopiero pod kościołem. „To mój parasol”, powiedział. Oddała. Deszcz padał dalej, więc szli razem. Parasol mają do dziś. Każde mówi, że jego.",
  ["orden de la frase", "ritmo", "corrección"],
  50,
  150,
  10,
);
b.write(
  "pl-es-c2-u2b-write-revive",
  "express",
  "Resucita este relato plano sin añadir hechos importantes: «Siedziałam w pociągu. Mężczyzna wszedł. On miał klatkę. Papuga była w klatce. Papuga powiedziała dzień dobry». Cambia el orden y el ritmo.",
  "Comprueba: personajes nuevos al final, el loro como sorpresa, menos pronombres.",
  "Siedziałam w pociągu i patrzyłam w okno. Nuda. Na małej stacji do przedziału wszedł mężczyzna. W ręku trzymał klatkę, przykrytą szalikiem. Usiadł naprzeciwko, nie powiedział ani słowa. Jechaliśmy i jechaliśmy. Cisza. I nagle spod szalika jak nie zaskrzeczy: „Dzień dobry!”. Mężczyzna poczerwieniał. W klatce siedziała papuga, zielona i bardzo zadowolona z siebie. Z całej trójki tylko ona była dobrze wychowana.",
  ["orden", "sorpresa", "ritmo"],
  40,
  130,
  9,
);
planImages([
  {
    asset: "c2-u2-candle-pl.webp",
    prompt:
      "New Year's Eve in a small Polish flat in the 1960s during a power cut: a young man with a moustache dusted with snow stands in the open doorway holding a single lit candle, looking at a young woman in a party dress who bursts out laughing, other guests are dim silhouettes in a crowded kitchen, falling snow behind him in the stairwell window, warm candlelight, romantic and comic mood, photorealistic photograph with period look, no text, no logos",
  },
]);
console.log("C2 2B", b.save(), "unit 2 total", renumber(2, PL));
