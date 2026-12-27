// Cumulative review of C2 units 1–3 (Polish for Spanish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/pl-es-c2-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const r = kit(3, "pl-es-c2-unit-3-silesia", 9900, PL);
const R = "Repaso 1–3. ";
// Unit 1A: narrators and free indirect style
r.mc(
  "pl-es-c2-r13-voice",
  "review",
  `${R}Ewa spojrzała na rachunek. Kto tyle dzwonił? ¿De quién es la pregunta?`,
  "Mowa pozornie zależna.",
  ["De Ewa", "Del lector", "Del autor"],
);
r.ta(
  "pl-es-c2-r13-free",
  "review",
  `${R}Pasa a mowa pozornie zależna (solo el pensamiento, sobre ella): Pomyślała: „Jutro z nim porozmawiam”.`,
  "Cambia la persona, no el tiempo.",
  ["Jutro z nim porozmawia."],
);
r.tf(
  "pl-es-c2-r13-backshift",
  "review",
  `${R}En mowa pozornie zależna el polaco está obligado a pasar el presente a pasado, como el español.`,
  "Puede conservar el tiempo.",
  false,
);
// Unit 1B: figures
r.mc(
  "pl-es-c2-r13-case",
  "review",
  `${R}«Lo quiero como a un hermano»: Kocham go jak ___.`,
  "Se compara con el objeto.",
  ["brata", "brat", "bratem"],
);
r.gap(
  "pl-es-c2-r13-set",
  "review",
  `${R}Completa las imágenes polacas.`,
  "Sin calcos.",
  "Leje jak z ___, a on patrzy na mnie ___. Mam morze ___, czy w ogóle wychodzić.",
  [["cebra"], ["wilkiem"], ["wątpliwości"]],
);
r.mc(
  "pl-es-c2-r13-comma",
  "review",
  `${R}¿Qué frase está bien puntuada?`,
  "¿Hay un segundo verbo?",
  ["Wygląda, jakby nie spał.", "Śpi, jak suseł.", "Wygląda jakby nie spał."],
);
// Unit 2A: reviewing
r.mc(
  "pl-es-c2-r13-harshest",
  "review",
  `${R}¿Cuál es la opinión más dura?`,
  "Traduce la cortesía a contenido.",
  ["To co najwyżej poprawny film.", "To jeden z lepszych filmów roku.", "To film, jakich mało."],
);
r.ta(
  "pl-es-c2-r13-prefix",
  "review",
  `${R}Mete el matiz en el adjetivo: Płaszcz jest trochę za długi.`,
  "Prefijo.",
  ["Płaszcz jest przydługi."],
);
r.gap(
  "pl-es-c2-r13-standard",
  "review",
  `${R}Completa: listón, pega.`,
  "Dos expresiones de dos palabras.",
  "___ swój wiek dziadek świetnie tańczy, ___ szybko się męczy.",
  [["Jak na"], ["tyle że"]],
);
// Unit 2B: word order and tempo
r.mc(
  "pl-es-c2-r13-new",
  "review",
  `${R}«Entró UN gato en la cocina» (primera vez que aparece).`,
  "Lo nuevo al final.",
  ["Do kuchni wszedł kot.", "Kot wszedł do kuchni.", "Ten kot wszedł do kuchni."],
);
r.ta(
  "pl-es-c2-r13-focus",
  "review",
  `${R}Reordena para responder a ¿quién?: Babcia upiekła ten sernik.`,
  "La autora, al final.",
  ["Ten sernik upiekła babcia."],
);
r.mc(
  "pl-es-c2-r13-jaknie",
  "review",
  `${R}A on jak nie zacznie się śmiać! ¿Qué pasó?`,
  "El nie da gas.",
  ["Se echó a reír de golpe.", "No se rio.", "Dejó de reírse."],
);
// Unit 3A: Warsaw and Kraków
r.gap(
  "pl-es-c2-r13-outside",
  "review",
  `${R}Di «fuera» y «a la calle» en Varsovia; después, «fuera» en Cracovia.`,
  "Lugar, dirección, lugar.",
  "Pies czeka na ___. Wyprowadź go na ___! W Krakowie: pies czeka na ___.",
  [["dworze"], ["dwór"], ["polu"]],
);
r.ta(
  "pl-es-c2-r13-ze",
  "review",
  `${R}Refuerza con la partícula: Chodź tu!`,
  "Imperativo + dos letras.",
  ["Chodźże tu!"],
);
r.match(
  "pl-es-c2-r13-krakow",
  "review",
  `${R}Une la palabra cracoviana con la general.`,
  "La misma cosa.",
  [
    ["borówki", "jagody"],
    ["flizy", "kafelki"],
    ["grysik", "kasza manna"],
  ],
);
// Unit 3B: Silesia
r.ta(
  "pl-es-c2-r13-moved",
  "review",
  `${R}Mueve la terminación y añade ty: Co powiedziałeś?`,
  "El verbo se queda desnudo.",
  ["Coś ty powiedział?"],
);
r.mc(
  "pl-es-c2-r13-respect",
  "review",
  `${R}Con el wy de respeto, a una abuela: Babciu, ___ już?`,
  "Forma masculina personal.",
  ["jedliście", "jadłyście", "jadłaś"],
);
r.tf(
  "pl-es-c2-r13-ja",
  "review",
  `${R}En silesio, ja significa «sí» y jo, «yo».`,
  "El cruce que confunde a todos.",
  true,
);
r.write(
  "pl-es-c2-r13-write",
  "review",
  `${R}Escribe en polaco el comienzo de un relato en el que un varsoviano, una cracoviana y un silesio se quedan encerrados en un tren. Usa al menos seis estructuras de las unidades 1–3.`,
  "Comprueba: un pensamiento sin comillas, una imagen propia, lo nuevo al final, jak nie + futuro, na dworze / na polu, terminación movida o wy, una valoración con matices.",
  "Pociąg stanął w szczerym polu. Marta spojrzała na zegarek. Dlaczego to zawsze spotyka ją? Jutro napisze skargę. W przedziale siedział starszy pan z termosem, a przy oknie student. „Na dworze śnieg”, powiedział student. „Na polu”, poprawiła Marta. Starszy pan jak nie parsknie śmiechem! „Kaj wy dzieci żyjecie? Na dworze, na polu… Pódźcie, mom tyj”. Herbata była przesłodzona, ale jak na tę okoliczność znakomita. Światło mrugało jak zmęczony portier. „Coś ty taki cichy?”, zapytała Marta studenta. A on po prostu liczył płatki śniegu.",
  ["seis estructuras", "voces", "corrección"],
  60,
  160,
  11,
);
console.log("C2 review 1-3 saved", r.save(), "unit 3 total", renumber(3, PL));
