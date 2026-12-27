// Spanish for Polish speakers — B2 unit 11A (No es que no quiera: nuance, no es que + subjunctive, sino que, lo de,
// más bien) exercises. "Cuanto más… más" and argumentation are 11B.
//   node infrastructure/content-authoring/b2-unit-11a.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u11-terrace-pl.webp is the pl-es 11A photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(11, "es-b2-unit-11-nuance", 0, B2);
// PERCIBIR
b.mc("es-b2-u11a-listen-worry", "perceive", "Dialog: czego boi się Nuria?", "Enfadada.", [
  "Że Ola gniewa się na Amparo.",
  "Że Ola odchodzi z firmy.",
  "Że Ola zachorowała.",
]);
b.mc("es-b2-u11a-listen-reason", "perceive", "Dialog: dlaczego Ola nie przyszła?", "Examen.", [
  "Była wykończona przed egzaminem.",
  "Nie lubi kuchni Amparo.",
  "Zapomniała o kolacji.",
]);
b.mc("es-b2-u11a-listen-when", "perceive", "Dialog: kiedy jest egzamin?", "Mañana.", [
  "Jutro.",
  "Za tydzień.",
  "Był wczoraj.",
]);
b.mc("es-b2-u11a-listen-plan", "perceive", "Dialog: co Ola zaproponuje Amparo?", "Sábado.", [
  "Kolację w sobotę, którą ugotuje sama.",
  "Kino w piątek.",
  "Spacer w niedzielę.",
]);
b.tf(
  "es-b2-u11a-listen-hide",
  "perceive",
  "Dialog: Ola mówi, że nie chciała niczego ukrywać.",
  "Ocultar.",
  true,
);
b.tf(
  "es-b2-u11a-listen-small",
  "perceive",
  "Dialog: Ola uważa sprawę za bardzo poważną.",
  "Para tanto.",
  false,
);
// CONECTAR
b.match("es-b2-u11a-match-words", "connect", "Połącz zwrot z polskim odpowiednikiem.", "Niuanse.", [
  ["más bien", "raczej"],
  ["en realidad", "tak naprawdę"],
  ["tampoco es para tanto", "to nic wielkiego"],
  ["agotado", "wykończony"],
]);
b.mc("es-b2-u11a-lo-de", "connect", "Co znaczy „lo de la moto”?", "Lo de.", [
  "Ta sprawa z motorem.",
  "Motor należący do mnie.",
  "Motor, który jest tam.",
]);
b.mc(
  "es-b2-u11a-soften",
  "connect",
  "Chcesz złagodzić krytykę: „Raczej nie masz racji.” Co pomaga?",
  "Más bien.",
  ["Más bien creo que no tienes razón.", "Seguro que no tienes razón.", "No tienes razón nunca."],
);
b.tf("es-b2-u11a-ya", "connect", "Odpowiedź „Ya” może znaczyć „rozumiem”.", "Znaczenie.", true);
// ESTRUCTURAR
b.mc("es-b2-u11a-subj-1", "structure", "No es que ___ enfadada.", "Subjuntivo.", [
  "esté",
  "estoy",
  "estaré",
]);
b.mc("es-b2-u11a-subj-2", "structure", "No es que no ___ ir, es que no puedo.", "Querer.", [
  "quiera",
  "quiero",
  "querré",
]);
b.mc(
  "es-b2-u11a-indic",
  "structure",
  "No es que no me guste, sino que ___ cansada.",
  "Druga część.",
  ["estoy", "esté", "estuviera"],
);
b.mc(
  "es-b2-u11a-past",
  "structure",
  "No es que ___ ocultarlo, simplemente no pensé.",
  "Imperfecto de subjuntivo.",
  ["quisiera", "quiero", "querría"],
);
b.mc(
  "es-b2-u11a-contrast",
  "structure",
  "No es que sea tarde, ___ es temprano.",
  "Przeciwstawienie.",
  ["sino que", "pero sino", "sino de"],
);
b.gap(
  "es-b2-u11a-gap-subj",
  "structure",
  "Uzupełnij w subjuntivo: tener, gustar, saber.",
  "No es que.",
  "No es que no ___ tiempo, es que no quiero. No es que no me ___ , es que hoy no puedo. No es que no lo ___, es que lo olvidé.",
  [["tenga"], ["guste"], ["sepa"]],
);
b.gap(
  "es-b2-u11a-gap-phrases",
  "structure",
  "Uzupełnij: bien, realidad, tanto.",
  "Zwroty.",
  "Más ___, no me convence. En ___, no importa. Tampoco es para ___.",
  [["bien"], ["realidad"], ["tanto"]],
);
b.tf(
  "es-b2-u11a-indicative",
  "structure",
  "„No es que estoy cansada” to poprawne zdanie.",
  "Subjuntivo.",
  false,
);
b.tf(
  "es-b2-u11a-es-que",
  "structure",
  "Po „es que” w drugiej części stoi indicativo.",
  "Powód.",
  true,
);
b.match("es-b2-u11a-match-halves", "structure", "Połącz początek z końcem.", "Sens.", [
  ["No es que no quiera,", "es que no puedo."],
  ["Lo de mudarnos", "lo hablamos mañana."],
  ["Tampoco es", "para tanto."],
  ["No es que sea feo,", "sino que es caro."],
]);
b.order("es-b2-u11a-order-angry", "structure", "Ułóż: To nie tak, że się gniewam.", "No es que.", [
  "No es",
  "que",
  "esté",
  "enfadada.",
]);
b.order(
  "es-b2-u11a-order-thing",
  "structure",
  "Ułóż: Sprawę z egzaminem zostawmy na jutro.",
  "Lo de.",
  ["Lo del examen", "lo dejamos", "para", "mañana."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u11a-join-1",
  "transform",
  "Połącz: No quiero ir. (to nie tak) Tengo mucho trabajo.",
  "No es que… es que.",
  ["No es que no quiera ir, es que tengo mucho trabajo."],
);
b.ta(
  "es-b2-u11a-join-2",
  "transform",
  "Sprostuj: Estoy triste. (nie) Estoy cansada.",
  "Sino que.",
  [
    "No es que esté triste, sino que estoy cansada.",
    "No es que esté triste, es que estoy cansada.",
  ],
);
b.ta(
  "es-b2-u11a-lo-de-ta",
  "transform",
  "Skróć: El problema relacionado con la moto es serio.",
  "Lo de.",
  ["Lo de la moto es serio."],
);
b.ta("es-b2-u11a-translate", "transform", "Powiedz po hiszpańsku: To nic wielkiego.", "Tanto.", [
  "Tampoco es para tanto.",
  "No es para tanto.",
]);
b.ta("es-b2-u11a-fix-subj", "transform", "Popraw błąd: No es que no tengo ganas.", "Subjuntivo.", [
  "No es que no tenga ganas.",
]);
b.ta(
  "es-b2-u11a-fix-sino",
  "transform",
  "Popraw błąd: No es que sea caro, pero sino que es feo.",
  "Sino que.",
  ["No es que sea caro, sino que es feo."],
);
// SONAR
b.mc(
  "es-b2-u11a-sound-up",
  "sound",
  "Jak brzmi pierwsza część „No es que no quiera,”?",
  "Zapowiedź.",
  ["Głos się unosi.", "Głos mocno spada.", "Bez żadnej melodii, bardzo szybko."],
);
b.mc("es-b2-u11a-sound-down", "sound", "Jak brzmi „es que no puedo”?", "Koniec.", [
  "Głos opada.",
  "Głos rośnie jak w pytaniu.",
  "Krzycząc.",
]);
b.tf(
  "es-b2-u11a-sound-explain",
  "sound",
  "Melodia pokazuje, że to wyjaśnienie, a nie odmowa.",
  "Melodia.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u11a-culture-call",
  "culture",
  "Tekst: od czego Ola zaczęła rozmowę z Amparo?",
  "Przeprosiny.",
  ["Od przeprosin.", "Od narzekania.", "Od przepisu na zupę."],
);
b.mc("es-b2-u11a-culture-food", "culture", "Co Ola ugotowała w sobotę?", "Polskie danie.", [
  "Pierogi.",
  "Paellę.",
  "Bigos.",
]);
b.tf(
  "es-b2-u11a-culture-bare-no",
  "culture",
  "Samo „no puedo” bez wyjaśnienia może brzmieć oschle.",
  "Uprzejmość.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u11a-write-explain",
  "express",
  "Odpisz przyjacielowi, który myśli, że się na niego gniewasz. Sprostuj i zaproponuj spotkanie.",
  "Sprawdź: lo de…, no es que + subj., es que / sino que, propozycja.",
  "¡Hola! Sobre lo de tu fiesta: no es que esté enfadado, es que el sábado trabajé hasta muy tarde. No es que no quisiera ir, sino que no podía más. En realidad, me habría encantado verte. ¿Qué te parece si cenamos el viernes? Yo invito. Un abrazo.",
  ["lo de", "no es que + subjuntivo", "es que / sino que", "propuesta"],
  35,
  100,
  9,
);
b.write(
  "es-b2-u11a-write-opinion",
  "express",
  "Napisz, co sądzisz o pracy zdalnej, cieniując opinię.",
  "Sprawdź: no es que + subj., más bien, en realidad, tampoco es para tanto.",
  "No es que el teletrabajo no me guste, sino que echo de menos a mis compañeros. Más bien diría que dos días en casa son ideales. En realidad, trabajo igual, aunque en casa me distraigo más. Tampoco es para tanto: con un horario claro, funciona bien.",
  ["no es que + subjuntivo", "más bien", "en realidad", "tampoco es para tanto"],
  30,
  100,
  9,
);
planImages([
  {
    asset: "b2-u11-terrace.webp",
    prompt:
      "Two young women talking earnestly at an outdoor cafe terrace in Valencia in early spring: one with dark hair listening with a slightly worried face, the blonde one explaining with open hands, coffee on the table, soft sunlight, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u11-terrace-pl.webp",
    prompt:
      "Two young women talking earnestly in a cosy Warsaw cafe by the window in early spring: a blonde Polish woman looking worried, a dark-haired Spanish woman explaining with open hands, mugs on the table, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 11A", b.save(), "unit 11 total", renumber(11, B2));
