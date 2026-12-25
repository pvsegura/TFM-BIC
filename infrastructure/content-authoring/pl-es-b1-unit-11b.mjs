// Polish for Spanish speakers — B1 unit 11B (To, co mnie martwi: to, co declined by case, gdzie, kto… ten…;
// percentages, numerals ≥ 5 and fractions with genitive and singular verb; martwi mnie, że; environment) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-11b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u11-meeting.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(11, "pl-es-b1-unit-11-worries", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u11b-listen-survey",
  "perceive",
  "Diálogo: según la encuesta, ¿cuántos vecinos prefieren un parque?",
  "Sześćdziesiąt procent…",
  ["El 60 %.", "El 40 %.", "La mitad."],
);
b.mc(
  "pl-es-b1-u11b-listen-ryszard",
  "perceive",
  "Diálogo: ¿qué quiere pan Ryszard?",
  "To, czego ta dzielnica potrzebuje…",
  ["Un aparcamiento.", "Un parque.", "Bancos a la sombra."],
);
b.mc(
  "pl-es-b1-u11b-listen-lucia",
  "perceive",
  "Diálogo: ¿qué le preocupa a Lucía?",
  "To, co mnie martwi…",
  ["El calor.", "El ruido.", "El precio de los pisos."],
);
b.tf(
  "pl-es-b1-u11b-listen-cars",
  "perceive",
  "Diálogo: según Tomek, todos los coches que aparcan son del barrio.",
  "Połowa samochodów…",
  false,
);
b.mc(
  "pl-es-b1-u11b-listen-krystyna",
  "perceive",
  "Diálogo: ¿con qué sueña pani Krystyna?",
  "To, o czym marzę…",
  [
    "Con un banco a la sombra.",
    "Con un aparcamiento debajo del parque.",
    "Con una piscina para niños.",
  ],
);
b.mc("pl-es-b1-u11b-listen-vote", "perceive", "Diálogo: ¿cómo termina la votación?", "Większość.", [
  "La mayoría elige el parque.",
  "La mayoría elige el aparcamiento.",
  "Nadie vota.",
]);
// CONECTAR
b.match(
  "pl-es-b1-u11b-match-env",
  "connect",
  "Une cada palabra con su traducción.",
  "El medio ambiente.",
  [
    ["susza", "sequía"],
    ["fala upałów", "ola de calor"],
    ["zanieczyszczenie", "contaminación"],
    ["ankieta", "encuesta"],
  ],
);
b.match(
  "pl-es-b1-u11b-match-bins",
  "connect",
  "Une cada contenedor polaco con lo que se echa.",
  "Los colores en Polonia.",
  [
    ["żółty", "plástico y latas"],
    ["niebieski", "papel y cartón"],
    ["zielony", "vidrio"],
    ["brązowy", "restos de comida"],
  ],
);
b.mc(
  "pl-es-b1-u11b-smog",
  "connect",
  "¿Cuándo es más típico el smog en las ciudades polacas?",
  "Calefacciones.",
  ["En invierno.", "En verano.", "En primavera, por el polen."],
);
b.mc(
  "pl-es-b1-u11b-srodowisko",
  "connect",
  "¿Qué significa środowisko pracy?",
  "Środowisko = también entorno.",
  ["El entorno de trabajo.", "La protección del medio ambiente.", "Las vacaciones del trabajo."],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u11b-to-co",
  "structure",
  "«Lo que me preocupa es el ruido.» ¿Qué eliges?",
  "Martwić: co en nominativo.",
  [
    "To, co mnie martwi, to hałas.",
    "To, czego mnie martwi, to hałas.",
    "Co mnie martwi, jest hałas.",
  ],
);
b.gap(
  "pl-es-b1-u11b-gap-co-cases",
  "structure",
  "Completa con la forma de co: co, czego, o czym.",
  "El caso que pide el verbo.",
  "To, ___ potrzebuję, to czas. To, ___ marzę, to wakacje. To, ___ mnie denerwuje, to korki.",
  [["czego"], ["o czym"], ["co"]],
);
b.mc(
  "pl-es-b1-u11b-czego",
  "structure",
  "«No entiendo lo que dices.» ¿Qué eliges?",
  "Rozumieć con negación: genitivo.",
  ["Nie rozumiem tego, co mówisz.", "Nie rozumiem to, co mówisz.", "Nie rozumiem, czego mówisz."],
);
b.mc(
  "pl-es-b1-u11b-gdzie",
  "structure",
  "«La ciudad donde vivo es muy calurosa.» ¿Qué eliges?",
  "Lugar: gdzie.",
  [
    "Miasto, gdzie mieszkam, jest bardzo gorące.",
    "Miasto, kto mieszkam, jest bardzo gorące.",
    "Miasto, co mieszkam, jest bardzo gorące.",
  ],
);
b.mc(
  "pl-es-b1-u11b-kto-ten",
  "structure",
  "«Quien separa la basura ayuda a todos.» ¿Qué eliges?",
  "Kto…, ten…",
  [
    "Kto segreguje śmieci, ten pomaga wszystkim.",
    "Który segreguje śmieci, pomaga wszystkim.",
    "Co segreguje śmieci, ten pomaga wszystkim.",
  ],
);
b.mc(
  "pl-es-b1-u11b-percent-verb",
  "structure",
  "«El 60 % de los vecinos prefiere un parque.» ¿Qué eliges?",
  "Verbo en singular, genitivo plural.",
  [
    "Sześćdziesiąt procent mieszkańców woli park.",
    "Sześćdziesiąt procent mieszkańcy wolą park.",
    "Sześćdziesiąt procentów mieszkańców wolą park.",
  ],
);
b.gap(
  "pl-es-b1-u11b-gap-past",
  "structure",
  "Completa con głosować en pasado.",
  "Desde cinco: -ło; con większość: singular femenino.",
  "Pięćdziesiąt osób ___ za parkiem. Większość mieszkańców ___ za parkiem.",
  [["głosowało"], ["głosowała"]],
);
b.mc(
  "pl-es-b1-u11b-polowa",
  "structure",
  "«La mitad de los coches no son del barrio.» ¿Qué eliges?",
  "Połowa + genitivo + singular.",
  [
    "Połowa samochodów nie jest z dzielnicy.",
    "Połowa samochody nie są z dzielnicy.",
    "Połowa samochodów nie są z dzielnicy.",
  ],
);
b.tf(
  "pl-es-b1-u11b-procent",
  "structure",
  "Procent no cambia detrás de un número: dwa procent, pięć procent.",
  "Invariable.",
  true,
);
b.tf(
  "pl-es-b1-u11b-subjunctive",
  "structure",
  "Como en español, tras martwi mnie, że… el polaco usa una forma especial del verbo, parecida al subjuntivo.",
  "Indicativo normal.",
  false,
);
b.order(
  "pl-es-b1-u11b-order-to-co",
  "structure",
  "Ordena: Lo que necesito es un banco a la sombra.",
  "To, czego…, to…",
  ["To, czego", "potrzebuję,", "to ławka", "w cieniu."],
);
b.order(
  "pl-es-b1-u11b-order-percent",
  "structure",
  "Ordena: Un tercio de las familias no tiene coche.",
  "Jedna trzecia + genitivo.",
  ["Jedna trzecia", "rodzin", "nie ma", "samochodu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u11b-to-to-co",
  "transform",
  "Destácalo con to, co…, to…: Martwi mnie zanieczyszczenie powietrza.",
  "To, co mnie martwi…",
  ["To, co mnie martwi, to zanieczyszczenie powietrza."],
);
b.ta(
  "pl-es-b1-u11b-to-czego",
  "transform",
  "Destácalo con to, czego…, to…: Potrzebuję spokoju.",
  "Potrzebować + genitivo.",
  ["To, czego potrzebuję, to spokój."],
);
b.ta(
  "pl-es-b1-u11b-to-gdzie",
  "transform",
  "Une con gdzie: To jest park. Bawiłem się tu jako dziecko.",
  "To jest park, gdzie…",
  [
    "To jest park, gdzie bawiłem się jako dziecko.",
    "To jest park, gdzie się bawiłem jako dziecko.",
  ],
);
b.ta(
  "pl-es-b1-u11b-to-zeby",
  "transform",
  "Empieza por Martwi mnie, że: Dzieci bawią się na ulicy.",
  "Indicativo, sin cambios.",
  ["Martwi mnie, że dzieci bawią się na ulicy.", "Martwi mnie, że dzieci się bawią na ulicy."],
);
b.ta(
  "pl-es-b1-u11b-translate-half",
  "transform",
  "Dilo en polaco: La mitad de los vecinos no tiene coche.",
  "Połowa + genitivo.",
  ["Połowa mieszkańców nie ma samochodu.", "Połowa sąsiadów nie ma samochodu."],
);
b.ta(
  "pl-es-b1-u11b-translate-favour",
  "transform",
  "Pregunta en la reunión: ¿Quién está a favor del parque?",
  "Kto jest za…?",
  ["Kto jest za parkiem?"],
);
// SONAR
b.mc(
  "pl-es-b1-u11b-sound-60",
  "sound",
  "¿Cómo suena sześćdziesiąt?",
  "Sz, ść, dzi, ą delante de t.",
  ["[shesh-DZHE-shont]", "[ses-DZIE-siat]", "[shest-dzie-SIONT]"],
);
b.mc("pl-es-b1-u11b-sound-wiekszosc", "sound", "¿Cómo suena większość?", "Ę delante de k: «en».", [
  "[VIENK-shoshch]",
  "[VIENS-kosch]",
  "[vie-KSHOST]",
]);
b.tf(
  "pl-es-b1-u11b-sound-trzecia",
  "sound",
  "En trzecia, trz suena [tsh], como en trzy.",
  "Rz tras t: sz.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u11b-culture-smog",
  "culture",
  "Según el texto, ¿qué cambió la situación del smog?",
  "To, co zmieniło sytuację…",
  [
    "Nuevas normas y el cambio de estufas viejas.",
    "El cierre de todas las fábricas.",
    "La prohibición de los coches.",
  ],
);
b.mc(
  "pl-es-b1-u11b-culture-budzet",
  "culture",
  "¿Qué es el budżet obywatelski?",
  "Presupuesto participativo.",
  [
    "Un presupuesto en el que los vecinos proponen y votan proyectos.",
    "Un impuesto para el barrio.",
    "La pensión de los jubilados.",
  ],
);
b.tf(
  "pl-es-b1-u11b-read-balcony",
  "culture",
  "Texto Smog, upał i zieleń: quien tiene balcón a menudo lo convierte en un pequeño jardín.",
  "Ten, kto ma balkon…",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b1-u11b-write-meeting",
  "express",
  "Escribe tu intervención en una reunión de vecinos sobre un problema del barrio.",
  "Comprueba: to, co / czego / o czym…, to…; gdzie; porcentaje o fracción con verbo en singular; martwi mnie, że…",
  "Dobry wieczór państwu. Mieszkam na ulicy Długiej, gdzie są trzy bary otwarte do trzeciej w nocy. To, co mnie martwi, to nie bary, ale hałas na ulicy. Według ankiety siedemdziesiąt procent mieszkańców źle śpi w lecie. Połowa z nich ma małe dzieci. Martwi mnie, że dzieci nie mogą odpocząć. Rozmawiałem z właścicielem jednego baru i chce pomóc. To, czego potrzebujemy, to zamykanie ogródków o pierwszej.",
  ["to, co… to…", "gdzie", "procent / połowa", "martwi mnie, że"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u11b-write-environment",
  "express",
  "¿Qué haces por el medio ambiente en tu vida diaria? ¿Y qué te preocupa?",
  "Comprueba: to, co…, kto…, ten…, martwi mnie, że…, vocabulario del medio ambiente.",
  "To, co robię każdego dnia, to segregowanie śmieci: plastik do żółtego pojemnika, papier do niebieskiego, a szkło do zielonego. Staram się oszczędzać wodę i prawie nie jeżdżę samochodem. W mieście, gdzie mieszkam, są rowery miejskie, a kto nimi jeździ, ten szybciej dojeżdża do pracy. To, co mnie martwi najbardziej, to upały: każde lato jest gorsze. Martwi mnie też, że wiele osób nie segreguje śmieci, bo myśli, że to nic nie zmienia.",
  ["to, co…", "kto…, ten…", "martwi mnie, że", "vocabulario del medio ambiente"],
  50,
  120,
  9,
);
console.log("B1 11B", b.save(), "unit 11 total", renumber(11, PL));
