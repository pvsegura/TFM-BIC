// Polish for Spanish speakers — A2 unit 4A (Kiedy byłam mała) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-4a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(4, "pl-es-a2-unit-4-childhood", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u4a-listen-where",
  "perceive",
  "Diálogo: ¿dónde vivía Kasia de pequeña?",
  "W Warszawie, w bloku na Ursynowie.",
  ["En un bloque de Ursynów, en Varsovia.", "En un pueblo cerca de Lublin.", "En Cracovia."],
);
b.mc(
  "pl-es-a2-u4a-listen-summer",
  "perceive",
  "Diálogo: ¿adónde iba Kasia todos los veranos?",
  "Co roku latem jeździłam z babcią na wieś pod Lublinem.",
  ["Al pueblo de su abuela, cerca de Lublin.", "Al mar Báltico.", "A la montaña."],
);
b.mc(
  "pl-es-a2-u4a-listen-morning",
  "perceive",
  "Diálogo: ¿qué hacía Kasia por la mañana en el pueblo?",
  "Rano pomagałam babci przy kurach.",
  ["Ayudaba a su abuela con las gallinas.", "Nadaba en el lago.", "Veía la televisión."],
);
b.tf(
  "pl-es-a2-u4a-listen-pierogi",
  "perceive",
  "Diálogo: la abuela hacía pierogi los domingos.",
  "A w niedziele babcia zawsze robiła pierogi.",
  true,
);
b.tf(
  "pl-es-a2-u4a-listen-internet",
  "perceive",
  "Diálogo: en casa de la abuela había internet.",
  "Był telewizor, ale miał tylko dwa kanały. I nie było internetu!",
  false,
);
b.mc(
  "pl-es-a2-u4a-listen-evening",
  "perceive",
  "Diálogo: ¿qué hacía Javier por la noche en el pueblo de Alicante?",
  "Bawiliśmy się na ulicy do północy.",
  ["Jugaba en la calle hasta medianoche.", "Dormía la siesta.", "Veía dibujos animados."],
);
b.mc(
  "pl-es-a2-u4a-listen-javier",
  "perceive",
  "Diálogo: ¿cómo era Javier de niño?",
  "Byłem bardzo psotny i jednocześnie trochę nieśmiały. Miałem kręcone włosy i nosiłem okulary.",
  [
    "Travieso y algo tímido, con el pelo rizado y gafas.",
    "Tranquilo y hablador.",
    "Desobediente y con el pelo liso.",
  ],
);
// CONECTAR
b.match(
  "pl-es-a2-u4a-match-childhood",
  "connect",
  "Une cada expresión con su traducción.",
  "Podwórko = el patio; bajki = los dibujos animados.",
  [
    ["dzieciństwo", "la infancia"],
    ["podwórko", "el patio"],
    ["bawić się w chowanego", "jugar al escondite"],
    ["bajki", "los dibujos animados"],
    ["kolonie", "el campamento de verano"],
  ],
);
b.match(
  "pl-es-a2-u4a-match-character",
  "connect",
  "Une cada adjetivo con su traducción.",
  "Describir a un niño.",
  [
    ["psotny", "travieso"],
    ["nieśmiały", "tímido"],
    ["gadatliwy", "hablador"],
    ["grzeczny", "obediente, bueno"],
  ],
);
b.mc(
  "pl-es-a2-u4a-mc-glasses",
  "connect",
  "¿Cómo se dice «llevaba gafas» (hombre)?",
  "Las gafas y la ropa se llevan con nosić: nosiłem okulary.",
  ["Nosiłem okulary.", "Miałem okulary na sobie zawsze.", "Niosłem okulary."],
);
b.mc(
  "pl-es-a2-u4a-mc-grzeczny",
  "connect",
  "¿Qué significa «Bądź grzeczny!»?",
  "Lo que se dice a un niño: ¡pórtate bien!",
  ["¡Pórtate bien!", "¡Sé rápido!", "¡Ten cuidado!"],
);
b.ta(
  "pl-es-a2-u4a-ta-word-curly",
  "connect",
  "Escribe en polaco: tener el pelo rizado.",
  "Mieć kręcone włosy.",
  ["mieć kręcone włosy"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-a2-u4a-mc-habit",
  "structure",
  "«Todos los veranos iba al pueblo» (mujer). ¿Qué eliges?",
  "Costumbre → imperfectivo; movimiento habitual en vehículo → jeździć.",
  [
    "Co roku latem jeździłam na wieś.",
    "Co roku latem pojechałam na wieś.",
    "Co roku latem jechałam na wieś.",
  ],
);
b.gap(
  "pl-es-a2-u4a-gap-habits",
  "structure",
  "Completa con el pasado imperfectivo (habla una mujer).",
  "Costumbres: pomagałam, pływałam, robiła.",
  "Rano ___ (pomagać) babci, po południu ___ (pływać) w jeziorze, a babcia zawsze ___ (robić) pierogi.",
  [["pomagałam"], ["pływałam"], ["robiła"]],
);
b.gap(
  "pl-es-a2-u4a-gap-when",
  "structure",
  "Completa «cuando era pequeño / pequeña».",
  "Hombre: byłem mały; mujer: byłam mała.",
  "Javier: Kiedy ___ ___, mieszkałem w Madrycie. Kasia: Kiedy ___ ___, mieszkałam w bloku.",
  [["byłem"], ["mały"], ["byłam"], ["mała"]],
);
b.gap(
  "pl-es-a2-u4a-gap-bylo",
  "structure",
  "Completa con był, była, było o były.",
  "Concuerda con lo que había: telewizor (m), szkoła (f), jezioro (n), gry (pl).",
  "We wsi ___ jeden telewizor, ___ mała szkoła, ___ duże jezioro i ___ fajne gry na podwórku.",
  [["był"], ["była"], ["było"], ["były"]],
);
b.mc(
  "pl-es-a2-u4a-mc-nie-bylo",
  "structure",
  "«No había teléfonos móviles.» ¿Qué frase es correcta?",
  "Negación → nie było + genitivo plural.",
  ["Nie było komórek.", "Nie były komórki.", "Nie był komórek."],
);
b.mc(
  "pl-es-a2-u4a-mc-describe",
  "structure",
  "«De pequeña era muy habladora.» ¿Qué eliges?",
  "Descripción en pasado: byłam (mujer).",
  [
    "Jako dziecko byłam bardzo gadatliwa.",
    "Jako dziecko byłem bardzo gadatliwa.",
    "Jako dziecko jestem bardzo gadatliwa.",
  ],
);
b.mc(
  "pl-es-a2-u4a-mc-chodzic",
  "structure",
  "«Los domingos íbamos a casa de la abuela» (a pie, grupo con hombres). ¿Qué eliges?",
  "Costumbre a pie → chodzić: chodziliśmy.",
  [
    "W niedziele chodziliśmy do babci.",
    "W niedziele szliśmy do babci.",
    "W niedziele poszliśmy do babci.",
  ],
);
b.order(
  "pl-es-a2-u4a-order-usually",
  "structure",
  "Ordena: Solíamos comer a las dos.",
  "Zwykle + jedliśmy obiad + o drugiej.",
  ["Zwykle", "jedliśmy", "obiad", "o drugiej."],
);
b.order(
  "pl-es-a2-u4a-order-child",
  "structure",
  "Ordena: De niño tenía un perro.",
  "Jako dziecko + miałem + psa (acusativo animado = genitivo).",
  ["Jako dziecko", "miałem", "psa."],
);
// SONAR
b.mc("pl-es-a2-u4a-sound-dz", "sound", "¿Qué sonido tiene dzwon?", "Dz: como ts pero sonoro.", [
  "dz (ts sonora)",
  "dź (suave)",
  "dż (como la j inglesa)",
]);
b.mc(
  "pl-es-a2-u4a-sound-dzi",
  "sound",
  "¿Qué sonido tiene dziecko?",
  "Dzi delante de vocal = dź, la versión sonora de ć.",
  ["dź (suave)", "dz (ts sonora)", "dż (dura)"],
);
b.tf(
  "pl-es-a2-u4a-sound-dzem",
  "sound",
  "Dżem suena con un sonido parecido a la j inglesa de «jam».",
  "Sí: dż es duro, como en dżem, dżungla.",
  true,
);
// CULTURA
b.mc(
  "pl-es-a2-u4a-culture-school",
  "culture",
  "Cultura: ¿cuándo empieza el curso escolar en Polonia?",
  "Siempre el 1 de septiembre.",
  ["El 1 de septiembre.", "A mediados de septiembre.", "El 1 de octubre."],
);
b.mc(
  "pl-es-a2-u4a-culture-trzepak",
  "culture",
  "Cultura: ¿qué era el trzepak?",
  "Una barra metálica para sacudir alfombras, centro de los juegos en los patios.",
  [
    "Una barra para sacudir alfombras donde jugaban los niños.",
    "Un juego de cartas.",
    "Un tipo de bicicleta.",
  ],
);
b.tf(
  "pl-es-a2-u4a-culture-torun",
  "culture",
  "Cultura: Toruń es famosa por sus pierniki.",
  "Sí, desde la Edad Media; incluso tiene un museo del piernik.",
  true,
);
b.mc(
  "pl-es-a2-u4a-reading-dobranocka",
  "culture",
  "Lectura: ¿qué era la Dobranocka?",
  "Krótka bajka dla dzieci o dziewiętnastej.",
  ["Unos dibujos animados cortos a las siete.", "Una canción de cuna.", "Un juego del patio."],
);
b.tf(
  "pl-es-a2-u4a-reading-parking",
  "culture",
  "Lectura: el patio de la infancia del autor ahora es un parking.",
  "Teraz na naszym podwórku jest parking.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u4a-translate-lived",
  "transform",
  "Escribe en polaco (habla una mujer): Cuando era pequeña, vivía en Sevilla.",
  "Kiedy byłam mała, mieszkałam w Sewilli.",
  ["Kiedy byłam mała, mieszkałam w Sewilli.", "Jako dziecko mieszkałam w Sewilli."],
);
b.ta(
  "pl-es-a2-u4a-translate-summers",
  "transform",
  "Escribe en polaco (grupo con hombres): Todos los veranos íbamos al mar.",
  "Co roku latem jeździliśmy nad morze.",
  ["Co roku latem jeździliśmy nad morze.", "Każdego lata jeździliśmy nad morze."],
);
b.ta(
  "pl-es-a2-u4a-translate-internet",
  "transform",
  "Escribe en polaco: No había internet.",
  "Nie było internetu.",
  ["Nie było internetu."],
);
b.ta(
  "pl-es-a2-u4a-translate-shy",
  "transform",
  "Escribe en polaco (habla un hombre): De niño era muy tímido.",
  "Jako dziecko byłem bardzo nieśmiały.",
  ["Jako dziecko byłem bardzo nieśmiały.", "Kiedy byłem mały, byłem bardzo nieśmiały."],
);
b.ta(
  "pl-es-a2-u4a-translate-grandma",
  "transform",
  "Escribe en polaco: La abuela siempre hacía pierogi.",
  "Babcia zawsze robiła pierogi.",
  ["Babcia zawsze robiła pierogi."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u4a-write-childhood",
  "express",
  "Describe tu infancia: dónde vivías, cómo eras, qué hacías siempre en vacaciones y los domingos y qué no había entonces.",
  "Comprueba: kiedy byłem mały / byłam mała…, mieszkałem / mieszkałam…, byłem / byłam…, zawsze / co roku + imperfectivo, zwykle…, nie było + genitivo.",
  "Kiedy byłam mała, mieszkałam z rodzicami w Walencji. Byłam bardzo gadatliwa i miałam długie, proste włosy. W niedziele zawsze jedliśmy paellę u babci. Co roku latem jeździliśmy do małego miasteczka w górach i zwykle chodziłam z kuzynami nad rzekę. Nie było komórek, ale nigdy się nie nudziliśmy.",
  ["dónde vivías", "carácter y aspecto", "tres costumbres", "nie było"],
  40,
  120,
  9,
);
b.write(
  "pl-es-a2-u4a-write-person",
  "express",
  "Describe a una persona importante de tu infancia (una abuela, un profesor, un amigo): cómo era, cómo era físicamente y qué hacíais juntos.",
  "Był / była…, miał / miała…, nosił / nosiła…, zawsze…, zwykle…",
  "Mój dziadek Antonio był bardzo spokojny i wesoły. Miał siwe włosy i zawsze nosił kapelusz. W soboty chodziliśmy razem na ryby, a wieczorem opowiadał mi historie z młodości. Bardzo go kochałem.",
  ["descripción", "qué hacíais juntos"],
  30,
  100,
  8,
);
console.log("4A", b.save(), "unit 4 total", renumber(4, PL));

planImages([
  {
    asset: "a2-pl-u4-childhood.webp",
    prompt:
      "children playing in the courtyard of a block of flats in the 1980s: two kids hanging upside down on a metal carpet-beating frame, two girls playing elastics, a grandmother watching from a bench, trees and laundry on balconies, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
