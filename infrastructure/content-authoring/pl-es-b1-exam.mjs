// Polish for Spanish speakers — B1 final exam (own model inspired by the Polish certificate exams, not official), unit 12B.
//   node infrastructure/content-authoring/pl-es-b1-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const x = kit(12, "pl-es-b1-unit-12-exam", 14000, PL);
const P1 = "Examen B1 · Parte 1 (lectura). ";
const P2 = "Examen B1 · Parte 2 (comprensión auditiva). ";
const P3 = "Examen B1 · Parte 3 (gramática). ";
const P4 = "Examen B1 · Parte 4 (expresión escrita). ";

// PARTE 1 — LECTURA (12)
x.mc(
  "pl-es-exam-b1-r1-worry",
  "review",
  `${P1}Texto 1: ¿qué es lo que más preocupa a Halina?`,
  "Najbardziej martwi mnie nie hałas, ale…",
  [
    "Que los vecinos se marchan porque no pueden pagar el alquiler.",
    "El ruido de los turistas por la noche.",
    "Que su hija pierda el trabajo.",
  ],
);
x.tf(
  "pl-es-exam-b1-r1-against",
  "review",
  `${P1}Texto 1: Halina está en contra del turismo.`,
  "Nie jestem przeciwko…",
  false,
);
x.mc(
  "pl-es-exam-b1-r1-street",
  "review",
  `${P1}Texto 1: ¿qué ha cambiado en la calle de Halina?`,
  "Nie ma już ani jednej piekarni.",
  [
    "Ya no hay panaderías, solo tiendas de recuerdos.",
    "Han cerrado la calle a los coches.",
    "Han abierto un hotel nuevo.",
  ],
);
x.mc(
  "pl-es-exam-b1-r1-asks",
  "review",
  `${P1}Texto 1: ¿qué pide Halina a las autoridades de la ciudad?`,
  "Proszę władze miasta, żeby…",
  [
    "Que limiten los nuevos apartamentos y ayuden a las tiendas de siempre.",
    "Que cierren el barrio a los turistas.",
    "Que bajen los alquileres a la mitad.",
  ],
);
x.mc(
  "pl-es-exam-b1-r2-before",
  "review",
  `${P1}Texto 2: ¿a qué se dedicaba Andrzej hace tres años?`,
  "Dyrektor oddziału banku.",
  ["Era director de una sucursal bancaria.", "Era carpintero.", "Era profesor en Gdansk."],
);
x.mc(
  "pl-es-exam-b1-r2-first",
  "review",
  `${P1}Texto 2: ¿cómo se sintió Andrzej al principio?`,
  "Na początku się przestraszyłem.",
  [
    "Se asustó porque no sabía qué hacer con tanto tiempo.",
    "Estaba feliz y abrió el taller enseguida.",
    "Se fue de viaje varios meses.",
  ],
);
x.tf(
  "pl-es-exam-b1-r2-father",
  "review",
  `${P1}Texto 2: Andrzej aprendió carpintería de niño con su padre.`,
  "Tego zawodu uczył go ojciec…",
  true,
);
x.mc(
  "pl-es-exam-b1-r2-now",
  "review",
  `${P1}Texto 2: ¿qué ha cambiado en la vida de Andrzej?`,
  "Przestał brać tabletki na sen.",
  [
    "Gana menos, pero ha dejado de tomar pastillas para dormir.",
    "Gana más que en el banco.",
    "Ha vuelto al banco a media jornada.",
  ],
);
x.mc(
  "pl-es-exam-b1-r3-price",
  "review",
  `${P1}Texto 3: ¿qué está incluido en los 1600 zł?`,
  "Wliczone w cenę.",
  ["El agua e internet.", "La luz y el gas.", "Todos los gastos."],
);
x.mc("pl-es-exam-b1-r3-person", "review", `${P1}Texto 3: ¿a quién buscan?`, "Osoby, która…", [
  "A alguien que trabaje o estudie, sea ordenado y no fume en casa.",
  "A un estudiante de música con experiencia.",
  "A alguien que hable español.",
]);
x.tf(
  "pl-es-exam-b1-r3-pets",
  "review",
  `${P1}Texto 3: puedes vivir allí con tu gato si es tranquilo.`,
  "Nie przyjmujemy zwierząt.",
  false,
);
x.mc(
  "pl-es-exam-b1-r3-minimum",
  "review",
  `${P1}Texto 3: ¿cuál es la estancia mínima?`,
  "Minimalny okres najmu…",
  ["Seis meses.", "Un mes.", "Un año."],
);
// PARTE 2 — COMPRENSIÓN AUDITIVA (8)
x.mc(
  "pl-es-exam-b1-l1-pawel",
  "review",
  `${P2}Grabación 1: ¿por qué no puede ir Paweł a la cena del sábado?`,
  "Powiedział, że…",
  ["Porque tiene que trabajar.", "Porque está enfermo.", "Porque se va de viaje."],
);
x.mc(
  "pl-es-exam-b1-l1-wants",
  "review",
  `${P2}Grabación 1: ¿qué quiere Ewa de Marta?`,
  "Chcę, żebyś mi powiedziała…",
  ["Que le diga qué día prefiere.", "Que reserve el restaurante.", "Que llame a Paweł."],
);
x.tf(
  "pl-es-exam-b1-l1-ania",
  "review",
  `${P2}Grabación 1: Ania sabe lo de la sorpresa.`,
  "Poprosił, żebyśmy nic nie mówiły…",
  false,
);
x.mc(
  "pl-es-exam-b1-l2-bridge",
  "review",
  `${P2}Grabación 2: ¿qué pasará con el puente viejo a partir del lunes?`,
  "Zostanie zamknięty…",
  ["Será cerrado a los coches unos tres meses.", "Será solo para autobuses.", "Será derribado."],
);
x.mc(
  "pl-es-exam-b1-l2-percent",
  "review",
  `${P2}Grabación 2: ¿qué porcentaje de vecinos votó por un puente solo para peatones y ciclistas?`,
  "Sześćdziesiąt procent.",
  ["60 %.", "16 %.", "70 %."],
);
x.mc(
  "pl-es-exam-b1-l3-time",
  "review",
  `${P2}Grabación 3: ¿desde cuándo vive Javier en Gdansk?`,
  "Od dwóch lat mieszkam tutaj.",
  ["Desde hace dos años.", "Desde hace cuatro años.", "Desde hace un año."],
);
x.mc(
  "pl-es-exam-b1-l3-why",
  "review",
  `${P2}Grabación 3: ¿por qué quiere Javier este puesto?`,
  "Właśnie skończyłem kurs…",
  [
    "Porque acaba de terminar un curso de turismo sostenible y quiere trabajar con grupos pequeños.",
    "Porque quiere volver a un hotel grande.",
    "Porque quiere volver a Breslavia.",
  ],
);
x.mc(
  "pl-es-exam-b1-l3-answer",
  "review",
  `${P2}Grabación 3: ¿cuándo tendrá Javier una respuesta?`,
  "Jak tylko będziemy mieli odpowiedź…",
  ["Probablemente la semana que viene.", "Mañana por la mañana.", "Dentro de un mes."],
);
// PARTE 3 — GRAMÁTICA Y VOCABULARIO (16)
x.mc(
  "pl-es-exam-b1-g-zebys",
  "review",
  `${P3}«Quiero que vengas mañana» (a un hombre). ¿Qué eliges?`,
  "Chcę, żebyś + pasado.",
  ["Chcę, żebyś przyszedł jutro.", "Chcę, że przyjdziesz jutro.", "Chcę, żebyś przyjdziesz jutro."],
);
x.mc(
  "pl-es-exam-b1-g-nie-sadze",
  "review",
  `${P3}«No creo que sea verdad.» ¿Qué eliges?`,
  "Nie sądzę, żeby…",
  [
    "Nie sądzę, żeby to była prawda.",
    "Nie sądzę, że to jest prawda.",
    "Nie sądzę, żeby to jest prawda.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-ciesze",
  "review",
  `${P3}«Me alegro de que estés aquí.» ¿Qué eliges?`,
  "Cieszę się, że + indicativo.",
  ["Cieszę się, że tu jesteś.", "Cieszę się, żebyś tu był.", "Cieszę się z tu jesteś."],
);
x.mc(
  "pl-es-exam-b1-g-gdyby",
  "review",
  `${P3}«Si tuviera tiempo, aprendería a tocar la guitarra» (hombre). ¿Qué eliges?`,
  "Gdybym + pasado, condicional.",
  [
    "Gdybym miał czas, nauczyłbym się grać na gitarze.",
    "Jeśli miałbym czas, nauczę się grać na gitarze.",
    "Gdybym mam czas, nauczyłbym się grać na gitarze.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-pewnie",
  "review",
  `${P3}«¿Dónde estará Piotr? Estará en el trabajo.» ¿Qué eliges?`,
  "Suposición: pewnie.",
  [
    "Gdzie jest Piotr? Pewnie w pracy.",
    "Gdzie będzie Piotr? Będzie w pracy.",
    "Gdzie byłby Piotr? Byłby w pracy.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-reported",
  "review",
  `${P3}Ayer Ola dijo: «Jestem zmęczona». ¿Cómo lo cuentas?`,
  "El tiempo no cambia.",
  [
    "Ola powiedziała, że jest zmęczona.",
    "Ola powiedziała, że była zmęczona wczoraj jutro.",
    "Ola powiedziała, czy jest zmęczona.",
  ],
);
x.gap(
  "pl-es-exam-b1-g-reported-gap",
  "review",
  `${P3}Completa el estilo indirecto: czy, żeby, że.`,
  "Pregunta sí / no, petición, afirmación.",
  "Zapytał, ___ przyjdę. Poprosił, ___ zadzwonił. Powiedział, ___ wróci wieczorem.",
  [["czy"], ["żebym"], ["że"]],
);
x.mc(
  "pl-es-exam-b1-g-zanim",
  "review",
  `${P3}«Llámame antes de salir.» ¿Qué eliges?`,
  "Zanim + perfectivo.",
  [
    "Zadzwoń do mnie, zanim wyjdziesz.",
    "Zadzwoń do mnie, przed wyjdziesz.",
    "Zadzwoń do mnie, zanim wychodzić.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-ktorej",
  "review",
  `${P3}«La chica con la que hablé es de Sevilla.» ¿Qué eliges?`,
  "Z + instrumental de która.",
  [
    "Dziewczyna, z którą rozmawiałem, jest z Sewilli.",
    "Dziewczyna, z która rozmawiałem, jest z Sewilli.",
    "Dziewczyna, z którą rozmawiałem, jest z Sewilla.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-przestac",
  "review",
  `${P3}«He dejado de fumar» (hombre). ¿Qué eliges?`,
  "Przestać + infinitivo imperfectivo.",
  ["Przestałem palić.", "Przestałem zapalić.", "Przestaję zapalić."],
);
x.mc(
  "pl-es-exam-b1-g-od",
  "review",
  `${P3}«Vivo en Polonia desde hace tres años.» ¿Qué eliges?`,
  "Od + genitivo + presente.",
  [
    "Od trzech lat mieszkam w Polsce.",
    "Trzy lata temu mieszkam w Polsce.",
    "Przez trzy lata mieszkam w Polsce.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-ac",
  "review",
  `${P3}«Volviendo a casa, vi a Marek» (hombre). ¿Qué eliges?`,
  "-ąc: el mismo sujeto.",
  [
    "Wracając do domu, zobaczyłem Marka.",
    "Wracając do domu, Marek mnie zobaczył.",
    "Wracać do domu, zobaczyłem Marka.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-passive",
  "review",
  `${P3}«El puente fue construido en 1920.» ¿Qué eliges?`,
  "Zostać + participio.",
  [
    "Most został zbudowany w 1920 roku.",
    "Most została zbudowana w 1920 roku.",
    "Most zbudował się w 1920 roku.",
  ],
);
x.mc(
  "pl-es-exam-b1-g-no-to",
  "review",
  `${P3}«Abrieron una nueva biblioteca.» (sin decir quién) ¿Qué eliges?`,
  "-no / -to + acusativo.",
  ["Otwarto nową bibliotekę.", "Otwarto nowa biblioteka.", "Otwarte nową bibliotekę."],
);
x.gap(
  "pl-es-exam-b1-g-to-co",
  "review",
  `${P3}Completa con la forma de co: co, czego, o czym.`,
  "El caso que pide el verbo.",
  "To, ___ mnie martwi, to cena. To, ___ się boję, to samotność. To, ___ myślę, to wakacje.",
  [["co"], ["czego"], ["o czym"]],
);
x.mc(
  "pl-es-exam-b1-g-percent",
  "review",
  `${P3}«El 60 % de los vecinos votó a favor del proyecto.» ¿Qué eliges?`,
  "Procent + genitivo, verbo en neutro singular.",
  [
    "Sześćdziesiąt procent mieszkańców głosowało za projektem.",
    "Sześćdziesiąt procent mieszkańcy głosowali za projektem.",
    "Sześćdziesiąt procentów mieszkańców głosowała za projektem.",
  ],
);
// PARTE 4 — EXPRESIÓN ESCRITA (2)
x.write(
  "pl-es-exam-b1-w1-room",
  "review",
  `${P4}Tarea 1: contesta al anuncio del texto 3 (80–120 palabras). Preséntate, di qué tipo de compañero o compañera de piso eres, haz dos preguntas y propón cuándo puedes ver el piso.`,
  "Lista de control (6 puntos): saludo, quién eres y a qué te dedicas, qué tipo de compañero eres, dos preguntas, propuesta de día, despedida.",
  "Dzień dobry! Nazywam się Lucía García, jestem Hiszpanką i mam dwadzieścia osiem lat. Od dwóch lat mieszkam w Warszawie i pracuję jako tłumaczka w agencji, ale często pracuję z domu. Jestem porządna i spokojna, nie palę. Bardzo lubię gotować, więc jeśli chcecie, czasem mogę zrobić dla wszystkich paellę. Mam dwa pytania: czy w pokoju jest szafa i biurko? Jak organizujecie sprzątanie kuchni i łazienki? Mogłabym obejrzeć mieszkanie w czwartek po szóstej albo w sobotę rano. Czekam na odpowiedź. Pozdrawiam serdecznie, Lucía",
  ["saludo", "quién eres", "qué compañero eres", "dos preguntas", "día para verlo", "despedida"],
  70,
  130,
  9,
);
x.write(
  "pl-es-exam-b1-w2-letter",
  "review",
  `${P4}Tarea 2: escribe una carta a la redacción en respuesta a la carta de Halina del texto 1 (100–150 palabras). Di si estás de acuerdo, da argumentos con conectores y propón una solución.`,
  "Lista de control (6 puntos): referencia a la carta, opinión (uważam, że / nie sądzę, żeby), dos argumentos, conectores (z jednej strony…, jednak…), propuesta (proponuję, żeby…), cierre.",
  "Z zainteresowaniem przeczytałem list pani Haliny i częściowo się z nią zgadzam. Z jednej strony to prawda, że apartamenty dla turystów zmieniły centrum wielu miast: czynsze są coraz wyższe, a sąsiedzi się wyprowadzają. Mnie też martwi to, że znikają tradycyjne sklepy. Z drugiej strony nie sądzę, żeby rozwiązaniem było zamknięcie miasta dla turystów. Dzięki nim wielu młodych ludzi ma pracę, tak jak córka pani Haliny. Uważam jednak, że miasto powinno lepiej kontrolować, ile apartamentów otwiera się w każdej dzielnicy. Proponuję, żeby ograniczono liczbę nowych apartamentów na Kazimierzu i żeby małe sklepy dostawały pomoc w płaceniu czynszu. Wtedy turyści i mieszkańcy będą mogli żyć obok siebie. Z poważaniem, Tomasz K.",
  [
    "referencia a la carta",
    "opinión con żeby",
    "dos argumentos",
    "conectores",
    "proponuję, żeby",
    "cierre",
  ],
  90,
  160,
  11,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, PL));
