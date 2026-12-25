// Polish for Spanish speakers — B2 unit 12A (final task: artykuł z opinią; integrates B2: choć, gdyby, nie chodzi o to,
// że, im… tym, żeby, verbal nouns, formal register) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-12a.mjs
// No image block until b2-u12-article-pl.webp (prompt in b2-unit-12a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(12, "pl-es-b2-unit-12-article", 0, PL);
// PERCIBIR
b.mc("pl-es-b2-u12a-listen-task", "perceive", "Diálogo: ¿qué pide Andrzej?", "Biuletyn.", [
  "Un artículo de opinión sobre aprender idiomas.",
  "La traducción del boletín.",
  "Un manual del traductor.",
]);
b.mc(
  "pl-es-b2-u12a-listen-condition",
  "perceive",
  "Diálogo: ¿qué más quiere Andrzej?",
  "Inaczej.",
  ["Que tenga en cuenta la otra postura.", "Que no dé su opinión.", "Que añada fotos."],
);
b.mc(
  "pl-es-b2-u12a-listen-thesis",
  "perceive",
  "Diálogo: ¿cuál es la tesis de Lucía?",
  "Zastąpi.",
  [
    "El traductor no sustituye a la persona.",
    "El traductor siempre se equivoca.",
    "Los idiomas no sirven.",
  ],
);
b.mc(
  "pl-es-b2-u12a-listen-example",
  "perceive",
  "Diálogo: ¿cuándo se sintió Lucía en casa?",
  "Żartować.",
  ["Cuando empezó a bromear en polaco.", "Cuando compró un piso.", "El día que llegó."],
);
b.tf(
  "pl-es-b2-u12a-listen-kasia",
  "perceive",
  "Diálogo: Kasia dice que mañana usaría el traductor.",
  "Gdybym.",
  true,
);
b.tf(
  "pl-es-b2-u12a-listen-info",
  "perceive",
  "Diálogo: Andrzej quiere un texto solo informativo.",
  "Opinia.",
  false,
);
// CONECTAR
b.match("pl-es-b2-u12a-match-words", "connect", "Une cada palabra con su traducción.", "Artykuł.", [
  ["teza", "la tesis"],
  ["biuletyn", "el boletín"],
  ["zastąpić", "sustituir"],
  ["przekonać", "convencer"],
]);
b.mc("pl-es-b2-u12a-rescue", "connect", "«Tłumacz mnie uratował.» ¿Qué significa?", "Kłopot.", [
  "El traductor me sacó de apuros.",
  "El traductor me cobró.",
  "El traductor se rompió.",
]);
b.mc("pl-es-b2-u12a-opinion", "connect", "¿Qué expresión introduce tu opinión?", "Zdanie.", [
  "Moim zdaniem",
  "Po drugie",
  "Na przykład",
]);
b.tf(
  "pl-es-b2-u12a-question-title",
  "connect",
  "El título de un artículo de opinión puede ser una pregunta.",
  "Tytuł.",
  true,
);
// ESTRUCTURAR
b.mc("pl-es-b2-u12a-choc", "structure", "___ tłumacz jest wygodny, nie wystarcza.", "Concesión.", [
  "Choć",
  "Ponieważ",
  "Żeby",
]);
b.mc("pl-es-b2-u12a-gdyby", "structure", "Gdybym ___ czas, uczyłbym się.", "Forma en -ł.", [
  "miał",
  "mam",
  "mieć",
]);
b.mc("pl-es-b2-u12a-zeby", "structure", "Chciałbym, żebyś ___ artykuł.", "Habla a una mujer.", [
  "napisała",
  "napiszesz",
  "napisać",
]);
b.mc("pl-es-b2-u12a-chodzi", "structure", "Nie chodzi o to, że źle ___.", "Verbo conjugado.", [
  "tłumaczy",
  "tłumaczyć",
  "tłumaczyłby",
]);
b.mc("pl-es-b2-u12a-ktorego", "structure", "Kraj, ___ języka nie znam.", "Posesión.", [
  "którego",
  "który",
  "któremu",
]);
b.gap(
  "pl-es-b2-u12a-gap-moods",
  "structure",
  "Completa (habla una mujer): choć, gdybym, żeby.",
  "B2.",
  "___ to trudne, próbuję. ___ miała czas, pojechałabym. Proszę, ___ś przyszła.",
  [["Choć"], ["Gdybym"], ["żeby"]],
);
b.gap(
  "pl-es-b2-u12a-gap-tools",
  "structure",
  "Completa: im, tym, mówiąc.",
  "Conectores.",
  "___ więcej czytam, ___ lepiej piszę. Krótko ___, warto.",
  [["Im"], ["tym"], ["mówiąc"]],
);
b.tf(
  "pl-es-b2-u12a-ale",
  "structure",
  "Tras una frase con «choć» se añade «ale» en la lengua cuidada.",
  "Choć.",
  false,
);
b.tf(
  "pl-es-b2-u12a-mode",
  "structure",
  "En «to prawda, że pomaga» el verbo va en tiempo normal.",
  "Indicativo.",
  true,
);
b.match("pl-es-b2-u12a-match-halves", "structure", "Une el principio con el final.", "Sentido.", [
  ["Choć nie uwierzysz,", "to działa."],
  ["Gdybym nie studiował,", "nie mógłbym tu pracować."],
  ["To prawda, że pomaga;", "jednak nie wystarcza."],
  ["Im częściej ćwiczę,", "tym mniej się boję."],
]);
b.order(
  "pl-es-b2-u12a-order-thesis",
  "structure",
  "Ordena: A mi juicio, merece la pena aprender idiomas.",
  "Moim zdaniem.",
  ["Moim zdaniem", "warto", "uczyć się", "języków."],
);
b.order(
  "pl-es-b2-u12a-order-concede",
  "structure",
  "Ordena: Es cierto que ayuda, pero no basta.",
  "To prawda.",
  ["To prawda, że", "pomaga,", "ale", "nie wystarcza."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u12a-to-nominal",
  "transform",
  "Pasa a estilo formal con sustantivo verbal: Uczyć się języków jest dobrze.",
  "Uczenie.",
  ["Uczenie się języków jest dobre.", "Uczenie się języków jest korzystne."],
);
b.ta(
  "pl-es-b2-u12a-to-choc",
  "transform",
  "Une con «choć»: Tłumacz jest wygodny. Nie wystarcza.",
  "Concesión.",
  ["Choć tłumacz jest wygodny, nie wystarcza."],
);
b.ta(
  "pl-es-b2-u12a-to-gdyby",
  "transform",
  "Haz una hipótesis con «gdyby» (hombre): Nie mam czasu, więc się nie uczę.",
  "Miał.",
  ["Gdybym miał czas, uczyłbym się."],
);
b.ta(
  "pl-es-b2-u12a-translate",
  "transform",
  "Di en polaco: En definitiva, merece la pena.",
  "Krótko.",
  ["Krótko mówiąc, warto."],
);
b.ta(
  "pl-es-b2-u12a-fix-gdyby",
  "transform",
  "Corrige (hombre): Gdybym mam czas, pojechałbym.",
  "Forma en -ł.",
  ["Gdybym miał czas, pojechałbym."],
);
b.ta("pl-es-b2-u12a-fix-choc", "transform", "Corrige: Choć się uczę, ale nie zdaję.", "Choć.", [
  "Choć się uczę, nie zdaję.",
]);
// SONAR
b.mc(
  "pl-es-b2-u12a-sound-title",
  "sound",
  "¿Cómo suena la pregunta del título al final?",
  "Pregunta.",
  ["La voz sube.", "La voz cae.", "Plana."],
);
b.mc(
  "pl-es-b2-u12a-sound-pause",
  "sound",
  "¿Dónde haces pausa en «To wygodne, ale nie wystarcza»?",
  "Contraste.",
  ["Antes de «ale».", "Después de «nie».", "En medio de «wygodne»."],
);
b.tf(
  "pl-es-b2-u12a-sound-thesis",
  "sound",
  "Conviene ir más despacio en la tesis.",
  "Ritmo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u12a-culture-main",
  "culture",
  "Texto: ¿qué es para Lucía aprender un idioma?",
  "Częścią.",
  [
    "Un modo de formar parte de un lugar.",
    "Una pérdida de tiempo.",
    "Solo una herramienta de viaje.",
  ],
);
b.mc(
  "pl-es-b2-u12a-culture-gadget",
  "culture",
  "Texto: ¿qué pasa cuanto más dependemos del teléfono?",
  "Odwaga.",
  ["Nos atrevemos menos a hablar.", "Bromeamos mejor.", "Aprendemos más rápido."],
);
b.tf(
  "pl-es-b2-u12a-culture-ending",
  "culture",
  "Una buena conclusión vuelve a la pregunta del título.",
  "Estructura.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u12a-write-article",
  "express",
  "Tarea final: escribe un artículo de opinión sobre si merece la pena aprender idiomas en la era de los traductores.",
  "Comprueba: pregunta en el título, moim zdaniem, to prawda, że…, ale, choć, im… tym…, gdyby, krótko mówiąc.",
  "Po co uczyć się języków? Moim zdaniem warto. To prawda, że tłumacze bardzo pomagają, ale nie rozmawiają z tobą. Choć są szybkie, nie rozumieją żartów ani gestów. Poza tym im więcej ćwiczę, tym mniej się boję mówić. Od roku uczę się polskiego i sama umawiam się do lekarza. Gdybym używała tylko telefonu, zawsze czułabym się turystką. Krótko mówiąc, nauka się opłaca.",
  ["moim zdaniem", "to prawda, że… ale", "choć", "im… tym…", "gdyby", "krótko mówiąc"],
  55,
  160,
  10,
);
b.write(
  "pl-es-b2-u12a-write-reply",
  "express",
  "Has leído el artículo de Lucía y no estás del todo de acuerdo. Escribe un comentario con un argumento en contra y otro a favor.",
  "Comprueba: acuerdo parcial, jednak, ejemplo.",
  "Artykuł mi się podobał, choć nie do końca się zgadzam. To prawda, że rozmowa daje pewność siebie, jednak nie każdy ma na naukę czas. Na przykład mój tata dzięki tłumaczowi robi rzeczy, na które wcześniej nie miał odwagi.",
  ["acuerdo parcial", "to prawda, że", "jednak", "ejemplo"],
  25,
  100,
  9,
);
console.log("B2 12A", b.save(), "unit 12 total", renumber(12, PL));
