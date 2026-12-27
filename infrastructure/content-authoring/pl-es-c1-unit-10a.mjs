// Polish for Spanish speakers — C1 unit 10A (Wyjechawszy na korytarz…: participle clauses in depth — -ąc and
// -wszy / -łszy, same-subject rule, cause with nie mając / będąc) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-10a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u10-vacuum-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(10, "pl-es-c1-unit-10-vacuum", 0, PL);
// PERCIBIR
b.mc("pl-es-c1-u10a-listen-who", "perceive", "Diálogo: ¿qué ha desaparecido?", "Najnowszy model.", [
  "La aspiradora de Tomek",
  "El gato de Tomek",
  "El teléfono de Ewa",
]);
b.mc(
  "pl-es-c1-u10a-listen-clean",
  "perceive",
  "Diálogo: ¿por qué no había suciedad en el salón?",
  "Sam posprzątałem.",
  ["Tomek había limpiado antes.", "El robot ya había pasado ayer.", "Nadie vive allí."],
);
b.mc("pl-es-c1-u10a-listen-door", "perceive", "Diálogo: ¿cómo salió del piso?", "Un descuido.", [
  "Por la puerta, que estaba abierta",
  "Por la ventana",
  "En la mochila de Lucía",
]);
b.mc("pl-es-c1-u10a-listen-end", "perceive", "Diálogo: ¿dónde está ahora?", "Numer pięć.", [
  "En casa del señor Zbyszek",
  "En el ascensor",
  "En la tienda",
]);
b.mc(
  "pl-es-c1-u10a-listen-plate",
  "perceive",
  "Diálogo: ¿con qué lo confunde el señor Zbyszek?",
  "Es redondo.",
  ["Con un plato", "Con un gato", "Con un sombrero"],
);
b.tf(
  "pl-es-c1-u10a-listen-return",
  "perceive",
  "Diálogo: el señor Zbyszek lo devuelve inmediatamente.",
  "Dopiero po obiedzie.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c1-u10a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["odkurzacz", "aspiradora"],
    ["urządzenie", "dispositivo"],
    ["korytarz", "pasillo"],
    ["zniknąć", "desaparecer"],
  ],
);
b.mc(
  "pl-es-c1-u10a-odkryc",
  "connect",
  "«Los científicos descubrieron un nuevo planeta.» ¿Qué eliges?",
  "Nuevo para la ciencia.",
  [
    "Naukowcy odkryli nową planetę.",
    "Naukowcy zakryli nową planetę.",
    "Naukowcy włączyli nową planetę.",
  ],
);
b.mc(
  "pl-es-c1-u10a-wlaczyc",
  "connect",
  "Przed snem proszę wyłączyć telefon. ¿Qué te piden?",
  "Wy-, no w-.",
  ["Que apagues el teléfono.", "Que enciendas el teléfono.", "Que cargues el teléfono."],
);
b.tf(
  "pl-es-c1-u10a-polon",
  "connect",
  "El polonio debe su nombre a Polonia.",
  "Skłodowska-Curie.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u10a-aspect",
  "structure",
  "___ list, od razu odpisała. (primero lo leyó entero)",
  "Acción anterior.",
  ["Przeczytawszy", "Przeczytając", "Czytawszy"],
);
b.mc(
  "pl-es-c1-u10a-simultaneous",
  "structure",
  "«Trabaja escuchando música.» ¿Qué eliges?",
  "A la vez.",
  ["Pracuje, słuchając muzyki.", "Pracuje, posłuchawszy muzyki.", "Pracuje, słuchający muzyki."],
);
b.mc(
  "pl-es-c1-u10a-lszy",
  "structure",
  "¿Cuál es la forma de wejść?",
  "Wszedł acaba en consonante + ł.",
  ["wszedłszy", "wejściwszy", "wchodziwszy"],
);
b.mc(
  "pl-es-c1-u10a-subject",
  "structure",
  "¿Qué frase es correcta?",
  "¿Quién hace las dos cosas?",
  [
    "Jadąc tramwajem, zgubiłam rękawiczkę.",
    "Jadąc tramwajem, zginęła mi rękawiczka.",
    "Jadąc tramwajem, rękawiczka spadła mi na podłogę.",
  ],
);
b.mc(
  "pl-es-c1-u10a-rain",
  "structure",
  "¿Por qué es incorrecto Spacując, zaczął padać śnieg?",
  "Regla de oro.",
  [
    "Porque parece que quien pasea es la nieve.",
    "Porque spacerować no tiene forma en -ąc.",
    "Porque falta la palabra który.",
  ],
);
b.mc(
  "pl-es-c1-u10a-cause",
  "structure",
  "Nie znając języka, bał się pytać. ¿Qué expresa la primera parte?",
  "Pregunta ¿por qué?",
  ["Causa", "Finalidad", "Comparación"],
);
b.mc(
  "pl-es-c1-u10a-bedac",
  "structure",
  "«Estando en Varsovia, visité el castillo.» ¿Qué eliges?",
  "Być es irregular.",
  [
    "Będąc w Warszawie, zwiedziłam zamek.",
    "Jestąc w Warszawie, zwiedziłam zamek.",
    "Bywszy w Warszawie, zwiedziłam zamek.",
  ],
);
b.match(
  "pl-es-c1-u10a-match-forms",
  "structure",
  "Une cada verbo con su participio.",
  "Mira el pasado.",
  [
    ["wrócić", "wróciwszy"],
    ["znaleźć", "znalazłszy"],
    ["szukać", "szukając"],
    ["być", "będąc"],
  ],
);
b.gap(
  "pl-es-c1-u10a-gap-ac",
  "structure",
  "Completa con la forma en -ąc: mieć, wiedzieć, czekać.",
  "Parte de oni mają, wiedzą, czekają.",
  "Nie ___ parasola, zmokliśmy. Nie ___, co robić, zadzwoniła do mamy. ___ na autobus, zjadł kanapkę.",
  [["mając"], ["wiedząc"], ["Czekając"]],
);
b.gap(
  "pl-es-c1-u10a-gap-wszy",
  "structure",
  "Completa con -wszy o -łszy: zamknąć, zjeść, usłyszeć.",
  "Vocal o consonante en el pasado.",
  "___ drzwi, wyszedł. ___ śniadanie, zasnął znowu. ___ hałas, wstała z łóżka.",
  [["Zamknąwszy"], ["Zjadłszy"], ["Usłyszawszy"]],
);
b.tf(
  "pl-es-c1-u10a-nalezy",
  "structure",
  "Wychodząc z pokoju, należy zgasić światło es una frase aceptada.",
  "Con należy, trzeba, można.",
  true,
);
b.order(
  "pl-es-c1-u10a-order-report",
  "structure",
  "Ordena: No habiendo encontrado a nadie, el robot volvió a casa.",
  "Primero la acción anterior.",
  ["Nie znalazłszy", "nikogo,", "robot", "wrócił do domu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u10a-to-ac",
  "transform",
  "Reformula con -ąc: Kiedy wracała z pracy, kupiła chleb.",
  "Mismo sujeto, a la vez.",
  ["Wracając z pracy, kupiła chleb."],
);
b.ta(
  "pl-es-c1-u10a-to-wszy",
  "transform",
  "Reformula con -wszy: Kiedy otworzył okno, usiadł do pracy.",
  "Otworzył → otworzy…",
  ["Otworzywszy okno, usiadł do pracy."],
);
b.ta(
  "pl-es-c1-u10a-to-cause",
  "transform",
  "Reformula con -ąc: Ponieważ nie miał pieniędzy, poszedł pieszo.",
  "Causa con negación.",
  ["Nie mając pieniędzy, poszedł pieszo."],
);
b.ta(
  "pl-es-c1-u10a-fix-rain",
  "transform",
  "Corrige con kiedy (habla una mujer): Wracając do domu, zaczął padać deszcz.",
  "Imperfectivo en pasado, primera persona.",
  ["Kiedy wracałam do domu, zaczął padać deszcz.", "Gdy wracałam do domu, zaczął padać deszcz."],
);
b.ta(
  "pl-es-c1-u10a-to-spoken",
  "transform",
  "Dilo como en una charla, con kiedy: Zjadłszy obiad, poszła spać.",
  "Pasado perfectivo.",
  [
    "Kiedy zjadła obiad, poszła spać.",
    "Kiedy już zjadła obiad, poszła spać.",
    "Gdy zjadła obiad, poszła spać.",
  ],
);
b.ta(
  "pl-es-c1-u10a-fix-form",
  "transform",
  "Corrige el error: Nie mający klucza, czekał na schodach.",
  "Forma invariable.",
  ["Nie mając klucza, czekał na schodach."],
);
// SONAR
b.mc("pl-es-c1-u10a-sound-ac", "sound", "¿Cómo termina mając?", "Ą ante c.", [
  "[onts]",
  "[ak]",
  "[om]",
]);
b.mc(
  "pl-es-c1-u10a-sound-wszy",
  "sound",
  "¿Cómo suena la w de wróciwszy, la segunda?",
  "Ante sz.",
  ["Como f", "Como v sonora", "Como u"],
);
b.tf(
  "pl-es-c1-u10a-sound-l",
  "sound",
  "En znalazłszy, la ł apenas se oye.",
  "Entre consonantes.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u10a-culture-smell",
  "culture",
  "Informe: ¿qué detectó el robot al pasar por el piso cinco?",
  "Dos cosas.",
  ["Olor a bigos y un suelo muy sucio", "Una fuga de gas", "Otro robot"],
);
b.mc(
  "pl-es-c1-u10a-culture-deal",
  "culture",
  "Informe: ¿a qué acuerdo llegan?",
  "Wtorki i czwartki.",
  [
    "El robot pasará dos días a la semana con el señor Zbyszek.",
    "Tomek venderá el robot.",
    "El señor Zbyszek comprará otro igual.",
  ],
);
b.tf(
  "pl-es-c1-u10a-culture-register",
  "culture",
  "En una charla entre amigos, las formas en -wszy son lo más habitual.",
  "Suenan a libro.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c1-u10a-write-report",
  "express",
  "Escribe en polaco el informe de un paraguas que se escapa de su dueño. Usa dos formas en -ąc, dos en -wszy / -łszy y una causa con nie mając o będąc.",
  "Comprueba: el sujeto es siempre el paraguas, el aspecto coincide con la forma, hay comas, el final sorprende.",
  "Parasol, będąc zmęczony deszczem, postanowił zmienić życie. Wysiadłszy z tramwaju bez właściciela, udał się w stronę rzeki. Mijając kawiarnię, zobaczył inne parasole i chwilę z nimi postał. Nie mając pieniędzy, nie zamówił kawy. Usłyszawszy grzmot, szybko się ukrył. Wieczorem znaleziono go na plaży. Leżał otwarty, udając, że nigdy w życiu nie widział deszczu.",
  ["participios", "mismo sujeto", "coherencia"],
  40,
  110,
  9,
);
b.write(
  "pl-es-c1-u10a-write-tips",
  "express",
  "Escribe en polaco cinco consejos para usar bien un aparato de casa, como en un manual. Empieza al menos tres con -ąc y usa należy, trzeba o można.",
  "Comprueba: -ąc + należy / trzeba / można, imperfectivos, un consejo con humor.",
  "Włączając odkurzacz, należy zamknąć drzwi. Sprzątając kuchnię, trzeba podnieść kable i skarpetki z podłogi. Czyszcząc filtr, można założyć maskę, bo kurzu jest zawsze więcej, niż się wydaje. Urządzenia nie należy używać na schodach. Wychodząc z domu, trzeba powiedzieć mu do widzenia: sąsiad twierdzi, że wtedy pracuje lepiej.",
  ["construcción", "aspecto", "utilidad"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "c1-u10-vacuum-pl.webp",
    prompt:
      "Hallway of an old Warsaw apartment building in December: a small round robot vacuum cleaner rolls out through an open flat door towards a neighbour's door where a cheerful man in his seventies with a moustache and an apron greets it with a glass of compote, in the background a man in his thirties, a woman in her forties and a young dark-haired Spanish woman look at a phone and laugh, comic mood, photorealistic colour photograph, no text, no numbers, no logos",
  },
]);
console.log("C1 10A", b.save(), "unit 10 total", renumber(10, PL));
