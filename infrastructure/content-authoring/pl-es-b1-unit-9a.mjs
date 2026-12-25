// Polish for Spanish speakers — B1 unit 9A (Mieszkanie, które…: który in all cases, szukać + genitive, flat adverts) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-9a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u9-flat.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(9, "pl-es-b1-unit-9-flat", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u9a-listen-wants",
  "perceive",
  "Diálogo: ¿qué piso busca Lucía?",
  "Szukam mieszkania, które ma balkon, jest blisko tramwaju i kosztuje najwyżej trzy tysiące.",
  [
    "Con balcón, cerca del tranvía, hasta 3000 zł.",
    "Con jardín, en el centro, hasta 2000 zł.",
    "Con garaje y ascensor, sin límite de precio.",
  ],
);
b.mc(
  "pl-es-b1-u9a-listen-przytulna",
  "perceive",
  "Diálogo: según Kasia, ¿qué significa przytulna en el anuncio?",
  "Przytulna znaczy, że ma dwadzieścia metrów.",
  ["Que el piso es muy pequeño.", "Que tiene calefacción.", "Que el dueño es simpático."],
);
b.tf(
  "pl-es-b1-u9a-listen-potential",
  "perceive",
  "Diálogo: el piso «z potencjałem» tiene una cocina nueva.",
  "Czyli do remontu. Nie ma kuchni.",
  false,
);
b.mc(
  "pl-es-b1-u9a-listen-work",
  "perceive",
  "Diálogo: ¿para qué quiere Lucía una segunda habitación?",
  "Pokój, w którym mogłabym pracować.",
  ["Para trabajar.", "Para un gato.", "Para subalquilarla."],
);
b.mc(
  "pl-es-b1-u9a-listen-balcony",
  "perceive",
  "Diálogo: el último piso no tiene balcón. ¿Qué tiene a cambio?",
  "Ma sąsiadkę, która ma duży balkon i zaprasza cię na kolację.",
  ["Una vecina con balcón que invita a cenar.", "Una terraza en el tejado.", "Un jardín."],
);
b.mc(
  "pl-es-b1-u9a-listen-neighbour",
  "perceive",
  "Diálogo: ¿quién es esa vecina?",
  "Mnie. Mieszkam dokładnie naprzeciwko.",
  ["La propia Kasia.", "La dueña del piso.", "La abuela de Lucía."],
);
// CONECTAR
b.match("pl-es-b1-u9a-match-flat", "connect", "Une cada palabra con su traducción.", "El piso.", [
  ["kawalerka", "estudio"],
  ["kaucja", "fianza"],
  ["umeblowane", "amueblado"],
  ["bez prowizji", "sin comisión"],
]);
b.match(
  "pl-es-b1-u9a-match-euphemisms",
  "connect",
  "Une la palabra del anuncio con lo que suele significar.",
  "Eufemismos de los anuncios.",
  [
    ["przytulne", "muy pequeño"],
    ["z potencjałem", "a reformar"],
    ["w spokojnej okolicy", "lejos de todo"],
    ["blisko centrum", "a media hora del centro"],
  ],
);
b.mc(
  "pl-es-b1-u9a-dwupokojowe",
  "connect",
  "Mieszkanie dwupokojowe: ¿qué tiene?",
  "En Polonia se cuenta también el salón.",
  ["Salón y un dormitorio.", "Dos dormitorios y salón.", "Dos baños."],
);
b.mc(
  "pl-es-b1-u9a-kamienica",
  "connect",
  "¿Qué es una kamienica?",
  "Techos altos, de antes de la guerra.",
  ["Un edificio de pisos antiguo.", "Un chalé de piedra.", "Un bloque de pisos de los años 70."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u9a-gap-nominative",
  "structure",
  "Completa con który / która / które (nominativo).",
  "Género del sustantivo.",
  "Pokój, ___ jest jasny. Kuchnia, ___ jest duża. Mieszkanie, ___ ma balkon.",
  [["który"], ["która"], ["które"]],
);
b.gap(
  "pl-es-b1-u9a-gap-cases",
  "structure",
  "Completa con la forma de który: w + locativo (dom), z + instrumental (dziewczyna), szukać + genitivo (mieszkanie).",
  "Caso según la función en la frase relativa.",
  "Dom, w ___ mieszkam. Dziewczyna, z ___ mieszkam. Mieszkanie, ___ szukam.",
  [["którym"], ["którą"], ["którego"]],
);
b.mc(
  "pl-es-b1-u9a-gender",
  "structure",
  "«Un piso que tiene balcón.» ¿Qué eliges?",
  "Mieszkanie es neutro.",
  ["Mieszkanie, które ma balkon.", "Mieszkanie, który ma balkon.", "Mieszkanie, która ma balkon."],
);
b.mc(
  "pl-es-b1-u9a-z-ktora",
  "structure",
  "«La chica con la que vivo.» ¿Qué eliges?",
  "Z + instrumental femenino; sin repetir z nią.",
  [
    "Dziewczyna, z którą mieszkam.",
    "Dziewczyna, która mieszkam z nią.",
    "Dziewczyna, z która mieszkam.",
  ],
);
b.mc(
  "pl-es-b1-u9a-accusative",
  "structure",
  "«El vecino que conoces.» (sąsiad, masculino de persona) ¿Qué eliges?",
  "Znać + acusativo; masculino animado: którego.",
  ["Sąsiad, którego znasz.", "Sąsiad, który znasz.", "Sąsiad, którym znasz."],
);
b.match(
  "pl-es-b1-u9a-match-cases",
  "structure",
  "Une cada principio con su final.",
  "Mira el verbo o la preposición de la frase relativa.",
  [
    ["Balkon, na", "którym pijemy kawę."],
    ["Kamienica, o", "której marzę."],
    ["Biurko, przy", "którym pracuję."],
    ["Sąsiedzi,", "którzy mieszkają obok."],
  ],
);
b.gap(
  "pl-es-b1-u9a-gap-szukac",
  "structure",
  "Completa en genitivo: Szukam ___ (mieszkanie), ___ (pokój) i ___ (współlokatorka).",
  "Szukać + genitivo.",
  "Szukam ___, ___ i ___.",
  [["mieszkania"], ["pokoju"], ["współlokatorki"]],
);
b.mc(
  "pl-es-b1-u9a-szukam",
  "structure",
  "«Busco un piso que tenga balcón.» ¿Qué eliges?",
  "Szukać + genitivo; który concuerda con mieszkanie.",
  [
    "Szukam mieszkania, które ma balkon.",
    "Szukam mieszkanie, które ma balkon.",
    "Szukam mieszkania, który ma balkon.",
  ],
);
b.tf(
  "pl-es-b1-u9a-no-subjunctive",
  "structure",
  "Para «busco un piso que tenga balcón», el polaco necesita obligatoriamente un modo especial, como el subjuntivo español.",
  "Basta el presente: które ma; el condicional (miałoby) es opcional.",
  false,
);
b.tf(
  "pl-es-b1-u9a-comma",
  "structure",
  "En polaco siempre va una coma antes de który.",
  "Mieszkanie, które…",
  true,
);
b.order(
  "pl-es-b1-u9a-order-room",
  "structure",
  "Ordena: Quiero una habitación en la que pueda trabajar.",
  "W którym + condicional.",
  ["Chcę pokój,", "w którym", "mogłabym", "pracować."],
);
b.order(
  "pl-es-b1-u9a-order-neighbours",
  "structure",
  "Ordena: Los vecinos que viven al lado son muy simpáticos.",
  "Którzy: grupo de hombres o mixto.",
  ["Sąsiedzi,", "którzy mieszkają obok,", "są", "bardzo mili."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u9a-join-nom",
  "transform",
  "Une con który: Mam mieszkanie. Mieszkanie ma duży balkon.",
  "Mieszkanie, które…",
  ["Mam mieszkanie, które ma duży balkon."],
);
b.ta(
  "pl-es-b1-u9a-join-loc",
  "transform",
  "Une con który: To jest kawiarnia. Poznałam Bartka w tej kawiarni.",
  "W której…",
  ["To jest kawiarnia, w której poznałam Bartka."],
);
b.ta(
  "pl-es-b1-u9a-join-instr",
  "transform",
  "Une con który: To jest Tomek. Pracuję z Tomkiem.",
  "Z którym…",
  ["To jest Tomek, z którym pracuję."],
);
b.ta(
  "pl-es-b1-u9a-join-gen",
  "transform",
  "Une con który: To jest pokój. Szukałam tego pokoju od miesiąca.",
  "Szukać + genitivo → którego.",
  ["To jest pokój, którego szukałam od miesiąca."],
);
b.ta(
  "pl-es-b1-u9a-translate-furnished",
  "transform",
  "Pregunta en polaco: ¿El piso está amueblado?",
  "Czy mieszkanie jest…?",
  ["Czy mieszkanie jest umeblowane?"],
);
b.ta(
  "pl-es-b1-u9a-translate-deposit",
  "transform",
  "Pregunta en polaco: ¿De cuánto es la fianza?",
  "Ile wynosi…?",
  ["Ile wynosi kaucja?"],
);
// SONAR
b.mc("pl-es-b1-u9a-sound-o", "sound", "¿Cómo suena la ó de który?", "Ó = u.", [
  "[u]",
  "[o]",
  "[ue]",
]);
b.mc(
  "pl-es-b1-u9a-sound-ktorego",
  "sound",
  "¿Dónde cae el acento en którego?",
  "Penúltima sílaba.",
  ["któ-RE-go", "KTÓ-re-go", "któ-re-GO"],
);
b.tf(
  "pl-es-b1-u9a-sound-y",
  "sound",
  "La y final de który suena como la i española.",
  "Es la vocal polaca intermedia.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u9a-culture-czynsz",
  "culture",
  "Además del alquiler, ¿qué se suele pagar aparte en un piso alquilado en Polonia?",
  "Czynsz administracyjny + media.",
  ["La comunidad y los suministros.", "Un impuesto turístico.", "Nada más."],
);
b.mc(
  "pl-es-b1-u9a-culture-okazjonalny",
  "culture",
  "¿Qué tiene de especial la umowa najmu okazjonalnego?",
  "Declaración ante notario.",
  [
    "El inquilino declara ante notario que dejará el piso si no paga.",
    "Solo dura un fin de semana.",
    "No hay que pagar fianza.",
  ],
);
b.tf(
  "pl-es-b1-u9a-read-room",
  "culture",
  "Texto Szukamy współlokatorki: la habitación libre da a la calle y es ruidosa.",
  "Okna wychodzą na podwórko, więc jest bardzo cichy.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u9a-write-ad",
  "express",
  "Escribe un anuncio: buscas compañero o compañera para tu piso.",
  "Comprueba: który en varios casos, szukam + genitivo, nie szukam osoby, która…",
  "Szukam współlokatora do mieszkania na Podgórzu. Mam dwupokojowe mieszkanie w kamienicy, która stoi blisko Wisły. Wolny pokój jest jasny i ma biurko, przy którym można pracować. Szukam osoby, która pracuje albo studiuje, jest spokojna i umie gotować coś więcej niż makaron. Nie szukam nikogo, kto pali w domu. Czynsz to 1400 złotych razem z opłatami. Jeśli jesteś osobą, której szukam, napisz!",
  ["który en varios casos", "szukam + genitivo", "przy którym / w którym", "nie szukam…"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u9a-write-dream",
  "express",
  "Describe tu piso ideal y compáralo con el piso en el que vives ahora.",
  "Comprueba: mieszkam w mieszkaniu, które…, szukam mieszkania, które miałoby…, w którym / z którego.",
  "Teraz mieszkam w mieszkaniu, które jest w centrum i jest bardzo głośne. Ma duże okna, ale nie ma balkonu. Moje idealne mieszkanie jest inne: to mieszkanie, które jest blisko parku, ma balkon, na którym mogłabym czytać, i nie kosztuje fortuny. Chciałabym też mieć sąsiadów, z którymi można porozmawiać na klatce. Wiem, że nie ma idealnych mieszkań, ale szukanie jest za darmo.",
  ["mieszkanie, które…", "na którym / z którymi", "condicional opcional", "szukanie"],
  50,
  120,
  9,
);
console.log("B1 9A", b.save(), "unit 9 total", renumber(9, PL));
