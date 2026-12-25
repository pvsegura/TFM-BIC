// Polish for Spanish speakers — A2 unit 3B (Jak było na wycieczce?) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-3b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(3, "pl-es-a2-unit-3-trip", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u3b-listen-where",
  "perceive",
  "Diálogo: ¿dónde pasaron el puente Javier y Kasia?",
  "Byłem z Kasią we Wrocławiu.",
  ["En Wrocław.", "En Gdańsk.", "En Zakopane."],
);
b.mc(
  "pl-es-a2-u3b-listen-train",
  "perceive",
  "Diálogo: ¿cuánto duró el viaje en tren?",
  "Jechaliśmy prawie cztery godziny, ale było wygodnie.",
  ["Casi cuatro horas.", "Una hora.", "Ocho horas."],
);
b.mc(
  "pl-es-a2-u3b-listen-first",
  "perceive",
  "Diálogo: ¿qué hicieron el primer día?",
  "Pierwszego dnia zwiedziliśmy Rynek i Ostrów Tumski. Wieczorem poszliśmy na pierogi.",
  [
    "Visitaron el Rynek y Ostrów Tumski y cenaron pierogi.",
    "Fueron al Pabellón del Centenario.",
    "Buscaron enanitos todo el día.",
  ],
);
b.mc(
  "pl-es-a2-u3b-listen-dwarfs",
  "perceive",
  "Diálogo: ¿cuántos enanitos encontró Javier?",
  "Kasia znalazła dwadzieścia, a ja tylko dwanaście.",
  ["Doce.", "Veinte.", "Dos."],
);
b.tf(
  "pl-es-a2-u3b-listen-hall",
  "perceive",
  "Diálogo: a Javier le gustó mucho el Pabellón del Centenario.",
  "Bardzo mi się podobała, jest ogromna!",
  true,
);
b.mc(
  "pl-es-a2-u3b-listen-worst",
  "perceive",
  "Diálogo: ¿qué fue lo peor?",
  "Zimno! Było zero stopni.",
  ["El frío.", "El tren.", "La comida."],
);
b.tf(
  "pl-es-a2-u3b-listen-gloves",
  "perceive",
  "Diálogo: Javier no recuperó los guantes.",
  "W końcu wróciliśmy do kawiarni i kelnerka je oddała.",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u3b-match-travel",
  "connect",
  "Une cada expresión con su traducción.",
  "Spakować się = hacer la maleta; pamiątki = recuerdos.",
  [
    ["spakować się", "hacer la maleta"],
    ["kupić pamiątki", "comprar recuerdos"],
    ["Stare Miasto", "el casco antiguo"],
    ["robić zdjęcia", "hacer fotos"],
    ["zgubić", "perder"],
  ],
);
b.match(
  "pl-es-a2-u3b-match-connectors",
  "connect",
  "Une cada conector con su traducción.",
  "Los días van en genitivo: pierwszego dnia, następnego dnia.",
  [
    ["pierwszego dnia", "el primer día"],
    ["następnego dnia", "al día siguiente"],
    ["ostatniego dnia", "el último día"],
    ["w końcu", "al final"],
  ],
);
b.mc(
  "pl-es-a2-u3b-mc-rynek",
  "connect",
  "¿Qué es el Rynek de una ciudad polaca?",
  "La plaza mayor del casco antiguo (del alemán Ring).",
  ["La plaza mayor.", "El mercado de verduras.", "La estación."],
);
b.mc(
  "pl-es-a2-u3b-mc-pamiatka",
  "connect",
  "¿De qué verbo viene pamiątka (recuerdo)?",
  "De pamiętać, recordar.",
  ["pamiętać", "pamięć się", "pakować"],
);
b.ta(
  "pl-es-a2-u3b-ta-word-pack",
  "connect",
  "Escribe en polaco: hacer la maleta.",
  "Spakować się.",
  ["spakować się", "pakować się"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u3b-gap-days",
  "structure",
  "Completa los conectores en genitivo.",
  "Pierwszego, następnego, ostatniego + dnia.",
  "___ dnia zwiedziliśmy Rynek, ___ dnia pojechaliśmy do Hali Stulecia, a ___ dnia zgubiłem rękawiczki.",
  [["Pierwszego"], ["następnego"], ["ostatniego"]],
);
b.gap(
  "pl-es-a2-u3b-gap-po-przed",
  "structure",
  "Completa con po o przed.",
  "Po + locativo = después de; przed + instrumental = antes de.",
  "___ śniadaniu poszliśmy na spacer, a ___ powrotem kupiliśmy pamiątki.",
  [["Po"], ["przed"]],
);
b.mc(
  "pl-es-a2-u3b-mc-po",
  "structure",
  "«Después de comer fuimos a dar un paseo.» ¿Qué eliges?",
  "Po + sustantivo en locativo: po obiedzie.",
  [
    "Po obiedzie poszliśmy na spacer.",
    "Po jeść poszliśmy na spacer.",
    "Po obiad poszliśmy na spacer.",
  ],
);
b.gap(
  "pl-es-a2-u3b-gap-podobac",
  "structure",
  "Completa con podobał, podobała, podobało o podobały.",
  "Concuerda con lo que gustó: Rynek (m), hala (f), miasto (n), krasnale (pl).",
  "Bardzo mi się ___ Rynek, ___ mi się Hala Stulecia, ___ mi się całe miasto i ___ mi się krasnale.",
  [["podobał"], ["podobała"], ["podobało"], ["podobały"]],
);
b.mc(
  "pl-es-a2-u3b-mc-podobac",
  "structure",
  "«Me gustaron los puentes.» ¿Qué frase es correcta?",
  "Mosty es plural no masculino-personal: podobały.",
  ["Podobały mi się mosty.", "Podobało mi się mosty.", "Podobałem się mosty."],
);
b.mc(
  "pl-es-a2-u3b-mc-aspect",
  "structure",
  "«Tardamos cuatro horas en tren.» ¿Qué forma va?",
  "Duración → imperfectivo: jechaliśmy cztery godziny.",
  ["Jechaliśmy cztery godziny.", "Pojechaliśmy cztery godziny.", "Przyjechaliśmy cztery godziny."],
);
b.mc(
  "pl-es-a2-u3b-mc-best",
  "structure",
  "¿Cómo se dice «Lo mejor fueron los puentes iluminados»?",
  "Najlepsze były + plural.",
  [
    "Najlepsze były oświetlone mosty.",
    "Najlepszy był oświetlone mosty.",
    "Najlepiej były oświetlone mosty.",
  ],
);
b.order(
  "pl-es-a2-u3b-order-before",
  "structure",
  "Ordena: Antes de salir de viaje miré el tiempo (mujer).",
  "Przed wyjazdem + sprawdziłam + pogodę.",
  ["Przed", "wyjazdem", "sprawdziłam", "pogodę."],
);
b.order(
  "pl-es-a2-u3b-order-next",
  "structure",
  "Ordena: Al día siguiente fuimos en tranvía al Pabellón.",
  "Następnego dnia + pojechaliśmy + tramwajem + do Hali Stulecia.",
  ["Następnego dnia", "pojechaliśmy", "tramwajem", "do Hali Stulecia."],
);
// SONAR
b.mc(
  "pl-es-a2-u3b-sound-wroclaw",
  "sound",
  "¿Cómo suena la w final de Wrocław?",
  "La w final se ensordece: [vrocuaf].",
  ["Como f: [vrocuaf].", "Como v: [vrocuav].", "No suena."],
);
b.mc(
  "pl-es-a2-u3b-sound-chleb",
  "sound",
  "¿Cómo suena chleb?",
  "La b final se ensordece: [chlep].",
  ["[chlep]", "[chleb]", "[chlebe]"],
);
b.tf(
  "pl-es-a2-u3b-sound-krakowie",
  "sound",
  "En «w Krakowie» la w también suena f.",
  "No: ya no está al final de la palabra; suena v: [krakovie].",
  false,
);
// CULTURA
b.mc(
  "pl-es-a2-u3b-culture-11",
  "culture",
  "Cultura: ¿qué se celebra en Polonia el 11 de noviembre?",
  "El Día de la Independencia: en 1918 Polonia recuperó su independencia.",
  ["El Día de la Independencia.", "El Día de la Constitución.", "Todos los Santos."],
);
b.tf(
  "pl-es-a2-u3b-culture-hala",
  "culture",
  "Cultura: la Hala Stulecia de Wrocław es Patrimonio de la Humanidad.",
  "Sí, el pabellón de 1913 está en la lista de la UNESCO.",
  true,
);
b.mc(
  "pl-es-a2-u3b-reading-river",
  "culture",
  "Lectura: ¿por qué río bajaron en kayak?",
  "Przez pięć dni płynęliśmy rzeką Krutynią.",
  ["Por el Krutynia.", "Por el Vístula.", "Por el Oder."],
);
b.mc(
  "pl-es-a2-u3b-reading-first",
  "culture",
  "Lectura: ¿qué le pasó a la autora el primer día?",
  "Nie umiałam dobrze wiosłować i wpadłam do wody.",
  ["Se cayó al agua.", "Perdió el kayak.", "Se puso enferma."],
);
b.tf(
  "pl-es-a2-u3b-reading-worst",
  "culture",
  "Lectura: lo peor fueron los mosquitos.",
  "Najgorsze? Komary!",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u3b-translate-first",
  "transform",
  "Escribe en polaco: El primer día visitamos el museo.",
  "Pierwszego dnia zwiedziliśmy muzeum.",
  ["Pierwszego dnia zwiedziliśmy muzeum."],
);
b.ta(
  "pl-es-a2-u3b-translate-after",
  "transform",
  "Escribe en polaco: Después de desayunar fuimos a dar un paseo.",
  "Po śniadaniu poszliśmy na spacer.",
  ["Po śniadaniu poszliśmy na spacer."],
);
b.ta(
  "pl-es-a2-u3b-translate-liked-f",
  "transform",
  "Escribe en polaco: Me gustó mucho la plaza (plac).",
  "Bardzo mi się podobał plac.",
  ["Bardzo mi się podobał plac.", "Plac bardzo mi się podobał.", "Bardzo podobał mi się plac."],
);
b.ta(
  "pl-es-a2-u3b-translate-liked-pl",
  "transform",
  "Escribe en polaco: Me gustaron los enanitos.",
  "Podobały mi się krasnale.",
  ["Podobały mi się krasnale.", "Krasnale mi się podobały."],
);
b.ta(
  "pl-es-a2-u3b-translate-cold",
  "transform",
  "Escribe en polaco: Hacía frío, cero grados.",
  "Było zimno, zero stopni.",
  ["Było zimno, zero stopni."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u3b-write-trip",
  "express",
  "Describe un viaje (real o inventado) día a día y valóralo.",
  "Comprueba: pierwszego dnia…, następnego dnia…, ostatniego dnia…, po… / przed…, perfectivos e imperfectivos, podobał / podobała / podobało / podobały mi się, najlepsze / najgorsze było…",
  "W sierpniu byłam z rodziną w Gdańsku. Pojechaliśmy pociągiem, jechaliśmy trzy godziny. Pierwszego dnia zwiedziliśmy Stare Miasto i zjedliśmy rybę. Następnego dnia pojechaliśmy do Sopotu i cały dzień leżeliśmy na plaży. Ostatniego dnia, przed powrotem, kupiłam pamiątki z bursztynu. Bardzo mi się podobało morze. Najgorsza była pogoda: często padało.",
  ["tres días con conectores", "po / przed", "valoración con podobać się"],
  45,
  130,
  10,
);
b.write(
  "pl-es-a2-u3b-write-message",
  "express",
  "Escribe un mensaje corto a una amiga desde un viaje: dónde estás, qué has hecho y qué te ha gustado más.",
  "Cześć! Jestem w… Dziś zwiedziłem / zwiedziłam… Wczoraj… Najbardziej podobał / podobała mi się…",
  "Cześć, Ola! Jestem w Krakowie z siostrą. Dziś rano zwiedziłyśmy Wawel, a po obiedzie spacerowałyśmy po Kazimierzu. Wczoraj byłyśmy w Wieliczce. Najbardziej podobała mi się kaplica z soli. Wracamy w niedzielę. Buziaki!",
  ["dónde estás", "qué has hecho", "valoración"],
  25,
  80,
  6,
);
console.log("3B", b.save(), "unit 3 total", renumber(3, PL));

planImages([
  {
    asset: "a2-pl-u3-trip.webp",
    prompt:
      "a young woman and a young man in woolly hats crouch smiling next to a small bronze statue of a gnome on the pavement of an old market square with colourful tall townhouses, winter afternoon, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
