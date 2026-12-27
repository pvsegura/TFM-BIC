// Polish for Spanish speakers — C1 unit 4B (Celem pracy jest…: the final presentation — celem pracy jest + verbal
// noun, przeprowadzić badanie, dokonać + gen., w celu / w wyniku / na podstawie / podczas + gen., ze względu na + acc.,
// w związku z + instr., należy podkreślić, nie chodzi o…, lecz o…, podsumowując) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-4b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u4-presentation-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(4, "pl-es-c1-unit-4-presentation", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u4b-listen-goal",
  "perceive",
  "Diálogo: ¿cuál es el objetivo del trabajo de Lucía?",
  "Celem pracy jest…",
  [
    "Mostrar por qué los españoles aprenden polaco.",
    "Comparar la gramática polaca y la española.",
    "Describir la Universidad de Varsovia.",
  ],
);
b.mc(
  "pl-es-c1-u4b-listen-method",
  "perceive",
  "Diálogo: ¿qué método usó Lucía?",
  "Badanie ankietowe.",
  [
    "Una encuesta entre cuarenta personas y su análisis.",
    "Entrevistas con profesores de polaco.",
    "El análisis de libros de texto.",
  ],
);
b.mc(
  "pl-es-c1-u4b-listen-reason",
  "perceive",
  "Diálogo: ¿cuál es el motivo más frecuente para aprender polaco?",
  "Na pierwszym miejscu.",
  ["El trabajo.", "La pareja polaca.", "El turismo."],
);
b.mc(
  "pl-es-c1-u4b-listen-quit",
  "perceive",
  "Diálogo: ¿por qué abandonan muchos el estudio?",
  "Dwie przyczyny.",
  [
    "Por la falta de tiempo y la gramática difícil.",
    "Por la pronunciación.",
    "Por el precio de los cursos.",
  ],
);
b.tf(
  "pl-es-c1-u4b-listen-pronunciation",
  "perceive",
  "Diálogo: muchos encuestados mencionaron la pronunciación como el mayor problema.",
  "Prawie nikt.",
  false,
);
b.mc(
  "pl-es-c1-u4b-listen-end",
  "perceive",
  "Diálogo: ¿qué pasa al final?",
  "Komisja się naradza.",
  [
    "Lucía sale de la sala y la comisión delibera.",
    "Le dan la nota inmediatamente.",
    "Tiene que repetir la presentación.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u4b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["próba", "muestra"],
    ["stwierdzić", "afirmar"],
    ["ustalić", "determinar"],
    ["naradzić się", "deliberar"],
  ],
);
b.mc("pl-es-c1-u4b-dokonac", "connect", "Elige la forma correcta.", "Dokonać + genitivo.", [
  "Dokonałam analizy wyników.",
  "Dokonałam analizę wyników.",
  "Dokonałam analizą wyników.",
]);
b.mc("pl-es-c1-u4b-rezygnowac", "connect", "Elige la forma correcta.", "Rezygnować z + genitivo.", [
  "Wiele osób rezygnuje z nauki.",
  "Wiele osób rezygnuje naukę.",
  "Wiele osób rezygnuje z nauką.",
]);
b.mc(
  "pl-es-c1-u4b-wymienic",
  "connect",
  "¿Qué significa wymienić en Nikt nie wymienił wymowy?",
  "Contexto.",
  ["Mencionar.", "Cambiar dinero.", "Pronunciar."],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u4b-celem",
  "structure",
  "Elige la frase más adecuada para un texto académico.",
  "Sustantivo verbal en nominativo.",
  [
    "Celem pracy jest pokazanie, dlaczego…",
    "Celem pracy jest pokazać, dlaczego…",
    "Celem pracy jest pokazania, dlaczego…",
  ],
);
b.mc(
  "pl-es-c1-u4b-w-celu",
  "structure",
  "«Para mantener la motivación…» ¿Qué eliges?",
  "W celu + genitivo.",
  ["W celu utrzymania motywacji…", "W celu utrzymanie motywacji…", "W celu utrzymaniem motywacji…"],
);
b.mc(
  "pl-es-c1-u4b-ze-wzgledu",
  "structure",
  "«Por falta de tiempo…» ¿Qué eliges?",
  "Ze względu na + acusativo.",
  ["Ze względu na brak czasu…", "Ze względu na braku czasu…", "Ze względu brak czasu…"],
);
b.mc(
  "pl-es-c1-u4b-zwiazek",
  "structure",
  "«Debido al cierre de la escuela…» ¿Qué eliges?",
  "W związku z + instrumental.",
  [
    "W związku z zamknięciem szkoły…",
    "W związku z zamknięcia szkoły…",
    "W związku zamknięcie szkoły…",
  ],
);
b.mc(
  "pl-es-c1-u4b-podczas",
  "structure",
  "«Durante la redacción del trabajo…» ¿Qué eliges?",
  "Podczas + genitivo.",
  ["Podczas pisania pracy…", "Podczas pisaniem pracy…", "Podczas pisanie pracy…"],
);
b.mc("pl-es-c1-u4b-lecz", "structure", "Elige la frase correcta.", "Nie chodzi o…, lecz o…", [
  "Nie chodzi o uogólnianie, lecz o wskazanie tendencji.",
  "Nie chodzi o uogólniania, lecz o wskazania tendencji.",
  "Nie chodzi uogólnianie, lecz wskazanie tendencji.",
]);
b.tf(
  "pl-es-c1-u4b-dokonac-equiv",
  "structure",
  "Dokonałam analizy significa lo mismo que przeanalizowałam, pero en estilo más formal.",
  "Verbo «vacío».",
  true,
);
b.match(
  "pl-es-c1-u4b-match-cases",
  "structure",
  "Une cada fórmula con el caso que rige.",
  "Rección.",
  [
    ["na podstawie", "genitivo"],
    ["ze względu na", "acusativo"],
    ["w związku z", "instrumental"],
    ["celem pracy jest", "nominativo"],
  ],
);
b.gap(
  "pl-es-c1-u4b-gap-genitive",
  "structure",
  "Completa con el genitivo de: badanie, rozmowy, czytanie.",
  "W wyniku, na podstawie, podczas + genitivo.",
  "Na podstawie ___ można stwierdzić, że… W wyniku ___ ustaliłam dwie przyczyny. Podczas ___ robiłam notatki.",
  [["badania"], ["rozmów"], ["czytania"]],
);
b.gap(
  "pl-es-c1-u4b-gap-formulas",
  "structure",
  "Completa: należy, warto, podsumowując.",
  "Fórmulas de la presentación.",
  "___ podkreślić, że próba jest mała. ___ zauważyć, że nikt nie wymienił wymowy. ___, Hiszpanie uczą się polskiego z powodów praktycznych.",
  [["Należy"], ["Warto"], ["Podsumowując"]],
);
b.order(
  "pl-es-c1-u4b-order-method",
  "structure",
  "Ordena: Para ello realicé una encuesta entre cuarenta personas.",
  "W tym celu.",
  ["W tym celu", "przeprowadziłam", "badanie ankietowe", "wśród czterdziestu osób."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u4b-to-dokonac",
  "transform",
  "Reescribe en estilo formal con dokonać: Przeanalizowałam wyniki.",
  "Dokonać + genitivo.",
  ["Dokonałam analizy wyników.", "Dokonałem analizy wyników."],
);
b.ta(
  "pl-es-c1-u4b-to-celem",
  "transform",
  "Reescribe en estilo académico: Chcę opisać, jak Polacy spędzają wolny czas.",
  "Celem pracy jest + sustantivo verbal.",
  [
    "Celem pracy jest opisanie, jak Polacy spędzają wolny czas.",
    "Celem mojej pracy jest opisanie, jak Polacy spędzają wolny czas.",
  ],
);
b.ta(
  "pl-es-c1-u4b-fix-w-celu",
  "transform",
  "Corrige el error: W celu zebranie danych przeprowadziłam ankietę.",
  "Genitivo.",
  ["W celu zebrania danych przeprowadziłam ankietę."],
);
b.ta(
  "pl-es-c1-u4b-fix-wzgledu",
  "transform",
  "Corrige el error: Ze względu na trudnej gramatyki wiele osób rezygnuje.",
  "Acusativo.",
  ["Ze względu na trudną gramatykę wiele osób rezygnuje."],
);
b.ta(
  "pl-es-c1-u4b-translate-cabe",
  "transform",
  "Di en polaco: Cabe destacar que la muestra es pequeña.",
  "Należy podkreślić.",
  ["Należy podkreślić, że próba jest mała.", "Należy podkreślić, że próba jest niewielka."],
);
b.ta(
  "pl-es-c1-u4b-answer",
  "transform",
  "Responde a una pregunta crítica: reconoce la observación y admite que la muestra es pequeña. Empieza con To słuszna uwaga.",
  "Rzeczywiście…",
  [
    "To słuszna uwaga. Rzeczywiście, próba jest niewielka.",
    "To słuszna uwaga. Rzeczywiście, próba jest mała.",
  ],
);
// SONAR
b.mc("pl-es-c1-u4b-sound-celem", "sound", "¿Cómo suena la c de Celem?", "c = ts.", [
  "[ts]",
  "[k]",
  "[θ]",
]);
b.mc("pl-es-c1-u4b-sound-utrzymania", "sound", "¿Dónde va el acento en utrzymania?", "Penúltima.", [
  "u-trzy-MA-nia",
  "u-TRZY-ma-nia",
  "U-trzy-ma-nia",
]);
b.tf(
  "pl-es-c1-u4b-sound-pause",
  "sound",
  "Conviene hacer una pausa después de Podsumowując antes de dar la conclusión.",
  "Pausa.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u4b-culture-recenzent",
  "culture",
  "Texto: ¿quién evalúa el trabajo además del promotor?",
  "Recenzja.",
  [
    "Un recenzent, que lee el trabajo y escribe un informe.",
    "Los compañeros de clase.",
    "El rector de la universidad.",
  ],
);
b.tf(
  "pl-es-c1-u4b-culture-public",
  "culture",
  "En Polonia la obrona suele ser un acto con mucho público, como en España.",
  "Normalmente solo la comisión.",
  false,
);
b.mc(
  "pl-es-c1-u4b-culture-mgr",
  "culture",
  "¿Qué significa la abreviatura mgr antes de un nombre?",
  "Título.",
  ["Magister.", "Doctor.", "Director."],
);
// EXPRESAR
b.write(
  "pl-es-c1-u4b-write-presentation",
  "express",
  "Escribe en polaco el texto de una breve presentación de los resultados de un pequeño estudio. Usa Celem pracy jest, przeprowadzić badanie, na podstawie, należy podkreślić, ze względu na y Podsumowując.",
  "Comprueba: sustantivo verbal tras Celem pracy jest, genitivo tras w celu / na podstawie / w wyniku, acusativo tras ze względu na, Dziękuję za uwagę al final.",
  "Celem pracy jest opisanie, jak moi współpracownicy dojeżdżają do pracy. W tym celu przeprowadziłam badanie ankietowe wśród dwudziestu osób. Na podstawie wyników można stwierdzić, że większość jeździ tramwajem. Należy podkreślić, że prawie nikt nie jeździ rowerem ze względu na brak ścieżek rowerowych. Warto zauważyć, że kierowcy narzekają na korki. Podsumowując, w celu poprawienia sytuacji firma powinna wspierać dojazdy rowerem. Dziękuję za uwagę.",
  ["fórmulas académicas", "rección correcta", "estructura"],
  50,
  120,
  9,
);
b.write(
  "pl-es-c1-u4b-write-answer",
  "express",
  "Un miembro de la comisión pregunta: «Czy nie uważa pani, że badanie dotyczy zbyt wąskiej grupy?». Escribe tu respuesta: reconoce la observación, admite el límite, explica el objetivo y propón un estudio futuro.",
  "Comprueba: To słuszna uwaga, Rzeczywiście…, nie chodzi o…, lecz o…, w przyszłości warto…, tono cortés y seguro.",
  "To słuszna uwaga. Rzeczywiście, badanie objęło tylko jedną firmę i nie pozwala na uogólnianie wyników. Dlatego nie chodzi o opisanie sytuacji w całym mieście, lecz o pokazanie jednego przykładu. W przyszłości warto byłoby przeprowadzić badanie na większej próbie.",
  ["estructura de la respuesta", "cautela", "registro"],
  30,
  90,
  9,
);
planImages([
  {
    asset: "c1-u4-presentation-pl.webp",
    prompt:
      "A small seminar room at the University of Warsaw: a young dark-haired Spanish woman in a smart dark blazer stands presenting next to a projected slide with a simple pie chart (no readable text), a Polish woman professor in her fifties with short grey hair and a man in his forties with glasses sit behind a table with papers and listen, a vase of flowers on the table, tall windows with a green June courtyard outside, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 4B", b.save(), "unit 4 total", renumber(4, PL));
