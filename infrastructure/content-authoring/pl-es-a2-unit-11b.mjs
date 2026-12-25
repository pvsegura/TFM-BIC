// Polish for Spanish speakers — A2 unit 11B (Mógłbyś mi pomóc? favours, permission, conditional) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-11b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u11-favour.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(11, "pl-es-a2-unit-11-favours", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u11b-listen-trip",
  "perceive",
  "Diálogo: ¿adónde va Kasia y cuánto tiempo?",
  "W sobotę lecę do Hiszpanii na dwa tygodnie.",
  ["A España, dos semanas.", "A Gdańsk, un fin de semana.", "A Italia, un mes."],
);
b.mc(
  "pl-es-a2-u11b-listen-halina",
  "perceive",
  "Diálogo: ¿qué dos favores pide Kasia a la señora Halina?",
  "Podlewać kwiaty i odebrać paczkę.",
  [
    "Regar las plantas y recoger un paquete.",
    "Cuidar del gato y de la bici.",
    "Limpiar y cocinar.",
  ],
);
b.tf(
  "pl-es-a2-u11b-listen-water",
  "perceive",
  "Diálogo: hay que regar las plantas todos los días.",
  "Mniej więcej dwa razy w tygodniu.",
  false,
);
b.mc(
  "pl-es-a2-u11b-listen-turron",
  "perceive",
  "Diálogo: ¿qué le gustaría probar a la señora Halina?",
  "Chyba że turrón. Tego bym spróbowała.",
  ["Turrón.", "Paella.", "Vino español."],
);
b.mc(
  "pl-es-a2-u11b-listen-javier",
  "perceive",
  "Diálogo: ¿por qué Javier no puede cuidar de Mruczek?",
  "Mój współlokator ma alergię na koty.",
  [
    "Su compañero de piso tiene alergia a los gatos.",
    "Se va de vacaciones.",
    "No le gustan los gatos.",
  ],
);
b.mc(
  "pl-es-a2-u11b-listen-bike",
  "perceive",
  "Diálogo: ¿qué pide Tomek a cambio?",
  "Pożyczyłabyś mi rower, kiedy cię nie będzie?",
  ["Que le preste la bici.", "Turrón de España.", "Las llaves del coche."],
);
b.tf(
  "pl-es-a2-u11b-listen-thursday",
  "perceive",
  "Diálogo: Kasia llevará a Mruczek a casa de Tomek el jueves.",
  "Lepiej w czwartek, bo w piątek pracuję do późna.",
  true,
);
// CONECTAR
b.match(
  "pl-es-a2-u11b-match-answers",
  "connect",
  "Relaciona las respuestas con su traducción.",
  "Nie ma sprawy = sin problema.",
  [
    ["Nie ma sprawy.", "Sin problema."],
    ["Umowa stoi.", "Trato hecho."],
    ["Z przyjemnością.", "Con mucho gusto."],
    ["Wszystkim się zajmę.", "Yo me encargo de todo."],
    ["Jesteś kochany!", "¡Eres un sol!"],
  ],
);
b.match(
  "pl-es-a2-u11b-match-favours",
  "connect",
  "Relaciona los favores con su traducción.",
  "Podlewać kwiaty = regar las plantas.",
  [
    ["podlewać kwiaty", "regar las plantas"],
    ["odebrać paczkę", "recoger un paquete"],
    ["zaopiekować się kotem", "cuidar del gato"],
    ["zostawić klucz", "dejar una llave"],
  ],
);
b.mc(
  "pl-es-a2-u11b-mc-pozyczyc",
  "connect",
  "¿Qué significa Pożyczyłem rower od Kasi?",
  "Pożyczyć od kogoś = pedir prestado a alguien.",
  ["Kasia me prestó la bici.", "Le presté la bici a Kasia.", "Le compré la bici a Kasia."],
);
b.mc(
  "pl-es-a2-u11b-mc-polite",
  "connect",
  "¿Qué petición a la vecina es la más educada?",
  "Condicional + pani + tak miła: el grado más alto.",
  ["Czy byłaby pani tak miła i podlała kwiaty?", "Podlej kwiaty.", "Podlewasz kwiaty?"],
);
b.ta(
  "pl-es-a2-u11b-ta-favour",
  "connect",
  "Escribe en polaco (a un chico): ¿Me harías un favor?",
  "Zrobiłbyś mi przysługę?",
  ["Zrobiłbyś mi przysługę?", "Czy zrobiłbyś mi przysługę?"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u11b-gap-gender",
  "structure",
  "Completa con el condicional de móc.",
  "Kasia (mujer) → mogłabym; a Tomek → mógłbyś; a la señora → mogłaby pani.",
  "Kasia: Czy ___ panią prosić o przysługę? Tomek, ___ wziąć kota? Czy ___ pani podlewać kwiaty?",
  [["mogłabym"], ["mógłbyś"], ["mogłaby"]],
);
b.match(
  "pl-es-a2-u11b-match-forms",
  "structure",
  "Relaciona cada forma con su persona.",
  "Pasado + by + terminación de persona.",
  [
    ["zrobiłbym", "yo (hombre)"],
    ["zrobiłabyś", "tú (mujer)"],
    ["zrobiłby", "él"],
    ["zrobilibyśmy", "nosotros"],
    ["zrobiłyby", "ellas"],
  ],
);
b.gap(
  "pl-es-a2-u11b-gap-chciec",
  "structure",
  "Completa con el condicional de chcieć (habla un hombre / una mujer).",
  "Chciałbym (él), chciałabym (ella).",
  "Javier: Bardzo ___, ale nie mogę. Kasia: A ja ___ pojechać do Walencji.",
  [
    ["bym chciał", "chciałbym"],
    ["chciałabym", "bym chciała"],
  ],
);
b.mc(
  "pl-es-a2-u11b-mc-mogl",
  "structure",
  "«¿Podrías ayudarme?» (a un chico) ¿Qué eliges?",
  "Masculino singular con ó: mógłbyś.",
  ["Mógłbyś mi pomóc?", "Mogłbyś mi pomóc?", "Mogłabyś mi pomóc?"],
);
b.mc(
  "pl-es-a2-u11b-mc-plural",
  "structure",
  "«¿Podríais venir mañana?» (a un grupo de chicos) ¿Qué eliges?",
  "Plural masculino: moglibyście.",
  ["Moglibyście przyjść jutro?", "Mogłybyście przyjść jutro?", "Mógłbyście przyjść jutro?"],
);
b.mc(
  "pl-es-a2-u11b-mc-permission",
  "structure",
  "«¿Puedo abrir la ventana?» ¿Qué eliges?",
  "Permiso: czy mogę + infinitivo.",
  ["Czy mogę otworzyć okno?", "Czy możesz otworzyć okno?", "Czy mogę otworzę okno?"],
);
b.mc(
  "pl-es-a2-u11b-mc-lend",
  "structure",
  "«¿Me dejas la bici?» ¿Qué eliges?",
  "Pożyczyć komuś = prestar a alguien: pożyczysz mi…",
  ["Pożyczysz mi rower?", "Pożyczysz ode mnie rower?", "Pożyczę ci rower?"],
);
b.mc(
  "pl-es-a2-u11b-mc-refuse",
  "structure",
  "¿Qué rechazo suena más educado?",
  "Se suaviza con condicional o con przykro mi.",
  ["Bardzo bym chciała, ale nie mogę.", "Nie.", "Nie chcę."],
);
b.gap(
  "pl-es-a2-u11b-gap-od",
  "structure",
  "Completa con la preposición: pedí prestada la bici a Kasia.",
  "Pożyczyć od kogoś = pedir prestado a alguien.",
  "Pożyczyłem rower ___ Kasi.",
  [["od"]],
);
b.order(
  "pl-es-a2-u11b-order-pani",
  "structure",
  "Ordena: ¿Podría recoger mi correo?",
  "Czy + mogłaby pani + odebrać + moją pocztę?",
  ["Czy", "mogłaby pani", "odebrać", "moją pocztę?"],
);
// SONAR
b.mc(
  "pl-es-a2-u11b-sound-zrobilibysmy",
  "sound",
  "¿Dónde va el acento en zrobilibyśmy (norma culta)?",
  "Donde estaba en el pasado zrobili: zro-BI-li-by-śmy.",
  ["En BI.", "En BY.", "En ŚMY."],
);
b.tf(
  "pl-es-a2-u11b-sound-rule",
  "sound",
  "En el condicional el acento siempre cae en la penúltima sílaba, como en el resto del polaco.",
  "No: es una excepción; se queda donde estaba en el pasado.",
  false,
);
b.mc(
  "pl-es-a2-u11b-sound-moglibyscie",
  "sound",
  "¿Cómo se acentúa moglibyście?",
  "Como mogli: MO-gli-by-ście.",
  ["MO-gli-by-ście", "mo-GLI-by-ście", "mo-gli-BY-ście"],
);
// CULTURA
b.mc(
  "pl-es-a2-u11b-culture-vocative",
  "culture",
  "Cultura: ¿cómo saluda Kasia a su vecina Halina?",
  "Pani + nombre en vocativo.",
  ["Dzień dobry, pani Halino.", "Cześć, Halina.", "Dzień dobry, pani Halina."],
);
b.mc(
  "pl-es-a2-u11b-culture-sugar",
  "culture",
  "Cultura: ¿qué piden prestado tradicionalmente los vecinos polacos?",
  "Cosas de cocina: un huevo, sal, azúcar.",
  ["Una taza de azúcar o un huevo.", "El coche.", "Dinero para el alquiler."],
);
b.tf(
  "pl-es-a2-u11b-culture-stairs",
  "culture",
  "Cultura: en la escalera del bloque se saluda a los vecinos con dzień dobry.",
  "Sí: se saluda siempre.",
  true,
);
b.mc(
  "pl-es-a2-u11b-reading-cactus",
  "culture",
  "Lectura: ¿cada cuánto hay que regar el cactus?",
  "Kaktusa — nigdy!",
  ["Nunca.", "Una vez por semana.", "Los lunes y los jueves."],
);
b.mc(
  "pl-es-a2-u11b-reading-return",
  "culture",
  "Lectura: ¿cuándo vuelve Kasia?",
  "Wracam dwudziestego.",
  ["El día 20.", "El día 2.", "El día 12."],
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u11b-translate-could",
  "transform",
  "Escribe en polaco (a un señor): ¿Podría cerrar la ventana?",
  "Czy mógłby pan zamknąć okno?",
  ["Czy mógłby pan zamknąć okno?", "Mógłby pan zamknąć okno?"],
);
b.ta(
  "pl-es-a2-u11b-translate-help",
  "transform",
  "Escribe en polaco (a una chica): ¿Podrías ayudarme?",
  "Mogłabyś mi pomóc?",
  ["Mogłabyś mi pomóc?", "Czy mogłabyś mi pomóc?"],
);
b.ta(
  "pl-es-a2-u11b-translate-refuse",
  "transform",
  "Escribe en polaco (habla una mujer): Me encantaría, pero no puedo.",
  "Bardzo bym chciała, ale nie mogę.",
  [
    "Bardzo bym chciała, ale nie mogę.",
    "Bardzo chciałabym, ale nie mogę.",
    "Chciałabym, ale nie mogę.",
  ],
);
b.ta(
  "pl-es-a2-u11b-translate-car",
  "transform",
  "Escribe en polaco (a una chica): ¿Me dejarías el coche?",
  "Pożyczyłabyś mi samochód?",
  ["Pożyczyłabyś mi samochód?", "Czy pożyczyłabyś mi samochód?"],
);
b.ta(
  "pl-es-a2-u11b-translate-come-in",
  "transform",
  "Escribe en polaco: ¿Puedo pasar? (entrar)",
  "Czy mogę wejść?",
  ["Czy mogę wejść?", "Mogę wejść?"],
);
// EXPRESAR
b.write(
  "pl-es-a2-u11b-write-note",
  "express",
  "Te vas una semana. Escribe una nota a tu vecino (pan): da las gracias, pide dos favores con condicional y da instrucciones.",
  "Bardzo dziękuję za…; czy mógłby pan…?, czy byłby pan tak miły i…?; proszę podlewać…; przywiozę panu…",
  "Panie Andrzeju, bardzo dziękuję za pomoc! Zostawiam klucz. Czy mógłby pan podlewać kwiaty na balkonie we wtorek i w piątek? I czy byłby pan tak miły i odbierał moją pocztę? Proszę ją zostawić na stole w kuchni. Wracam w niedzielę. Przywiozę panu coś z Hiszpanii! Pozdrawiam, Javier.",
  ["agradecimiento", "dos peticiones en condicional", "instrucciones"],
  35,
  110,
  8,
);
console.log("11B", b.save(), "unit 11 total", renumber(11, PL));
