// Polish for Spanish speakers — A1 unit 11B (Czy jest coś na gardło?) exercises, explained in Spanish.
//   node infrastructure/content-authoring/pl-es-a1-unit-11b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const k = kit(11, "pl-es-unit-11-pharmacy", 11500, COURSE);
// PERCIBIR
k.mc(
  "pl-es-u11b-listen-pesel",
  "perceive",
  "Diálogo: ¿qué le pide la farmacéutica además del código?",
  "Poproszę jeszcze numer PESEL.",
  ["El número PESEL.", "El pasaporte.", "La receta en papel."],
);
k.mc(
  "pl-es-u11b-listen-buy",
  "perceive",
  "Diálogo: ¿qué compra Javier sin receta?",
  "Tabletki do ssania i paczkę chusteczek.",
  ["Pastillas para chupar y pañuelos.", "Jarabe y un termómetro.", "Gotas y tiritas."],
);
k.mc(
  "pl-es-u11b-listen-dose",
  "perceive",
  "Diálogo: ¿cómo se toman las pastillas para la garganta?",
  "Bierze się jedną tabletkę co trzy godziny, najwyżej sześć dziennie.",
  ["Una cada tres horas, máximo seis al día.", "Dos por la mañana.", "Una antes de dormir."],
);
k.mc(
  "pl-es-u11b-listen-sleep",
  "perceive",
  "Diálogo: ¿qué le aconseja la farmacéutica para dormir mejor?",
  "Herbata z melisy i mniej komputera wieczorem.",
  ["Melisa y menos ordenador por la noche.", "Pastillas para dormir.", "Correr por la noche."],
);
k.mc(
  "pl-es-u11b-listen-tomek",
  "perceive",
  "Diálogo: ¿qué debería hacer Tomek?",
  "Powinienem przestać palić.",
  ["Dejar de fumar.", "Dormir más.", "Comer menos dulces."],
);
k.tf(
  "pl-es-u11b-listen-morsy",
  "perceive",
  "Diálogo: a Javier le apetece bañarse en agua helada en enero.",
  "O nie, ja jestem z Madrytu!",
  false,
);
// CONECTAR
k.match(
  "pl-es-u11b-match-pharmacy",
  "connect",
  "Une cada producto con su traducción.",
  "Plaster = la tirita; maść = la pomada; krople = las gotas.",
  [
    ["plaster", "la tirita"],
    ["maść", "la pomada"],
    ["krople", "las gotas"],
    ["termometr", "el termómetro"],
    ["chusteczki", "los pañuelos"],
  ],
);
k.match(
  "pl-es-u11b-match-containers",
  "connect",
  "Une cada envase con su producto (genitivo).",
  "Envase + genitivo: opakowanie tabletek, tubka kremu.",
  [
    ["opakowanie", "tabletek"],
    ["butelka", "syropu"],
    ["tubka", "kremu"],
    ["paczka", "chusteczek"],
  ],
);
k.mc(
  "pl-es-u11b-cwiczyc",
  "connect",
  "¿Qué significa ćwiczyć?",
  "Ćwiczyć = hacer ejercicio, entrenar, practicar.",
  ["Hacer ejercicio.", "Descansar.", "Fumar."],
);
k.mc(
  "pl-es-u11b-morsowac",
  "connect",
  "¿Qué hace un «mors» en invierno?",
  "Morsować = bañarse en agua helada en invierno.",
  ["Se baña en agua helada.", "Esquía en la montaña.", "Corre maratones."],
);
// ESTRUCTURAR
k.mc(
  "pl-es-u11b-cos-na",
  "structure",
  "¿Cómo pides algo para la alergia?",
  "Coś na + acusativo: coś na alergię.",
  ["Czy jest coś na alergię?", "Czy jest coś dla alergii?", "Czy jest coś od alergia?"],
);
k.gap(
  "pl-es-u11b-gap-containers",
  "structure",
  "Completa con el genitivo.",
  "Envase + genitivo: syrop → syropu, chusteczki → chusteczek.",
  "Poproszę butelkę ___ (syrop) i paczkę ___ (chusteczki).",
  [["syropu"], ["chusteczek"]],
);
k.mc(
  "pl-es-u11b-bierze-sie",
  "structure",
  "¿Qué frase es correcta?",
  "Impersonal: bierze się (siempre singular) + acusativo.",
  [
    "Bierze się dwie tabletki dziennie.",
    "Biorą się dwie tabletki dziennie.",
    "Bierze się dwóch tabletek dziennie.",
  ],
);
k.mc(
  "pl-es-u11b-jedna",
  "structure",
  "Completa: Bierze się ___ tabletkę rano.",
  "El objeto va en acusativo: jedną tabletkę.",
  ["jedną", "jedna", "jednej"],
);
k.mc(
  "pl-es-u11b-jak-sie",
  "structure",
  "¿Cómo preguntas «¿cómo se toma este jarabe?»?",
  "Forma impersonal con się: jak się bierze…?",
  ["Jak się bierze ten syrop?", "Jak bierze ten syrop?", "Jak się biorę ten syrop?"],
);
k.gap(
  "pl-es-u11b-gap-advice",
  "structure",
  "Completa los consejos.",
  "Radzę ci (dativo); warto / najlepiej + infinitivo.",
  "Radzę ___ (a ti) więcej spać, ___ pić dużo wody i ___ odpoczywać w weekend.",
  [["ci"], ["warto", "lepiej", "najlepiej"], ["najlepiej", "warto", "lepiej"]],
);
k.mc(
  "pl-es-u11b-radze-panu",
  "structure",
  "La farmacéutica a un señor: «Le aconsejo esta crema».",
  "Radzić + dativo: panu.",
  ["Radzę panu ten krem.", "Radzę pana ten krem.", "Radzę pan ten krem."],
);
k.mc(
  "pl-es-u11b-zaczne",
  "structure",
  "¿Qué frase es correcta?",
  "Zacząć + infinitivo imperfectivo: biegać.",
  [
    "Od poniedziałku zacznę biegać.",
    "Od poniedziałku zacznę pobiegać.",
    "Od poniedziałku zacznę biegam.",
  ],
);
k.mc(
  "pl-es-u11b-przestane",
  "structure",
  "¿Cómo se dice «dejaré de comer dulces»?",
  "Przestać + infinitivo imperfectivo: jeść.",
  ["Przestanę jeść słodycze.", "Przestanę zjeść słodycze.", "Przestanę od jedzenia słodyczy."],
);
k.gap(
  "pl-es-u11b-gap-frequency",
  "structure",
  "Completa la frecuencia.",
  "W + locativo: w tygodniu, w miesiącu; co drugi dzień.",
  "Biegam dwa razy w ___ (tydzień), pływam raz w ___ (miesiąc) i ćwiczę co ___ dzień.",
  [["tygodniu"], ["miesiącu"], ["drugi"]],
);
k.order(
  "pl-es-u11b-order-dose",
  "structure",
  "Ordena: Se toma una pastilla cada ocho horas.",
  "Bierze się + jedną tabletkę + co osiem godzin.",
  ["Bierze się", "jedną tabletkę", "co osiem", "godzin."],
);
k.order(
  "pl-es-u11b-order-plan",
  "structure",
  "Ordena: Desde el lunes empezaré a correr dos veces por semana.",
  "Od poniedziałku + zacznę biegać + dwa razy w tygodniu.",
  ["Od poniedziałku", "zacznę biegać", "dwa razy", "w tygodniu."],
);
// SONAR
k.mc(
  "pl-es-u11b-sound-cwiczyc",
  "sound",
  "¿Cómo suena aproximadamente ćwiczyć?",
  "Detrás de ć (sorda), la w suena f.",
  ["[ćficzyć]", "[ćwiczyć] con w de «vino»", "[ćbiczyć]"],
);
k.mc(
  "pl-es-u11b-sound-twoj",
  "sound",
  "¿Cómo suena twój?",
  "T es sorda, así que la w suena f: [tfuj].",
  ["[tfuj]", "[twuj]", "[tuj]"],
);
k.tf(
  "pl-es-u11b-sound-zdrowy",
  "sound",
  "En zdrowy la w suena f.",
  "Delante de la w hay una r (sonora), así que la w no cambia.",
  false,
);
// CULTURA
k.mc(
  "pl-es-u11b-reading-nordic",
  "culture",
  "Lectura: ¿qué es el nordic walking?",
  "Starsze osoby często chodzą z kijkami.",
  ["Caminar con bastones.", "Bañarse en agua fría.", "Esquiar en el norte."],
);
k.mc(
  "pl-es-u11b-reading-morsy",
  "culture",
  "Lectura: ¿qué recomiendan los médicos a quien quiere bañarse en agua helada?",
  "Zacząć powoli i nigdy nie morsować samemu.",
  [
    "Empezar poco a poco y no ir nunca solo.",
    "Bañarse cada día una hora.",
    "Hacerlo solo en verano.",
  ],
);
k.mc(
  "pl-es-u11b-reading-dzialka",
  "culture",
  "Lectura: ¿qué es una działka?",
  "Mały ogród za miastem.",
  ["Un pequeño huerto o jardín a las afueras.", "Una farmacia de guardia.", "Un gimnasio."],
);
k.mc(
  "pl-es-u11b-culture-remedy",
  "culture",
  "Cultura: ¿qué remedio casero polaco contra el resfriado se menciona?",
  "Syrop z cebuli, el jarabe de cebolla, además de rosół y té con miel.",
  ["Jarabe de cebolla.", "Zumo de naranja con sal.", "Leche con canela."],
);
// TRANSFORMAR
k.ta(
  "pl-es-u11b-translate-something",
  "transform",
  "Escribe en polaco (en la farmacia): ¿Hay algo para la tos?",
  "Czy jest coś na kaszel?",
  ["Czy jest coś na kaszel?", "Jest coś na kaszel?"],
);
k.ta(
  "pl-es-u11b-translate-how",
  "transform",
  "Escribe en polaco: ¿Cómo se toma?",
  "Jak się to bierze?",
  ["Jak się to bierze?", "Jak to się bierze?"],
);
k.ta(
  "pl-es-u11b-translate-advise",
  "transform",
  "Escribe en polaco a una amiga: Te aconsejo dormir más.",
  "Radzę ci więcej spać.",
  ["Radzę ci więcej spać."],
);
k.ta(
  "pl-es-u11b-translate-start",
  "transform",
  "Escribe en polaco: Empezaré a correr.",
  "Zacznę biegać.",
  ["Zacznę biegać."],
);
k.ta(
  "pl-es-u11b-translate-week",
  "transform",
  "Escribe en polaco: Hago ejercicio tres veces por semana.",
  "Ćwiczę trzy razy w tygodniu.",
  ["Ćwiczę trzy razy w tygodniu."],
);
// EXPRESAR
k.write(
  "pl-es-u11b-write-habits",
  "express",
  "Escribe en polaco cómo son tus hábitos (sueño, comida, deporte, estrés) con la frecuencia y tres propósitos: qué vas a empezar, qué vas a dejar de hacer y qué vas a intentar.",
  "Revisa: śpię…, jem…, biegam… razy w tygodniu; zacznę…, przestanę…, spróbuję…",
  "Zwykle śpię sześć godzin i jem dużo słodyczy. Ćwiczę raz w tygodniu, ale dużo pracuję i jestem zestresowana. Od poniedziałku zacznę biegać dwa razy w tygodniu, przestanę pić kawę wieczorem i spróbuję spać siedem godzin.",
  ["hábitos con frecuencia", "zacznę", "przestanę", "spróbuję"],
  30,
  100,
  8,
);
k.write(
  "pl-es-u11b-write-friend",
  "express",
  "Un amigo te escribe que está siempre cansado y duerme mal. Contéstale en polaco con al menos tres consejos distintos.",
  "Radzę ci…, warto…, lepiej…, najlepiej…, powinieneś…",
  "Cześć, Marek! Przykro mi. Radzę ci chodzić spać przed jedenastą. Warto wieczorem nie siedzieć przy telefonie. Lepiej nie pić kawy po południu, a najlepiej codziennie chodzić na spacer. Powinieneś też więcej odpoczywać w weekend. Trzymaj się!",
  ["al menos tres consejos", "estructuras distintas"],
  25,
  90,
  6,
);
console.log("11B", k.save(), "unit 11 total", renumber(11, COURSE));

planImages([
  {
    asset: "a1-pl-u11-pharmacy.webp",
    prompt:
      "a friendly female pharmacist behind a pharmacy counter hands a small box to a young man who shows her his smartphone, shelves with plain boxes and bottles behind her, winter coat on the man, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
