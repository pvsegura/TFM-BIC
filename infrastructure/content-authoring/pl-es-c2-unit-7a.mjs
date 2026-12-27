// Polish for Spanish speakers — C2 unit 7A (Szanowni Państwo, mam trzy minuty: parts of a speech, order of greetings,
// solemn formulas, end focus and enclitics, rising triad, pauses) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-7a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u7-speech-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(7, "pl-es-c2-unit-7-speech", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u7a-listen-greeting",
  "perceive",
  "Diálogo: ¿qué falla en el primer saludo?",
  "Najpierw pani rektor.",
  ["El orden y el tono", "La pronunciación de la ż", "Que es demasiado corto"],
);
b.mc(
  "pl-es-c2-u7a-listen-very",
  "perceive",
  "Diálogo: ¿por qué se duerme Kuba?",
  "Prawda ogólna.",
  ["La frase es un tópico lleno de „bardzo”.", "Lucía habla demasiado bajo.", "Es muy temprano."],
);
b.mc(
  "pl-es-c2-u7a-listen-hospital",
  "perceive",
  "Diálogo: ¿qué buscaba Lucía en el hospital?",
  "Tylko jedno słowo.",
  ["A la abuela de una amiga", "A su profesora", "Una farmacia"],
);
b.mc(
  "pl-es-c2-u7a-listen-nurse",
  "perceive",
  "Diálogo: ¿cómo reaccionó la enfermera?",
  "Bez słów.",
  ["La llevó de la mano", "Le corrigió la frase", "Llamó a un traductor"],
);
b.mc(
  "pl-es-c2-u7a-listen-last",
  "perceive",
  "Diálogo: ¿por qué sobra wtedy al final?",
  "Co ma zostać w uchu?",
  [
    "Ocupa con una palabra débil el puesto fuerte",
    "Es un error de caso",
    "Es una palabra regional",
  ],
);
b.tf(
  "pl-es-c2-u7a-listen-eye",
  "perceive",
  "Diálogo: a Kuba le deja indiferente la nueva versión.",
  "Coś w oku.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u7a-match-stage",
  "connect",
  "Une la expresión con la situación.",
  "En la tribuna.",
  [
    ["zabrać głos", "empiezas a hablar"],
    ["oddać głos", "ahora habla otro"],
    ["mieć tremę", "te tiemblan las manos"],
    ["przejść do rzeczy", "te saltas los preámbulos"],
  ],
);
b.mc("pl-es-c2-u7a-wyglosic", "connect", "Pani dyrektor ___ krótkie przemówienie.", "Verbo fijo.", [
  "wygłosiła",
  "zrobiła",
  "opowiedziała",
]);
b.mc("pl-es-c2-u7a-trema", "connect", "Mam tremę. ¿Qué te pasa?", "Falso amigo.", [
  "Estás nervioso ante el público",
  "Te falta un signo ortográfico",
  "Tienes fiebre",
]);
b.mc("pl-es-c2-u7a-imieniu", "connect", "Przemawiam w ___ całej grupy.", "En nombre de.", [
  "imieniu",
  "imię",
  "imienia",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u7a-order-greet",
  "structure",
  "¿Qué orden de saludo es correcto?",
  "De arriba abajo.",
  [
    "Szanowna Pani Rektor! Szanowni Państwo! Drodzy Koledzy!",
    "Drodzy Koledzy! Szanowni Państwo! Szanowna Pani Rektor!",
    "Szanowni Państwo! Drodzy Koledzy! Szanowna Pani Rektor!",
  ],
);
b.mc(
  "pl-es-c2-u7a-pozwola",
  "structure",
  "Pozwolą Państwo, że ___ słynne zdanie.",
  "Anuncia lo que harás.",
  ["zacytuję", "cytuję", "cytowałam"],
);
b.mc(
  "pl-es-c2-u7a-wolno",
  "structure",
  "Niech mi będzie wolno ___ kilka słów.",
  "Séame permitido.",
  ["powiedzieć", "powiem", "że powiem"],
);
b.mc("pl-es-c2-u7a-dative", "structure", "Dziękuję ___ za wsparcie.", "Dziękować komu?", [
  "moim rodzicom",
  "moich rodziców",
  "moimi rodzicami",
]);
b.mc(
  "pl-es-c2-u7a-focus-1",
  "structure",
  "Quieres subrayar QUIÉN abrió la puerta. ¿Qué orden eliges?",
  "Lo nuevo, al final.",
  ["Drzwi otworzył mi dziadek.", "Dziadek otworzył mi drzwi.", "Otworzył mi dziadek drzwi."],
);
b.mc(
  "pl-es-c2-u7a-focus-2",
  "structure",
  "¿Qué frase aprovecha mejor el final?",
  "Puesto de honor.",
  [
    "Zostało nam tylko jedno: nadzieja.",
    "Nadzieja nam tylko została wtedy.",
    "Została nam nadzieja tylko jakoś.",
  ],
);
b.mc("pl-es-c2-u7a-enclitic", "structure", "¿Dónde suena natural się?", "Segunda posición.", [
  "Bardzo się cieszę z tej nagrody.",
  "Bardzo cieszę z tej nagrody się.",
  "Się bardzo cieszę z tej nagrody.",
]);
b.mc("pl-es-c2-u7a-publicznosc", "structure", "Publiczność ___ długo.", "Femenino singular.", [
  "klaskała",
  "klaskali",
  "klaskały",
]);
b.match("pl-es-c2-u7a-match-parts", "structure", "Une la frase con su parte.", "Cuatro párrafos.", [
  ["Pozwolą Państwo, że zacznę od klęski.", "wstęp"],
  ["Był mróz, szósta rano, pusty peron.", "opowiadanie"],
  ["Dlatego warto uczyć się na błędach.", "argumentacja"],
  ["Na koniec proszę was o jedno.", "zakończenie"],
]);
b.gap(
  "pl-es-c2-u7a-gap-thanks",
  "structure",
  "Completa en dativo: nasi nauczyciele, moja mama; y en acusativo: cierpliwość.",
  "Komu? Za co?",
  "Dziękuję naszym ___ i mojej ___ za ich ___.",
  [["nauczycielom"], ["mamie"], ["cierpliwość"]],
);
b.gap(
  "pl-es-c2-u7a-gap-solemn",
  "structure",
  "Completa: pragnąć (yo), niech + być (ellas, palabras).",
  "Tono solemne.",
  "___ podkreślić jedno. Niech te słowa ___ przeprosinami.",
  [["Pragnę"], ["będą"]],
);
b.tf(
  "pl-es-c2-u7a-pronoun",
  "structure",
  "Mnie nikt nie zapytał pone más peso en la persona que Nikt mnie nie zapytał.",
  "Al principio pesa.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u7a-to-solemn-1",
  "transform",
  "Hazlo solemne, con Pozwolą Państwo, że: Opowiem anegdotę.",
  "Futuro.",
  ["Pozwolą Państwo, że opowiem anegdotę."],
);
b.ta(
  "pl-es-c2-u7a-to-solemn-2",
  "transform",
  "Hazlo solemne, con Niech… będzie: Ta nagroda jest podziękowaniem.",
  "Sirva de.",
  ["Niech ta nagroda będzie podziękowaniem."],
);
b.ta(
  "pl-es-c2-u7a-to-focus",
  "transform",
  "Reordena para subrayar quién (empieza por List): Moja siostra napisała list.",
  "Solo muévelo.",
  ["List napisała moja siostra."],
);
b.ta(
  "pl-es-c2-u7a-to-ear",
  "transform",
  "Para el oído, en activa y pasado: Szkoła została zbudowana przez sąsiadów.",
  "Alguien actúa.",
  ["Sąsiedzi zbudowali szkołę.", "Szkołę zbudowali sąsiedzi."],
);
b.ta(
  "pl-es-c2-u7a-fix-dative",
  "transform",
  "Corrige: Dziękuję moich kolegów za pomoc.",
  "Dativo plural.",
  ["Dziękuję moim kolegom za pomoc."],
);
b.order(
  "pl-es-c2-u7a-order-triad",
  "transform",
  "Ordena el trío creciente.",
  "El más largo, al final.",
  ["Dziękuję", "za czas,", "za herbatę", "i za każdy czerwony przecinek."],
);
// SONAR
b.mc(
  "pl-es-c2-u7a-sound-train",
  "sound",
  "¿Cómo evitas que el discurso suene a tren?",
  "Penúltima fija.",
  ["Alternando frases largas y muy cortas", "Acentuando la última sílaba", "Hablando más deprisa"],
);
b.mc(
  "pl-es-c2-u7a-sound-gdzie",
  "sound",
  "Znałam jedno słowo: gdzie. ¿Dónde va la pausa que intriga?",
  "Antes de la revelación.",
  ["Antes de gdzie", "Después de Znałam", "En medio de słowo"],
);
b.tf(
  "pl-es-c2-u7a-sound-mono",
  "sound",
  "Un monosílabo al final, como dom, puede cerrar con fuerza.",
  "Tambor.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u7a-culture-home",
  "culture",
  "Discurso: ¿qué insinúa sobre la palabra dom?",
  "Który to dom.",
  [
    "Que Polonia se iba volviendo también su casa",
    "Que no encontraba piso",
    "Que confundía los casos",
  ],
);
b.mc(
  "pl-es-c2-u7a-culture-begin",
  "culture",
  "Discurso: ¿por dónde empieza un idioma, según Lucía?",
  "Nie od gramatyki.",
  ["Por alguien que quiere entender", "Por los siete casos", "Por el alfabeto"],
);
b.tf(
  "pl-es-c2-u7a-culture-answer",
  "culture",
  "Discurso: la última palabra responde a la pregunta del principio.",
  "Tutaj.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u7a-write-speech",
  "express",
  "Escribe en polaco un discurso de un minuto para la jubilación de un vecino o compañero. Saludo ordenado, escena inicial, un trío creciente, una fórmula solemne y vuelta al principio.",
  "Comprueba: vocativos, dativo con dziękować, palabra fuerte al final, sin bardzo.",
  "Szanowna Pani Dyrektor! Drodzy Koledzy! Pozwolą Państwo, że zacznę od klucza. Pierwszego dnia pan Henryk dał mi klucz do kotłowni i powiedział: „Jak będzie zimno, przyjdź”. Myślałem, że mówi o kaloryferach. // Przez trzydzieści lat naprawiał w tej szkole rury, zamki i niejedno złamane serce. Uczniowie zapominali nazwisk dyrektorów. Jego pamiętali wszyscy. // Panie Henryku, pragnę podziękować Panu za ciepło. To w grzejnikach i to drugie. Jutro kotłownię przejmie nowy pracownik. Dostanie instrukcję, telefon i skrzynkę z narzędziami. Klucz zostaje u Pana. Jak będzie zimno, przyjdziemy.",
  ["estructura", "ritmo", "corrección"],
  60,
  160,
  12,
);
b.write(
  "pl-es-c2-u7a-write-cut",
  "express",
  "Reescribe para el oído en unas cincuenta palabras: «Pragnę wyrazić ogromną wdzięczność za udzielenie mi wsparcia w procesie adaptacji do warunków życia w Polsce, które to wsparcie było niezwykle istotne w początkowym okresie mojego pobytu».",
  "Comprueba: alguien actúa, objetos concretos, última palabra fuerte.",
  "Przyjechałam w styczniu, w trampkach. Sąsiadka spojrzała na moje nogi, potem na śnieg i zamknęła drzwi. Po minucie otworzyła je znowu. Trzymała buty po córce, o numer za duże. „Oddasz, jak przyjdzie wiosna” — powiedziała. Wiosna przyszła już cztery razy. Butów nie oddałam. Chodzę w nich do niej na kawę.",
  ["concisión", "imágenes", "ritmo"],
  35,
  90,
  7,
);
planImages([
  {
    asset: "c2-u7-speech-pl.webp",
    prompt:
      "Graduation ceremony in an elegant hall of a Warsaw university: a dark-haired young Spanish woman stands at a wooden lectern, eyes shining, having just paused in her speech, a female rector in ceremonial robe and an older professor listen in the front row, a young man discreetly wipes his eye, warm solemn light, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 7A", b.save(), "unit 7 total", renumber(7, PL));
