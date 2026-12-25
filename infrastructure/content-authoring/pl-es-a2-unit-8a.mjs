// Polish for Spanish speakers — A2 unit 8A (Gdzie się lepiej mieszka? comparatives) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-8a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u8-compare.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(8, "pl-es-a2-unit-8-compare", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u8a-listen-offer",
  "perceive",
  "Diálogo: ¿por qué pide Tomek consejo a Kasia?",
  "Zaproponowali mi pracę w Krakowie.",
  ["Le han ofrecido un trabajo en Cracovia.", "Busca piso en Varsovia.", "Quiere irse a España."],
);
b.mc(
  "pl-es-a2-u8a-listen-size",
  "perceive",
  "Diálogo: ¿cuántos habitantes tiene Varsovia según Kasia?",
  "Ma prawie dwa miliony mieszkańców.",
  ["Casi dos millones.", "Unos ochocientos mil.", "Más de tres millones."],
);
b.mc(
  "pl-es-a2-u8a-listen-flats",
  "perceive",
  "Diálogo: ¿cómo son los pisos en Cracovia comparados con Varsovia?",
  "Mieszkania są trochę tańsze niż w Warszawie.",
  ["Un poco más baratos.", "Mucho más caros.", "Iguales."],
);
b.tf(
  "pl-es-a2-u8a-listen-salary",
  "perceive",
  "Diálogo: en Varsovia los sueldos suelen ser más altos.",
  "A pensje? W Warszawie są chyba wyższe. — Zwykle tak.",
  true,
);
b.mc(
  "pl-es-a2-u8a-listen-calm",
  "perceive",
  "Diálogo: ¿qué ventaja tiene Cracovia según Tomek?",
  "Kraków jest spokojniejszy i mniej stresujący. Wszędzie można dojść pieszo.",
  [
    "Es más tranquila y se puede ir andando a todas partes.",
    "Tiene más trabajo.",
    "Es más moderna.",
  ],
);
b.mc(
  "pl-es-a2-u8a-listen-smog",
  "perceive",
  "Diálogo: ¿qué problema tiene Cracovia en invierno?",
  "Zimą w Krakowie bywa smog, chociaż teraz jest dużo lepiej niż kiedyś.",
  ["A veces hay contaminación (smog).", "Hace demasiado calor.", "No hay transporte."],
);
b.tf(
  "pl-es-a2-u8a-listen-people",
  "perceive",
  "Diálogo: según Kasia, en Cracovia la gente es más simpática.",
  "Ludzie są równie mili.",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u8a-match-city",
  "connect",
  "Une cada adjetivo con su contrario.",
  "Parejas de adjetivos para describir una ciudad.",
  [
    ["drogi", "tani"],
    ["spokojny", "głośny"],
    ["bezpieczny", "niebezpieczny"],
    ["czysty", "brudny"],
    ["nowoczesny", "zabytkowy"],
  ],
);
b.match(
  "pl-es-a2-u8a-match-amounts",
  "connect",
  "Une cada expresión con su traducción.",
  "Cantidades en las comparaciones.",
  [
    ["dwa razy więcej", "el doble"],
    ["połowa", "la mitad"],
    ["dużo więcej", "mucho más"],
    ["ponad milion", "más de un millón"],
  ],
);
b.mc(
  "pl-es-a2-u8a-mc-czynsz",
  "connect",
  "¿Qué es el czynsz?",
  "Lo que se paga cada mes por vivir en un piso alquilado.",
  ["El alquiler.", "La hipoteca.", "La factura del gas."],
);
b.mc(
  "pl-es-a2-u8a-mc-urok",
  "connect",
  "¿Qué significa urok en «Kraków ma dużo uroku»?",
  "El encanto de la ciudad.",
  ["Encanto.", "Ruido.", "Tráfico."],
);
b.ta(
  "pl-es-a2-u8a-ta-word-inhabitants",
  "connect",
  "Escribe en polaco: los habitantes.",
  "Mieszkańcy.",
  ["mieszkańcy"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u8a-gap-szy",
  "structure",
  "Completa con el comparativo.",
  "Tani → tańszy; młody → młodszy; piękny → piękniejszy.",
  "Mieszkania w Krakowie są ___ (tanie). Jestem ___ (młody) od brata. Kraków jest ___ (piękny) niż Warszawa.",
  [["tańsze"], ["młodszy"], ["piękniejszy"]],
);
b.gap(
  "pl-es-a2-u8a-gap-irregular",
  "structure",
  "Completa con lepszy, gorszy, większy o mniejszy (en femenino).",
  "Dobry → lepszy; zły → gorszy; duży → większy; mały → mniejszy.",
  "Warszawa jest ___ (duża) niż Kraków, ale pensja jest ___ (dobra), a pogoda ___ (zła).",
  [["większa"], ["lepsza"], ["gorsza"]],
);
b.mc(
  "pl-es-a2-u8a-mc-lepszy",
  "structure",
  "¿Qué frase es correcta?",
  "Dobry → lepszy, sin bardziej.",
  [
    "Ta restauracja jest lepsza.",
    "Ta restauracja jest bardziej dobra.",
    "Ta restauracja jest dobrsza.",
  ],
);
b.mc(
  "pl-es-a2-u8a-mc-bardziej",
  "structure",
  "«Varsovia es más moderna.» ¿Qué eliges?",
  "Adjetivo largo → bardziej + adjetivo.",
  [
    "Warszawa jest bardziej nowoczesna.",
    "Warszawa jest nowoczesniejsza bardziej.",
    "Warszawa jest więcej nowoczesna.",
  ],
);
b.gap(
  "pl-es-a2-u8a-gap-niz-od",
  "structure",
  "Completa: niż + nominativo, od + genitivo.",
  "Niż Kraków; od Krakowa.",
  "Warszawa jest większa niż ___ (Kraków). Warszawa jest większa od ___ (Kraków).",
  [["Kraków"], ["Krakowa"]],
);
b.mc(
  "pl-es-a2-u8a-mc-niz",
  "structure",
  "¿Qué frase es correcta?",
  "Niż + nominativo; od + genitivo.",
  [
    "Warszawa jest większa od Krakowa.",
    "Warszawa jest większa niż Krakowa.",
    "Warszawa jest większa od Kraków.",
  ],
);
b.gap(
  "pl-es-a2-u8a-gap-equal",
  "structure",
  "Completa la igualdad.",
  "Tak samo / równie… jak; tyle samo… co.",
  "Kraków jest tak samo żywy ___ Warszawa. Masz tu ___ ___ przyjaciół co tam.",
  [["jak"], ["tyle"], ["samo"]],
);
b.gap(
  "pl-es-a2-u8a-gap-adverbs",
  "structure",
  "Completa con el adverbio comparativo.",
  "Dobrze → lepiej; dużo → więcej; drogo → drożej.",
  "Tu się ___ (dobrze) mieszka, jest ___ (dużo) parków, ale wszystko jest ___ (drogo).",
  [["lepiej"], ["więcej"], ["drożej"]],
);
b.order(
  "pl-es-a2-u8a-order-compare",
  "structure",
  "Ordena: Cracovia es más tranquila que Varsovia.",
  "Kraków jest + spokojniejszy + niż Warszawa.",
  ["Kraków", "jest spokojniejszy", "niż", "Warszawa."],
);
b.order(
  "pl-es-a2-u8a-order-equal",
  "structure",
  "Ordena: Trabajo tanto como tú.",
  "Pracuję + tyle samo + co ty.",
  ["Pracuję", "tyle samo", "co ty."],
);
// SONAR
b.mc("pl-es-a2-u8a-sound-drogi", "sound", "¿Cuál es el comparativo de drogi?", "G → ż: droższy.", [
  "droższy",
  "drogszy",
  "drogiejszy",
]);
b.mc(
  "pl-es-a2-u8a-sound-wysoki",
  "sound",
  "¿Cuál es el comparativo de wysoki?",
  "Wyższy: k → ż y cae una sílaba.",
  ["wyższy", "wysokszy", "wysokiejszy"],
);
b.tf(
  "pl-es-a2-u8a-sound-tani",
  "sound",
  "El comparativo de tani es tańszy, con ń.",
  "Sí: n → ń delante de -szy.",
  true,
);
// CULTURA
b.mc(
  "pl-es-a2-u8a-culture-second",
  "culture",
  "Cultura: ¿cuál es la segunda ciudad más grande de Polonia?",
  "Cracovia, después de Varsovia.",
  ["Cracovia.", "Gdańsk.", "Poznań."],
);
b.tf(
  "pl-es-a2-u8a-culture-capital",
  "culture",
  "Cultura: Cracovia fue durante siglos la capital real de Polonia.",
  "Sí, hasta que la corte se trasladó a Varsovia a finales del siglo XVI.",
  true,
);
b.mc(
  "pl-es-a2-u8a-culture-coal",
  "culture",
  "Cultura: ¿qué prohibió Cracovia en 2019?",
  "La calefacción con carbón y madera en la ciudad.",
  ["La calefacción con carbón y madera.", "Los coches en el centro.", "Los turistas en el Rynek."],
);
b.mc(
  "pl-es-a2-u8a-reading-choice",
  "culture",
  "Lectura: ¿qué eligió la pareja al final?",
  "W końcu wybraliśmy dom.",
  ["La casa en las afueras.", "El piso en el centro.", "Un piso compartido."],
);
b.tf(
  "pl-es-a2-u8a-reading-friends",
  "culture",
  "Lectura: ahora ven más a sus amigos.",
  "Rzadziej widzimy przyjaciół.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u8a-translate-smaller",
  "transform",
  "Escribe en polaco: Sevilla es más pequeña que Madrid.",
  "Sewilla jest mniejsza niż Madryt.",
  ["Sewilla jest mniejsza niż Madryt.", "Sewilla jest mniejsza od Madrytu."],
);
b.ta(
  "pl-es-a2-u8a-translate-better",
  "transform",
  "Escribe en polaco: Aquí se vive mejor.",
  "Tu się lepiej mieszka.",
  [
    "Tu się lepiej mieszka.",
    "Tutaj lepiej się mieszka.",
    "Tu lepiej się mieszka.",
    "Tutaj się lepiej mieszka.",
  ],
);
b.ta(
  "pl-es-a2-u8a-translate-equal",
  "transform",
  "Escribe en polaco: Mi piso es igual de grande que el tuyo.",
  "Moje mieszkanie jest tak samo duże jak twoje.",
  ["Moje mieszkanie jest tak samo duże jak twoje.", "Moje mieszkanie jest równie duże jak twoje."],
);
b.ta(
  "pl-es-a2-u8a-translate-million",
  "transform",
  "Escribe en polaco: Madrid tiene más de tres millones de habitantes.",
  "Madryt ma ponad trzy miliony mieszkańców.",
  ["Madryt ma ponad trzy miliony mieszkańców.", "Madryt ma więcej niż trzy miliony mieszkańców."],
);
b.ta(
  "pl-es-a2-u8a-translate-older",
  "transform",
  "Escribe en polaco (habla una mujer): Mi hermano es mayor que yo.",
  "Mój brat jest starszy ode mnie.",
  ["Mój brat jest starszy ode mnie.", "Mój brat jest starszy niż ja."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u8a-write-cities",
  "express",
  "Compara tu ciudad española con una ciudad polaca (tamaño, precios, clima, vida cultural) y di dónde preferirías vivir.",
  "Comprueba: -szy / -ejszy / bardziej, niż / od, lepszy / gorszy, tak samo… jak, ponad…, wolałbym / wolałabym mieszkać w…, bo…",
  "Sewilla jest większa niż Poznań, ale Poznań jest tak samo ładny. W Sewilli jest dużo cieplej i zimą pogoda jest lepsza, ale latem jest gorsza, bo jest za gorąco. Mieszkania są trochę droższe w Sewilli. W Poznaniu jest więcej parków. Wolałabym mieszkać w Sewilli, bo lubię słońce.",
  ["al menos cuatro comparaciones", "lepszy / gorszy", "tak samo… jak", "decisión con bo"],
  40,
  120,
  9,
);
b.write(
  "pl-es-a2-u8a-write-advice",
  "express",
  "Un amigo duda entre un piso en el centro y una casa en las afueras. Escríbele un consejo con comparaciones.",
  "Mieszkanie w centrum jest…, dom jest…, ale…, nie jest tak… jak…, dla ciebie lepsze jest…",
  "Mieszkanie w centrum jest mniejsze i droższe, ale jest bliżej twojej pracy. Dom jest dużo większy i ma ogród, ale nie jest tak dobrze skomunikowany jak mieszkanie. Nie masz samochodu, więc dla ciebie lepsze jest mieszkanie w centrum.",
  ["comparaciones", "tak… jak", "consejo"],
  30,
  100,
  8,
);
console.log("8A", b.save(), "unit 8 total", renumber(8, PL));
