// Spanish for Polish speakers — C1 unit 4A (El cierre del comercio: nominalisation in academic writing — -ción,
// -miento, -da, -o / -e, -a, -ncia, -dad / -eza; adverb → adjective, de for arguments, el hecho de que, lo + adj)
// exercises.
//   node infrastructure/content-authoring/c1-unit-4a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u4-tutor.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const a = kit(4, "es-c1-unit-4-abstract", 0, C1);
// PERCIBIR
a.mc("es-c1-u4a-listen-topic", "perceive", "Dialog: o czym jest praca Oli?", "Ruzafa.", [
  "O zamykaniu małych sklepów na Ruzafie.",
  "O turystyce w centrum Walencji.",
  "O historii Falles.",
]);
a.mc(
  "es-c1-u4a-listen-problem",
  "perceive",
  "Dialog: co jest nie tak ze streszczeniem?",
  "Demasiado oral.",
  [
    "Styl jest zbyt potoczny jak na pracę naukową.",
    "Jest za krótkie.",
    "Ma dużo błędów ortograficznych.",
  ],
);
a.mc(
  "es-c1-u4a-listen-advice",
  "perceive",
  "Dialog: jaką ogólną radę daje profesor Vidal?",
  "Mezclar.",
  [
    "Nominalizować w tytule, streszczeniu i wnioskach, a w analizie używać czasowników.",
    "Nominalizować każde zdanie.",
    "Nigdy nie używać rzeczowników abstrakcyjnych.",
  ],
);
a.tf(
  "es-c1-u4a-listen-risk",
  "perceive",
  "Dialog: Ola zauważa, że styl nominalny brzmi poważniej, ale trudniej się go czyta.",
  "Ese es el riesgo.",
  true,
);
a.mc(
  "es-c1-u4a-listen-title",
  "perceive",
  "Dialog: jaki tytuł proponuje profesor Vidal?",
  "Causas y consecuencias.",
  [
    "El cierre del comercio tradicional en Ruzafa: causas y consecuencias",
    "Por qué cierran las tiendas de Ruzafa",
    "Ruzafa: un barrio de moda",
  ],
);
a.mc(
  "es-c1-u4a-listen-praise",
  "perceive",
  "Dialog: co profesor Vidal chwali na końcu?",
  "El hecho de que…",
  [
    "To, że Ola wybrała tak bliski temat.",
    "To, że Ola pisze bardzo szybko.",
    "Długość streszczenia.",
  ],
);
// CONECTAR
a.match(
  "es-c1-u4a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el resumen", "streszczenie"],
    ["las conclusiones", "wnioski"],
    ["provocar", "powodować"],
    ["causas y consecuencias", "przyczyny i skutki"],
  ],
);
a.mc("es-c1-u4a-vecinos", "connect", "Co znaczy asociación de vecinos?", "Vecinos.", [
  "Stowarzyszenie mieszkańców dzielnicy.",
  "Grupa sąsiadów z jednego piętra.",
  "Rada miasta.",
]);
a.mc("es-c1-u4a-gender", "connect", "Który rzeczownik jest rodzaju męskiego?", "-is.", [
  "el análisis",
  "la crisis",
  "la tesis",
]);
a.tf(
  "es-c1-u4a-provocar",
  "connect",
  "W tekście naukowym provocar znaczy neutralnie „powodować”.",
  "Nie „prowokować”.",
  true,
);
// ESTRUCTURAR
a.match("es-c1-u4a-match-nouns", "structure", "Połącz czasownik z rzeczownikiem.", "Przyrostki.", [
  ["crecer", "el crecimiento"],
  ["reducir", "la reducción"],
  ["cerrar", "el cierre"],
  ["salir", "la salida"],
]);
a.match(
  "es-c1-u4a-match-nouns-2",
  "structure",
  "Połącz słowo z rzeczownikiem.",
  "Czasowniki i przymiotniki.",
  [
    ["mejorar", "la mejora"],
    ["aumentar", "el aumento"],
    ["pobre", "la pobreza"],
    ["escaso", "la escasez"],
  ],
);
a.mc("es-c1-u4a-apertura", "structure", "„Otwarcie nowej biblioteki.” Co wybierasz?", "Abrir.", [
  "la apertura de la nueva biblioteca",
  "la abertura de la nueva biblioteca",
  "el abrir de la nueva biblioteca",
]);
a.mc(
  "es-c1-u4a-adverb",
  "structure",
  "Które wyrażenie jest poprawne?",
  "Przysłówek → przymiotnik.",
  [
    "el rápido crecimiento de la ciudad",
    "el crecimiento rápidamente de la ciudad",
    "el rápidamente crecimiento de la ciudad",
  ],
);
a.mc("es-c1-u4a-de", "structure", "Zamień: Los precios bajan. Co wybierasz?", "Podmiot → de.", [
  "la bajada de los precios",
  "la bajada por los precios",
  "los precios de la bajada",
]);
a.mc(
  "es-c1-u4a-hecho",
  "structure",
  "Które zdanie jest poprawne?",
  "El hecho de que + subjuntivo.",
  [
    "El hecho de que la tienda cierre afecta a todo el barrio.",
    "El hecho que la tienda cierra afecta a todo el barrio.",
    "El hecho de la tienda cerrar afecta a todo el barrio.",
  ],
);
a.mc(
  "es-c1-u4a-too-much",
  "structure",
  "Które zdanie jest najbardziej czytelne?",
  "Nie przesadzaj.",
  [
    "La subida de los alquileres en el centro se ha reducido.",
    "La reducción de la subida del precio del alquiler de los pisos del centro.",
    "Reducción subida alquileres centro.",
  ],
);
a.tf(
  "es-c1-u4a-por-parte",
  "structure",
  "Sprawcę w stylu nominalnym wprowadza się często przez por parte de: la compra del edificio por parte del ayuntamiento.",
  "Sprawca.",
  true,
);
a.gap(
  "es-c1-u4a-gap-nouns",
  "structure",
  "Uzupełnij rzeczownikami od: aumentar, perder, llegar.",
  "El aumento, la pérdida, la llegada.",
  "El ___ de los precios y la ___ de clientes coinciden con la ___ de las grandes cadenas.",
  [["aumento"], ["pérdida"], ["llegada"]],
);
a.gap(
  "es-c1-u4a-gap-adjectives",
  "structure",
  "Uzupełnij przymiotnikami od przysłówków: fuertemente, lentamente.",
  "Fuerte, lenta.",
  "Se observa una ___ subida de los precios y una ___ recuperación del empleo.",
  [["fuerte"], ["lenta"]],
);
a.order(
  "es-c1-u4a-order-title",
  "structure",
  "Ułóż tytuł: Zamykanie tradycyjnego handlu: przyczyny i skutki.",
  "Tytuł nominalny.",
  ["El cierre", "del comercio tradicional:", "causas", "y consecuencias"],
);
a.order(
  "es-c1-u4a-order-lo",
  "structure",
  "Ułóż: Najważniejsze, żeby nie przesadzać.",
  "Lo + przymiotnik.",
  ["Lo importante", "es", "no abusar."],
);
// TRANSFORMAR
a.ta(
  "es-c1-u4a-nominalize-1",
  "transform",
  "Znominalizuj: Las tiendas cierran.",
  "Cerrar → el cierre.",
  ["El cierre de las tiendas."],
);
a.ta(
  "es-c1-u4a-nominalize-2",
  "transform",
  "Znominalizuj: La población crece rápidamente.",
  "Crecer → el crecimiento; przysłówek → przymiotnik.",
  ["El rápido crecimiento de la población.", "El crecimiento rápido de la población."],
);
a.ta(
  "es-c1-u4a-nominalize-3",
  "transform",
  "Przepisz akademicko: Como los alquileres suben, los jóvenes se van.",
  "La subida… provoca la salida…",
  [
    "La subida de los alquileres provoca la salida de los jóvenes.",
    "El aumento de los alquileres provoca la salida de los jóvenes.",
    "La subida de los alquileres provoca la marcha de los jóvenes.",
  ],
);
a.ta(
  "es-c1-u4a-fix-apertura",
  "transform",
  "Popraw błąd: La abertura del museo será en mayo.",
  "Apertura.",
  ["La apertura del museo será en mayo."],
);
a.ta(
  "es-c1-u4a-to-hecho",
  "transform",
  "Zacznij od el hecho de que: Muchos vecinos se han ido. Eso preocupa al ayuntamiento.",
  "El hecho de que + subjuntivo.",
  [
    "El hecho de que muchos vecinos se hayan ido preocupa al ayuntamiento.",
    "El hecho de que se hayan ido muchos vecinos preocupa al ayuntamiento.",
  ],
);
a.ta(
  "es-c1-u4a-denominalize",
  "transform",
  "Odwrotnie: zamień na zdanie z czasownikiem, żeby było jasne, kto co robi: La compra del edificio por parte del ayuntamiento.",
  "Kto? Co robi?",
  [
    "El ayuntamiento compró el edificio.",
    "El ayuntamiento ha comprado el edificio.",
    "El ayuntamiento compra el edificio.",
  ],
);
// SONAR
a.mc("es-c1-u4a-sound-analisis", "sound", "Gdzie pada akcent w análisis?", "Trzecia od końca.", [
  "a-NÁ-li-sis",
  "a-na-LI-sis",
  "A-na-li-sis",
]);
a.mc("es-c1-u4a-sound-crecimiento", "sound", "Gdzie pada akcent w crecimiento?", "-miento.", [
  "cre-ci-MIEN-to",
  "CRE-ci-mien-to",
  "cre-ci-mien-TO",
]);
a.tf(
  "es-c1-u4a-sound-cion",
  "sound",
  "Rzeczowniki na -ción mają zawsze akcent na ostatniej sylabie i kreskę: reducción.",
  "-ción.",
  true,
);
// CULTURA
a.mc(
  "es-c1-u4a-culture-grado",
  "culture",
  "Tekst: ile trwa większość hiszpańskich studiów licencjackich (grado)?",
  "Plan Bolonia.",
  ["Cztery lata.", "Trzy lata.", "Pięć lat."],
);
a.mc("es-c1-u4a-culture-tfm", "culture", "Tekst: co to jest TFM?", "Fin de Máster.", [
  "Praca kończąca studia magisterskie, broniona przed komisją.",
  "Egzamin wstępny na studia.",
  "Ocena końcowa z hiszpańskiego.",
]);
a.tf(
  "es-c1-u4a-culture-notes",
  "culture",
  "Tekst: w Hiszpanii zalicza się z oceną 5 w skali od 0 do 10.",
  "Aprobado.",
  true,
);
// EXPRESAR
a.write(
  "es-c1-u4a-write-abstract",
  "express",
  "Napisz streszczenie (resumen) krótkiej pracy o zmianie w twoim mieście albo dzielnicy. Użyj co najmniej sześciu rzeczowników z nominalizacji i jednego el hecho de que.",
  "Sprawdź: rzeczowniki z przyrostkami (-ción, -miento, -da, -o / -e), de zamiast podmiotu, przymiotniki zamiast przysłówków, el hecho de que + subjuntivo, przynajmniej jeden czasownik w każdym zdaniu.",
  "Este trabajo analiza la transformación del barrio de Praga, en Varsovia, durante la última década. La apertura de nuevos cafés y galerías ha provocado un rápido aumento del precio de la vivienda y la salida de muchos vecinos de toda la vida. Al mismo tiempo, la mejora del transporte ha facilitado la llegada de jóvenes profesionales. El hecho de que el ayuntamiento haya renovado los edificios históricos explica en parte este cambio. En las conclusiones se proponen medidas para la protección del comercio tradicional.",
  ["seis rzeczowników", "el hecho de que", "styl akademicki"],
  50,
  120,
  9,
);
a.write(
  "es-c1-u4a-write-rewrite",
  "express",
  "Przepisz akademickim stylem ten potoczny tekst: «En mi ciudad han cerrado muchas librerías porque la gente compra libros por internet. Ahora los barrios están más tristes y los libreros que quedan trabajan muchísimo para sobrevivir».",
  "Sprawdź: el cierre, la compra, la pérdida / la desaparición, el esfuerzo, przymiotniki zamiast przysłówków, przynajmniej jeden czasownik w każdym zdaniu.",
  "El cierre de numerosas librerías en mi ciudad se explica por el crecimiento de la compra de libros en internet. Esta desaparición provoca una pérdida de vida cultural en los barrios. Por su parte, los libreros que resisten realizan un enorme esfuerzo para garantizar la supervivencia de sus negocios.",
  ["styl nominalny", "zachowana treść", "czytelność"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u4-tutor.webp",
    prompt:
      "A university professor's office in Valencia: a woman professor in her sixties with grey hair and glasses points with a pen at a printed page full of handwritten red corrections (text not readable), a young blonde woman student sits beside her taking notes and nodding, bookshelves and a window onto a sunny courtyard with orange trees, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 4A", a.save(), "unit 4 total", renumber(4, C1));
