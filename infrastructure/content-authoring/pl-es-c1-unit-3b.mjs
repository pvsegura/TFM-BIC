// Polish for Spanish speakers — C1 unit 3B (Stolik dla dziesięciu osób: numerals in all cases — dla dziesięciu,
// z dwoma / z dwiema, z trzema, o pięciu; collective numerals dwoje, troje, czworo, nas troje; obaj / obie / oboje)
// exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-3b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u3-restaurant-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(3, "pl-es-c1-unit-3-booking", 400, PL);
// PERCIBIR
b.mc("pl-es-c1-u3b-listen-why", "perceive", "Diálogo: ¿para qué es la cena?", "Powitać.", [
  "Para dar la bienvenida a las personas nuevas.",
  "Para despedir a Marek.",
  "Para celebrar el cumpleaños de Ewa.",
]);
b.mc(
  "pl-es-c1-u3b-listen-how-many",
  "perceive",
  "Diálogo: ¿para cuántas personas reserva Lucía?",
  "Maksymalnie.",
  ["Para diez, como mucho.", "Para ocho.", "Para cinco."],
);
b.mc(
  "pl-es-c1-u3b-listen-table",
  "perceive",
  "Diálogo: ¿qué solución encuentran en el restaurante?",
  "Dostawić.",
  [
    "Una mesa para ocho con dos sillas añadidas.",
    "Dos mesas separadas.",
    "Cambiar la cena al sábado.",
  ],
);
b.tf(
  "pl-es-c1-u3b-listen-kids",
  "perceive",
  "Diálogo: a la cena van a ir niños.",
  "Bez dzieci.",
  false,
);
b.mc(
  "pl-es-c1-u3b-listen-diet",
  "perceive",
  "Diálogo: ¿qué dietas especiales menciona Lucía?",
  "Wegetarianka, gluten.",
  ["Una persona vegetariana y dos compañeros sin gluten.", "Dos veganos.", "Ninguna."],
);
b.mc(
  "pl-es-c1-u3b-listen-last-year",
  "perceive",
  "Diálogo: ¿por qué el año pasado fueron solo cuatro?",
  "Nikt nikomu…",
  [
    "Porque nadie le dijo nada a nadie.",
    "Porque el restaurante estaba cerrado.",
    "Porque nevó mucho.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u3b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["zarezerwować stolik", "reservar mesa"],
    ["wysokie krzesełko", "trona"],
    ["postarać się", "intentar"],
    ["załatwione", "hecho"],
  ],
);
b.mc("pl-es-c1-u3b-stolik", "connect", "¿Por qué Lucía dice stolik y no stół?", "Diminutivo.", [
  "Porque en un restaurante se reserva stolik, aunque la mesa sea grande.",
  "Porque la mesa es muy pequeña.",
  "Porque stół es solo para la cocina.",
]);
b.mc("pl-es-c1-u3b-panstwo", "connect", "¿Qué significa Czy będą z państwem dzieci?", "Państwo.", [
  "¿Vendrán niños con ustedes?",
  "¿Vendrán niños del Estado?",
  "¿Tienen ustedes hijos?",
]);
b.tf(
  "pl-es-c1-u3b-nikt",
  "connect",
  "Nikt nikomu nic nie powiedział es correcto: el polaco acumula negaciones.",
  "Negación múltiple.",
  true,
);
// ESTRUCTURAR
b.match(
  "pl-es-c1-u3b-match-cases",
  "structure",
  "Une cada preposición con la forma correcta.",
  "Casos.",
  [
    ["dla", "dziesięciu osób"],
    ["z (krzesła)", "dwoma krzesłami"],
    ["z (koleżanki)", "dwiema koleżankami"],
    ["o", "trzech projektach"],
  ],
);
b.mc(
  "pl-es-c1-u3b-dla",
  "structure",
  "«Una mesa para seis personas.» ¿Qué eliges?",
  "Dla + genitivo.",
  ["stolik dla sześciu osób", "stolik dla sześć osób", "stolik dla sześcioma osobami"],
);
b.mc(
  "pl-es-c1-u3b-z-fem",
  "structure",
  "«He hablado con dos compañeras.» ¿Qué eliges (registro cuidado)?",
  "Dwiema.",
  [
    "Rozmawiałam z dwiema koleżankami.",
    "Rozmawiałam z dwoma koleżankami.",
    "Rozmawiałam z dwie koleżanki.",
  ],
);
b.mc("pl-es-c1-u3b-z-five", "structure", "«Con cinco personas.» ¿Qué eliges?", "Pięcioma.", [
  "z pięcioma osobami",
  "z pięciu osobami",
  "z pięć osób",
]);
b.mc(
  "pl-es-c1-u3b-collective",
  "structure",
  "Un hombre y una mujer: «Éramos dos.» ¿Qué eliges?",
  "Grupo mixto.",
  ["Było nas dwoje.", "Było nas dwóch.", "Było nas dwie."],
);
b.mc("pl-es-c1-u3b-children", "structure", "«Tienen tres hijos.» ¿Qué eliges?", "Dzieci.", [
  "Mają troje dzieci.",
  "Mają trzy dzieci.",
  "Mają trzech dzieci.",
]);
b.mc(
  "pl-es-c1-u3b-oboje",
  "structure",
  "Kuba y Asia: «Los dos vienen.» ¿Qué palabra usas para «los dos»?",
  "Hombre y mujer.",
  ["oboje", "obaj", "obie"],
);
b.tf(
  "pl-es-c1-u3b-osoba",
  "structure",
  "Pięcioro osób es correcto porque el grupo puede ser mixto.",
  "Osoba es femenino.",
  false,
);
b.mc("pl-es-c1-u3b-verb", "structure", "Elige la frase correcta.", "Colectivo + neutro singular.", [
  "Na kolację przyszło nas pięcioro.",
  "Na kolację przyszli nas pięcioro.",
  "Na kolację przyszły nas pięcioro.",
]);
b.gap(
  "pl-es-c1-u3b-gap-cases",
  "structure",
  "Completa con dwa / dwie en el caso correcto.",
  "Dwóch, dwoma, dwiema.",
  "Zarezerwowałam stolik dla ___ osób. Przyszłam z ___ kolegami i z ___ koleżankami.",
  [["dwóch", "dwu"], ["dwoma"], ["dwiema"]],
);
b.gap(
  "pl-es-c1-u3b-gap-collective",
  "structure",
  "Completa con colectivos: dos (niños), tres (grupo mixto), cuatro (puertas).",
  "Dwoje, troje, czworo.",
  "Mają ___ dzieci. Było nas ___: ja, Ewa i Marek. Sala ma ___ drzwi.",
  [["dwoje"], ["troje"], ["czworo"]],
);
b.order(
  "pl-es-c1-u3b-order-table",
  "structure",
  "Ordena: Querría reservar una mesa para diez personas.",
  "Dla + genitivo.",
  ["Chciałabym", "zarezerwować stolik", "dla dziesięciu", "osób."],
);
b.order(
  "pl-es-c1-u3b-order-obiema",
  "structure",
  "Ordena: He hablado con las dos diseñadoras nuevas.",
  "Z obiema.",
  ["Rozmawiałam", "z obiema", "nowymi projektantkami."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u3b-fix-dla",
  "transform",
  "Corrige el error: Stolik dla osiem osób.",
  "Dla + genitivo.",
  ["Stolik dla ośmiu osób."],
);
b.ta(
  "pl-es-c1-u3b-fix-dwoma",
  "transform",
  "Corrige para un registro cuidado: Przyszłam z dwoma koleżankami.",
  "Dwiema.",
  ["Przyszłam z dwiema koleżankami."],
);
b.ta(
  "pl-es-c1-u3b-translate-chairs",
  "transform",
  "Di en polaco: Una mesa para seis con dos sillas añadidas.",
  "Dla sześciu, z dwoma…",
  [
    "Stolik dla sześciu osób z dwoma dostawionymi krzesłami.",
    "Stół dla sześciu osób z dwoma dostawionymi krzesłami.",
    "Stolik dla sześciu z dwoma dostawionymi krzesłami.",
  ],
);
b.ta(
  "pl-es-c1-u3b-translate-mixed",
  "transform",
  "Di en polaco: Fuimos cuatro: dos chicos y dos chicas.",
  "Przyszło nas czworo.",
  [
    "Przyszło nas czworo: dwóch chłopaków i dwie dziewczyny.",
    "Było nas czworo: dwóch chłopaków i dwie dziewczyny.",
    "Przyszło nas czworo: dwaj chłopcy i dwie dziewczyny.",
  ],
);
b.ta(
  "pl-es-c1-u3b-translate-kids",
  "transform",
  "Di en polaco: Vienen con dos niños.",
  "Z dwojgiem dzieci.",
  [
    "Przychodzą z dwojgiem dzieci.",
    "Przyjdą z dwojgiem dzieci.",
    "Przyjeżdżają z dwojgiem dzieci.",
  ],
);
b.ta(
  "pl-es-c1-u3b-translate-about",
  "transform",
  "Di en polaco: Hemos hablado de tres proyectos.",
  "O + locativo.",
  ["Rozmawialiśmy o trzech projektach.", "Rozmawiałyśmy o trzech projektach."],
);
// SONAR
b.mc(
  "pl-es-c1-u3b-sound-dwiema",
  "sound",
  "¿Qué distingue dwoma de dwiema al oído?",
  "Vocal del medio.",
  ["Solo la vocal: DWO-ma / DWIE-ma.", "El acento: dwo-MA / DWIE-ma.", "Nada, suenan igual."],
);
b.mc("pl-es-c1-u3b-sound-czworga", "sound", "¿Dónde va el acento en czworga?", "Penúltima.", [
  "CZWOR-ga",
  "czwor-GA",
  "Las dos sílabas igual",
]);
b.tf(
  "pl-es-c1-u3b-sound-pieciorga",
  "sound",
  "Pięcioro tiene tres sílabas y el acento en cio: pię-CIO-ro.",
  "Penúltima.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u3b-culture-time",
  "culture",
  "Texto: ¿a qué hora suelen cenar fuera los polacos, comparados con los españoles?",
  "Wcześniej.",
  [
    "Antes: reservar a las seis o las siete es normal.",
    "Más tarde: a las once.",
    "A la misma hora.",
  ],
);
b.mc(
  "pl-es-c1-u3b-culture-tip",
  "culture",
  "Texto: ¿cuánta propina se deja normalmente?",
  "Około.",
  [
    "Alrededor del diez por ciento, aunque no es obligatoria.",
    "Siempre el veinte por ciento.",
    "Nada, está prohibida.",
  ],
);
b.tf(
  "pl-es-c1-u3b-culture-dziekuje",
  "culture",
  "Texto: si al pagar en efectivo dices «dziękuję», el camarero puede entender que se quede el cambio.",
  "Reszty nie trzeba.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u3b-write-booking",
  "express",
  "Escribe en polaco un correo a un restaurante para reservar una cena de grupo: cuántas personas sois, si vienen niños, dietas especiales y alguna petición extra.",
  "Comprueba: dla + genitivo, z + instrumental (dwoma / dwiema, pięcioma), colectivos para niños o grupos mixtos, fórmulas con państwo / Szanowni Państwo.",
  "Szanowni Państwo, chciałabym zarezerwować stolik dla dwunastu osób na sobotę, dwudziestego marca, na dziewiętnastą. Przyjdzie z nami dwoje dzieci, więc prosimy o dwa wysokie krzesełka. Dwie osoby są wegetariankami, a jeden kolega nie je glutenu. Czy byłoby możliwe posadzić nas przy jednym stole, a nie przy dwóch? Z góry dziękuję za odpowiedź. Z poważaniem, Lucía.",
  ["dla + genitivo", "colectivo", "z + instrumental o petición"],
  40,
  100,
  9,
);
b.write(
  "pl-es-c1-u3b-write-report",
  "express",
  "Cuenta en polaco cómo fue una cena o una fiesta: cuántos fuisteis, con quién hablaste, de qué hablasteis.",
  "Comprueba: przyszło nas + colectivo o número, z dwiema / z dwoma / z trzema…, o + locativo, obaj / obie / oboje.",
  "W piątek była kolacja powitalna. Przyszło nas dziesięcioro, więc stolik dla ośmiu osób z dwoma dodatkowymi krzesłami był w sam raz. Długo rozmawiałam z dwiema nowymi projektantkami: obie są z Poznania. Z trzema programistami rozmawialiśmy o dwóch projektach, które zaczynamy w marcu. Kuba i Asia też przyszli i oboje świetnie się bawili.",
  ["número o colectivo", "z + instrumental", "o + locativo"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u3-restaurant-pl.webp",
    prompt:
      "A cosy Polish restaurant in Warsaw on a winter Friday evening: a group of ten colleagues in their twenties and thirties around a long wooden table with two extra chairs added at the end, a young dark-haired Spanish woman raising a glass, plates of pierogi and salads, warm lamplight and brick walls, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 3B", b.save(), "unit 3 total", renumber(3, PL));
