// Polish for Spanish speakers — B2 unit 9B (Podobno…: podobno, ponoć, rzekomo, mówi się, według, impersonal się)
// exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-9b.mjs
// No image block until b2-u9-rumour-pl.webp (prompt in b2-unit-9b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(9, "pl-es-b2-unit-9-reporting", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u9b-listen-rumour",
  "perceive",
  "Diálogo: ¿de qué son los rumores?",
  "Przenosimy się.",
  ["De una mudanza de la oficina.", "De un jefe nuevo.", "De las vacaciones."],
);
b.mc(
  "pl-es-b2-u9b-listen-source",
  "perceive",
  "Diálogo: ¿de quién tiene Marek la noticia?",
  "Ewa.",
  ["De Ewa, que lo oyó en recepción.", "De Andrzej.", "De un periódico."],
);
b.mc("pl-es-b2-u9b-listen-kasia", "perceive", "Diálogo: ¿qué ha oído Kasia?", "Centrum.", [
  "Que buscan oficinas en el centro.",
  "Que la oficina se queda donde está.",
  "Que todos pierden el trabajo.",
]);
b.mc(
  "pl-es-b2-u9b-listen-friday",
  "perceive",
  "Diálogo: ¿cuándo se tratará el asunto?",
  "Spotkanie.",
  ["En la reunión del viernes.", "El lunes por la mañana.", "El año que viene."],
);
b.tf(
  "pl-es-b2-u9b-listen-official",
  "perceive",
  "Diálogo: ya se ha anunciado algo oficial.",
  "Jeszcze nie.",
  false,
);
b.tf(
  "pl-es-b2-u9b-listen-lucia",
  "perceive",
  "Diálogo: Lucía no se lo creerá hasta que lo anuncien.",
  "Ogłoszą.",
  true,
);
// CONECTAR
b.match(
  "pl-es-b2-u9b-match-distance",
  "connect",
  "Une cada expresión con su equivalente.",
  "Dystans.",
  [
    ["według", "según"],
    ["rzekomo", "supuestamente"],
    ["mówi się, że", "se dice que"],
    ["ponoć", "por lo visto"],
  ],
);
b.mc(
  "pl-es-b2-u9b-doubt",
  "connect",
  "No te crees la información. ¿Qué palabra lo muestra mejor?",
  "Sceptycyzm.",
  ["Rzekomo", "Na pewno", "Oczywiście"],
);
b.mc("pl-es-b2-u9b-source-q", "connect", "Quieres preguntar por la fuente. ¿Qué dices?", "Kto.", [
  "Kto to mówi?",
  "Jak to mówisz?",
  "Gdzie idziesz?",
]);
b.tf(
  "pl-es-b2-u9b-mail",
  "connect",
  "«Poczta pantoflowa» significa los rumores, la radio de pasillo.",
  "Pantofle.",
  true,
);
// ESTRUCTURAR
b.mc("pl-es-b2-u9b-gen-ewa", "structure", "Według ___ przenosimy się.", "Genitivo.", [
  "Ewy",
  "Ewa",
  "Ewie",
]);
b.mc("pl-es-b2-u9b-gen-marek", "structure", "Według ___ to prawda. (Marek)", "Genitivo.", [
  "Marka",
  "Marek",
  "Markowi",
]);
b.mc(
  "pl-es-b2-u9b-search",
  "structure",
  "«Se buscan traductores.» ¿Qué eliges?",
  "Singular + genitivo.",
  ["Szuka się tłumaczy.", "Szukają się tłumacze.", "Szuka się tłumacze."],
);
b.mc("pl-es-b2-u9b-impersonal", "structure", "«Aquí se vive bien.» ¿Qué eliges?", "Się.", [
  "Tu dobrze się żyje.",
  "Tu dobrze się żyją.",
  "Tu dobrze żyje.",
]);
b.mc(
  "pl-es-b2-u9b-podobno",
  "structure",
  "«Al parecer, el jefe se ha ido.» ¿Qué eliges?",
  "Podobno.",
  ["Podobno szef wyjechał.", "Podobny szef wyjechał.", "Podobnie szef wyjechał."],
);
b.gap(
  "pl-es-b2-u9b-gap-gen",
  "structure",
  "Completa con la forma correcta: gazeta, Kasia, raport.",
  "Genitivo.",
  "Według ___ ceny wzrosną. Według ___ to prawda. Według ___ sytuacja się poprawia.",
  [["gazety"], ["Kasi"], ["raportu"]],
);
b.gap(
  "pl-es-b2-u9b-gap-words",
  "structure",
  "Completa: się, Podobno, rzekomo.",
  "Dystans.",
  "Mówi ___, że wraca. ___ szef jest chory. Ten lek ___ pomaga na wszystko.",
  [["się"], ["Podobno", "podobno"], ["rzekomo"]],
);
b.tf("pl-es-b2-u9b-invariable", "structure", "«Podobno» es invariable.", "Nie odmienia się.", true);
b.tf("pl-es-b2-u9b-nom", "structure", "«Według Ewa» es correcto.", "Genitivo.", false);
b.match("pl-es-b2-u9b-match-halves", "structure", "Une el principio con el final.", "Sentido.", [
  ["Według szefa", "biuro się nie przenosi."],
  ["Mówi się, że", "będą zmiany."],
  ["Podobno", "nikt nic nie widział."],
  ["Szuka się", "dwóch grafików."],
]);
b.order(
  "pl-es-b2-u9b-order-rumour",
  "structure",
  "Ordena: Se dice que la empresa se muda.",
  "Mówi się.",
  ["Mówi się,", "że firma", "się", "przenosi."],
);
b.order(
  "pl-es-b2-u9b-order-source",
  "structure",
  "Ordena: Según Ewa, el alquiler ha subido.",
  "Według.",
  ["Według Ewy", "czynsz", "mocno", "wzrósł."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u9b-to-distance-1",
  "transform",
  "Di con «według»: Ewa mówi, że się przenosimy.",
  "Genitivo.",
  ["Według Ewy się przenosimy.", "Według Ewy przenosimy się."],
);
b.ta(
  "pl-es-b2-u9b-to-distance-2",
  "transform",
  "Di con «mówi się, że»: Ludzie mówią, że będzie praca zdalna.",
  "Się.",
  ["Mówi się, że będzie praca zdalna."],
);
b.ta(
  "pl-es-b2-u9b-translate",
  "transform",
  "Di en polaco: Al parecer, el jefe está enfermo.",
  "Podobno.",
  ["Podobno szef jest chory.", "Szef podobno jest chory."],
);
b.ta(
  "pl-es-b2-u9b-to-impersonal",
  "transform",
  "Transforma en impersonal: Firma szuka tłumaczy.",
  "Szuka się.",
  ["Szuka się tłumaczy."],
);
b.ta(
  "pl-es-b2-u9b-fix-gen",
  "transform",
  "Corrige el error: Według Marek to prawda.",
  "Genitivo.",
  ["Według Marka to prawda."],
);
b.ta(
  "pl-es-b2-u9b-fix-se",
  "transform",
  "Corrige el error: Szukają się biura.",
  "Singular + genitivo.",
  ["Szuka się biur."],
);
// SONAR
b.mc("pl-es-b2-u9b-sound-podobno", "sound", "¿Dónde va el acento en «podobno»?", "Penúltima.", [
  "po-DOB-no",
  "PO-dob-no",
  "po-dob-NO",
]);
b.mc("pl-es-b2-u9b-sound-doubt", "sound", "¿Cómo marcas el escepticismo con la voz?", "Pausa.", [
  "Alargando «rzekomo» y haciendo una pausa detrás.",
  "Hablando muy rápido y bajo.",
  "Gritando al final.",
]);
b.tf("pl-es-b2-u9b-sound-rz", "sound", "La rz de «rzekomo» suena como [zh].", "Rz.", true);
// CULTURA
b.mc("pl-es-b2-u9b-culture-friday", "culture", "Texto: ¿qué resultó el viernes?", "Andrzej.", [
  "La oficina se queda en el mismo distrito.",
  "La oficina se muda a las afueras.",
  "La empresa cierra.",
]);
b.mc(
  "pl-es-b2-u9b-culture-question",
  "culture",
  "¿Qué pregunta Lucía antes de repetir algo?",
  "Źródło.",
  ["Quién lo dice.", "Si es una buena noticia.", "Si se puede contar en casa."],
);
b.tf(
  "pl-es-b2-u9b-culture-source",
  "culture",
  "«Według informacji z…» indica la fuente de una noticia.",
  "Fuente.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u9b-write-rumour",
  "express",
  "Escribe a una compañera qué has oído sobre cambios en tu ciudad, con distancia y fuente.",
  "Comprueba: według, podobno o mówi się, impersonal con się, pregunta.",
  "Słyszałaś? Według mojego sąsiada zamkną dwie ulice w centrum dla samochodów. Podobno mówi się o tym w urzędzie, ale jeszcze nic nie ogłoszono. Mówi się też, że będzie więcej autobusów. Co o tym myślisz? Ja nie uwierzę, dopóki nie zobaczę.",
  ["według", "podobno / mówi się", "się impersonal", "pytanie"],
  30,
  100,
  9,
);
b.write(
  "pl-es-b2-u9b-write-news",
  "express",
  "Escribe una noticia breve sobre un acontecimiento del barrio, con fuente y registro neutro.",
  "Comprueba: według informacji, mówi się o czymś, data aún sin fijar.",
  "Według informacji z urzędu w przyszłym roku na Mokotowie otworzy się nowa biblioteka. Podobno zarezerwowano już pieniądze, choć nie ustalono jeszcze terminu prac. Mieszkańcy, którzy od lat o nią prosili, są zadowoleni.",
  ["według informacji", "podobno", "forma bezosobowa", "rejestr neutralny"],
  25,
  100,
  9,
);
console.log("B2 9B", b.save(), "unit 9 total", renumber(9, PL));
