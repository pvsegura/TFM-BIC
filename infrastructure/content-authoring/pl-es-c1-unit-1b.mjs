// Polish for Spanish speakers — C1 unit 1B (Chadzaliśmy na fajfy: frequentative verbs bywać, miewać, widywać, jadać,
// sypiać, grywać, pisywać, czytywać, chadzać; expressions with bywać; stress of -liśmy) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-1b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u1-pierogi-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(1, "pl-es-c1-unit-1-frequentatives", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u1b-listen-where",
  "perceive",
  "Diálogo: ¿dónde vivía Zofia en los años sesenta?",
  "Na Mokotowie.",
  [
    "En Varsovia, en el barrio de Mokotów.",
    "En Gdańsk, con su hermana.",
    "En Cracovia, cerca del centro.",
  ],
);
b.mc(
  "pl-es-c1-u1b-listen-sundays",
  "perceive",
  "Diálogo: ¿qué hacía Zofia los domingos?",
  "Fajfy.",
  [
    "Iba con sus amigas a los bailes de tarde.",
    "Comía con su familia en un restaurante.",
    "Escribía cartas a su hermana.",
  ],
);
b.tf(
  "pl-es-c1-u1b-listen-dance",
  "perceive",
  "Diálogo: el abuelo de Kasia bailaba muy bien.",
  "Tańczył okropnie.",
  false,
);
b.mc(
  "pl-es-c1-u1b-listen-eat",
  "perceive",
  "Diálogo: ¿dónde comían los jóvenes?",
  "Tanio i smacznie.",
  [
    "En el bar de leche, porque no había dinero para restaurantes.",
    "En casa de sus padres.",
    "En restaurantes, una vez por semana.",
  ],
);
b.mc(
  "pl-es-c1-u1b-listen-letters",
  "perceive",
  "Diálogo: ¿por qué se llamaba poco por teléfono?",
  "Sąsiadka.",
  [
    "Solo la vecina tenía teléfono.",
    "Las llamadas eran muy caras.",
    "Su hermana no tenía casa en Gdańsk.",
  ],
);
b.mc(
  "pl-es-c1-u1b-listen-fire",
  "perceive",
  "Diálogo: ¿qué le preguntó el abuelo a Zofia la primera vez?",
  "Ogień.",
  [
    "Si tenía fuego, aunque ella no fumaba.",
    "Si quería bailar con él.",
    "Si le gustaba la guitarra.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u1b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["dawno to było", "de eso hace mucho"],
    ["odzywać się", "decir algo, abrir la boca"],
    ["lepić pierogi", "hacer pierogi"],
    ["naleśniki", "crepes"],
  ],
);
b.mc("pl-es-c1-u1b-fajfy", "connect", "¿Qué eran los fajfy?", "Five o’clock.", [
  "Bailes de tarde de los años cincuenta y sesenta.",
  "Cigarrillos baratos de la época.",
  "Las cinco comidas del día.",
]);
b.tf(
  "pl-es-c1-u1b-bar",
  "connect",
  "Un bar mleczny es un bar de copas donde se toman batidos.",
  "Comedor barato.",
  false,
);
b.mc("pl-es-c1-u1b-dziecko", "connect", "Zofia llama a Lucía dziecko. ¿Cómo suena?", "Cariñoso.", [
  "Cariñoso, como «hija» en español.",
  "Condescendiente: la trata de niña.",
  "Formal, como «señorita».",
]);
// ESTRUCTURAR
b.match(
  "pl-es-c1-u1b-match-forms",
  "structure",
  "Une cada verbo con su frecuentativo.",
  "-ywać, -ać…",
  [
    ["grać", "grywać"],
    ["jeść", "jadać"],
    ["widzieć", "widywać"],
    ["chodzić", "chadzać"],
  ],
);
b.mc("pl-es-c1-u1b-meaning", "structure", "¿Qué significa Rzadko się widujemy?", "Widywać.", [
  "Nos vemos poco.",
  "Nos vimos una vez.",
  "Nunca nos veremos.",
]);
b.mc("pl-es-c1-u1b-everyday", "structure", "¿Qué frecuentativo es de uso cotidiano?", "Registro.", [
  "miewać",
  "chadzać",
  "czytywać",
]);
b.mc("pl-es-c1-u1b-single", "structure", "Elige la frase correcta.", "Hecho único o costumbre.", [
  "Wczoraj byłam w kinie, a w młodości często bywałam w teatrze.",
  "Wczoraj bywałam w kinie, a w młodości często byłam w teatrze.",
  "Wczoraj bywałam w kinie i często bywam w teatrze.",
]);
b.mc(
  "pl-es-c1-u1b-future",
  "structure",
  "«Mañana comeré en el bar de leche.» ¿Qué eliges?",
  "Hecho único futuro.",
  [
    "Jutro zjem w barze mlecznym.",
    "Jutro jadam w barze mlecznym.",
    "Jutro będę jadać w barze mlecznym.",
  ],
);
b.tf(
  "pl-es-c1-u1b-no-perfective",
  "structure",
  "Los frecuentativos tienen pareja perfectiva, como pisać / napisać.",
  "Solo imperfectivos.",
  false,
);
b.gap(
  "pl-es-c1-u1b-gap-past",
  "structure",
  "Completa con frecuentativos en pasado: bywać (on), grywać (on), jadać (my).",
  "Costumbres de antes.",
  "Dziadek czasem ___ na fajfach i ___ na gitarze, a my ___ w barze mlecznym.",
  [["bywał"], ["grywał"], ["jadaliśmy"]],
);
b.gap(
  "pl-es-c1-u1b-gap-present",
  "structure",
  "Completa con frecuentativos en presente: miewać (ja), sypiać (ja), bywać (ja).",
  "Costumbres de ahora.",
  "Czasem ___ bóle głowy, bo źle ___. Na szczęście rzadko ___ w biurze po osiemnastej.",
  [["miewam"], ["sypiam"], ["bywam"]],
);
b.mc("pl-es-c1-u1b-rozne", "structure", "¿Qué significa Różnie bywa?", "Bywać en expresiones.", [
  "Depende; hay de todo.",
  "Siempre pasa lo mismo.",
  "Estuve en sitios distintos.",
]);
b.mc(
  "pl-es-c1-u1b-bywa",
  "structure",
  "Un amigo ha perdido el tren. ¿Qué le dices para consolarlo?",
  "Son cosas que pasan.",
  ["Bywa.", "Bywałem.", "Bywaj."],
);
b.mc("pl-es-c1-u1b-redundant", "structure", "¿Qué frase es natural?", "No acumules.", [
  "W niedziele chadzaliśmy na tańce.",
  "Mieliśmy zwyczaj, że zwykle chadzaliśmy na tańce.",
  "Zwykle zazwyczaj chadzaliśmy na tańce.",
]);
b.order(
  "pl-es-c1-u1b-order-habit",
  "structure",
  "Ordena: Solíamos comer en el bar de leche.",
  "Jadać.",
  ["Jadaliśmy", "w barze", "mlecznym."],
);
b.order(
  "pl-es-c1-u1b-order-bywa",
  "structure",
  "Ordena: A veces pasa que el tren llega tarde.",
  "Bywa, że…",
  ["Bywa,", "że pociąg", "się spóźnia."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u1b-to-freq",
  "transform",
  "Cambia al frecuentativo: Czasem grał na gitarze.",
  "Grać → grywać.",
  ["Czasem grywał na gitarze.", "Grywał na gitarze."],
);
b.ta(
  "pl-es-c1-u1b-to-normal",
  "transform",
  "Di lo mismo con el verbo normal y un adverbio: Chadzaliśmy na fajfy.",
  "Chodzić + zwykle / co niedzielę.",
  [
    "Zwykle chodziliśmy na fajfy.",
    "Często chodziliśmy na fajfy.",
    "Co niedzielę chodziliśmy na fajfy.",
    "Zazwyczaj chodziliśmy na fajfy.",
  ],
);
b.ta(
  "pl-es-c1-u1b-translate-see",
  "transform",
  "Di en polaco: Ahora nos vemos poco.",
  "Widywać się.",
  ["Teraz rzadko się widujemy.", "Teraz widujemy się rzadko.", "Teraz rzadko widujemy się."],
);
b.ta(
  "pl-es-c1-u1b-translate-sleep",
  "transform",
  "Di en polaco: Duermo mal desde que trabajo de noche.",
  "Sypiać.",
  ["Źle sypiam, odkąd pracuję w nocy.", "Odkąd pracuję w nocy, źle sypiam."],
);
b.ta(
  "pl-es-c1-u1b-fix-error",
  "transform",
  "Corrige el error: Wczoraj bywałam u babci.",
  "Hecho único.",
  ["Wczoraj byłam u babci."],
);
b.ta(
  "pl-es-c1-u1b-translate-letters",
  "transform",
  "Di en polaco (mujer): Le escribía cartas a mi hermana cada semana.",
  "Pisywać.",
  [
    "Pisywałam listy do siostry co tydzień.",
    "Co tydzień pisywałam listy do siostry.",
    "Pisywałam do siostry listy co tydzień.",
  ],
);
// SONAR
b.mc("pl-es-c1-u1b-sound-stress", "sound", "¿Dónde va el acento culto en jadaliśmy?", "-liśmy.", [
  "ja-DA-li-śmy",
  "ja-da-LI-śmy",
  "JA-da-li-śmy",
]);
b.mc("pl-es-c1-u1b-sound-chadzac", "sound", "¿Cómo suena chadzać?", "Ch = j española.", [
  "[JA-dsach]",
  "[CHA-dsach]",
  "[ja-DSACH]",
]);
b.tf(
  "pl-es-c1-u1b-sound-colloquial",
  "sound",
  "En la conversación muchos polacos dicen jada-LI-śmy, con el acento en la penúltima.",
  "Norma culta y uso real.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u1b-culture-origin",
  "culture",
  "Texto: ¿cuándo apareció el primer bar de leche?",
  "XIX wiek.",
  [
    "A finales del siglo XIX, en Varsovia.",
    "Después de la Segunda Guerra Mundial.",
    "En 1989, con el fin del comunismo.",
  ],
);
b.mc(
  "pl-es-c1-u1b-culture-prl",
  "culture",
  "Texto: ¿por qué eran tan baratos en la época del PRL?",
  "Państwo…",
  [
    "Porque el Estado los subvencionaba.",
    "Porque solo servían sopa.",
    "Porque los cocineros eran voluntarios.",
  ],
);
b.tf(
  "pl-es-c1-u1b-culture-today",
  "culture",
  "Texto: después de 1989 cerraron todos los bares de leche.",
  "Nie zniknęły.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c1-u1b-write-youth",
  "express",
  "Escribe en polaco cómo eran los domingos de tu infancia o de la juventud de tus abuelos. Usa al menos cinco frecuentativos distintos y un hecho único con perfectivo.",
  "Comprueba: frecuentativos en pasado (bywaliśmy, jadaliśmy, grywał, widywaliśmy, sypialiśmy…), un hecho único con perfectivo (pewnego dnia…), una expresión con bywać.",
  "W dzieciństwie niedziele spędzałem u dziadków na wsi. Rano dziadek grywał na akordeonie, a babcia gotowała rosół. Jadaliśmy zawsze o drugiej, przy dużym stole w ogrodzie. Po obiedzie bywali u nas sąsiedzi, a dorośli grywali w karty. Kuzynów widywałem tylko w wakacje, więc niedziele były dla mnie świętem. Pewnego dnia dziadek dał mi swój stary akordeon. Do dziś na nim grywam, choć, jak to bywa, coraz rzadziej.",
  ["pięć frecuentativos", "hecho único perfectivo", "expresión con bywać"],
  55,
  140,
  9,
);
b.write(
  "pl-es-c1-u1b-write-interview",
  "express",
  "Escribe cinco preguntas en polaco para entrevistar a una persona mayor sobre su juventud, tratándola de pan / pani y usando frecuentativos.",
  "Comprueba: pan / pani + 3.ª persona, frecuentativos en pasado (bywał pan…, jadała pani…), preguntas variadas.",
  "Gdzie pani bywała w wolnym czasie? Czy chadzała pani na fajfy? Co pani jadała na obiad w tygodniu? Czy pisywała pani listy, a jeśli tak, to do kogo? Jak często widywała pani rodzinę, kiedy mieszkała pani w mieście?",
  ["pięć pytań", "pan / pani", "frecuentativos"],
  30,
  80,
  9,
);
planImages([
  {
    asset: "c1-u1-pierogi-pl.webp",
    prompt:
      "A cosy old-fashioned Warsaw kitchen in late autumn: a smiling Polish grandmother in her eighties with a flowery apron shapes pierogi on a floured wooden table, telling a story with one raised hand, while her blonde granddaughter and a young dark-haired Spanish woman listen and fold dumplings, an old black-and-white photo of a dance hall leaning against a jar, warm lamplight, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 1B", b.save(), "unit 1 total", renumber(1, PL));
