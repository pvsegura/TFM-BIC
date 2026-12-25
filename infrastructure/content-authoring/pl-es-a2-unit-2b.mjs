// Polish for Spanish speakers — A2 unit 2B (Życie w kilku zdaniach) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-2b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(2, "pl-es-a2-unit-2-biography", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u2b-listen-born",
  "perceive",
  "Diálogo: ¿dónde y cuándo nació Halina?",
  "Urodziłam się na wsi pod Lublinem, w 1950 roku.",
  ["En un pueblo cerca de Lublin, en 1950.", "En Varsovia, en 1968.", "En Cracovia, en 1950."],
);
b.mc(
  "pl-es-a2-u2b-listen-why",
  "perceive",
  "Diálogo: ¿por qué vino Halina a Varsovia?",
  "Kiedy miałam osiemnaście lat, przyjechałam do Warszawy na studia.",
  ["Para estudiar.", "Para casarse.", "Para trabajar en una fábrica."],
);
b.tf(
  "pl-es-a2-u2b-listen-teacher",
  "perceive",
  "Diálogo: Halina trabajó cuarenta años como profesora.",
  "Przez czterdzieści lat pracowałam jako nauczycielka w liceum.",
  true,
);
b.mc(
  "pl-es-a2-u2b-listen-met",
  "perceive",
  "Diálogo: ¿dónde conoció Halina a su marido?",
  "Na potańcówce w akademiku, w 1971 roku.",
  [
    "En un baile en la residencia de estudiantes.",
    "En el instituto.",
    "En el pueblo, de vacaciones.",
  ],
);
b.tf(
  "pl-es-a2-u2b-listen-yes",
  "perceive",
  "Diálogo: la primera vez Halina aceptó bailar.",
  "Poprosił mnie do tańca… a ja powiedziałam „nie”.",
  false,
);
b.mc(
  "pl-es-a2-u2b-listen-wedding",
  "perceive",
  "Diálogo: ¿cuándo se casaron Halina y su marido?",
  "Dwa lata później, w 1973 roku.",
  ["En 1973.", "En 1971.", "En 1977."],
);
b.mc(
  "pl-es-a2-u2b-listen-retired",
  "perceive",
  "Diálogo: ¿qué hace Halina desde que se jubiló?",
  "Od tej pory pomagam przy wnukach… i chodzę na zajęcia z tańca!",
  ["Ayuda con los nietos y va a clases de baile.", "Sigue dando clases.", "Vive en el pueblo."],
);
// CONECTAR
b.match(
  "pl-es-a2-u2b-match-life",
  "connect",
  "Une cada etapa de la vida con su traducción.",
  "Przeprowadzić się = mudarse; przejść na emeryturę = jubilarse.",
  [
    ["urodzić się", "nacer"],
    ["dorastać", "crecer"],
    ["przeprowadzić się", "mudarse"],
    ["przejść na emeryturę", "jubilarse"],
    ["rozwieść się", "divorciarse"],
  ],
);
b.match(
  "pl-es-a2-u2b-match-connectors",
  "connect",
  "Une cada conector con su traducción.",
  "Po + locativo = después de; przed + instrumental = antes de.",
  [
    ["dwa lata później", "dos años después"],
    ["po studiach", "después de la carrera"],
    ["przed ślubem", "antes de la boda"],
    ["od tej pory", "desde entonces"],
  ],
);
b.mc(
  "pl-es-a2-u2b-mc-akademik",
  "connect",
  "¿Qué es un akademik?",
  "Es la residencia: la casa de los «académicos», los estudiantes.",
  ["Una residencia de estudiantes.", "Una academia de idiomas.", "Un profesor universitario."],
);
b.mc(
  "pl-es-a2-u2b-mc-emerytura",
  "connect",
  "Emerytura viene del latín emeritus. ¿Qué significa?",
  "La jubilación: «el que ya ha cumplido su servicio».",
  ["La jubilación.", "La emigración.", "La herencia."],
);
b.ta(
  "pl-es-a2-u2b-ta-word-job",
  "connect",
  "Escribe en polaco: encontrar trabajo.",
  "Znaleźć pracę.",
  ["znaleźć pracę"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u2b-gap-born",
  "structure",
  "Completa con el pasado de urodzić się.",
  "Hombre: urodziłem się; mujer: urodziłam się; on / ona: urodził się / urodziła się.",
  "Ja (Halina) ___ ___ w 1950 roku. Mój mąż ___ ___ w 1948 roku.",
  [["urodziłam"], ["się"], ["urodził"], ["się"]],
);
b.mc(
  "pl-es-a2-u2b-mc-married-woman",
  "structure",
  "«Halina se casó con Jan.» ¿Qué frase es correcta?",
  "De una mujer: wyszła za mąż za + acusativo.",
  ["Halina wyszła za mąż za Jana.", "Halina ożeniła się z Janem.", "Halina wyszła za mąż z Janem."],
);
b.mc(
  "pl-es-a2-u2b-mc-married-man",
  "structure",
  "«Jan se casó con Halina.» ¿Qué frase es correcta?",
  "De un hombre: ożenić się z + instrumental.",
  ["Jan ożenił się z Haliną.", "Jan wyszedł za mąż za Halinę.", "Jan ożenił się za Halinę."],
);
b.gap(
  "pl-es-a2-u2b-gap-prepositions",
  "structure",
  "Completa con przez, od o po.",
  "Przez = duración; od = desde; po = después de.",
  "___ studiach pracowała ___ czterdzieści lat w liceum, a ___ 2010 roku jest na emeryturze.",
  [["Po"], ["przez"], ["od"]],
);
b.mc(
  "pl-es-a2-u2b-mc-od",
  "structure",
  "«Vivo en Varsovia desde hace cinco años.» ¿Qué eliges?",
  "Algo que sigue → presente + od + genitivo: od pięciu lat.",
  [
    "Mieszkam w Warszawie od pięciu lat.",
    "Mieszkałem w Warszawie przez pięć lat temu.",
    "Mieszkam w Warszawie przez pięć lat.",
  ],
);
b.gap(
  "pl-es-a2-u2b-gap-irregular",
  "structure",
  "Completa con el pasado (hablan hombres, salvo indicación).",
  "Przyjść → przyszedł; móc → nie mogłam (mujer); umrzeć → zmarł.",
  "W następną sobotę on ___ (przyjść) znowu i ja (Halina) już nie ___ (móc) powiedzieć „nie”. Dziadek ___ (umrzeć, formal) pięć lat temu.",
  [["przyszedł"], ["mogłam"], ["zmarł"]],
);
b.mc(
  "pl-es-a2-u2b-mc-age",
  "structure",
  "«A los dieciocho años vino a Varsovia» (mujer). ¿Qué frase es correcta?",
  "La edad en pasado con mieć: kiedy miała osiemnaście lat.",
  [
    "Kiedy miała osiemnaście lat, przyjechała do Warszawy.",
    "Kiedy była osiemnaście lat, przyjechała do Warszawy.",
    "Na osiemnaście lat przyjechała do Warszawy.",
  ],
);
b.order(
  "pl-es-a2-u2b-order-wedding",
  "structure",
  "Ordena: Se casaron dos años después, en 1973.",
  "Wzięli ślub + dwa lata później + w 1973 roku.",
  ["Wzięli ślub", "dwa lata później,", "w 1973 roku."],
);
b.order(
  "pl-es-a2-u2b-order-since",
  "structure",
  "Ordena: Desde entonces ayudo con los nietos.",
  "Od tej pory + pomagam (presente) + przy wnukach.",
  ["Od tej pory", "pomagam", "przy wnukach."],
);
// SONAR
b.mc(
  "pl-es-a2-u2b-sound-1950",
  "sound",
  "¿Cómo se lee «w 1950 roku»?",
  "El último número, ordinal en locativo: pięćdziesiątym.",
  [
    "w tysiąc dziewięćset pięćdziesiątym roku",
    "w tysiąc dziewięćset pięćdziesiąt roku",
    "w dziewiętnaście pięćdziesiąt roku",
  ],
);
b.mc(
  "pl-es-a2-u2b-sound-2010",
  "sound",
  "¿Cómo se lee «w 2010 roku»?",
  "Dwa tysiące + ordinal: dziesiątym.",
  ["w dwa tysiące dziesiątym roku", "w dwa tysiąc dziesięć roku", "w dwutysięcznym dziesięć roku"],
);
b.tf(
  "pl-es-a2-u2b-sound-1973",
  "sound",
  "En «w tysiąc dziewięćset siedemdziesiątym trzecim roku» las dos últimas palabras son ordinales.",
  "Sí: siedemdziesiątym trzecim, las dos en locativo.",
  true,
);
// CULTURA
b.tf(
  "pl-es-a2-u2b-culture-retirement",
  "culture",
  "Cultura: en Polonia las mujeres se jubilan a los 60 años y los hombres a los 65.",
  "Sí, esa es la edad de jubilación actual.",
  true,
);
b.mc(
  "pl-es-a2-u2b-culture-babcia",
  "culture",
  "Cultura: ¿cuándo se celebra el Día de la Abuela en Polonia?",
  "El 21 de enero; el Día del Abuelo, el 22.",
  ["El 21 de enero.", "El 8 de marzo.", "El 1 de noviembre."],
);
b.mc(
  "pl-es-a2-u2b-reading-paris",
  "culture",
  "Lectura: ¿por qué Maria se fue a estudiar a París?",
  "En Warszawa, pod władzą Rosji, kobiety nie mogły studiować na uniwersytecie.",
  [
    "Porque en Varsovia las mujeres no podían ir a la universidad.",
    "Porque su padre vivía en París.",
    "Porque quería aprender francés.",
  ],
);
b.mc(
  "pl-es-a2-u2b-reading-polon",
  "culture",
  "Lectura: ¿por qué se llama así el polonio?",
  "Polon, nazwany na cześć Polski.",
  ["En honor a Polonia.", "Por el apellido de Pierre.", "Por un lago de Francia."],
);
b.tf(
  "pl-es-a2-u2b-reading-nobel",
  "culture",
  "Lectura: Maria fue la primera persona en ganar dos premios Nobel.",
  "W 1911 roku Maria dostała drugą Nagrodę Nobla — jako pierwsza osoba w historii.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u2b-translate-born",
  "transform",
  "Escribe en polaco (habla un hombre): Nací en Sevilla en 1990.",
  "Urodziłem się w Sewilli w 1990 roku.",
  ["Urodziłem się w Sewilli w 1990 roku.", "Urodziłem się w 1990 roku w Sewilli."],
);
b.ta(
  "pl-es-a2-u2b-translate-moved",
  "transform",
  "Escribe en polaco: Ella se mudó a Varsovia dos años después.",
  "Przeprowadziła się do Warszawy dwa lata później.",
  [
    "Przeprowadziła się do Warszawy dwa lata później.",
    "Dwa lata później przeprowadziła się do Warszawy.",
  ],
);
b.ta(
  "pl-es-a2-u2b-translate-married",
  "transform",
  "Escribe en polaco: Se casaron en 1973.",
  "Wzięli ślub w 1973 roku.",
  ["Wzięli ślub w 1973 roku.", "W 1973 roku wzięli ślub."],
);
b.ta(
  "pl-es-a2-u2b-translate-worked",
  "transform",
  "Escribe en polaco (habla una mujer): Trabajé durante cuarenta años.",
  "Pracowałam przez czterdzieści lat.",
  ["Pracowałam przez czterdzieści lat.", "Przez czterdzieści lat pracowałam."],
);
b.ta(
  "pl-es-a2-u2b-translate-died",
  "transform",
  "Escribe en polaco: Mi abuelo murió hace cinco años.",
  "Mój dziadek zmarł pięć lat temu.",
  ["Mój dziadek zmarł pięć lat temu.", "Mój dziadek umarł pięć lat temu."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u2b-write-biography",
  "express",
  "Escribe la biografía de alguien de tu familia o de un personaje famoso hispano en al menos ocho frases: nacimiento, estudios, trabajo, familia y hechos importantes.",
  "Comprueba: urodził(a) się w… roku, kiedy miał(a)… lat…, studiował(a)…, ożenił się / wyszła za mąż / wzięli ślub…, przez… lat, po…, zmarł(a) / przeszedł / przeszła na emeryturę.",
  "Moja babcia Carmen urodziła się w małej wsi w Andaluzji w 1949 roku. Kiedy miała siedemnaście lat, przeprowadziła się do Madrytu. Najpierw pracowała w sklepie, a potem w szpitalu. W 1972 roku poznała mojego dziadka i dwa lata później wzięli ślub. Mieli troje dzieci. Przez trzydzieści lat mieszkali w centrum miasta. W 2009 roku babcia przeszła na emeryturę. Od tej pory dużo podróżuje.",
  [
    "al menos ocho frases",
    "fechas y edad",
    "przez / po / od",
    "ożenić się, wyjść za mąż o wziąć ślub",
  ],
  45,
  130,
  10,
);
b.write(
  "pl-es-a2-u2b-write-me",
  "express",
  "Escribe tu propia biografía breve: dónde naciste, dónde fuiste al colegio, qué estudiaste, dónde trabajaste y desde cuándo haces lo que haces ahora.",
  "Urodziłem / urodziłam się…, chodziłem / chodziłam do szkoły w…, studiowałem / studiowałam…, przez… lat pracowałem / pracowałam…, od… roku mieszkam / pracuję…",
  "Urodziłam się w Walencji w 1994 roku. Chodziłam do szkoły w moim mieście, a kiedy miałam osiemnaście lat, przeprowadziłam się do Madrytu na studia. Studiowałam ekonomię. Po studiach przez trzy lata pracowałam w banku. Od 2022 roku mieszkam w Krakowie i pracuję w międzynarodowej firmie.",
  ["nacimiento y estudios", "trabajo con przez", "od + presente"],
  35,
  110,
  8,
);
console.log("2B", b.save(), "unit 2 total", renumber(2, PL));

planImages([
  {
    asset: "a2-pl-u2-biography.webp",
    prompt:
      "a smiling elderly woman shows an old photo album to a young woman and a young man sitting next to her at a table with cups of tea and a cake, cosy Polish apartment with a cabinet and lace tablecloth, warm light, the photos in the album show only blurry small figures, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
