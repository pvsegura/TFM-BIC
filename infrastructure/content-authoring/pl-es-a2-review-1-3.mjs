// Polish for Spanish speakers — cumulative review of A2 units 1–3, printed at the end of unit 3 in
// the workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/pl-es-a2-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const r = kit(3, "pl-es-a2-unit-3-trip", 9900, PL);
const R = "Repaso 1–3. ";
r.gap(
  "pl-es-a2-r13-byc",
  "review",
  `${R}Completa con el pasado de być.`,
  "Hombre -łem, mujer -łam; grupo con hombres byliśmy, solo mujeres byłyśmy.",
  "Tomek: Ja ___ w Gdańsku. Kasia: Ja też ___ w Gdańsku. Kasia i Ola: My ___ tam razem.",
  [["byłem"], ["byłam"], ["byłyśmy"]],
);
r.mc(
  "pl-es-a2-r13-nigdy",
  "review",
  `${R}¿Qué frase es correcta?`,
  "Nigdy siempre con nie; tras la negación, genitivo.",
  ["Nigdy nie jadłem bigosu.", "Nigdy jadłem bigos.", "Nigdy nie jadłem bigos."],
);
r.mc(
  "pl-es-a2-r13-auxiliary",
  "review",
  `${R}¿Cómo se dice «he visto el castillo» (mujer)?`,
  "Sin auxiliar: widziałam.",
  ["Widziałam zamek.", "Mam widziała zamek.", "Jestem widziała zamek."],
);
r.mc(
  "pl-es-a2-r13-jeszcze",
  "review",
  `${R}«Todavía no he terminado.» ¿Qué eliges? (hombre)`,
  "Todavía no = jeszcze nie; ya no = już nie.",
  ["Jeszcze nie skończyłem.", "Już nie skończyłem.", "Jeszcze skończyłem nie."],
);
r.ta(
  "pl-es-a2-r13-wlasnie",
  "review",
  `${R}Escribe en polaco (habla una mujer): Acabo de llegar.`,
  "Właśnie + pasado perfectivo: właśnie przyszłam / przyjechałam.",
  ["Właśnie przyszłam.", "Właśnie przyjechałam."],
);
r.match(
  "pl-es-a2-r13-pairs",
  "review",
  `${R}Une cada imperfectivo con su perfectivo.`,
  "Aprende las parejas de dos en dos.",
  [
    ["pisać", "napisać"],
    ["jeść", "zjeść"],
    ["kupować", "kupić"],
    ["oglądać", "obejrzeć"],
    ["brać", "wziąć"],
    ["wracać", "wrócić"],
  ],
);
r.mc(
  "pl-es-a2-r13-aspect-1",
  "review",
  `${R}«Estuve leyendo toda la tarde.» ¿Qué forma va? (hombre)`,
  "Duración → imperfectivo: czytałem.",
  ["Cały wieczór czytałem.", "Cały wieczór przeczytałem.", "Cały wieczór czytam."],
);
r.mc(
  "pl-es-a2-r13-aspect-2",
  "review",
  `${R}«Me leí el libro entero.» ¿Qué forma va? (hombre)`,
  "Resultado completo → perfectivo: przeczytałem.",
  ["Przeczytałem całą książkę.", "Czytałem całą książkę w końcu.", "Czytam całą książkę."],
);
r.gap(
  "pl-es-a2-r13-sequence",
  "review",
  `${R}Completa la secuencia (grupo con hombres).`,
  "Hechos seguidos → perfectivo.",
  "Najpierw ___ (zjeść) obiad, potem ___ (obejrzeć) film, a w końcu ___ (wrócić) do domu.",
  [["zjedliśmy"], ["obejrzeliśmy"], ["wróciliśmy"]],
);
r.gap(
  "pl-es-a2-r13-time",
  "review",
  `${R}Completa las expresiones de tiempo.`,
  "W + acusativo (días); w zeszłym + locativo; temu detrás.",
  "W ___ (niedziela) byłam na koncercie, w ___ tygodniu w kinie, a trzy dni ___ na weselu.",
  [["niedzielę"], ["zeszłym"], ["temu"]],
);
r.mc(
  "pl-es-a2-r13-married",
  "review",
  `${R}«Ola se casó con Marek.» ¿Qué frase es correcta?`,
  "De una mujer: wyszła za mąż za + acusativo.",
  ["Ola wyszła za mąż za Marka.", "Ola ożeniła się z Markiem.", "Ola wyszła za mąż z Markiem."],
);
r.gap(
  "pl-es-a2-r13-przez-od",
  "review",
  `${R}Completa con przez, od o po.`,
  "Przez = duración; od = desde (con presente si sigue); po = después de.",
  "___ studiach pracowałam ___ dziesięć lat w banku, a ___ 2020 roku pracuję w szkole.",
  [["Po"], ["przez"], ["od"]],
);
r.mc(
  "pl-es-a2-r13-year",
  "review",
  `${R}¿Cómo se lee «w 1989 roku»?`,
  "Las dos últimas palabras, ordinales en locativo.",
  [
    "w tysiąc dziewięćset osiemdziesiątym dziewiątym roku",
    "w tysiąc dziewięćset osiemdziesiąt dziewięć roku",
    "w dziewiętnaście osiemdziesiąt dziewięć roku",
  ],
);
r.mc(
  "pl-es-a2-r13-motion-1",
  "review",
  `${R}«El año pasado fui a Cracovia en tren» (hombre). ¿Qué eliges?`,
  "En vehículo → pojechać.",
  [
    "W zeszłym roku pojechałem do Krakowa pociągiem.",
    "W zeszłym roku poszedłem do Krakowa pociągiem.",
    "W zeszłym roku przyszedłem do Krakowa pociągiem.",
  ],
);
r.gap(
  "pl-es-a2-r13-motion-2",
  "review",
  `${R}Completa (habla una mujer).`,
  "A pie: wyszłam, poszłam; en vehículo: przyjechałam.",
  "___ (wyjść) z domu o ósmej, ___ (pójść) na przystanek i ___ (przyjechać) do biura tramwajem.",
  [["Wyszłam"], ["poszłam"], ["przyjechałam"]],
);
r.mc(
  "pl-es-a2-r13-habit",
  "review",
  `${R}«He ido a Gdańsk muchas veces» (hombre). ¿Qué eliges?`,
  "Repetido → jeździć.",
  [
    "Jeździłem do Gdańska wiele razy.",
    "Jechałem do Gdańska wiele razy.",
    "Pojechałem do Gdańska wiele razy.",
  ],
);
r.gap(
  "pl-es-a2-r13-podobac",
  "review",
  `${R}Completa con la forma de podobać się.`,
  "Concuerda con lo que gustó: zamek (m), plaża (f), miasto (n), góry (pl).",
  "Podobał mi się zamek, ___ mi się plaża, ___ mi się miasto i ___ mi się góry.",
  [["podobała"], ["podobało"], ["podobały"]],
);
r.mc(
  "pl-es-a2-r13-po-przed",
  "review",
  `${R}«Antes de volver compramos recuerdos.» ¿Qué eliges?`,
  "Przed + instrumental: przed powrotem.",
  [
    "Przed powrotem kupiliśmy pamiątki.",
    "Przed wracać kupiliśmy pamiątki.",
    "Po powrót kupiliśmy pamiątki.",
  ],
);
r.mc(
  "pl-es-a2-r13-reaction",
  "review",
  `${R}Una amiga te cuenta que perdió el pasaporte en el aeropuerto. ¿Qué dices?`,
  "Ante una desgracia: Ojej! Ale pech!",
  ["Ojej! Ale pech!", "Zazdroszczę!", "Gratulacje!"],
);
r.order(
  "pl-es-a2-r13-order",
  "review",
  `${R}Ordena: Hace dos años estuve en Wrocław (mujer).`,
  "Dwa lata temu + byłam + we Wrocławiu.",
  ["Dwa lata", "temu", "byłam", "we Wrocławiu."],
);
r.ta(
  "pl-es-a2-r13-translate-1",
  "review",
  `${R}Escribe en polaco (habla un hombre): Esta semana he trabajado mucho.`,
  "W tym tygodniu dużo pracowałem.",
  [
    "W tym tygodniu dużo pracowałem.",
    "W tym tygodniu pracowałem dużo.",
    "Dużo pracowałem w tym tygodniu.",
  ],
);
r.ta(
  "pl-es-a2-r13-translate-2",
  "review",
  `${R}Escribe en polaco (habla una mujer): Nací en 1995.`,
  "Urodziłam się w 1995 roku.",
  ["Urodziłam się w 1995 roku."],
);
r.ta(
  "pl-es-a2-r13-translate-3",
  "review",
  `${R}Escribe en polaco: Al día siguiente fuimos al museo (en tranvía).`,
  "Następnego dnia pojechaliśmy do muzeum.",
  [
    "Następnego dnia pojechaliśmy do muzeum.",
    "Następnego dnia pojechaliśmy tramwajem do muzeum.",
    "Następnego dnia pojechałyśmy do muzeum.",
  ],
);
r.write(
  "pl-es-a2-r13-write",
  "review",
  `${R}Escribe un texto sobre ti en tres partes: una experiencia de tu vida (byłem / byłam kiedyś…), qué hiciste el fin de semana pasado y qué has hecho ya hoy y qué todavía no.`,
  "Comprueba: byłem / byłam…, nigdy nie…; w sobotę…, w niedzielę…; dziś już…, jeszcze nie…",
  "Byłam w Polsce trzy razy, ale nigdy nie byłam w Gdańsku. W zeszły weekend pojechałam z przyjaciółmi w góry: w sobotę chodziliśmy cały dzień, a wieczorem zrobiliśmy ognisko. Dziś już napisałam dwa maile i zrobiłam zakupy, ale jeszcze nie zadzwoniłam do mamy.",
  ["experiencia", "fin de semana con aspecto", "już / jeszcze nie"],
  40,
  120,
  9,
);
console.log("review 1-3 saved", r.save(), "unit 3 total", renumber(3, PL));
