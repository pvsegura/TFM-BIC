// Polish for Spanish speakers — A2 unit 11A (To nie tak! complaints: za, za dużo, za mało, dość) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-11a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u11-complaint.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(11, "pl-es-a2-unit-11-complaints", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u11a-listen-wait",
  "perceive",
  "Diálogo: ¿cuánto tiempo llevan esperando Kasia y Javier?",
  "Czekamy już pół godziny.",
  ["Media hora.", "Diez minutos.", "Una hora y media."],
);
b.mc(
  "pl-es-a2-u11a-listen-reason",
  "perceive",
  "Diálogo: ¿por qué tarda la comida?",
  "Dziś jest za dużo gości.",
  ["Hay demasiados clientes.", "El cocinero está enfermo.", "No queda sopa."],
);
b.mc(
  "pl-es-a2-u11a-listen-pierogi",
  "perceive",
  "Diálogo: ¿qué pierogi había pedido Javier?",
  "Ja zamówiłem pierogi ruskie, nie z mięsem.",
  ["Ruskie.", "De carne.", "De fruta."],
);
b.tf(
  "pl-es-a2-u11a-listen-zurek",
  "perceive",
  "Diálogo: el żurek de Kasia estaba demasiado caliente.",
  "No: żurek jest zimny.",
  false,
);
b.mc(
  "pl-es-a2-u11a-listen-salty",
  "perceive",
  "Diálogo: ¿qué dos problemas tienen los pierogi?",
  "Za słone. I jest ich za mało.",
  ["Están salados y son pocos.", "Están fríos y crudos.", "Están quemados y son caros."],
);
b.mc(
  "pl-es-a2-u11a-listen-bill",
  "perceive",
  "Diálogo: ¿qué error hay en la cuenta?",
  "Policzyli nam trzy herbaty, a piliśmy tylko jedną.",
  ["Tres tés en vez de uno.", "Dos postres de más.", "Falta la sopa."],
);
b.tf(
  "pl-es-a2-u11a-listen-dessert",
  "perceive",
  "Diálogo: el postre lo invita el restaurante.",
  "Deser na koszt firmy.",
  true,
);
// CONECTAR
b.match(
  "pl-es-a2-u11a-match-food",
  "connect",
  "Relaciona los adjetivos con su traducción.",
  "Słony = salado, surowy = crudo.",
  [
    ["słony", "salado"],
    ["surowy", "crudo"],
    ["przypalony", "quemado"],
    ["zimny", "frío"],
    ["brudny", "sucio"],
  ],
);
b.match(
  "pl-es-a2-u11a-match-replies",
  "connect",
  "Relaciona cada queja con la respuesta del camarero.",
  "Cada problema tiene su solución.",
  [
    ["Zamówiłem pierogi ruskie.", "Zaraz wymienię."],
    ["Żurek jest zimny.", "Już niosę gorący."],
    ["Chyba jest błąd w rachunku.", "Ma pani rację, przepraszam."],
    ["Czekamy już pół godziny.", "Zaraz przyniosę."],
  ],
);
b.mc(
  "pl-es-a2-u11a-mc-rachunek",
  "connect",
  "¿De qué lengua viene rachunek (la cuenta)?",
  "De Rechnung, «cálculo».",
  ["Del alemán.", "Del latín.", "Del ruso."],
);
b.mc(
  "pl-es-a2-u11a-mc-ruskie",
  "connect",
  "¿Qué llevan los pierogi ruskie?",
  "Patata, requesón y cebolla; el nombre alude a la Rutenia histórica.",
  ["Patata, requesón y cebolla.", "Carne de ternera rusa.", "Col y setas."],
);
b.ta(
  "pl-es-a2-u11a-ta-bill-error",
  "connect",
  "Escribe en polaco: Creo que hay un error en la cuenta.",
  "Chyba jest błąd w rachunku.",
  ["Chyba jest błąd w rachunku.", "Myślę, że jest błąd w rachunku."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u11a-gap-za",
  "structure",
  "Completa con za + el adjetivo o adverbio.",
  "Za no cambia: za słony, za głośno.",
  "Zupa jest ___ ___ (słona). Tutaj jest ___ ___ (głośno).",
  [["za"], ["słona"], ["za"], ["głośno"]],
);
b.mc(
  "pl-es-a2-u11a-mc-za-adj",
  "structure",
  "«Los pierogi están demasiado salados.» ¿Qué eliges?",
  "Delante de un adjetivo basta za.",
  ["Pierogi są za słone.", "Pierogi są za dużo słone.", "Pierogi są zbyt dużo słone."],
);
b.gap(
  "pl-es-a2-u11a-gap-za-duzo",
  "structure",
  "Completa con el genitivo.",
  "Za dużo / za mało + genitivo: sól → soli, chleb → chleba, goście → gości.",
  "Jest za dużo ___ (sól), za mało ___ (chleb) i za dużo ___ (goście).",
  [["soli"], ["chleba"], ["gości"]],
);
b.mc(
  "pl-es-a2-u11a-mc-za-duzo",
  "structure",
  "«Hay demasiada sal.» ¿Qué eliges?",
  "Za dużo + genitivo.",
  ["Jest za dużo soli.", "Jest za dużo sól.", "Jest za solą."],
);
b.mc(
  "pl-es-a2-u11a-mc-bardzo",
  "structure",
  "El żurek quema tanto que no se puede comer. ¿Qué dices?",
  "Problema, se pasa del límite → za.",
  ["Żurek jest za gorący.", "Żurek jest bardzo gorący, super!", "Żurek jest dość gorący."],
);
b.mc(
  "pl-es-a2-u11a-mc-dosc",
  "structure",
  "¿Qué significa: Żurek jest dość dobry?",
  "Dość + adjetivo = bastante, más bien.",
  ["El żurek está bastante bueno.", "Hay suficiente żurek.", "El żurek está demasiado bueno."],
);
b.gap(
  "pl-es-a2-u11a-gap-past",
  "structure",
  "Completa con el pasado de zamówić (habla un hombre / una mujer / nosotros).",
  "Zamówiłem (él), zamówiłam (ella), zamówiliśmy (nosotros).",
  "Javier: Ja ___ pierogi ruskie. Kasia: A ja ___ żurek. Razem ___ tylko jedną herbatę.",
  [["zamówiłem"], ["zamówiłam"], ["zamówiliśmy"]],
);
b.mc(
  "pl-es-a2-u11a-mc-juz",
  "structure",
  "«Llevamos veinte minutos esperando.» ¿Qué eliges?",
  "Presente + już para lo que dura hasta ahora.",
  [
    "Czekamy już dwadzieścia minut.",
    "Czekaliśmy już dwadzieścia minut temu.",
    "Będziemy czekać dwadzieścia minut.",
  ],
);
b.mc(
  "pl-es-a2-u11a-mc-ich",
  "structure",
  "«Son muy pocos» (los pierogi). ¿Qué eliges?",
  "Za mało + genitivo del pronombre: ich.",
  ["Jest ich za mało.", "Są one za mało.", "Jest oni za mało."],
);
b.gap(
  "pl-es-a2-u11a-gap-enough",
  "structure",
  "Completa con la palabra que significa «suficiente».",
  "Dość + genitivo = suficiente.",
  "Czy jest ___ chleba dla wszystkich? Tak, dwa bochenki wystarczą.",
  [["dość"]],
);
b.order(
  "pl-es-a2-u11a-order-polite",
  "structure",
  "Ordena: Perdone, pero he pedido agua, no vino. (habla un hombre)",
  "Przepraszam, ale + zamówiłem wodę, + nie wino.",
  ["Przepraszam,", "ale zamówiłem", "wodę,", "nie wino."],
);
// SONAR
b.mc(
  "pl-es-a2-u11a-sound-sklep",
  "sound",
  "¿Cómo se pronuncia sklep?",
  "Sin e delante: la s va directa a la k.",
  ["[sklep]", "[esklep]", "[seklep]"],
);
b.tf(
  "pl-es-a2-u11a-sound-tip",
  "sound",
  "Para evitar la e, conviene alargar la s como un silbido: sss-tolik.",
  "Sí: así la s se une directamente con la consonante.",
  true,
);
b.mc(
  "pl-es-a2-u11a-sound-group",
  "sound",
  "¿Qué palabra empieza por s + consonante?",
  "Smaczny: s + m.",
  ["smaczny", "sałatka", "sernik"],
);
// CULTURA
b.mc(
  "pl-es-a2-u11a-culture-tip",
  "culture",
  "Cultura: ¿cuánta propina se suele dejar en un restaurante polaco si el servicio ha sido bueno?",
  "Lo habitual: en torno al diez por ciento.",
  ["Alrededor de un 10 %.", "Es obligatorio un 25 %.", "Nunca se deja nada."],
);
b.mc(
  "pl-es-a2-u11a-culture-change",
  "culture",
  "Cultura: ¿qué dices al camarero si quieres que se quede con el cambio?",
  "Reszty nie trzeba = quédese con el cambio.",
  ["Reszty nie trzeba.", "Proszę o rachunek.", "Na koszt firmy."],
);
b.tf(
  "pl-es-a2-u11a-culture-kranowka",
  "culture",
  "Cultura: en Polonia todos los restaurantes están obligados a servir agua del grifo gratis.",
  "No: cada vez más la sirven, pero no es una obligación.",
  false,
);
b.mc(
  "pl-es-a2-u11a-reading-waiter",
  "culture",
  "Lectura: ¿cuántos camareros trabajaban esa noche?",
  "A kelner był tylko jeden.",
  ["Solo uno.", "Dos.", "Cinco."],
);
b.tf(
  "pl-es-a2-u11a-reading-sernik",
  "culture",
  "Lectura: el sernik (tarta de queso) estaba delicioso.",
  "A sernik — pyszny.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u11a-translate-cold",
  "transform",
  "Escribe en polaco: La sopa está fría.",
  "Zupa jest zimna.",
  ["Zupa jest zimna.", "Zupa jest zimna, przepraszam."],
);
b.ta(
  "pl-es-a2-u11a-translate-people",
  "transform",
  "Escribe en polaco: En el restaurante hay demasiada gente.",
  "W restauracji jest za dużo ludzi.",
  ["W restauracji jest za dużo ludzi.", "Jest za dużo ludzi w restauracji."],
);
b.ta(
  "pl-es-a2-u11a-translate-time",
  "transform",
  "Escribe en polaco: Tengo muy poco tiempo.",
  "Mam za mało czasu.",
  ["Mam za mało czasu.", "Mam bardzo mało czasu."],
);
b.ta(
  "pl-es-a2-u11a-translate-noisy",
  "transform",
  "Escribe en polaco: Aquí hay demasiado ruido.",
  "Tutaj jest za głośno.",
  ["Tutaj jest za głośno.", "Tu jest za głośno.", "Jest tu za głośno."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u11a-write-review",
  "express",
  "Escribe una reseña de un restaurante (tres estrellas): qué estuvo bien, qué no (comida, servicio, cuenta) y si volverás.",
  "Było za…, za dużo…, za mało…, dość…, czekaliśmy…, dostałem / dostałam…, wrócę / nie wrócę.",
  "Byłam tu w piątek z przyjaciółmi. Lokal jest dość ładny, ale było za głośno. Żurek był smaczny, ale schabowy był za suchy, a ziemniaków było za mało. Na deser czekaliśmy pół godziny. W rachunku policzyli nam dwie kawy za dużo, ale kelner szybko poprawił błąd. Wrócę, ale nie w piątek.",
  ["lo bueno y lo malo", "za, za dużo / za mało", "si volverás"],
  40,
  120,
  9,
);
console.log("11A", b.save(), "unit 11 total", renumber(11, PL));
