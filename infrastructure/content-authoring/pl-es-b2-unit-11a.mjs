// Polish for Spanish speakers — B2 unit 11A (Nie chodzi o to, że…: nuance, to nie tak, że…, tylko, sprawa z…, raczej)
// exercises. Im… tym and collective numerals are 11B.
//   node infrastructure/content-authoring/pl-es-b2-unit-11a.mjs
// No image block until b2-u11-terrace-pl.webp (prompt in b2-unit-11a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(11, "pl-es-b2-unit-11-nuance", 0, PL);
// PERCIBIR
b.mc("pl-es-b2-u11a-listen-worry", "perceive", "Diálogo: ¿qué teme Kasia?", "Gniewasz.", [
  "Que Lucía esté enfadada con Ewa.",
  "Que Lucía deje la empresa.",
  "Que Lucía esté enferma.",
]);
b.mc("pl-es-b2-u11a-listen-reason", "perceive", "Diálogo: ¿por qué no fue Lucía?", "Egzamin.", [
  "Estaba agotada antes del examen.",
  "No le gusta la cocina de Ewa.",
  "Olvidó la cena.",
]);
b.mc("pl-es-b2-u11a-listen-when", "perceive", "Diálogo: ¿cuándo es el examen?", "Jutro.", [
  "Mañana.",
  "Dentro de una semana.",
  "Fue ayer.",
]);
b.mc("pl-es-b2-u11a-listen-plan", "perceive", "Diálogo: ¿qué va a proponer Lucía?", "Sobota.", [
  "Cenar el sábado, cocinando ella.",
  "Ir al cine el viernes.",
  "Pasear el domingo.",
]);
b.tf(
  "pl-es-b2-u11a-listen-hide",
  "perceive",
  "Diálogo: Lucía dice que no quería ocultar nada.",
  "Ukryć.",
  true,
);
b.tf(
  "pl-es-b2-u11a-listen-small",
  "perceive",
  "Diálogo: Lucía considera el asunto muy grave.",
  "Nic wielkiego.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u11a-match-words",
  "connect",
  "Une cada expresión con su traducción.",
  "Niuanse.",
  [
    ["raczej", "más bien"],
    ["w gruncie rzeczy", "en el fondo"],
    ["to nic wielkiego", "tampoco es para tanto"],
    ["wykończony", "agotado"],
  ],
);
b.mc("pl-es-b2-u11a-thing", "connect", "¿Cómo dices «lo de la moto»?", "Sprawa z.", [
  "ta sprawa z motorem",
  "ta sprawa o motor",
  "to motoru",
]);
b.mc(
  "pl-es-b2-u11a-soften",
  "connect",
  "Quieres suavizar: «Más bien creo que no tienes razón.»",
  "Raczej.",
  ["Raczej nie masz racji.", "Na pewno nie masz racji.", "Nigdy nie masz racji."],
);
b.tf(
  "pl-es-b2-u11a-flowers",
  "connect",
  "Al ir a cenar a una casa se agradece llevar un detalle.",
  "Zwyczaj.",
  true,
);
// ESTRUCTURAR
b.mc("pl-es-b2-u11a-chodzi-1", "structure", "Nie ___ o to, że nie chcę.", "Chodzić.", [
  "chodzi",
  "chodzę",
  "chodzą",
]);
b.mc("pl-es-b2-u11a-money", "structure", "Nie chodzi o ___.", "Acusativo.", [
  "pieniądze",
  "pieniądzach",
  "pieniędzy",
]);
b.mc(
  "pl-es-b2-u11a-tylko",
  "structure",
  "To nie tak, że jestem zła, ___ jestem zmęczona.",
  "Segunda parte.",
  ["tylko", "żeby", "żeby nie"],
);
b.mc(
  "pl-es-b2-u11a-verb",
  "structure",
  "Nie chodzi o to, że nie ___, tylko nie mogę.",
  "Verbo conjugado.",
  ["chcę", "chcieć", "chciałbym żeby"],
);
b.mc("pl-es-b2-u11a-instr", "structure", "Ta sprawa z ___. (samochód)", "Instrumental.", [
  "samochodem",
  "samochodu",
  "samochód",
]);
b.gap(
  "pl-es-b2-u11a-gap-phrases",
  "structure",
  "Completa: chodzi, tak, tylko.",
  "Fórmulas.",
  "Nie ___ o to, że nie chcę. To nie ___, że śpię, ___ czytam.",
  [["chodzi"], ["tak"], ["tylko"]],
);
b.gap(
  "pl-es-b2-u11a-gap-case",
  "structure",
  "Completa: pieniądze, czas, egzaminem.",
  "Casos.",
  "Nie chodzi o ___. Nie chodzi o ___. Ta sprawa z ___.",
  [["pieniądze"], ["czas"], ["egzaminem"]],
);
b.tf(
  "pl-es-b2-u11a-subj",
  "structure",
  "En polaco, tras «że» se usa el subjuntivo.",
  "Indicativo.",
  false,
);
b.tf("pl-es-b2-u11a-acc", "structure", "«Chodzi o» pide acusativo.", "Acusativo.", true);
b.match("pl-es-b2-u11a-match-halves", "structure", "Une el principio con el final.", "Sentido.", [
  ["Nie chodzi o to, że nie chcę,", "tylko nie mogę."],
  ["Ta sprawa z mieszkaniem", "to osobny temat."],
  ["To nic", "wielkiego."],
  ["Nie chodzi", "o pieniądze."],
]);
b.order(
  "pl-es-b2-u11a-order-angry",
  "structure",
  "Ordena: No es que esté enfadada.",
  "To nie tak.",
  ["To nie tak,", "że", "się", "gniewam."],
);
b.order(
  "pl-es-b2-u11a-order-thing",
  "structure",
  "Ordena: Lo del examen lo hablamos mañana.",
  "Sprawa.",
  ["O sprawie z egzaminem", "porozmawiamy", "dopiero", "jutro."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u11a-join-1",
  "transform",
  "Une: Nie chcę iść. (no es eso) Mam dużo pracy.",
  "Nie chodzi… tylko.",
  ["Nie chodzi o to, że nie chcę iść, tylko mam dużo pracy."],
);
b.ta(
  "pl-es-b2-u11a-join-2",
  "transform",
  "Aclara (mujer): Jestem smutna. (no) Jestem zmęczona.",
  "To nie tak.",
  [
    "To nie tak, że jestem smutna, tylko jestem zmęczona.",
    "Nie chodzi o to, że jestem smutna, tylko jestem zmęczona.",
  ],
);
b.ta(
  "pl-es-b2-u11a-thing-ta",
  "transform",
  "Resume con «ta sprawa z»: Problem dotyczący motoru jest poważny.",
  "Instrumental.",
  ["Ta sprawa z motorem jest poważna."],
);
b.ta("pl-es-b2-u11a-translate", "transform", "Di en polaco: No es para tanto.", "Wielkiego.", [
  "To nic wielkiego.",
]);
b.ta("pl-es-b2-u11a-fix-acc", "transform", "Corrige: Nie chodzi o pieniądzach.", "Acusativo.", [
  "Nie chodzi o pieniądze.",
]);
b.ta(
  "pl-es-b2-u11a-fix-verb",
  "transform",
  "Corrige: Nie chodzi o to, że nie chcieć.",
  "Verbo conjugado.",
  ["Nie chodzi o to, że nie chcę."],
);
// SONAR
b.mc(
  "pl-es-b2-u11a-sound-up",
  "sound",
  "¿Cómo suena la primera parte «Nie chodzi o to, że nie chcę,»?",
  "Anuncio.",
  ["La voz sube.", "La voz cae mucho.", "Sin melodía, muy rápido."],
);
b.mc("pl-es-b2-u11a-sound-down", "sound", "¿Cómo suena «tylko nie mogę»?", "Final.", [
  "La voz baja.",
  "La voz sube como pregunta.",
  "Gritando.",
]);
b.tf("pl-es-b2-u11a-sound-dz", "sound", "La «dź» de «chodzi» es un sonido muy suave.", "Dź.", true);
// CULTURA
b.mc(
  "pl-es-b2-u11a-culture-call",
  "culture",
  "Texto: ¿con qué empezó Lucía la conversación?",
  "Przeprosiny.",
  ["Pidiendo perdón.", "Quejándose.", "Contando una receta."],
);
b.mc("pl-es-b2-u11a-culture-food", "culture", "¿Qué cocinó Lucía el sábado?", "Hiszpańska.", [
  "Una tortilla española.",
  "Pierogi.",
  "Bigos.",
]);
b.tf(
  "pl-es-b2-u11a-culture-bare-no",
  "culture",
  "Un «nie mogę» sin más puede sonar seco entre amigos.",
  "Grzeczność.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u11a-write-explain",
  "express",
  "Contesta a un amigo que cree que estás enfadado. Acláralo y propón quedar.",
  "Comprueba: ta sprawa z…, nie chodzi o to, że…, tylko…, propuesta.",
  "Cześć! Co do tej sprawy z twoją imprezą: to nie tak, że się gniewam, tylko w sobotę pracowałem do późna. Nie chodzi o to, że nie chciałem przyjść, tylko nie dałem rady. W gruncie rzeczy bardzo chciałem cię zobaczyć. Może kolacja w piątek? Ja stawiam. Pozdrawiam!",
  ["sprawa z", "nie chodzi o to, że", "tylko", "propozycja"],
  30,
  100,
  9,
);
b.write(
  "pl-es-b2-u11a-write-opinion",
  "express",
  "Escribe qué piensas del teletrabajo, matizando tu opinión.",
  "Comprueba: nie chodzi o to, że…, raczej, w gruncie rzeczy, to nic wielkiego.",
  "Nie chodzi o to, że nie lubię pracy zdalnej, tylko brakuje mi kolegów. Raczej uważam, że dwa dni w domu to ideał. W gruncie rzeczy pracuję tak samo, choć w domu częściej się rozpraszam. To nic wielkiego: przy jasnym planie dnia wszystko działa.",
  ["nie chodzi o to, że", "raczej", "w gruncie rzeczy", "to nic wielkiego"],
  25,
  100,
  9,
);
console.log("B2 11A", b.save(), "unit 11 total", renumber(11, PL));
