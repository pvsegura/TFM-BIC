// Polish for Spanish speakers — B2 unit 11B (Im więcej czytam, tym mniej wierzę: im… tym, collective numerals
// dwoje / troje, argumentative text, debate about media) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-11b.mjs
// No image block until b2-u11-debate-pl.webp (prompt in b2-unit-11b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(11, "pl-es-b2-unit-11-debate", 400, PL);
// PERCIBIR
b.mc("pl-es-b2-u11b-listen-topic", "perceive", "Diálogo: ¿sobre qué discuten?", "Sieć.", [
  "Sobre si las redes sirven para informarse.",
  "Sobre el teletrabajo.",
  "Sobre dónde comer.",
]);
b.mc(
  "pl-es-b2-u11b-listen-marek",
  "perceive",
  "Diálogo: ¿por qué lee Marek en la red?",
  "Darmowe.",
  ["Porque es rápido y gratis.", "Porque nunca se equivoca.", "Porque no hay periódicos."],
);
b.mc("pl-es-b2-u11b-listen-lucia", "perceive", "Diálogo: ¿qué hace Lucía?", "Źródła.", [
  "Compara dos fuentes.",
  "Deja de leer.",
  "Cree la primera noticia.",
]);
b.mc(
  "pl-es-b2-u11b-listen-agnieszka",
  "perceive",
  "Diálogo: ¿qué dice Agnieszka de los periódicos?",
  "Redaktorów.",
  ["Tienen redactores y corrigen errores.", "No se equivocan nunca.", "Los paga Marek."],
);
b.tf(
  "pl-es-b2-u11b-listen-friends",
  "perceive",
  "Diálogo: tres conocidos de Marek han picado.",
  "Troje.",
  true,
);
b.tf(
  "pl-es-b2-u11b-listen-screen",
  "perceive",
  "Diálogo: para Lucía el problema es la pantalla.",
  "Pytać.",
  false,
);
// CONECTAR
b.match("pl-es-b2-u11b-match-words", "connect", "Une cada palabra con su traducción.", "Media.", [
  ["źródło", "la fuente"],
  ["sprawdzać", "comprobar"],
  ["prostować", "rectificar"],
  ["dać się nabrać", "picar"],
]);
b.mc("pl-es-b2-u11b-conclusion", "connect", "¿Qué expresión introduce la conclusión?", "Final.", [
  "Krótko mówiąc",
  "Po pierwsze",
  "Po drugie",
]);
b.mc(
  "pl-es-b2-u11b-other-side",
  "connect",
  "¿Qué expresión introduce la otra postura?",
  "Contraste.",
  ["Z drugiej strony", "Po pierwsze", "Na koniec"],
);
b.tf(
  "pl-es-b2-u11b-soft",
  "connect",
  "«Nie do końca się zgadzam» es una forma suave de discrepar.",
  "Grzeczność.",
  true,
);
// ESTRUCTURAR
b.mc("pl-es-b2-u11b-im", "structure", "___ więcej czytam, tym mniej wierzę.", "Primera parte.", [
  "Im",
  "Jak",
  "Tym",
]);
b.mc("pl-es-b2-u11b-tym", "structure", "Im szybciej, ___ lepiej.", "Segunda parte.", [
  "tym",
  "im",
  "to że",
]);
b.mc("pl-es-b2-u11b-dwoje", "structure", "Un hombre y una mujer: ___ redaktorów.", "Grupo mixto.", [
  "dwoje",
  "dwóch",
  "dwie",
]);
b.mc("pl-es-b2-u11b-verb", "structure", "Troje dzieci ___ w ogrodzie.", "Concordancia.", [
  "bawi się",
  "bawią się",
  "bawicie się",
]);
b.mc("pl-es-b2-u11b-case", "structure", "Mam czworo ___.", "Genitivo.", [
  "dzieci",
  "dziecko",
  "dziećmi",
]);
b.gap(
  "pl-es-b2-u11b-gap-im",
  "structure",
  "Completa: im, tym, lepiej.",
  "Proporción.",
  "___ więcej ćwiczysz, ___ ___ mówisz.",
  [["Im"], ["tym"], ["lepiej"]],
);
b.gap(
  "pl-es-b2-u11b-gap-connectors",
  "structure",
  "Completa: pierwsze, strony, mówiąc.",
  "Conectores.",
  "Po ___ to tanie. Z drugiej ___ trzeba to sprawdzać. Krótko ___, warto uważać.",
  [["pierwsze"], ["strony"], ["mówiąc"]],
);
b.tf(
  "pl-es-b2-u11b-omit-tym",
  "structure",
  "En polaco se puede omitir «tym» sin problema.",
  "Dos marcas.",
  false,
);
b.tf(
  "pl-es-b2-u11b-men",
  "structure",
  "Para un grupo solo de hombres se usa «dwóch», no «dwoje».",
  "Sexo.",
  true,
);
b.match("pl-es-b2-u11b-match-halves", "structure", "Une el principio con el final.", "Sentido.", [
  ["Im więcej biegam,", "tym bardziej się męczę."],
  ["Im mniej śpię,", "tym gorzej pracuję."],
  ["Troje dzieci", "bawi się."],
  ["Czytamy", "we dwoje."],
]);
b.order(
  "pl-es-b2-u11b-order-believe",
  "structure",
  "Ordena: Cuanto más leo, menos me lo creo.",
  "Im… tym…",
  ["Im więcej", "czytam,", "tym mniej", "wierzę."],
);
b.order(
  "pl-es-b2-u11b-order-children",
  "structure",
  "Ordena: Tres niños juegan en casa.",
  "Troje.",
  ["Troje", "dzieci", "bawi się", "w domu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u11b-to-im-1",
  "transform",
  "Une con «im… tym…» : Mało śpię. Źle pracuję. Empieza: Im mniej…",
  "Proporción.",
  ["Im mniej śpię, tym gorzej pracuję."],
);
b.ta("pl-es-b2-u11b-translate-soon", "transform", "Di en polaco: Cuanto antes, mejor.", "Tiempo.", [
  "Im prędzej, tym lepiej.",
  "Im szybciej, tym lepiej.",
]);
b.ta(
  "pl-es-b2-u11b-translate-kids",
  "transform",
  "Di en polaco, con numeral colectivo: Tengo dos hijos (niño y niña).",
  "Dzieci.",
  ["Mam dwoje dzieci."],
);
b.ta(
  "pl-es-b2-u11b-formal",
  "transform",
  "Sustituye «myślę, że» por «moim zdaniem»: Myślę, że to ważne.",
  "Opinión.",
  ["Moim zdaniem to jest ważne.", "Moim zdaniem to ważne."],
);
b.ta(
  "pl-es-b2-u11b-fix-tym",
  "transform",
  "Corrige: Im więcej czytam, mniej wierzę.",
  "Segunda marca.",
  ["Im więcej czytam, tym mniej wierzę."],
);
b.ta("pl-es-b2-u11b-fix-verb", "transform", "Corrige: Troje studentów czekają.", "Concordancia.", [
  "Troje studentów czeka.",
]);
// SONAR
b.mc(
  "pl-es-b2-u11b-sound-rise",
  "sound",
  "¿Cómo suena la primera parte «Im więcej czytam,»?",
  "Coma.",
  ["La voz sube.", "La voz cae mucho.", "Sin pausa ni melodía."],
);
b.mc("pl-es-b2-u11b-sound-fall", "sound", "¿Cómo suena «tym mniej wierzę»?", "Final.", [
  "La voz baja.",
  "La voz sube como pregunta.",
  "En susurro.",
]);
b.tf(
  "pl-es-b2-u11b-sound-dwoje",
  "sound",
  "La «j» de «dwoje» suena como la «y» de «rey».",
  "Dwoje.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u11b-culture-turn",
  "culture",
  "Texto: ¿cómo suelen ser las discusiones en la oficina?",
  "Zdanie.",
  [
    "Calurosas, pero se espera a que el otro termine.",
    "Siempre a gritos y a la vez.",
    "En silencio.",
  ],
);
b.mc("pl-es-b2-u11b-culture-marek", "culture", "Texto: ¿qué hizo Marek al final?", "Źródło.", [
  "Comprobó una noticia en una segunda fuente.",
  "Borró su cuenta.",
  "Compró un periódico.",
]);
b.tf(
  "pl-es-b2-u11b-culture-pan",
  "culture",
  "Con desconocidos se discrepa usando Pan y Pani.",
  "Forma.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u11b-write-essay",
  "express",
  "Escribe un texto argumentativo breve: ¿deben prohibirse los móviles en clase?",
  "Comprueba: moim zdaniem, po pierwsze, z drugiej strony, im… tym…, krótko mówiąc.",
  "Moim zdaniem telefony powinny być zakazane na lekcjach. Po pierwsze rozpraszają: im częściej uczeń patrzy w ekran, tym mniej słucha. Po drugie niektórzy używają ich, żeby dokuczać innym. Z drugiej strony mogą pomóc w szukaniu informacji. Krótko mówiąc, lepiej pozwalać na nie tylko wtedy, gdy prosi o to nauczyciel.",
  ["moim zdaniem", "po pierwsze / po drugie", "z drugiej strony", "im… tym…", "krótko mówiąc"],
  35,
  110,
  9,
);
b.write(
  "pl-es-b2-u11b-write-reply",
  "express",
  "Contesta a un amigo que se cree todo lo que lee en la red.",
  "Comprueba: rozumiem, ale…, im… tym…, consejo sobre las fuentes.",
  "Rozumiem, że sieć jest wygodna, ale im szybciej dociera wiadomość, tym rzadziej ktoś ją sprawdza. Zanim ją prześlesz, poszukaj drugiego źródła. Im więcej wersji znasz, tym łatwiej ocenić, co jest prawdą. Może kiedyś sprawdzimy coś razem, we dwoje?",
  ["rozumiem, ale", "im… tym…", "źródło", "propozycja"],
  25,
  100,
  9,
);
console.log("B2 11B", b.save(), "unit 11 total", renumber(11, PL));
