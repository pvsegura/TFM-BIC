// Polish for Spanish speakers — B2 unit 4B (Wybuchnęłam śmiechem: reactions; motion verbs with direction prefixes w-, wy-,
// prze-, do-, pod-, od-, z- and their prepositions, figurative uses, o mało nie / prawie, wybuchnąć śmiechem, mieć +
// participle) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-4b.mjs
// No image block until b2-u4-cafe-news.webp (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(4, "pl-es-b2-unit-4-reactions", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u4b-listen-tram",
  "perceive",
  "Diálogo: ¿por qué Kasia estuvo a punto de llegar tarde?",
  "Tramwaj stanął…",
  ["El tranvía se paró en mitad de la calle.", "Se quedó dormida.", "Se equivocó de dirección."],
);
b.mc("pl-es-b2-u4b-listen-ran", "perceive", "Diálogo: ¿qué hizo Kasia?", "Wysiadłam i pobiegłam.", [
  "Se bajó, echó a correr y llegó a tiempo.",
  "Cogió un taxi.",
  "Llamó para aplazar la entrevista.",
]);
b.mc(
  "pl-es-b2-u4b-listen-room",
  "perceive",
  "Diálogo: ¿qué le pasó al llegar?",
  "Weszłam do złej sali.",
  ["Entró en la sala equivocada.", "Olvidó el currículo.", "Confundió el nombre de la directora."],
);
b.mc(
  "pl-es-b2-u4b-listen-andrzej",
  "perceive",
  "Diálogo: ¿cómo reaccionó Andrzej?",
  "Wybuchnął śmiechem…",
  ["Se echó a reír y la tranquilizó.", "Se enfadó.", "Terminó la entrevista."],
);
b.tf(
  "pl-es-b2-u4b-listen-lucia",
  "perceive",
  "Diálogo: Kasia dijo que venía a Varsovia «porque aquí está Lucía».",
  "Omal nie powiedziałam…",
  false,
);
b.mc(
  "pl-es-b2-u4b-listen-idea",
  "perceive",
  "Diálogo: ¿qué idea se le ha ocurrido a Kasia?",
  "Wpadłam na pomysł…",
  ["Buscar piso en Mokotów.", "Aprender español.", "Buscar otro trabajo."],
);
// CONECTAR
b.match(
  "pl-es-b2-u4b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["dobiec na czas", "llegar a tiempo corriendo"],
    ["za drugim razem", "a la segunda"],
    ["stos", "el montón"],
    ["trafić na kogoś", "tocarle alguien a uno"],
  ],
);
b.mc(
  "pl-es-b2-u4b-wybuchnac",
  "connect",
  "«Se echó a llorar.» ¿Qué eliges?",
  "Wybuchnąć + instrumental.",
  ["Wybuchnęła płaczem.", "Wybuchnęła płacz.", "Wybuchnęła z płaczu."],
);
b.mc(
  "pl-es-b2-u4b-reaction",
  "connect",
  "Tu amigo te cuenta algo increíble. ¿Qué dices?",
  "¡No me digas!",
  ["Nie mów!", "Nie mówię!", "Mów ciszej!"],
);
b.tf(
  "pl-es-b2-u4b-calle-szczescie",
  "connect",
  "Całe szczęście! significa «¡Menos mal!».",
  "Alivio.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u4b-wejsc",
  "structure",
  "«Entré en la sala» (mujer). ¿Qué eliges?",
  "W- + do + genitivo.",
  ["Weszłam do sali.", "Weszłam w sali.", "Wyszłam do sali."],
);
b.mc(
  "pl-es-b2-u4b-wysiasc",
  "structure",
  "«Me bajé del tranvía» (mujer). ¿Qué eliges?",
  "Wy- + z + genitivo.",
  ["Wysiadłam z tramwaju.", "Wysiadłam do tramwaju.", "Wsiadłam z tramwaju."],
);
b.match(
  "pl-es-b2-u4b-match-direction",
  "structure",
  "Une cada prefijo con su dirección.",
  "Prefijos de dirección.",
  [
    ["w-", "hacia dentro"],
    ["wy-", "hacia fuera"],
    ["prze-", "a través"],
    ["pod-", "acercarse"],
  ],
);
b.gap(
  "pl-es-b2-u4b-gap-prep",
  "structure",
  "Completa con la preposición: do, z, przez.",
  "Cada prefijo, su preposición.",
  "Przeszłam ___ ulicę. Wyszłam ___ biura o piątej. Podeszłam ___ recepcji.",
  [["przez"], ["z"], ["do"]],
);
b.gap(
  "pl-es-b2-u4b-gap-past",
  "structure",
  "Completa con el pasado (mujer): wejść, wyjść, podejść.",
  "-szłam.",
  "___ do biura punktualnie. Po rozmowie ___ na ulicę. ___ do okna i zadzwoniłam do Lucíi.",
  [["Weszłam"], ["Wyszłam"], ["Podeszłam"]],
);
b.mc(
  "pl-es-b2-u4b-omalo",
  "structure",
  "«Estuve a punto de caerme» (mujer). ¿Qué frase es correcta?",
  "O mało + nie.",
  ["O mało się nie przewróciłam.", "O mało się przewróciłam.", "Prawie się nie przewróciłam."],
);
b.mc(
  "pl-es-b2-u4b-prawie",
  "structure",
  "¿Qué frase significa «casi pierdo el tren» (hombre)?",
  "Prawie sin nie.",
  [
    "Prawie spóźniłem się na pociąg.",
    "Prawie nie spóźniłem się na pociąg.",
    "O mało spóźniłem się na pociąg.",
  ],
);
b.match(
  "pl-es-b2-u4b-match-figurative",
  "structure",
  "Une cada expresión con su sentido.",
  "Usos figurados.",
  [
    ["wpaść na pomysł", "ocurrírsele una idea"],
    ["dojść do wniosku", "llegar a una conclusión"],
    ["przejść do rzeczy", "ir al grano"],
    ["wyjść na dobre", "salir bien al final"],
  ],
);
b.mc(
  "pl-es-b2-u4b-miec-part",
  "structure",
  "«Tengo escritos todos los correos.» ¿Qué eliges?",
  "Mieć + participio, con concordancia.",
  ["Mam napisane wszystkie maile.", "Mam napisany wszystkie maile.", "Mam pisać wszystkie maile."],
);
b.tf(
  "pl-es-b2-u4b-zejsc",
  "structure",
  "Zeszłam na parter significa «bajé a la planta baja».",
  "Z-: hacia abajo.",
  true,
);
b.order(
  "pl-es-b2-u4b-order-omalo",
  "structure",
  "Ordena: Estuve a punto de llegar tarde a la entrevista (mujer).",
  "O mało się nie…",
  ["O mało", "się nie spóźniłam", "na rozmowę."],
);
b.order(
  "pl-es-b2-u4b-order-cross",
  "structure",
  "Ordena: Crucé dos cruces corriendo y llegué a tiempo (mujer).",
  "Prze-, do-.",
  ["Przebiegłam przez", "dwa skrzyżowania", "i dobiegłam", "na czas."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u4b-to-wybuchnac",
  "transform",
  "Transforma con wybuchnąć (hombre): Nagle zaczął się głośno śmiać.",
  "Wybuchnął + instrumental.",
  ["Nagle wybuchnął śmiechem.", "Wybuchnął śmiechem."],
);
b.ta(
  "pl-es-b2-u4b-to-omalo",
  "transform",
  "Transforma con o mało nie (mujer): Prawie zgubiłam paszport.",
  "O mało nie…",
  ["O mało nie zgubiłam paszportu.", "Omal nie zgubiłam paszportu."],
);
b.ta(
  "pl-es-b2-u4b-to-miec",
  "transform",
  "Transforma con mieć + participio: Już zarezerwowałem bilety.",
  "Mam zarezerwowane…",
  ["Mam już zarezerwowane bilety.", "Już mam zarezerwowane bilety.", "Mam zarezerwowane bilety."],
);
b.ta(
  "pl-es-b2-u4b-translate-idea",
  "transform",
  "Dilo en polaco (mujer): Se me ocurrió una idea.",
  "Wpaść na pomysł.",
  ["Wpadłam na pomysł.", "Wpadłam na jeden pomysł."],
);
b.ta(
  "pl-es-b2-u4b-translate-out",
  "transform",
  "Dilo en polaco (hombre): Salí de la oficina y crucé la calle.",
  "Wy- + z, prze- + przez.",
  ["Wyszedłem z biura i przeszedłem przez ulicę."],
);
b.ta(
  "pl-es-b2-u4b-fix-error",
  "transform",
  "Corrige el error: Weszła w kuchni.",
  "W- + do + genitivo.",
  ["Weszła do kuchni."],
);
// SONAR
b.mc("pl-es-b2-u4b-sound-wyszlam", "sound", "¿Cómo suena wyszłam?", "Szł.", [
  "[WY-shwam]",
  "[wy-SHLAM]",
  "[WYS-lam]",
]);
b.mc(
  "pl-es-b2-u4b-sound-podeszlam",
  "sound",
  "¿Dónde va el acento en podeszłam?",
  "Penúltima sílaba.",
  ["po-DE-szłam", "PO-de-szłam", "po-de-SZŁAM"],
);
b.tf(
  "pl-es-b2-u4b-sound-wszedl",
  "sound",
  "En weszła aparece una e de apoyo que no está en wszedł.",
  "We-szła.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u4b-culture-formal",
  "culture",
  "Texto: ¿cómo suelen ser las entrevistas en Polonia, según Kasia?",
  "Dość formalne.",
  [
    "Bastante formales, de pan / pani.",
    "Muy informales, de tú desde el principio.",
    "Solo en inglés.",
  ],
);
b.mc(
  "pl-es-b2-u4b-culture-question",
  "culture",
  "Texto: ¿para qué pregunta no tenía Kasia respuesta preparada?",
  "Najprostsze pytanie.",
  ["¿Por qué aquí?", "¿Cuál es su mayor defecto?", "¿Cuánto quiere cobrar?"],
);
b.tf(
  "pl-es-b2-u4b-culture-proba",
  "culture",
  "En Polonia, el contrato de prueba (umowa na okres próbny) dura como máximo tres meses.",
  "Okres próbny.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u4b-write-day",
  "express",
  "Cuenta en polaco un día lleno de emociones: el recorrido, lo que estuvo a punto de pasar y cómo reaccionó la gente.",
  "Comprueba: verbos de movimiento con prefijo y su preposición, o mało nie / prawie, wybuchnąć śmiechem / płaczem, mieć + participio.",
  "W dniu egzaminu na prawo jazdy wszystko szło źle. O mało nie zaspałam i wyszłam z domu bez śniadania. Na szczęście miałam przygotowane wszystkie dokumenty. Weszłam do budynku, podeszłam do okienka i nagle zaczęłam się trząść. Egzaminator parsknął śmiechem i powiedział, żebym oddychała. W końcu zdałam! Kiedy powiedziałam o tym mamie, wybuchnęła płaczem ze szczęścia. To wszystko wyszło mi na dobre.",
  ["verbos de movimiento con prefijo", "o mało nie", "wybuchnąć / parsknąć", "mieć + participio"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u4b-write-message",
  "express",
  "Escribe un mensaje a un amigo después de una entrevista: qué tal fue, qué casi estropeaste y qué idea se te ocurrió.",
  "Comprueba: o mało nie…, weszłam / wyszłam / podeszłam…, z tego, co wiem…, wpadłam na pomysł…; tono informal.",
  "Cześć, Lucía! Właśnie wyszłam z rozmowy. O mało nie weszłam do złego budynku, ale dotarłam na czas. Na początku mówiłam za szybko, ale Andrzej wybuchnął śmiechem i się uspokoiłam. Z tego, co wiem, jest jeszcze trzech kandydatów, więc nie chcę się nastawiać. Powiedziałam, że mogę zacząć za dwa tygodnie. I wpadłam na pomysł: dziś wieczorem idziemy na pierogi, ja stawiam! Kasia",
  ["o mało nie", "wyszłam / weszłam", "z tego, co wiem", "wpadłam na pomysł"],
  50,
  110,
  9,
);
console.log("B2 4B", b.save(), "unit 4 total", renumber(4, PL));
