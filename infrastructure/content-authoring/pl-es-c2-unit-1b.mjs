// Polish for Spanish speakers — C2 unit 1B (Morze wątpliwości: case after jak / niczym, genitive metaphors, the
// instrumental of comparison, set comparisons) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-1b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u1-song-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(1, "pl-es-c2-unit-1-figures", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u1b-listen-letter",
  "perceive",
  "Diálogo: ¿qué error detecta Lucía en la canción?",
  "Una letra de más.",
  [
    "Una terminación llama loca a la persona equivocada.",
    "Falta el nombre de Agnieszka.",
    "La rima no funciona.",
  ],
);
b.mc(
  "pl-es-c2-u1b-listen-boring",
  "perceive",
  "Diálogo: ¿qué opina Tomek de las estrellas y las frambuesas?",
  "Flaki z olejem.",
  [
    "Que aburren, porque salen en todas partes.",
    "Que son demasiado difíciles.",
    "Que ofenden a Agnieszka.",
  ],
);
b.mc(
  "pl-es-c2-u1b-listen-good",
  "perceive",
  "Diálogo: ¿qué frase de Marek celebra Kasia?",
  "Agua en dos tamaños.",
  ["La del mar y la gota", "La de los labios", "La del divorcio"],
);
b.mc(
  "pl-es-c2-u1b-listen-morning",
  "perceive",
  "Diálogo: ¿cómo es Agnieszka antes del café?",
  "Wilkiem.",
  ["Arisca", "Cantarina", "Habladora"],
);
b.mc(
  "pl-es-c2-u1b-listen-method",
  "perceive",
  "Diálogo: ¿cómo ayuda Lucía a encontrar imágenes nuevas?",
  "Naprawdę.",
  [
    "Pregunta por la vida real de Agnieszka.",
    "Traduce una canción española.",
    "Propone palabras más cultas.",
  ],
);
b.tf(
  "pl-es-c2-u1b-listen-club",
  "perceive",
  "Diálogo: Agnieszka apoyaba a Marek incluso cuando no iba nadie a oírlo.",
  "Stała murem.",
  true,
);
// CONECTAR
b.match(
  "pl-es-c2-u1b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Palabras de la canción.",
  [
    ["wers", "verso"],
    ["wiersz", "poema"],
    ["rocznica", "aniversario"],
    ["rozwód", "divorcio"],
  ],
);
b.mc(
  "pl-es-c2-u1b-ground",
  "connect",
  "Pomyliłem imię szefowej. Chciałem zapaść się pod ziemię. ¿Qué sentía?",
  "Vergüenza.",
  ["Que se moría de vergüenza", "Que estaba agotado", "Que quería irse de viaje"],
);
b.mc(
  "pl-es-c2-u1b-wall",
  "connect",
  "Cały zespół stanął za nią murem. ¿Qué hizo el equipo?",
  "Una muralla protege.",
  ["La apoyó sin reservas.", "Le bloqueó el paso.", "La ignoró."],
);
b.mc(
  "pl-es-c2-u1b-flat",
  "connect",
  "W sobotę leżałem plackiem na plaży. ¿Qué hice?",
  "Como una tortita.",
  ["Estar tumbado sin moverme", "Comer dulces", "Buscar conchas"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u1b-madman",
  "structure",
  "Marek quiere como un loco. ¿Qué escribe?",
  "El loco es el sujeto.",
  ["Kocham cię jak wariat.", "Kocham cię jak wariata.", "Kocham cię jak wariatem."],
);
b.mc(
  "pl-es-c2-u1b-father",
  "structure",
  "«Me trata como a un padre» (el padre sería yo): Traktuje mnie jak ___.",
  "Se compara con mnie.",
  ["ojca", "ojciec", "ojcem"],
);
b.mc("pl-es-c2-u1b-dative", "structure", "Ufam jej jak ___.", "Ufać rige dativo.", [
  "siostrze",
  "siostra",
  "siostrę",
]);
b.mc(
  "pl-es-c2-u1b-instrumental",
  "structure",
  "Rozmawia ze mną jak z ___.",
  "La preposición se repite.",
  ["dzieckiem", "dziecko", "dziecka"],
);
b.mc(
  "pl-es-c2-u1b-genitive",
  "structure",
  "Po koncercie rozległa się burza ___.",
  "Metáfora sin preposición.",
  ["oklasków", "z oklasków", "oklaskami"],
);
b.mc(
  "pl-es-c2-u1b-material",
  "structure",
  "«Tiene el corazón de piedra»: Ma serce ___.",
  "Aquí sí es material.",
  ["z kamienia", "kamieniem", "od kamienia"],
);
b.mc(
  "pl-es-c2-u1b-comma",
  "structure",
  "¿Qué frase está bien puntuada?",
  "Coma solo si hay otro verbo.",
  ["Biega, jakby ktoś go gonił.", "Biega, jak zając.", "Biega jakby ktoś go gonił."],
);
b.match(
  "pl-es-c2-u1b-match-figures",
  "structure",
  "Une cada frase con la figura.",
  "Cuatro maneras de crear una imagen.",
  [
    ["Śpi jak suseł.", "comparación"],
    ["Ten człowiek to skarb.", "metáfora"],
    ["Czajnik gwiżdże szeptem.", "personificación"],
    ["Mówiłem ci to milion razy.", "hipérbole"],
  ],
);
b.match(
  "pl-es-c2-u1b-match-instr",
  "structure",
  "Une el verbo con su imagen fija.",
  "Instrumental sin jak.",
  [
    ["patrzeć na kogoś", "wilkiem"],
    ["stać za kimś", "murem"],
    ["leżeć na trawie", "plackiem"],
  ],
);
b.gap(
  "pl-es-c2-u1b-gap-case",
  "structure",
  "Pon en el caso correcto: brat (yo soy el hermano), brat (él es el hermano), cień (ella es la sombra).",
  "Busca con quién se compara cada uno.",
  "Kocham go jak ___, czyli to ja jestem bratem. Traktuję go jak ___, czyli to on jest dla mnie bratem. Szła za nim niczym ___.",
  [["brat"], ["brata"], ["cień"]],
);
b.gap(
  "pl-es-c2-u1b-gap-set",
  "structure",
  "Completa las comparaciones fijas.",
  "Imágenes polacas, no calcos.",
  "Jestem głodny jak ___, spałem jak ___, a teraz leje jak z ___.",
  [["wilk"], ["suseł"], ["cebra"]],
);
b.tf(
  "pl-es-c2-u1b-free-instr",
  "structure",
  "Puedes formar con naturalidad cualquier comparación en instrumental, por ejemplo śpię susłem.",
  "Son expresiones acuñadas.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u1b-to-metaphor",
  "transform",
  "Convierte la comparación en metáfora con to: Ten pokój jest jak lodówka.",
  "Desaparecen jest y jak.",
  ["Ten pokój to lodówka."],
);
b.ta(
  "pl-es-c2-u1b-swap",
  "transform",
  "Traduce con traktować: La trato como a una hija.",
  "Acusativo.",
  ["Traktuję ją jak córkę."],
);
b.ta("pl-es-c2-u1b-doubts", "transform", "Traduce: Tengo un mar de dudas.", "Genitivo plural.", [
  "Mam morze wątpliwości.",
]);
b.ta(
  "pl-es-c2-u1b-angel",
  "transform",
  "Traduce con el molde «X, nie Y»: ¡Un ángel de mujer!",
  "Dos nominativos.",
  ["Anioł, nie kobieta!", "Anioł nie kobieta!"],
);
b.ta(
  "pl-es-c2-u1b-condense",
  "transform",
  "Condensa con una expresión en instrumental: Patrzy na nas wrogo.",
  "El animal de siempre.",
  ["Patrzy na nas wilkiem."],
);
b.ta(
  "pl-es-c2-u1b-fix-rain",
  "transform",
  "Corrige el calco: Nie wychodź, leje dzbanami!",
  "El barreño de madera.",
  ["Nie wychodź, leje jak z cebra!"],
);
// SONAR
b.mc(
  "pl-es-c2-u1b-sound-stress",
  "sound",
  "¿Qué pasa con el acento al pasar de wariat a wariata?",
  "Penúltima sílaba.",
  ["Avanza una sílaba", "Se queda donde estaba", "Desaparece"],
);
b.mc("pl-es-c2-u1b-sound-nasal", "sound", "¿Cómo suena la ą de wątpliwości?", "Delante de t.", [
  "Como on",
  "Como a",
  "Como u",
]);
b.tf(
  "pl-es-c2-u1b-sound-z",
  "sound",
  "En jak z cebra la z se ensordece y suena como s.",
  "Le sigue una consonante sorda.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u1b-culture-clap",
  "culture",
  "Canción: ¿por qué pregunta el camarero por la multitud?",
  "Jedna para rąk.",
  [
    "Porque ella sola aplaudía como una sala llena.",
    "Porque el club se llenó aquella noche.",
    "Porque se rompieron doce sillas.",
  ],
);
b.mc(
  "pl-es-c2-u1b-culture-steppe",
  "culture",
  "¿Qué es el «océano seco» de Mickiewicz?",
  "Sonetos de Crimea.",
  ["La estepa", "El desierto del Sahara", "Un lago helado"],
);
b.tf(
  "pl-es-c2-u1b-culture-wings",
  "culture",
  "Skrzydlate słowa son insultos que se dicen a gritos.",
  "Palabras que vuelan de boca en boca.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u1b-write-portrait",
  "express",
  "Retrata en polaco a alguien que conoces. Usa al menos dos comparaciones con jak, una metáfora con genitivo, una expresión en instrumental y una hipérbole.",
  "Comprueba: caso después de jak, comas, ninguna estrella ni frambuesa, detalles reales.",
  "Mój dziadek chodzi po domu jak kapitan po pokładzie. Każdą żarówkę sprawdza dwa razy, a na radio patrzy wilkiem, bo ono też ma swoje zdanie. Traktuje mnie jak marynarza: krótko i z rozkazem. Ale kiedy zawaliłem studia i w domu wybuchła burza pytań, stanął za mną murem i powiedział tylko: „Zjedz zupę”. Ta zupa stygnie do dzisiaj, bo opowiadał przy niej sto lat. Nigdy nie mówi, że kocha. Mówi, żebym włożył czapkę.",
  ["caso tras jak", "imágenes propias", "corrección"],
  50,
  140,
  10,
);
b.write(
  "pl-es-c2-u1b-write-rescue",
  "express",
  "Rescata esta letra: «Twoje włosy jak złoto, twój głos jak miód, kocham cię jak wariata, jesteś mój cud». (Quien canta es el loco.) Corrige el error y cambia las imágenes por otras tuyas, en prosa o en verso.",
  "Comprueba: caso correcto, ninguna imagen original, se ve a una persona concreta.",
  "Twoje włosy rano wyglądają jak gniazdo po przeprowadzce. Głos masz jak pani z dworca: spokojny, nawet gdy wszystko jest opóźnione. Kocham cię jak wariat, który codziennie sprawdza rozkład, chociaż zna go na pamięć. Kiedy wychodzisz, mieszkanie robi się za duże o jeden pokój, a czajnik gwiżdże fałszywie. Nie jesteś cudem. Cuda zdarzają się raz, a ty wracasz codziennie o szóstej, z zakupami.",
  ["caso", "imágenes propias", "concreción"],
  45,
  130,
  9,
);
planImages([
  {
    asset: "c2-u1-song-pl.webp",
    prompt:
      "Cosy Polish kitchen in the evening: a man in his forties with a saxophone on his knees holds a crumpled sheet of paper (text not readable) and winces with embarrassment, around the table a young dark-haired Spanish woman points at the sheet amused, a young woman covers her face laughing and a young man rolls his eyes, mugs of tea and a jar of raspberry jam on the table, warm comic mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 1B", b.save(), "unit 1 total", renumber(1, PL));
