// Spanish for Polish speakers — B2 unit 9A (Un equipo cuyo trabajo…: relatives with prepositions, el cual, cuyo,
// lo que / lo cual; science and health) exercises. Reporting with distance and the 7–9 review are 9B.
//   node infrastructure/content-authoring/b2-unit-9a.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u9-lab-pl.webp is the pl-es 9A photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(9, "es-b2-unit-9-relatives", 0, B2);
// PERCIBIR
b.mc("es-b2-u9a-listen-topic", "perceive", "Dialog: o czym jest artykuł?", "Sueño.", [
  "O badaniu snu.",
  "O diecie.",
  "O sporcie.",
]);
b.mc("es-b2-u9a-listen-team", "perceive", "Dialog: kto pracuje w zespole?", "Médicos.", [
  "Lekarze i psychologowie.",
  "Tylko tłumacze.",
  "Studenci i nauczyciele.",
]);
b.mc("es-b2-u9a-listen-worry", "perceive", "Dialog: co niepokoi lekarzy?", "Seis horas.", [
  "Że ochotnicy spali mniej niż sześć godzin.",
  "Że ochotnicy nie przyszli.",
  "Że artykuł jest za długi.",
]);
b.mc("es-b2-u9a-listen-doctor", "perceive", "Dialog: czyje wnioski cytują?", "Cuyas.", [
  "Wnioski lekarki, z którą rozmawiała Marta.",
  "Wnioski Oli.",
  "Wnioski szefa.",
]);
b.tf(
  "es-b2-u9a-listen-sin",
  "perceive",
  "Dialog: można powiedzieć „sin que” w znaczeniu „bez której”.",
  "Artykuł.",
  false,
);
b.tf(
  "es-b2-u9a-listen-natural",
  "perceive",
  "Dialog: „en el que” brzmi naturalniej niż „en el cual”.",
  "Naturalne.",
  true,
);
// CONECTAR
b.match(
  "es-b2-u9a-match-words",
  "connect",
  "Połącz słowo z polskim odpowiednikiem.",
  "Nauka i zdrowie.",
  [
    ["el estudio", "badanie"],
    ["el voluntario", "ochotnik"],
    ["las conclusiones", "wnioski"],
    ["el insomnio", "bezsenność"],
  ],
);
b.mc("es-b2-u9a-sleepy", "connect", "Chce ci się spać. Co mówisz?", "Sueño.", [
  "Tengo sueño.",
  "Tengo un sueño de dormir.",
  "Estoy soñando.",
]);
b.mc("es-b2-u9a-team", "connect", "Jak brzmi „zespół, w którym pracuję”?", "Przyimek.", [
  "El equipo en el que trabajo.",
  "El equipo en que trabaja yo.",
  "El equipo que trabajo en.",
]);
b.tf(
  "es-b2-u9a-end",
  "connect",
  "Po hiszpańsku przyimek może stać na końcu zdania względnego, jak po angielsku.",
  "Przyimek przed.",
  false,
);
// ESTRUCTURAR
b.mc("es-b2-u9a-quien", "structure", "La doctora ___ hablé es muy amable.", "Osoba.", [
  "con quien",
  "que con",
  "con que",
]);
b.mc("es-b2-u9a-sin", "structure", "Una rutina ___ es difícil descansar.", "Sin + rodzajnik.", [
  "sin la cual",
  "sin cual",
  "sin lo cual",
]);
b.mc(
  "es-b2-u9a-cuyo",
  "structure",
  "El equipo ___ conclusiones citamos es de Valencia.",
  "Zgoda z rzeczą.",
  ["cuyas", "cuyo", "cuya"],
);
b.mc(
  "es-b2-u9a-cuya",
  "structure",
  "El médico ___ consulta visitamos se llama Sergio.",
  "Consulta.",
  ["cuya", "cuyo", "cuyas"],
);
b.mc(
  "es-b2-u9a-lo",
  "structure",
  "Duermen menos de seis horas, ___ preocupa a los médicos.",
  "Cała myśl.",
  ["lo cual", "el cual", "la que"],
);
b.gap(
  "es-b2-u9a-gap-prep",
  "structure",
  "Uzupełnij: el que, la que, los que (z przyimkiem).",
  "Rodzaj i liczba.",
  "El hospital en ___ trabajo. La razón por ___ llamé. Los voluntarios a ___ entrevistamos.",
  [["el que"], ["la que"], ["los que"]],
);
b.gap(
  "es-b2-u9a-gap-cuyo",
  "structure",
  "Uzupełnij: cuyo, cuya, cuyos.",
  "Zgoda z następnym rzeczownikiem.",
  "Un estudio ___ objetivo es claro. Una mujer ___ vida cambió. Unos pacientes ___ horarios son irregulares.",
  [["cuyo"], ["cuya"], ["cuyos"]],
);
b.tf(
  "es-b2-u9a-article",
  "structure",
  "Przed „cuyo” stawia się rodzajnik.",
  "Bez rodzajnika.",
  false,
);
b.tf(
  "es-b2-u9a-commas",
  "structure",
  "Zdanie między przecinkami dodaje informację o wszystkich, a nie zawęża grupy.",
  "Przecinki.",
  true,
);
b.match("es-b2-u9a-match-halves", "structure", "Połącz początek z końcem zdania.", "Sens.", [
  ["Es el hospital en el que", "nació mi hija."],
  ["Es la enfermera con la que", "hablé ayer."],
  ["Es un autor cuyos libros", "leo mucho."],
  ["Llegó tarde, lo cual", "enfadó a todos."],
]);
b.order(
  "es-b2-u9a-order-cuyo",
  "structure",
  "Ułóż: To zespół, którego praca dotyczy snu.",
  "Cuyo.",
  ["Es un equipo", "cuyo trabajo", "trata", "sobre el sueño."],
);
b.order("es-b2-u9a-order-lo", "structure", "Ułóż: Mało spali, co niepokoi lekarzy.", "Lo cual.", [
  "Dormían poco,",
  "lo cual",
  "preocupa",
  "a los médicos.",
]);
// TRANSFORMAR
b.ta(
  "es-b2-u9a-join-1",
  "transform",
  "Połącz z przyimkiem: Este es el equipo. Trabajo en él.",
  "En el que.",
  ["Este es el equipo en el que trabajo.", "Este es el equipo en el cual trabajo."],
);
b.ta(
  "es-b2-u9a-join-2",
  "transform",
  "Połącz z „cuyo”: Conozco a una mujer. Su hijo estudia Medicina.",
  "Cuyo.",
  ["Conozco a una mujer cuyo hijo estudia Medicina."],
);
b.ta(
  "es-b2-u9a-join-3",
  "transform",
  "Połącz: Hablé con una doctora. Trabaja en mi hospital.",
  "Que.",
  ["Hablé con una doctora que trabaja en mi hospital."],
);
b.ta(
  "es-b2-u9a-join-4",
  "transform",
  "Połącz z „lo cual”: No llegó nadie. Esto me sorprendió.",
  "Lo cual.",
  ["No llegó nadie, lo cual me sorprendió.", "No llegó nadie, lo que me sorprendió."],
);
b.ta(
  "es-b2-u9a-translate",
  "transform",
  "Powiedz po hiszpańsku: lekarka, z którą rozmawiałam.",
  "Con quien.",
  ["la doctora con quien hablé", "la doctora con la que hablé", "la médica con quien hablé"],
);
b.ta("es-b2-u9a-fix", "transform", "Popraw błąd: el hombre la cuyo coche está aquí.", "Cuyo.", [
  "el hombre cuyo coche está aquí",
]);
// SONAR
b.mc(
  "es-b2-u9a-sound-commas",
  "sound",
  "Jak czytasz wtrącenie „, a los que entrevistamos,”?",
  "Przecinki.",
  ["Z pauzami z obu stron i nieco niżej.", "Bez żadnej pauzy.", "Krzycząc."],
);
b.mc(
  "es-b2-u9a-sound-meaning",
  "sound",
  "„Los alumnos, que estudiaron, aprobaron.” Kto zdał?",
  "Przecinki.",
  ["Wszyscy uczniowie (i wszyscy się uczyli).", "Tylko ci, którzy się uczyli.", "Nikt."],
);
b.tf(
  "es-b2-u9a-sound-restrict",
  "sound",
  "Zdanie zawężające (bez przecinków) czyta się jednym tchem.",
  "Bez pauz.",
  true,
);
// CULTURA
b.mc("es-b2-u9a-culture-reco", "culture", "Tekst: co zalecają badacze?", "Misma hora.", [
  "Kłaść się i wstawać o stałej porze oraz odłożyć ekrany przed snem.",
  "Spać dłużej tylko w weekend.",
  "Pić kawę przed snem.",
]);
b.mc("es-b2-u9a-culture-dinner", "culture", "O której Hiszpanie często jedzą kolację?", "Tarde.", [
  "Około 21–22.",
  "Około 17.",
  "Około 12.",
]);
b.tf(
  "es-b2-u9a-culture-siesta",
  "culture",
  "Wszyscy Hiszpanie codziennie mają czas na siestę.",
  "Nie wszyscy.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u9a-write-study",
  "express",
  "Streść po hiszpańsku wymyślone badanie (ruch, sen albo ekrany), używając zdań względnych.",
  "Sprawdź: en el que albo con quien, cuyo, lo cual, przecinki przy wtrąceniach.",
  "Un equipo en el que trabajan tres médicos estudia cuánto caminan los adultos. Los participantes, a los que dieron un reloj, andaron poco, lo cual sorprendió a todos. La doctora con quien hablé, cuyo trabajo es muy interesante, recomienda subir las escaleras y bajar del autobús una parada antes.",
  ["en el que / con quien", "cuyo", "lo cual", "comas"],
  40,
  100,
  9,
);
b.write(
  "es-b2-u9a-write-person",
  "express",
  "Opisz osobę, która dba o twoje zdrowie albo której ufasz, z trzema zdaniami względnymi.",
  "Sprawdź: przyimek + que/quien, cuyo, lo que.",
  "Mi fisioterapeuta, con quien voy desde hace dos años, es una persona en la que confío mucho. Es alguien cuyas explicaciones son muy claras, lo que me ayuda a seguir los ejercicios. Además, la clínica en la que trabaja está cerca de mi casa.",
  ["con quien / en la que", "cuyas", "lo que", "presente"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "b2-u9-lab.webp",
    prompt:
      "Two young women working at a desk in a bright flat office: a dark-haired Spanish translator pointing at printed pages of a scientific article with highlighted lines and a blonde friend leaning in to help, laptop and tea on the table, autumn daylight, photorealistic colour photograph, no readable text, no letters, no logos",
  },
  {
    asset: "b2-u9-lab-pl.webp",
    prompt:
      "Two young women in a Warsaw office at a desk with a printed research article and a laptop: a dark-haired Spanish woman underlining lines with a pencil and a blonde Polish colleague explaining something with a smile, grey November light from the window, photorealistic colour photograph, no readable text, no letters, no logos",
  },
]);
console.log("B2 9A", b.save(), "unit 9 total", renumber(9, B2));
