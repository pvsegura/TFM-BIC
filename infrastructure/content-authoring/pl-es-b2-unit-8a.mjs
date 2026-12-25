// Polish for Spanish speakers — B2 unit 8A (Bułka z masłem: idioms with body, colours and animals) exercises.
// Proverbs are 8B.
//   node infrastructure/content-authoring/pl-es-b2-unit-8a.mjs
// No image block until b2-u8-lunch-pl.webp (prompt in b2-unit-8a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(8, "pl-es-b2-unit-8-idioms", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u8a-listen-bike",
  "perceive",
  "Diálogo: ¿qué se ha comprado el cuñado de Marek?",
  "Sobota.",
  ["Una moto muy cara.", "Un coche nuevo.", "Una bicicleta para su hijo."],
);
b.mc(
  "pl-es-b2-u8a-listen-gaffe",
  "perceive",
  "Diálogo: ¿qué metedura de pata cometió Marek?",
  "Jego mama.",
  [
    "Preguntó delante de la madre cuánto pagaba al mes.",
    "Se cayó con la moto.",
    "Se olvidó del cumpleaños de la madre.",
  ],
);
b.mc("pl-es-b2-u8a-listen-face", "perceive", "Diálogo: ¿cómo reaccionó el cuñado?", "Kolor.", [
  "Se puso rojo.",
  "Se puso pálido.",
  "Se echó a reír.",
]);
b.mc(
  "pl-es-b2-u8a-listen-hands",
  "perceive",
  "Diálogo: ¿qué duda Ewa sobre las reparaciones?",
  "Ręce.",
  ["Que él sepa arreglarla: es un manazas.", "Que tenga dinero.", "Que quiera hacerlo."],
);
b.tf(
  "pl-es-b2-u8a-listen-horse",
  "perceive",
  "Diálogo: Lucía entiende «robić w konia» literalmente al principio.",
  "Gdzie ten koń?",
  true,
);
b.tf(
  "pl-es-b2-u8a-listen-mother",
  "perceive",
  "Diálogo: la madre sabía que la moto estaba a plazos.",
  "Raty.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u8a-match-meaning",
  "connect",
  "Une cada expresión con su equivalente.",
  "Imagen y sentido.",
  [
    ["bułka z masłem", "pan comido"],
    ["mieć dwie lewe ręce", "ser un manazas"],
    ["trzymać kciuki", "cruzar los dedos"],
    ["nie zmrużyć oka", "no pegar ojo"],
  ],
);
b.mc(
  "pl-es-b2-u8a-zielone",
  "connect",
  "No sabes absolutamente nada del tema. ¿Qué dices?",
  "Kolor.",
  ["Nie mam zielonego pojęcia.", "Nie mam białego pojęcia.", "Nie mam zielonej idei."],
);
b.mc(
  "pl-es-b2-u8a-kot",
  "connect",
  "Vas a comprar algo sin verlo. ¿Qué expresión encaja?",
  "Zwierzę.",
  ["To jak kupić kota w worku.", "To jak kupić psa w worku.", "To jak kupić kota w pudełku."],
);
b.tf(
  "pl-es-b2-u8a-formal",
  "connect",
  "«Bułka z masłem» es adecuada en un escrito a la administración.",
  "Rejestr.",
  false,
);
// ESTRUCTURAR
b.match(
  "pl-es-b2-u8a-match-animals",
  "structure",
  "Une la expresión con animal con su sentido.",
  "Zwierzęta.",
  [
    ["czarna owca", "oveja negra"],
    ["nudzić się jak mops", "aburrirse muchísimo"],
    ["zdrowy jak ryba", "sano como una manzana"],
    ["jeść jak wróbelek", "comer muy poco"],
  ],
);
b.match("pl-es-b2-u8a-match-body", "structure", "Une la expresión con su sentido.", "Ciało.", [
  ["mieć muchy w nosie", "estar irritable"],
  ["mieć coś na głowie", "tener mucho que hacer"],
  ["mówić prosto z mostu", "hablar sin rodeos"],
  ["czarno na białym", "clarísimo"],
]);
b.gap(
  "pl-es-b2-u8a-gap-case",
  "structure",
  "Completa con el pronombre en el caso correcto: ja, ty, to.",
  "Acusativo, za + acc., genitivo.",
  "Nie rób ___ w konia! Trzymam kciuki za ___. Mam ___ po dziurki w nosie.",
  [["mnie"], ["ciebie"], ["tego"]],
);
b.gap(
  "pl-es-b2-u8a-gap-animals",
  "structure",
  "Completa: ryba, kot, mops.",
  "Zwierzęta.",
  "Dziadek ma osiemdziesiąt lat i jest zdrowy jak ___. Nie kupuj ___ w worku. Na wykładzie nudziłem się jak ___.",
  [["ryba"], ["kota"], ["mops"]],
);
b.mc(
  "pl-es-b2-u8a-gafa",
  "structure",
  "Ayer dijiste algo inoportuno. ¿Qué dices?",
  "Strzelić gafę, pasado.",
  ["Wczoraj strzeliłem gafę.", "Wczoraj strzeliłem gafa.", "Wczoraj strzelam gafę."],
);
b.mc(
  "pl-es-b2-u8a-kciuki",
  "structure",
  "Un amigo tiene una entrevista mañana. ¿Qué le dices?",
  "Kciuki.",
  ["Trzymam za ciebie kciuki!", "Trzymam kciuki za tobie!", "Trzymam palce z tobą!"],
);
b.mc(
  "pl-es-b2-u8a-oko",
  "structure",
  "«No he pegado ojo en toda la noche.» (habla una mujer)",
  "Nie zmrużyć oka.",
  [
    "Przez całą noc nie zmrużyłam oka.",
    "Przez całą noc nie zmrużyłam oko.",
    "Przez całą noc nie zmrużyłem oka.",
  ],
);
b.mc(
  "pl-es-b2-u8a-passive",
  "structure",
  "«Me están tomando el pelo.» ¿Qué dices?",
  "3.ª persona del plural, acusativo.",
  ["Robią mnie w konia.", "Robię w konia.", "Robią mi w koniu."],
);
b.tf("pl-es-b2-u8a-idei", "structure", "«Nie mam zielonej idei» es correcto.", "Pojęcie.", false);
b.tf(
  "pl-es-b2-u8a-fixed",
  "structure",
  "En «mieć dwie lewe ręce» la parte fija no cambia.",
  "Stały zwrot.",
  true,
);
b.order(
  "pl-es-b2-u8a-order-kon",
  "structure",
  "Ordena: No me lo creo, me estás tomando el pelo.",
  "Robić w konia.",
  ["Nie wierzę,", "chyba robisz", "mnie", "w konia."],
);
b.order(
  "pl-es-b2-u8a-order-burak",
  "structure",
  "Ordena: Cuando se lo pregunté, se puso rojo como un tomate.",
  "Kolor.",
  ["Kiedy go o to zapytałem,", "zrobił się", "czerwony", "jak burak."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u8a-to-idiom-1",
  "transform",
  "Sustituye por una expresión: To zadanie jest bardzo łatwe.",
  "Bułka.",
  ["To zadanie to bułka z masłem.", "To bułka z masłem."],
);
b.ta(
  "pl-es-b2-u8a-to-idiom-2",
  "transform",
  "Sustituye por una expresión: Nic o tym nie wiem.",
  "Kolor.",
  ["Nie mam o tym zielonego pojęcia.", "Nie mam zielonego pojęcia o tym."],
);
b.ta(
  "pl-es-b2-u8a-to-idiom-3",
  "transform",
  "Sustituye por una expresión (habla un hombre): Jestem bardzo niezręczny w naprawach.",
  "Ręce.",
  ["Mam dwie lewe ręce do napraw.", "Mam dwie lewe ręce."],
);
b.ta("pl-es-b2-u8a-to-neutral", "transform", "Dilo en neutro: Strzeliłem gafę.", "Błąd.", [
  "Popełniłem błąd.",
  "Popełniłem nietakt.",
]);
b.ta(
  "pl-es-b2-u8a-translate-noses",
  "transform",
  "Dilo en polaco: Estoy hasta las narices de esto.",
  "Dziurki w nosie.",
  ["Mam tego po dziurki w nosie."],
);
b.ta(
  "pl-es-b2-u8a-fix-error",
  "transform",
  "Corrige el error: Nie mam zieloną pojęcia.",
  "Genitivo neutro.",
  ["Nie mam zielonego pojęcia."],
);
// SONAR
b.mc("pl-es-b2-u8a-sound-maslem", "sound", "¿Cómo suena «z masłem»?", "Preposición pegada.", [
  "[ZMA-suem]",
  "[zeta MAS-lem]",
  "[z-mas-LEM]",
]);
b.mc("pl-es-b2-u8a-sound-stress", "sound", "¿Dónde va el acento en «czerwony»?", "Penúltima.", [
  "czer-WO-ny",
  "CZER-wo-ny",
  "czer-wo-NY",
]);
b.tf("pl-es-b2-u8a-sound-l", "sound", "La ł polaca suena parecida a la u de «huevo».", "Ł.", true);
// CULTURA
b.mc(
  "pl-es-b2-u8a-culture-notebook",
  "culture",
  "Texto: ¿qué apunta Lucía en su cuaderno?",
  "Zeszyt.",
  [
    "Expresiones con un dibujo y una frase de la vida real.",
    "Recetas de cocina.",
    "Verbos nuevos.",
  ],
);
b.mc("pl-es-b2-u8a-culture-thumbs", "culture", "¿Qué significa «Trzymam kciuki!»?", "Kciuk.", [
  "Te deseo suerte.",
  "Estoy de acuerdo contigo.",
  "Me voy ya.",
]);
b.tf(
  "pl-es-b2-u8a-culture-thanks",
  "culture",
  "Algunos polacos creen que dar las gracias por los «kciuki» trae mala suerte.",
  "Nie dziękuję.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u8a-write-anecdote",
  "express",
  "Cuenta en polaco una metedura de pata o una compra cara usando tres expresiones.",
  "Comprueba: pasado, una expresión con el cuerpo, una con color y una con animal, casos correctos.",
  "Nie uwierzycie, co było w piątek. Poszłam na kolację do znajomych i strzeliłam gafę: zapytałam o dziewczynę Pawła, a oni się rozstali. Zrobiłam się czerwona jak burak. Nie miałam zielonego pojęcia! Potem przez całą noc nie zmrużyłam oka. Koleżanka mówi, że mam muchy w nosie i powinnam się wyspać.",
  [
    "strzelić gafę",
    "czerwona jak burak / zielonego pojęcia",
    "nie zmrużyć oka",
    "expresión con animal",
  ],
  40,
  110,
  9,
);
b.write(
  "pl-es-b2-u8a-write-reply",
  "express",
  "Contesta a un amigo que tiene problemas en el trabajo: muestra apoyo y ofrece ayuda, con tres expresiones.",
  "Comprueba: trzymać kciuki, po dziurki w nosie, kupić kota w worku, registro coloquial.",
  "Ojej, rozumiem, że masz tego po dziurki w nosie! Z takim szefem nikt by nie zmrużył oka. Może sprawdź dokładnie nową ofertę, żeby nie kupić kota w worku. W sobotę możemy razem poprawić twoje CV. Trzymam za ciebie kciuki, na pewno się uda!",
  ["po dziurki w nosie", "nie zmrużyć oka", "kot w worku", "trzymam kciuki"],
  30,
  100,
  9,
);
console.log("B2 8A", b.save(), "unit 8 total", renumber(8, PL));
