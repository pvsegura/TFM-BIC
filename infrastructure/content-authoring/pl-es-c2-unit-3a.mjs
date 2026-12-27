// Polish for Spanish speakers — C2 unit 3A (Na dwór czy na pole?: Warsaw and Kraków regionalisms, the particle -że / -ż,
// voicing between words) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-3a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u3-krakow-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(3, "pl-es-c2-unit-3-krakow", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u3a-listen-boots",
  "perceive",
  "Diálogo: ¿por qué piensa Lucía en botas de agua?",
  "Na pole.",
  ["Cree que van a ir al campo.", "Está lloviendo a mares.", "Van a pescar."],
);
b.mc(
  "pl-es-c2-u3a-listen-count",
  "perceive",
  "Diálogo: ¿con qué chiste defiende Wojtek su palabra?",
  "Hrabia.",
  [
    "Con que a la «corte» solo salen los condes",
    "Con que en Varsovia no hay campo",
    "Con que él es agricultor",
  ],
);
b.mc(
  "pl-es-c2-u3a-listen-berries",
  "perceive",
  "Diálogo: ¿qué hay dentro de los pierogi?",
  "Brudzą zęby.",
  ["Arándanos silvestres", "Moras", "Arándanos rojos secos"],
);
b.mc("pl-es-c2-u3a-listen-weka", "perceive", "Diálogo: ¿qué es la weka?", "Z masłem.", [
  "Un pan blanco alargado",
  "Una sopa",
  "Un queso ahumado",
]);
b.mc(
  "pl-es-c2-u3a-listen-tone",
  "perceive",
  "Diálogo: ¿cómo suena el Któż by inny! de Wojtek?",
  "Po odpowiedzi „Warszawa”.",
  ["Irónico", "Asustado", "Agradecido"],
);
b.tf(
  "pl-es-c2-u3a-listen-family",
  "perceive",
  "Diálogo: la discusión entre los primos es nueva; nunca había surgido antes.",
  "Każda Wigilia.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u3a-match-lexis",
  "connect",
  "Une la palabra cracoviana con la general.",
  "La misma cosa, dos nombres.",
  [
    ["borówki", "jagody"],
    ["flizy", "kafelki"],
    ["sznycel", "kotlet mielony"],
    ["ostrężyny", "jeżyny"],
  ],
);
b.mc(
  "pl-es-c2-u3a-manor",
  "connect",
  "¿Qué más significa dwór, además de «la calle» en na dwór?",
  "El chiste del conde.",
  ["Corte, casa señorial", "Estación", "Bosque"],
);
b.mc(
  "pl-es-c2-u3a-comeon",
  "connect",
  "—Jestem gruby. —Dajże spokój! ¿Qué te responden?",
  "Cariño e impaciencia.",
  ["¡Anda ya!", "¡Dame paz!", "¡Tienes razón!"],
);
b.mc(
  "pl-es-c2-u3a-coz",
  "connect",
  "Cóż, tym razem się nie udało. ¿Qué expresa Cóż?",
  "Un suspiro con pausa.",
  ["Resignación", "Curiosidad", "Enfado"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u3a-where", "structure", "Pies śpi ___. (Varsovia)", "¿Dónde? Locativo.", [
  "na dworze",
  "na dwór",
  "na dworu",
]);
b.mc("pl-es-c2-u3a-whereto", "structure", "Wyprowadź psa ___. (Cracovia)", "¿Adónde? Acusativo.", [
  "na pole",
  "na polu",
  "w pole",
]);
b.mc(
  "pl-es-c2-u3a-neutral",
  "structure",
  "¿Qué expresión no toma partido por ninguna ciudad?",
  "La diplomática del tren.",
  ["na zewnątrz", "na dworze", "na polu"],
);
b.mc(
  "pl-es-c2-u3a-ze-imperative",
  "structure",
  "«¡Pero come, hija!» dicho con cariño: ___, dziecko!",
  "Imperativo + partícula.",
  ["Jedzże", "Jeżże", "Jeśćże"],
);
b.mc("pl-es-c2-u3a-who", "structure", "___ mógł to przewidzieć?", "Con cambio de vocal.", [
  "Któż",
  "Ktoż",
  "Ktoże",
]);
b.mc("pl-es-c2-u3a-register", "structure", "¿A quién NO le dirías Siadajże!?", "Confianza.", [
  "Al director en una entrevista",
  "A tu primo",
  "A una amiga que no para quieta",
]);
b.mc(
  "pl-es-c2-u3a-how",
  "structure",
  "«¡Y cuánto me alegro!» en tono elevado: ___ się cieszę!",
  "Refuerzo de jak.",
  ["Jakże", "Jakoż", "Jakiż"],
);
b.mc("pl-es-c2-u3a-regionalism", "structure", "¿Qué es un regionalizm?", "No es un dialecto.", [
  "Una palabra regional usada también por gente culta",
  "Un error de extranjeros",
  "Una palabra que solo existe en libros antiguos",
]);
b.match(
  "pl-es-c2-u3a-match-situations",
  "structure",
  "Une la situación con la elección más adecuada.",
  "Cada palabra en su sitio.",
  [
    ["informe para toda Polonia", "na zewnątrz"],
    ["cocina de una tía cracoviana", "na polu"],
    ["charla en un patio de Varsovia", "na dworze"],
  ],
);
b.gap(
  "pl-es-c2-u3a-gap-cases",
  "structure",
  "Completa con dwór o pole en el caso correcto.",
  "Mira si hay movimiento.",
  "Warszawa: Chodźmy na ___, bo na ___ świeci słońce. Kraków: Chodźmy na ___, bo na ___ świeci słońce.",
  [["dwór"], ["dworze"], ["pole"], ["polu"]],
);
b.gap(
  "pl-es-c2-u3a-gap-ze",
  "structure",
  "Refuerza con la partícula: chodź, weź, co.",
  "Dos imperativos y un suspiro.",
  "___ tu! ___ parasol! ___, znowu pada.",
  [["Chodźże"], ["Weźże"], ["Cóż"]],
);
b.tf(
  "pl-es-c2-u3a-whole-country",
  "structure",
  "Un varsoviano no entiende chodźże.",
  "Seña de identidad, no secreto.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u3a-to-krakow",
  "transform",
  "Pásalo al cracoviano: Na dworze jest zimno.",
  "Solo el lugar.",
  ["Na polu jest zimno."],
);
b.ta(
  "pl-es-c2-u3a-to-warsaw",
  "transform",
  "Pásalo al varsoviano: Dzieci poszły na pole.",
  "Dirección.",
  ["Dzieci poszły na dwór."],
);
b.ta(
  "pl-es-c2-u3a-to-neutral",
  "transform",
  "Hazlo neutral para un cartel: Prosimy nie palić na polu.",
  "Sirve en toda Polonia.",
  ["Prosimy nie palić na zewnątrz."],
);
b.ta(
  "pl-es-c2-u3a-to-strong",
  "transform",
  "Refuerza el imperativo con la partícula: Powiedz coś!",
  "Dos letras más.",
  ["Powiedzże coś!"],
);
b.ta("pl-es-c2-u3a-to-who", "transform", "Refuerza la pregunta: Kto to wie?", "Vete tú a saber.", [
  "Któż to wie?",
]);
b.ta(
  "pl-es-c2-u3a-fix-case",
  "transform",
  "Corrige: Czekam na ciebie na dwór.",
  "Esperar no es moverse.",
  ["Czekam na ciebie na dworze."],
);
// SONAR
b.mc(
  "pl-es-c2-u3a-sound-voicing",
  "sound",
  "¿Cómo suele sonar brat ojca en Cracovia?",
  "Se hace sonora.",
  ["Con d: brad ojca", "Con t: brat ojca", "Sin consonante: bra ojca"],
);
b.mc(
  "pl-es-c2-u3a-sound-three",
  "sound",
  "¿A qué se acerca trzy en boca de muchos cracovianos?",
  "Otra palabra muy corta.",
  ["A czy", "A sy", "A dry"],
);
b.tf(
  "pl-es-c2-u3a-sound-correct",
  "sound",
  "Solo la pronunciación de Varsovia se considera culta.",
  "Dos normas igual de válidas.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c2-u3a-culture-potato",
  "culture",
  "Diario: ¿qué pasaba con cada że de la tía?",
  "Hospitalidad que pesa.",
  ["Aparecía otra patata en el plato.", "Se enfadaba un poco más.", "Corregía el acento de Lucía."],
);
b.mc(
  "pl-es-c2-u3a-culture-train",
  "culture",
  "Diario: ¿por qué se sienten diplomáticas Lucía y la señora del tren?",
  "Ani dwór, ani pole.",
  [
    "Porque eligen una palabra que no ofende a nadie",
    "Porque hablan en francés",
    "Porque llevan pasaporte",
  ],
);
b.tf(
  "pl-es-c2-u3a-culture-capital",
  "culture",
  "La corte de los reyes polacos estuvo en Cracovia antes de trasladarse a Varsovia.",
  "Siglos XVI y XVII.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u3a-write-dialogue",
  "express",
  "Escribe en polaco un diálogo breve entre un cracoviano y una varsoviana que preparan una excursión. Usa na pole / na polu y na dwór / na dworze, al menos dos imperativos con -że y un któż o cóż.",
  "Comprueba: casos correctos, -że solo con imperativo, humor sin insultos.",
  "— Ubierajże się, na polu słońce! — Na dworze, Wojtek. Na dworze. — U was może na dworze. U nas na polu. — Wzięłam kanapki i kurtkę. — Zostawże tę kurtkę, jest dwadzieścia stopni. — A jak zacznie padać? Któż wtedy będzie marudził? — Nie ja. Ja mam parasol. — No widzisz, czyli też się boisz. — Nie boję się, tylko znam to pole. — Dwór. — Kasiu! — Cóż, chodźmy na zewnątrz i skończmy tę wojnę. — Dobrze. Ale kanapki są z borówkami? — Z jagodami.",
  ["regionalismos", "casos", "partícula"],
  45,
  150,
  10,
);
b.write(
  "pl-es-c2-u3a-write-note",
  "express",
  "Escribe en polaco una página de diario sobre una palabra que cambia de una ciudad a otra en tu país y el malentendido que provocó. Compáralo con dwór y pole.",
  "Comprueba: el lector polaco lo entiende sin saber español, hay una escena concreta, comparación clara.",
  "Pojechałam kiedyś do kuzynki do Sewilli i poprosiłam w barze o małe piwo. W każdym mieście nazywa się inaczej: caña, zurito, penalti. Kelner spojrzał na mnie z litością i zapytał, skąd jestem. Dostałam piwo, a w prezencie wykład. Dlatego gdy Wojtek powiedział, że wychodzimy na pole, poczułam się jak w domu. W obu krajach jedno słówko wystarczy, żeby zdradzić, gdzie się wychowałaś. I w obu nikt nie ustąpi, choć wszyscy doskonale się rozumieją.",
  ["claridad", "escena", "comparación"],
  50,
  150,
  10,
);
planImages([
  {
    asset: "c2-u3-krakow-pl.webp",
    prompt:
      "Bright old kitchen in a Krakow flat on a cold sunny morning: a cheerful man in his early thirties in a jumper gestures towards the window as if inviting everyone outside, a young blonde Polish woman rolls her eyes with a smile while slicing a long white loaf, a young dark-haired Spanish woman looks confused with a forkful of dumplings with dark blue berries, old rooftops and a church tower visible through the window, warm comic mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 3A", b.save(), "unit 3 total", renumber(3, PL));
