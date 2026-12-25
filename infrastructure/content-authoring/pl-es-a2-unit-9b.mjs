// Polish for Spanish speakers — A2 unit 9B (Jaka będzie przyszłość?: predictions, certainty) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-9b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u9-san-juan.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(9, "pl-es-a2-unit-9-future", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u9b-listen-paper",
  "perceive",
  "Diálogo: ¿qué hay que escribir en el papel?",
  "Jakie będzie twoje życie za dziesięć lat.",
  ["Cómo será tu vida dentro de diez años.", "Qué hiciste este año.", "A quién quieres más."],
);
b.mc(
  "pl-es-a2-u9b-listen-tomek",
  "perceive",
  "Diálogo: ¿qué se predice Tomek?",
  "Za dziesięć lat będę miał własną firmę.",
  ["Su propia empresa.", "Un trabajo en Cracovia.", "Una casa junto al mar."],
);
b.tf(
  "pl-es-a2-u9b-listen-sure",
  "perceive",
  "Diálogo: Tomek no está seguro de su predicción.",
  "Ja wiem na sto procent… Na pewno.",
  false,
);
b.mc(
  "pl-es-a2-u9b-listen-paella",
  "perceive",
  "Diálogo: ¿qué hará Javier en la empresa de Tomek?",
  "Zatrudnię ciebie: będziesz robił najlepszą paellę w Warszawie.",
  ["La mejor paella de Varsovia.", "Las cuentas.", "Clases de español."],
);
b.mc(
  "pl-es-a2-u9b-listen-kasia",
  "perceive",
  "Diálogo: ¿dónde vivirá probablemente Kasia?",
  "Pewnie w Hiszpanii… a może w Londynie.",
  ["En España.", "En Cracovia.", "En Varsovia."],
);
b.mc(
  "pl-es-a2-u9b-listen-javier",
  "perceive",
  "Diálogo: ¿qué NO ha escrito Javier en su papel?",
  "Że będę mówił po polsku bez akcentu, że znajdę dobrą pracę i że wezmę ślub.",
  ["Que volverá a Madrid.", "Que hablará polaco sin acento.", "Que se casará."],
);
b.tf(
  "pl-es-a2-u9b-listen-know",
  "perceive",
  "Diálogo: Javier ya sabe si vivirá en Polonia o en España.",
  "Może tu, może tam. Tego jeszcze nie wiem.",
  false,
);
b.mc(
  "pl-es-a2-u9b-listen-flower",
  "perceive",
  "Diálogo: ¿qué van a buscar después de medianoche?",
  "A potem idziemy szukać kwiatu paproci.",
  ["La flor del helecho.", "Una corona de flores.", "Leña para la hoguera."],
);
// CONECTAR
b.match(
  "pl-es-a2-u9b-match-life",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario sobre el futuro.",
  [
    ["wziąć ślub", "casarse"],
    ["przejść na emeryturę", "jubilarse"],
    ["założyć firmę", "montar una empresa"],
    ["mieszkać za granicą", "vivir en el extranjero"],
    ["spełnić się", "cumplirse"],
  ],
);
b.match(
  "pl-es-a2-u9b-match-certainty",
  "connect",
  "Une cada expresión con su equivalente en español.",
  "De más seguro a menos seguro.",
  [
    ["na pewno", "seguro que"],
    ["myślę, że", "creo que"],
    ["chyba", "me parece que"],
    ["może", "quizás"],
  ],
);
b.mc(
  "pl-es-a2-u9b-mc-least-sure",
  "connect",
  "¿Qué frase expresa MENOS seguridad?",
  "Na pewno > myślę, że > chyba > może.",
  ["Może przyjadę.", "Na pewno przyjadę.", "Myślę, że przyjadę."],
);
b.mc(
  "pl-es-a2-u9b-mc-future-word",
  "connect",
  "¿De qué verbo viene przyszłość?",
  "Lo que viene: przyjść (przyszły).",
  ["De przyjść, venir.", "De pisać, escribir.", "De szukać, buscar."],
);
b.ta(
  "pl-es-a2-u9b-ta-word-bonfire",
  "connect",
  "Escribe en polaco: la hoguera.",
  "De ogień (fuego).",
  ["ognisko"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u9b-gap-irregular",
  "structure",
  "Completa con el futuro perfectivo (ja).",
  "Przyjechać → przyjadę; znaleźć → znajdę; wziąć → wezmę.",
  "Na pewno ___ (przyjechać) do Madrytu. Myślę, że ___ (znaleźć) dobrą pracę. Za pięć lat ___ (wziąć) ślub.",
  [["przyjadę"], ["znajdę"], ["wezmę"]],
);
b.mc(
  "pl-es-a2-u9b-mc-przyjsc",
  "structure",
  "«¿Vendrás mañana a la fiesta?» (a pie) ¿Qué eliges?",
  "Przyjść (a pie) → przyjdziesz.",
  [
    "Przyjdziesz jutro na imprezę?",
    "Przyjedziesz jutro na imprezę pieszo?",
    "Przyjść jutro na imprezę?",
  ],
);
b.mc(
  "pl-es-a2-u9b-mc-wziac",
  "structure",
  "«Cogeremos un taxi.» ¿Qué eliges?",
  "Wziąć: wezmę, weźmiesz, weźmie, weźmiemy.",
  ["Weźmiemy taksówkę.", "Wziąćmy taksówkę.", "Wezmę taksówkę my."],
);
b.gap(
  "pl-es-a2-u9b-gap-musiec",
  "structure",
  "Completa con będzie + móc / musieć (habla de una mujer).",
  "Móc y musieć no tienen perfectivo: będzie mogła, będzie musiała.",
  "Kasia ___ ___ (musieć) nauczyć się hiszpańskiego. Za rok ___ ___ (móc) rozmawiać z Javierem.",
  [["będzie"], ["musiała"], ["będzie"], ["mogła"]],
);
b.mc(
  "pl-es-a2-u9b-mc-kiedy",
  "structure",
  "«Cuando tenga cuarenta años, viviré junto al mar.» ¿Qué eliges? (habla un hombre)",
  "Kiedy referido al futuro → futuro.",
  [
    "Kiedy będę miał czterdzieści lat, będę mieszkał nad morzem.",
    "Kiedy mam czterdzieści lat, będę mieszkał nad morzem.",
    "Kiedy miałem czterdzieści lat, będę mieszkał nad morzem.",
  ],
);
b.mc(
  "pl-es-a2-u9b-mc-nadzieja",
  "structure",
  "«Espero encontrar un buen trabajo.» ¿Qué eliges?",
  "Mam nadzieję, że + futuro.",
  [
    "Mam nadzieję, że znajdę dobrą pracę.",
    "Mam nadzieję, że znajdowałem dobrą pracę.",
    "Mam nadzieja znajdę dobrą pracę.",
  ],
);
b.mc(
  "pl-es-a2-u9b-mc-chyba",
  "structure",
  "Supones que no lo encontraréis, aunque no estás del todo seguro. ¿Qué dices?",
  "Suposición bastante probable → chyba.",
  ["Chyba go nie znajdziemy.", "Na pewno go znajdziemy.", "Może go znaleźliśmy."],
);
b.gap(
  "pl-es-a2-u9b-gap-certainty",
  "structure",
  "Completa con na pewno, chyba o może.",
  "Seguro → na pewno; supones → chyba; no lo sabes → może.",
  "Jutro ___ wzejdzie słońce. Nie jestem pewien, ale ___ przyjdę. Nie wiem, ___ tak, ___ nie.",
  [["na pewno"], ["chyba"], ["może"], ["może"]],
);
b.order(
  "pl-es-a2-u9b-order-sure",
  "structure",
  "Ordena: Seguro que vendré a Madrid.",
  "Na pewno + przyjadę + do Madrytu.",
  ["Na pewno", "przyjadę", "do Madrytu."],
);
b.order(
  "pl-es-a2-u9b-order-hope",
  "structure",
  "Ordena: Espero que todo se cumpla.",
  "Mam nadzieję, że + wszystko się spełni.",
  ["Mam nadzieję,", "że wszystko", "się", "spełni."],
);
// SONAR
b.mc("pl-es-a2-u9b-sound-przy", "sound", "¿Cómo suena aproximadamente przyjadę?", "p + rz → pš.", [
  "[pšyjade]",
  "[pżyjade]",
  "[prijade]",
]);
b.tf(
  "pl-es-a2-u9b-sound-rzeka",
  "sound",
  "En rzeka, la rz del principio suena como sz.",
  "No: al principio de palabra suena ż: [żeka].",
  false,
);
b.mc(
  "pl-es-a2-u9b-sound-trzy",
  "sound",
  "¿En qué palabra rz suena como sz?",
  "Detrás de t (sorda): [tšy].",
  ["trzy", "rzeka", "morze"],
);
// CULTURA
b.mc(
  "pl-es-a2-u9b-culture-night",
  "culture",
  "Cultura: ¿qué otro nombre tiene la noc świętojańska?",
  "Una fiesta anterior al cristianismo: noc Kupały.",
  ["Noc Kupały.", "Andrzejki.", "Majówka."],
);
b.mc(
  "pl-es-a2-u9b-culture-wianki",
  "culture",
  "Cultura: ¿qué hacían las chicas con los wianki?",
  "Si un chico recogía la corona del agua, era señal de boda.",
  ["Los dejaban flotar en el río.", "Los quemaban en la hoguera.", "Los colgaban en la puerta."],
);
b.tf(
  "pl-es-a2-u9b-culture-andrzejki",
  "culture",
  "Cultura: en las andrzejki se adivina el futuro con cera caliente y agua fría.",
  "Sí: la cera pasa por el ojo de una llave y se interpreta su sombra.",
  true,
);
b.mc(
  "pl-es-a2-u9b-reading-bike",
  "culture",
  "Lectura: ¿cómo se moverá Kasia por la ciudad?",
  "Będziesz wszędzie jeździć rowerem, jak teraz.",
  ["En bici.", "En coche.", "En metro."],
);
b.tf(
  "pl-es-a2-u9b-reading-worth",
  "culture",
  "Lectura: Kasia cree que, aunque a veces será difícil, valdrá la pena.",
  "Będzie czasem trudno, wiem, ale będzie warto.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u9b-translate-sure",
  "transform",
  "Escribe en polaco: Seguro que encontrarás un buen trabajo.",
  "Na pewno + znajdziesz (perfectivo).",
  ["Na pewno znajdziesz dobrą pracę.", "Na pewno znajdziesz dobrą robotę."],
);
b.ta(
  "pl-es-a2-u9b-translate-think",
  "transform",
  "Escribe en polaco: Creo que viviré en el extranjero.",
  "Myślę, że + futuro imperfectivo.",
  [
    "Myślę, że będę mieszkać za granicą.",
    "Myślę, że będę mieszkał za granicą.",
    "Myślę, że będę mieszkała za granicą.",
  ],
);
b.ta(
  "pl-es-a2-u9b-translate-when",
  "transform",
  "Escribe en polaco: Cuando vengas a Madrid, te enseñaré la ciudad.",
  "Kiedy + futuro perfectivo (przyjedziesz), pokażę.",
  [
    "Kiedy przyjedziesz do Madrytu, pokażę ci miasto.",
    "Jak przyjedziesz do Madrytu, pokażę ci miasto.",
  ],
);
b.ta(
  "pl-es-a2-u9b-translate-hope",
  "transform",
  "Escribe en polaco: Espero que te cases.",
  "Mam nadzieję, że + weźmiesz ślub.",
  ["Mam nadzieję, że weźmiesz ślub."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u9b-write-letter",
  "express",
  "Escribe una carta breve a ti mismo dentro de diez años: dónde vivirás, qué harás, qué seguro que no pasará y qué esperas.",
  "Za dziesięć lat…, na pewno…, myślę, że…, może…, chyba nie…, mam nadzieję, że…",
  "Drogi Pablo z przyszłości! Za dziesięć lat będziesz mieszkał w Krakowie, tak myślę. Na pewno będziesz dobrze mówił po polsku. Może będziesz miał psa i dom z ogrodem. Chyba nie będziesz pracował w biurze. Mam nadzieję, że założysz własną firmę. Będzie czasem trudno, ale będzie warto.",
  ["futuro", "grados de seguridad", "kiedy / mam nadzieję, że + futuro"],
  35,
  110,
  8,
);
console.log("9B", b.save(), "unit 9 total", renumber(9, PL));
