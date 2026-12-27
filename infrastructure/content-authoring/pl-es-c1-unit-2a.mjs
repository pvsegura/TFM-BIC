// Polish for Spanish speakers — C1 unit 2A (Przecież, chyba, w sumie: modal particles for opinions — przecież, chyba,
// raczej, w sumie, niby, właściwie, akurat, aż, bynajmniej vs przynajmniej) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-2a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u2-cinema-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const a = kit(2, "pl-es-c1-unit-2-particles", 0, PL);
// PERCIBIR
a.mc(
  "pl-es-c1-u2a-listen-where",
  "perceive",
  "Diálogo: ¿de dónde salen los tres amigos?",
  "Muranów.",
  [
    "De un cine de Varsovia, después de una película polaca de autor.",
    "De un teatro de Cracovia.",
    "De la casa de la abuela de Kasia.",
  ],
);
a.mc(
  "pl-es-c1-u2a-listen-lucia",
  "perceive",
  "Diálogo: ¿qué le pareció la película a Lucía?",
  "W sumie tak.",
  [
    "Le gustó, pero le pareció un poco larga.",
    "Le pareció aburridísima y mala.",
    "Le encantó y quiere verla otra vez.",
  ],
);
a.mc(
  "pl-es-c1-u2a-listen-length",
  "perceive",
  "Diálogo: ¿cuánto duraba la película?",
  "Półtorej godziny.",
  ["Hora y media.", "Dos horas y media.", "Una hora."],
);
a.tf(
  "pl-es-c1-u2a-listen-tomek",
  "perceive",
  "Diálogo: Tomek eligió la película porque las críticas eran muy buenas.",
  "Recenzje były świetne.",
  true,
);
a.mc(
  "pl-es-c1-u2a-listen-cry",
  "perceive",
  "Diálogo: ¿en qué escena lloró Lucía?",
  "Aż się popłakałam.",
  ["En la escena de la estación.", "Al final de la película.", "En una escena de terror."],
);
a.mc(
  "pl-es-c1-u2a-listen-comedy",
  "perceive",
  "Diálogo: ¿por qué Kasia no se cree lo de la comedia?",
  "Akurat!",
  [
    "Porque la última vez Tomek dijo lo mismo y vieron una de terror.",
    "Porque a Kasia no le gustan las comedias.",
    "Porque no hay comedias en el cine Muranów.",
  ],
);
// CONECTAR
a.match(
  "pl-es-c1-u2a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["kino autorskie", "cine de autor"],
    ["recenzja", "crítica, reseña"],
    ["nudzić się", "aburrirse"],
    ["rewelacyjny", "genial"],
  ],
);
a.mc("pl-es-c1-u2a-zdjecia", "connect", "En una película, ¿qué son las zdjęcia?", "Autor zdjęć.", [
  "La fotografía de la película.",
  "Las fotos del cartel.",
  "Los fotogramas eliminados.",
]);
a.mc(
  "pl-es-c1-u2a-chodzi",
  "connect",
  "¿Qué significa Tu nie chodzi o akcję?",
  "Nie chodzi o + acusativo.",
  ["Aquí no se trata de la acción.", "Aquí no se camina hacia la acción.", "Aquí no hay acción."],
);
a.tf(
  "pl-es-c1-u2a-poltorej",
  "connect",
  "Półtorej godziny significa «hora y media».",
  "Uno y medio, en femenino.",
  true,
);
// ESTRUCTURAR
a.match(
  "pl-es-c1-u2a-match-particles",
  "structure",
  "Une cada partícula con su sentido.",
  "Partículas para opinar.",
  [
    ["przecież", "¡pero si…!"],
    ["niby", "en teoría"],
    ["w sumie", "bien pensado"],
    ["bynajmniej", "en absoluto"],
  ],
);
a.mc(
  "pl-es-c1-u2a-przeciez",
  "structure",
  "Tu amigo dice que no sabía que hoy había reunión. ¿Cómo protestas?",
  "Algo evidente.",
  ["Przecież mówiłem ci wczoraj!", "Chyba mówiłem ci wczoraj.", "Raczej mówiłem ci wczoraj."],
);
a.mc("pl-es-c1-u2a-chyba", "structure", "¿Qué frase es una opinión prudente?", "Duda.", [
  "To chyba nie jest dobry pomysł.",
  "To przecież nie jest dobry pomysł!",
  "To bynajmniej jest dobry pomysł.",
]);
a.mc("pl-es-c1-u2a-raczej-nie", "structure", "¿Qué significa Raczej nie?", "Opinión moderada.", [
  "Creo que no; más bien no.",
  "De ningún modo.",
  "Claro que no.",
]);
a.mc(
  "pl-es-c1-u2a-bynajmniej",
  "structure",
  "Elige la frase correcta.",
  "Bynajmniej ≠ przynajmniej.",
  [
    "Przeczytaj przynajmniej pierwszy rozdział.",
    "Przeczytaj bynajmniej pierwszy rozdział.",
    "Bynajmniej przeczytaj pierwszy rozdział.",
  ],
);
a.tf(
  "pl-es-c1-u2a-bynajmniej-tf",
  "structure",
  "Bynajmniej nie jestem zmęczony significa «no estoy nada cansado».",
  "Bynajmniej nie.",
  true,
);
a.mc(
  "pl-es-c1-u2a-akurat",
  "structure",
  "Tu amigo dice: «Mañana empiezo a correr a las seis». Contestas con ironía:",
  "¡Sí, hombre!",
  ["Akurat!", "W sumie!", "Bynajmniej!"],
);
a.mc("pl-es-c1-u2a-az", "structure", "¿Qué expresa aż en Aż się popłakałam?", "Intensidad.", [
  "Sorpresa: la emoción fue tan fuerte que hasta lloró.",
  "Que lloró poco.",
  "Que lloró después de la película.",
]);
a.mc("pl-es-c1-u2a-chyba-zartujesz", "structure", "¿Qué significa Chyba żartujesz!?", "Protesta.", [
  "¡No lo dirás en serio!",
  "Creo que bromeas un poco.",
  "Quizás bromeas mañana.",
]);
a.gap(
  "pl-es-c1-u2a-gap-particles",
  "structure",
  "Completa con przecież, niby o w sumie.",
  "Protesta, concesión, conclusión.",
  "— To drogie! — ___ nie jest, kosztuje tylko dziesięć złotych. — ___ tak, ale nie mam pieniędzy. — No dobra, ___ masz rację, kupię go jutro.",
  [["Przecież"], ["Niby"], ["W sumie"]],
);
a.gap(
  "pl-es-c1-u2a-gap-position",
  "structure",
  "Completa con chyba y raczej en su sitio.",
  "Delante de lo que matizan.",
  "Film był ___ za długi, więc drugi raz ___ go nie obejrzę.",
  [["chyba"], ["raczej"]],
);
a.order(
  "pl-es-c1-u2a-order-wlasciwie",
  "structure",
  "Ordena: En realidad estoy de acuerdo contigo.",
  "Właściwie to…",
  ["Właściwie", "to zgadzam się", "z tobą."],
);
a.order(
  "pl-es-c1-u2a-order-niby",
  "structure",
  "Ordena: En teoría sí, pero no pasaba nada.",
  "Niby tak, ale…",
  ["Niby tak,", "ale nic", "się nie działo."],
);
// TRANSFORMAR
a.ta(
  "pl-es-c1-u2a-translate-pero-si",
  "transform",
  "Di en polaco: ¡Pero si solo duraba una hora!",
  "Przecież.",
  [
    "Przecież trwał tylko godzinę!",
    "Przecież trwał tylko jedną godzinę!",
    "Przecież to trwało tylko godzinę!",
  ],
);
a.ta(
  "pl-es-c1-u2a-soften",
  "transform",
  "Suaviza con chyba: Ten film jest za długi.",
  "Chyba delante de za długi.",
  [
    "Ten film jest chyba za długi.",
    "Ten film chyba jest za długi.",
    "Chyba ten film jest za długi.",
  ],
);
a.ta(
  "pl-es-c1-u2a-fix-bynajmniej",
  "transform",
  "Corrige el error: Zadzwoń do mnie bynajmniej raz w tygodniu.",
  "Por lo menos.",
  ["Zadzwoń do mnie przynajmniej raz w tygodniu."],
);
a.ta(
  "pl-es-c1-u2a-translate-absolutely-not",
  "transform",
  "Di en polaco (registro cuidado), hablando de un film: No digo en absoluto que sea malo.",
  "Bynajmniej nie.",
  ["Bynajmniej nie mówię, że jest zły.", "Bynajmniej nie mówię, że to jest złe."],
);
a.ta("pl-es-c1-u2a-translate-rather", "transform", "Di en polaco: Más bien me aburrí.", "Raczej.", [
  "Raczej się nudziłem.",
  "Raczej się nudziłam.",
  "Raczej się wynudziłem.",
  "Raczej się wynudziłam.",
]);
a.ta(
  "pl-es-c1-u2a-translate-even",
  "transform",
  "Di en polaco (mujer): La película me impresionó tanto que hasta lloré.",
  "Aż.",
  [
    "Film tak mnie poruszył, że aż się popłakałam.",
    "Film mnie tak poruszył, że aż się popłakałam.",
    "Film tak mi się podobał, że aż się popłakałam.",
  ],
);
// SONAR
a.mc(
  "pl-es-c1-u2a-sound-przeciez",
  "sound",
  "¿Dónde va el acento en przecież?",
  "Penúltima sílaba.",
  ["PRZE-cież", "prze-CIEŻ", "Las dos sílabas igual"],
);
a.mc("pl-es-c1-u2a-sound-akurat", "sound", "¿Cómo suena Akurat! irónico?", "¡Sí, hombre!", [
  "Solo, con exclamación, y baja al final: a-KU-rat!",
  "Como pregunta, subiendo: a-ku-RAT?",
  "Muy bajo, casi sin voz.",
]);
a.tf(
  "pl-es-c1-u2a-sound-niby",
  "sound",
  "Niby tak se dice alargado y en el aire, porque detrás viene un ale.",
  "Concesión.",
  true,
);
// CULTURA
a.mc("pl-es-c1-u2a-culture-ida", "culture", "Texto: ¿qué consiguió «Ida» en 2015?", "Oscar.", [
  "Fue la primera película polaca en ganar el Oscar a la mejor película de habla no inglesa.",
  "Ganó el festival de Gdynia por primera vez.",
  "Fue la primera película polaca en color.",
]);
a.mc(
  "pl-es-c1-u2a-culture-dekalog",
  "culture",
  "Texto: ¿qué es el «Dekalog» de Kieślowski?",
  "Dziesięć filmów.",
  [
    "Diez películas cortas sobre los diez mandamientos.",
    "Una trilogía sobre tres colores.",
    "Un festival de diez días.",
  ],
);
a.tf(
  "pl-es-c1-u2a-culture-wajda",
  "culture",
  "Texto: Andrzej Wajda recibió un Oscar honorífico por el conjunto de su obra en 2000.",
  "Całokształt twórczości.",
  true,
);
// EXPRESAR
a.write(
  "pl-es-c1-u2a-write-review",
  "express",
  "Escribe en polaco tu opinión sobre una película o serie que hayas visto hace poco, con matices. Usa al menos seis partículas distintas.",
  "Comprueba: w sumie o właściwie para la opinión general, chyba / raczej para la crítica, niby tak, ale…, przecież para responder a una objeción, aż, bynajmniej nie bien usado.",
  "Wczoraj obejrzałam nowy serial o Gdańsku. W sumie mi się podobał, choć pierwszy odcinek był chyba za wolny. Niby wszystko było ładnie nakręcone, ale długo nic się nie działo. Mój brat mówi, że to nudne, a przecież w trzecim odcinku akcja bardzo przyspiesza! Główny aktor był tak dobry, że aż zapomniałam o kolacji. Bynajmniej nie jest to serial dla każdego, ale właściwie polecam go każdemu, kto lubi spokojne historie. Drugi sezon raczej też obejrzę.",
  ["seis partículas", "opinión matizada", "bynajmniej bien usado"],
  55,
  130,
  9,
);
a.write(
  "pl-es-c1-u2a-write-dialogue",
  "express",
  "Escribe un diálogo breve en polaco (6–8 réplicas) entre dos amigos que no se ponen de acuerdo sobre un restaurante. Uno protesta con przecież, el otro responde con niby tak, ale…, y uno termina con ironía: akurat!",
  "Comprueba: przecież de protesta, niby tak, ale…, chyba o raczej, akurat irónico al final, réplicas naturales.",
  "— Chodźmy do tej nowej pizzerii. — Przecież byliśmy tam w zeszłym tygodniu! — Niby tak, ale wtedy była zamknięta kuchnia. — W sumie racja. Ale tam jest chyba drogo. — Raczej nie, ceny są normalne. — Dobra, ale tym razem ja wybieram deser. — Ty? Akurat! Zawsze zamawiasz to samo.",
  ["przecież", "niby tak, ale", "akurat irónico"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "c1-u2-cinema-pl.webp",
    prompt:
      "Three friends in their late twenties chatting animatedly on a snowy Warsaw street at night right after leaving a small art-house cinema: a dark-haired Spanish woman gesturing as she gives her opinion, a blonde Polish woman laughing, a Polish man with a scarf shrugging, the warm glow of the cinema entrance behind them with blurred posters, December evening, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 2A", a.save(), "unit 2 total", renumber(2, PL));
