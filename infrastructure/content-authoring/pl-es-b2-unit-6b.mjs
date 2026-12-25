// Polish for Spanish speakers — B2 unit 6B (Okazał się świetnym szefem: impressions and reality; wydawać się, okazać się
// + instrumental, uchodzić za / uważać za + accusative, być na zwolnieniu / w delegacji, odbywać się vs znajdować się)
// exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-6b.mjs
// No image block until b2-u6-office-pl.webp (prompt in b2-unit-6b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(6, "pl-es-b2-unit-6-impressions", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u6b-listen-ewa",
  "perceive",
  "Diálogo: ¿qué hizo Ewa el primer día?",
  "Oprowadziła mnie…",
  [
    "Le trajo un café a Kasia y le enseñó la oficina.",
    "Llegó tarde a la reunión.",
    "Le pidió a Kasia una traducción.",
  ],
);
b.mc(
  "pl-es-b2-u6b-listen-marek",
  "perceive",
  "Diálogo: ¿por qué no está Marek en la oficina?",
  "Jest na zwolnieniu…",
  [
    "Está de baja porque se rompió la pierna en bici.",
    "Está de vacaciones en la montaña.",
    "Trabaja desde casa.",
  ],
);
b.mc(
  "pl-es-b2-u6b-listen-agnieszka",
  "perceive",
  "Diálogo: ¿dónde está Agnieszka?",
  "W delegacji…",
  ["De viaje de trabajo en Gdańsk.", "De baja en casa.", "De vacaciones en Cracovia."],
);
b.mc(
  "pl-es-b2-u6b-listen-andrzej",
  "perceive",
  "Diálogo: ¿qué opina Kasia de Andrzej?",
  "Okazał się…",
  [
    "Al principio parecía severo, pero ha resultado ser un jefe estupendo.",
    "Es severo y critica a todos.",
    "Todavía no lo conoce.",
  ],
);
b.tf(
  "pl-es-b2-u6b-listen-intern",
  "perceive",
  "Diálogo: el becario ya tiene mucha experiencia.",
  "Jeszcze zielony.",
  false,
);
b.mc(
  "pl-es-b2-u6b-listen-party",
  "perceive",
  "Diálogo: ¿dónde será la fiesta de integración?",
  "Odbędzie się…",
  [
    "En la terraza de un hotel junto al Vístula.",
    "En la oficina.",
    "En un restaurante del centro.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b2-u6b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["stażysta", "el becario"],
    ["załącznik", "el adjunto"],
    ["surowy", "severo"],
    ["złoty człowiek", "un sol"],
  ],
);
b.mc(
  "pl-es-b2-u6b-urlop",
  "connect",
  "Tu compañera está de vacaciones en Roma. ¿Qué dices?",
  "Być na + locativo.",
  ["Jest na urlopie w Rzymie.", "Jest w urlopie w Rzymie.", "Jest urlopem w Rzymie."],
);
b.mc("pl-es-b2-u6b-l4", "connect", "¿Qué es el L4?", "Coloquial.", [
  "La baja médica.",
  "Un formulario de vacaciones.",
  "Un tipo de contrato.",
]);
b.tf(
  "pl-es-b2-u6b-oprowadzic",
  "connect",
  "Oprowadzić kogoś po biurze significa «enseñarle a alguien la oficina».",
  "Po + locativo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u6b-okazac",
  "structure",
  "«Resultó ser una profesora excelente.» ¿Qué eliges?",
  "Okazać się + instrumental.",
  [
    "Okazała się świetną nauczycielką.",
    "Okazała się świetna nauczycielka.",
    "Okazała się za świetną nauczycielkę.",
  ],
);
b.mc(
  "pl-es-b2-u6b-wydawac",
  "structure",
  "«Al principio parecía tímido.» ¿Qué eliges?",
  "Primera impresión.",
  [
    "Na początku wydawał się nieśmiały.",
    "Na początku okazał się nieśmiały.",
    "Na początku uchodził nieśmiały.",
  ],
);
b.mc(
  "pl-es-b2-u6b-okazalo",
  "structure",
  "«Resultó que el restaurante estaba cerrado.» ¿Qué eliges?",
  "Okazało się, że…",
  [
    "Okazało się, że restauracja była zamknięta.",
    "Okazała się, że restauracja była zamknięta.",
    "Wydało się, że restauracja była zamknięta.",
  ],
);
b.match(
  "pl-es-b2-u6b-match-verbs",
  "structure",
  "Une cada verbo con su sentido.",
  "Impresión y realidad.",
  [
    ["wydawać się", "parecer (primera impresión)"],
    ["okazać się", "resultar ser"],
    ["uchodzić za", "tener fama de"],
    ["uważać kogoś za", "considerar a alguien"],
  ],
);
b.gap(
  "pl-es-b2-u6b-gap-za",
  "structure",
  "Completa con el acusativo tras za: najlepszy szef, mądra kobieta, geniusz.",
  "Za + acusativo.",
  "Uchodzi za ___ szefa. Uważam ją za ___ kobietę. Wszyscy uważają go za ___.",
  [["najlepszego"], ["mądrą"], ["geniusza"]],
);
b.mc(
  "pl-es-b2-u6b-event",
  "structure",
  "«La boda es en Sevilla» (se celebra allí). ¿Qué eliges?",
  "Odbywać się.",
  [
    "Wesele odbędzie się w Sewilli.",
    "Wesele znajduje się w Sewilli.",
    "Wesele okaże się w Sewilli.",
  ],
);
b.mc(
  "pl-es-b2-u6b-place",
  "structure",
  "«El hotel está junto al Vístula.» ¿Qué eliges?",
  "Lugar.",
  ["Hotel znajduje się nad Wisłą.", "Hotel odbywa się nad Wisłą.", "Hotel wydaje się nad Wisłą."],
);
b.gap(
  "pl-es-b2-u6b-gap-situation",
  "structure",
  "Completa con na o w: de baja, de viaje de trabajo, de vacaciones.",
  "Być na / w + locativo.",
  "Marek jest ___ zwolnieniu. Agnieszka jest ___ delegacji. Szef jest ___ urlopie do piątku.",
  [["na"], ["w"], ["na"]],
);
b.mc(
  "pl-es-b2-u6b-czuc",
  "structure",
  "«Me siento orgullosa» (mujer). ¿Qué eliges?",
  "Czuć się + adjetivo.",
  ["Czuję się dumna.", "Czuję się dumną kobietą z siebie.", "Czuję dumna."],
);
b.tf(
  "pl-es-b2-u6b-za-instr",
  "structure",
  "Uchodzi za najlepszym es correcto, con instrumental.",
  "Za + acusativo.",
  false,
);
b.order(
  "pl-es-b2-u6b-order-okazal",
  "structure",
  "Ordena: Al principio parecía severo, pero resultó ser un jefe estupendo.",
  "Wydawał się… okazał się…",
  ["Na początku", "wydawał się surowy,", "ale okazał się", "świetnym szefem."],
);
b.order(
  "pl-es-b2-u6b-order-party",
  "structure",
  "Ordena: La fiesta de integración será en la terraza del hotel.",
  "Odbędzie się.",
  ["Impreza integracyjna", "odbędzie się", "na tarasie", "hotelu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u6b-translate-seemed",
  "transform",
  "Dilo en polaco: Parecía simpática, pero resultó ser muy egoísta.",
  "Wydawać się, okazać się.",
  [
    "Wydawała się sympatyczna, ale okazała się bardzo egoistyczna.",
    "Wydawała się miła, ale okazała się bardzo egoistyczna.",
    "Wydawała się sympatyczna, ale okazała się wielką egoistką.",
  ],
);
b.ta(
  "pl-es-b2-u6b-translate-consider",
  "transform",
  "Dilo en polaco: Lo considero mi mejor amigo.",
  "Uważać za + acusativo.",
  [
    "Uważam go za mojego najlepszego przyjaciela.",
    "Uważam go za najlepszego przyjaciela.",
    "Uważam go za swojego najlepszego przyjaciela.",
  ],
);
b.ta(
  "pl-es-b2-u6b-translate-baja",
  "transform",
  "Dilo en polaco: Mi jefa está de baja desde el lunes.",
  "Być na zwolnieniu.",
  [
    "Moja szefowa jest na zwolnieniu od poniedziałku.",
    "Moja szefowa jest na L4 od poniedziałku.",
    "Szefowa jest na zwolnieniu od poniedziałku.",
  ],
);
b.ta(
  "pl-es-b2-u6b-translate-concert",
  "transform",
  "Dilo en polaco (formal): El concierto se celebrará en el parque a las diez.",
  "Odbyć się.",
  ["Koncert odbędzie się w parku o dziesiątej.", "Koncert odbędzie się o dziesiątej w parku."],
);
b.ta(
  "pl-es-b2-u6b-translate-fame",
  "transform",
  "Dilo en polaco: Esta playa tiene fama de ser la más bonita de Polonia.",
  "Uchodzić za.",
  ["Ta plaża uchodzi za najpiękniejszą w Polsce.", "Ta plaża uchodzi za najładniejszą w Polsce."],
);
b.ta(
  "pl-es-b2-u6b-fix-error",
  "transform",
  "Corrige el error: Okazał się dobry lekarz.",
  "Instrumental.",
  ["Okazał się dobrym lekarzem."],
);
// SONAR
b.mc(
  "pl-es-b2-u6b-sound-wydawal",
  "sound",
  "¿Dónde va el acento en wydawał się?",
  "Się no cuenta.",
  ["wy-DA-wał się", "WY-da-wał się", "wy-da-WAŁ się"],
);
b.mc("pl-es-b2-u6b-sound-uchodzi", "sound", "¿Cómo suena la ch de uchodzi?", "Como en español…", [
  "Como la j española: [u-JO-dźi]",
  "Como la ch española: [u-CHO-dźi]",
  "Como una k: [u-KO-dźi]",
]);
b.tf(
  "pl-es-b2-u6b-sound-okazalo",
  "sound",
  "En okazało się, la ł suena como una u breve.",
  "[o-ka-ZA-wo].",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u6b-culture-l4",
  "culture",
  "Texto: ¿qué pasa en Polonia si estás enfermo?",
  "Lekarz wystawia…",
  [
    "El médico te da la baja (L4) y te quedas en casa.",
    "Tienes que ir a trabajar igualmente.",
    "Usas tus días de vacaciones.",
  ],
);
b.mc(
  "pl-es-b2-u6b-culture-intern",
  "culture",
  "Texto: ¿cómo resultó ser el becario en la fiesta?",
  "Okazał się…",
  ["Un orador estupendo que hizo reír a todos.", "Muy tímido y callado.", "Muy serio y aburrido."],
);
b.tf(
  "pl-es-b2-u6b-culture-grusza",
  "culture",
  "Las wczasy pod gruszą son una ayuda para vacaciones que pagan muchas empresas.",
  "Pod gruszą.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u6b-write-colleagues",
  "express",
  "Describe en polaco a tres compañeros: qué impresión te dieron, qué resultaron ser y qué situación tienen ahora.",
  "Comprueba: wydawać się, okazać się + instrumental, uchodzić za / uważać za + acusativo, być na urlopie / w delegacji / na zwolnieniu.",
  "W moim biurze pracują bardzo różni ludzie. Ola na początku wydawała się zimna, ale okazała się bardzo serdeczną osobą. Teraz jest na urlopie nad morzem i wszyscy za nią tęsknimy. Paweł uchodzi za najlepszego programistę w firmie, ale w tym tygodniu jest w delegacji w Poznaniu. Nowy stażysta wydawał się nieśmiały, a okazało się, że świetnie śpiewa. Impreza firmowa odbędzie się w piątek w restauracji na Starym Mieście.",
  ["wydawać się / okazać się", "uchodzić za", "być na urlopie / w delegacji", "odbyć się"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u6b-write-surprise",
  "express",
  "Cuenta en polaco una persona o un lugar que al principio te pareció una cosa y resultó ser otra.",
  "Comprueba: wydawał się / wydawała się, okazał się / okazała się + instrumental, okazało się, że…, uważam za…",
  "Kiedy przyjechałam do Polski, moja sąsiadka wydawała się bardzo surowa. Nigdy się nie uśmiechała i mówiła tylko „dzień dobry”. Ale kiedy zachorowałam, okazało się, że to najbardziej troskliwa osoba w budynku. Przyniosła mi rosół i zrobiła zakupy. Okazała się prawdziwą przyjaciółką. Dziś uważam ją za część mojej rodziny, a jej mieszkanie wydaje mi się moim drugim domem.",
  ["wydawała się", "okazała się + instrumental", "okazało się, że", "uważam za"],
  50,
  110,
  9,
);
console.log("B2 6B", b.save(), "unit 6 total", renumber(6, PL));
