// Polish for Spanish speakers — B2 unit 9A (Zespół, którego praca…: participles -ący / -ny / -ty, który with
// prepositions, którego as cuyo, czyj; science and health) exercises. Reporting with distance and the 7–9 review are 9B.
//   node infrastructure/content-authoring/pl-es-b2-unit-9a.mjs
// No image block until b2-u9-lab-pl.webp (prompt in b2-unit-9a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(9, "pl-es-b2-unit-9-relatives", 0, PL);
// PERCIBIR
b.mc("pl-es-b2-u9a-listen-topic", "perceive", "Diálogo: ¿de qué trata el artículo?", "Sen.", [
  "De un estudio sobre el sueño.",
  "De una dieta.",
  "De un deporte.",
]);
b.mc("pl-es-b2-u9a-listen-team", "perceive", "Diálogo: ¿quién trabaja en el equipo?", "Zespół.", [
  "Médicos y psicólogos.",
  "Solo traductores.",
  "Estudiantes y profesores.",
]);
b.mc("pl-es-b2-u9a-listen-worry", "perceive", "Diálogo: ¿qué preocupa a los médicos?", "Spali.", [
  "Que los voluntarios dormían poco.",
  "Que los voluntarios no vinieron.",
  "Que el artículo es muy largo.",
]);
b.mc(
  "pl-es-b2-u9a-listen-bioracy",
  "perceive",
  "Diálogo: ¿qué significa «biorący udział»?",
  "Imiesłów.",
  ["Los que participan.", "Los que han sido llevados.", "Los que se marchan."],
);
b.tf(
  "pl-es-b2-u9a-listen-opisana",
  "perceive",
  "Diálogo: «opisana» es un participio pasivo.",
  "Bierny.",
  true,
);
b.tf(
  "pl-es-b2-u9a-listen-agree",
  "perceive",
  "Diálogo: en «osoba, której wnioski», «której» concuerda con las conclusiones.",
  "Lekarka.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u9a-match-words",
  "connect",
  "Une cada palabra con su traducción.",
  "Ciencia y salud.",
  [
    ["badanie", "el estudio"],
    ["ochotnik", "el voluntario"],
    ["wniosek", "la conclusión"],
    ["bezsenność", "el insomnio"],
  ],
);
b.mc("pl-es-b2-u9a-sleepy", "connect", "Tienes sueño. ¿Qué dices?", "Spać.", [
  "Chce mi się spać.",
  "Chcę sen.",
  "Śni mi się spać.",
]);
b.mc("pl-es-b2-u9a-team", "connect", "«El equipo en el que trabajo.» ¿Qué dices?", "Przyimek.", [
  "Zespół, w którym pracuję.",
  "Zespół, który pracuję w.",
  "Zespół, w który pracuję.",
]);
b.tf(
  "pl-es-b2-u9a-end",
  "connect",
  "En polaco la preposición puede ir al final de la frase relativa, como en inglés.",
  "Przyimek przed.",
  false,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u9a-which-instr",
  "structure",
  "Lekarka, z ___ rozmawiałam, jest bardzo miła.",
  "Z + instrumental.",
  ["którą", "której", "która"],
);
b.mc("pl-es-b2-u9a-which-gen", "structure", "Nawyk, bez ___ trudno odpocząć.", "Bez + genitivo.", [
  "którego",
  "który",
  "którym",
]);
b.mc(
  "pl-es-b2-u9a-whose",
  "structure",
  "Zespół, ___ praca dotyczy snu, jest z Warszawy.",
  "Jak «cuyo».",
  ["którego", "który", "którą"],
);
b.mc(
  "pl-es-b2-u9a-whose-fem",
  "structure",
  "Kobieta, ___ syn studiuje medycynę, to moja sąsiadka.",
  "Zgoda z posiadaczem.",
  ["której", "którego", "których"],
);
b.mc(
  "pl-es-b2-u9a-czyj",
  "structure",
  "«¿De quién es esta chaqueta?» (kurtka, femenino)",
  "Czyj.",
  ["Czyja to kurtka?", "Czyj to kurtka?", "Którego to kurtka?"],
);
b.gap(
  "pl-es-b2-u9a-gap-prep",
  "structure",
  "Completa con la forma de który: w, dzięki, dla.",
  "Caso según preposición.",
  "Szpital, w ___ pracuję. Kolega, dzięki ___ zdałam egzamin. Pacjenci, dla ___ to ważne.",
  [["którym"], ["któremu"], ["których"]],
);
b.gap(
  "pl-es-b2-u9a-gap-participle",
  "structure",
  "Completa con el participio: badać, opisać, zamknąć.",
  "-ący, -ny, -ty.",
  "Lekarz ___ pacjenta. Wcześniej ___ rutyna pomaga. Sklep był ___.",
  [["badający"], ["opisana"], ["zamknięty"]],
);
b.match("pl-es-b2-u9a-match-halves", "structure", "Une el principio con el final.", "Sentido.", [
  ["To szpital, w którym", "urodziła się moja córka."],
  ["To pielęgniarka, z którą", "rozmawiałam wczoraj."],
  ["To autor, którego książki", "często czytam."],
  ["Spóźnił się, co", "wszystkich zdenerwowało."],
]);
b.tf(
  "pl-es-b2-u9a-participle-agree",
  "structure",
  "Los participios en -ący y -ny se declinan como adjetivos.",
  "Jak przymiotniki.",
  true,
);
b.tf(
  "pl-es-b2-u9a-czyj-rel",
  "structure",
  "«Zespół, czyj praca…» es la forma correcta de «cuyo».",
  "Którego.",
  false,
);
b.order(
  "pl-es-b2-u9a-order-whose",
  "structure",
  "Ordena: Es el equipo cuyo trabajo trata sobre el sueño.",
  "Którego.",
  ["To zespół,", "którego praca", "dotyczy", "snu."],
);
b.order(
  "pl-es-b2-u9a-order-co",
  "structure",
  "Ordena: Dormían poco, lo cual preocupa a los médicos.",
  "Co.",
  ["Spali krótko,", "co", "niepokoi", "lekarzy."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u9a-join-1",
  "transform",
  "Une con preposición: To jest zespół. Pracuję w nim.",
  "W którym.",
  ["To jest zespół, w którym pracuję.", "To zespół, w którym pracuję."],
);
b.ta(
  "pl-es-b2-u9a-join-2",
  "transform",
  "Une con «którego / której»: Znam kobietę. Jej syn studiuje medycynę.",
  "Której.",
  ["Znam kobietę, której syn studiuje medycynę."],
);
b.ta(
  "pl-es-b2-u9a-to-participle",
  "transform",
  "Transforma con participio: Lekarz, który bada pacjenta, jest młody.",
  "-ący.",
  ["Lekarz badający pacjenta jest młody."],
);
b.ta(
  "pl-es-b2-u9a-from-participle",
  "transform",
  "Transforma con «który»: Ochotnicy biorący udział w badaniu spali krótko.",
  "Którzy.",
  [
    "Ochotnicy, którzy biorą udział w badaniu, spali krótko.",
    "Ochotnicy, którzy brali udział w badaniu, spali krótko.",
  ],
);
b.ta(
  "pl-es-b2-u9a-translate",
  "transform",
  "Di en polaco: la doctora con la que hablé (habla una mujer).",
  "Z którą.",
  ["lekarka, z którą rozmawiałam", "lekarka, z którą rozmawiałem"],
);
b.ta(
  "pl-es-b2-u9a-fix",
  "transform",
  "Corrige el error: Lekarka, z której rozmawiałam, jest miła.",
  "Instrumental.",
  ["Lekarka, z którą rozmawiałam, jest miła."],
);
// SONAR
b.mc("pl-es-b2-u9a-sound-a", "sound", "¿Cómo suena la ą en «badający»?", "Nasal.", [
  "Casi como «on».",
  "Como una «a» abierta.",
  "Como «an».",
]);
b.mc("pl-es-b2-u9a-sound-u", "sound", "¿Qué grafía suena igual que la u en «który»?", "Ó.", [
  "ó",
  "o",
  "ą",
]);
b.tf("pl-es-b2-u9a-sound-stress", "sound", "En «którego» el acento cae en RE.", "Penúltima.", true);
// CULTURA
b.mc(
  "pl-es-b2-u9a-culture-reco",
  "culture",
  "Texto: ¿qué recomiendan los investigadores?",
  "Stała pora.",
  [
    "Acostarse y levantarse a la misma hora y dejar el teléfono antes de dormir.",
    "Dormir mucho solo el fin de semana.",
    "Tomar café antes de acostarse.",
  ],
);
b.mc("pl-es-b2-u9a-culture-doctor", "culture", "¿Qué es un «skierowanie»?", "Specjalista.", [
  "Un volante para el especialista.",
  "Una receta.",
  "Una baja laboral.",
]);
b.tf(
  "pl-es-b2-u9a-culture-poz",
  "culture",
  "El médico de cabecera se llama «lekarz rodzinny» o «lekarz POZ».",
  "Przychodnia.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u9a-write-study",
  "express",
  "Resume en polaco un estudio inventado (ejercicio, sueño o pantallas) usando participios y relativas.",
  "Comprueba: w którym o z którą, którego, un participio, co al final.",
  "Zespół, w którym pracuje trzech lekarzy, bada, ile chodzą dorośli. Osoby biorące udział w badaniu dostały zegarki i chodziły mało, co wszystkich zdziwiło. Lekarka, z którą rozmawiałam, której praca jest bardzo ciekawa, radzi wchodzić po schodach i wysiadać przystanek wcześniej.",
  ["w którym / z którą", "której / którego", "imiesłów", "co"],
  35,
  100,
  9,
);
b.write(
  "pl-es-b2-u9a-write-person",
  "express",
  "Describe a una persona que cuida tu salud o en la que confías, con tres frases relativas.",
  "Comprueba: preposición + który, której / którego, co.",
  "Mój fizjoterapeuta, do którego chodzę od dwóch lat, to osoba, której bardzo ufam. To ktoś, którego wyjaśnienia są jasne, co pomaga mi ćwiczyć. Gabinet, w którym pracuje, jest blisko mojego domu.",
  ["do którego / w którym", "którego", "co", "czas teraźniejszy"],
  25,
  90,
  9,
);
console.log("B2 9A", b.save(), "unit 9 total", renumber(9, PL));
