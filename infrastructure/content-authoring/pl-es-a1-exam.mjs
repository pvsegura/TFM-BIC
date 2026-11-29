// Polish for Spanish speakers — A1 final exam (own model inspired by the Polish certificate exams),
// explained in Spanish, printed at the end of unit 12.
//   node infrastructure/content-authoring/pl-es-a1-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const x = kit(12, "pl-es-unit-12-exam", 14000, COURSE);
const P1 = "Examen A1 · Parte 1 (lectura). ";
const P2 = "Examen A1 · Parte 2 (comprensión auditiva). ";
const P3 = "Examen A1 · Parte 3 (gramática). ";
const P4 = "Examen A1 · Parte 4 (expresión escrita). ";

// PARTE 1 — LECTURA (12)
x.mc(
  "pl-es-exam-a1-r1-where",
  "review",
  `${P1}Texto 1: ¿dónde está el piso?`,
  "Na Kazimierzu w Krakowie.",
  ["En Kazimierz, en Cracovia.", "En el centro de Varsovia.", "Junto al mar, en Gdańsk."],
);
x.mc(
  "pl-es-exam-a1-r1-lift",
  "review",
  `${P1}Texto 1: ¿qué problema tiene el piso?`,
  "Mieszkanie jest na drugim piętrze, ale nie ma windy.",
  ["No tiene ascensor.", "No tiene balcón.", "Está lejos del tranvía."],
);
x.tf(
  "pl-es-exam-a1-r1-smoke",
  "review",
  `${P1}Texto 1: buscan a una persona que fume.`,
  "Szukamy spokojnej osoby, która nie pali.",
  false,
);
x.mc(
  "pl-es-exam-a1-r1-price",
  "review",
  `${P1}Texto 1: ¿qué incluyen los 1500 złotys?`,
  "Z internetem i prądem.",
  ["Internet y luz.", "Solo el agua.", "Nada: los gastos van aparte."],
);
x.mc(
  "pl-es-exam-a1-r1-call",
  "review",
  `${P1}Texto 1: ¿cuándo hay que llamar a Ola?`,
  "Wieczorem, od osiemnastej do dwudziestej pierwszej.",
  ["De 18:00 a 21:00.", "Por la mañana, de 8:00 a 11:00.", "A cualquier hora."],
);
x.mc(
  "pl-es-exam-a1-r2-train",
  "review",
  `${P1}Texto 2: ¿a qué hora llega el tren de Kasia a Breslavia?`,
  "Przyjeżdża do Wrocławia o jedenastej czterdzieści pięć.",
  ["A las 11:45.", "A las 8:15.", "A las 12:15."],
);
x.mc(
  "pl-es-exam-a1-r2-saturday",
  "review",
  `${P1}Texto 2: ¿qué harán el sábado por la noche?`,
  "Wieczorem pójdziemy na koncert jazzowy.",
  ["Ir a un concierto de jazz.", "Buscar los enanitos.", "Descansar en el hotel."],
);
x.mc(
  "pl-es-exam-a1-r2-sister",
  "review",
  `${P1}Texto 2: ¿qué le pasa a la hermana de Kasia?`,
  "Boli ją gardło od dwóch dni.",
  [
    "Le duele la garganta desde hace dos días.",
    "Tiene fiebre desde hace una semana.",
    "Se ha roto una pierna.",
  ],
);
x.tf(
  "pl-es-exam-a1-r2-dinner",
  "review",
  `${P1}Texto 2: Kasia invita a Lucía a cenar el lunes.`,
  "Masz ochotę na kolację w poniedziałek?",
  true,
);
x.mc(
  "pl-es-exam-a1-r3-included",
  "review",
  `${P1}Texto 3: ¿qué no está incluido en el menú del día?`,
  "Kawa nie jest w cenie: 8 złotych.",
  ["El café.", "El kompot.", "La sopa."],
);
x.mc(
  "pl-es-exam-a1-r3-vegetarian",
  "review",
  `${P1}Texto 3: ¿qué segundo plato es vegetariano?`,
  "Pierogi ruskie (danie wegetariańskie).",
  ["Pierogi ruskie.", "Kotlet schabowy.", "Pescado con verduras."],
);
x.tf(
  "pl-es-exam-a1-r3-weekend",
  "review",
  `${P1}Texto 3: el domingo también hay menú del día.`,
  "W sobotę i w niedzielę nie ma zestawu obiadowego.",
  false,
);

// PARTE 2 — COMPRENSIÓN AUDITIVA (8)
x.mc(
  "pl-es-exam-a1-l1-problem",
  "review",
  `${P2}Grabación 1: ¿qué le pasa al cliente?`,
  "Mam kaszel i trochę boli mnie głowa.",
  [
    "Tiene tos y le duele un poco la cabeza.",
    "Le duele el estómago.",
    "Tiene fiebre y le duele la garganta.",
  ],
);
x.mc(
  "pl-es-exam-a1-l1-dose",
  "review",
  `${P2}Grabación 1: ¿cómo se toma el jarabe?`,
  "Bierze się go trzy razy dziennie po jedzeniu.",
  ["Tres veces al día, después de comer.", "Una vez al día, antes de dormir.", "Cada dos horas."],
);
x.mc(
  "pl-es-exam-a1-l1-price",
  "review",
  `${P2}Grabación 1: ¿cuánto cuesta el jarabe?`,
  "Kosztuje dwadzieścia cztery złote.",
  ["24 zł", "42 zł", "14 zł"],
);
x.tf(
  "pl-es-exam-a1-l2-saturday",
  "review",
  `${P2}Grabación 2: Ola puede ir al cine el sábado.`,
  "W sobotę nie mogę, muszę pracować.",
  false,
);
x.mc(
  "pl-es-exam-a1-l2-meet",
  "review",
  `${P2}Grabación 2: ¿cuándo y dónde quedan?`,
  "W niedzielę o wpół do siódmej przed kinem.",
  [
    "El domingo a las 18:30 delante del cine.",
    "El domingo a las 19:00 en un café.",
    "El sábado a las 18:30 delante del cine.",
  ],
);
x.mc(
  "pl-es-exam-a1-l3-destination",
  "review",
  `${P2}Grabación 3: ¿adónde va el tren?`,
  "Pociąg InterCity do Gdańska Głównego.",
  ["A Gdańsk.", "A Cracovia.", "A Breslavia."],
);
x.mc(
  "pl-es-exam-a1-l3-track",
  "review",
  `${P2}Grabación 3: ¿de dónde saldrá el tren?`,
  "Z toru czwartego przy peronie drugim.",
  ["Vía 4, andén 2.", "Vía 2, andén 4.", "Vía 14, andén 2."],
);
x.mc(
  "pl-es-exam-a1-l3-delay",
  "review",
  `${P2}Grabación 3: ¿cuánto retraso lleva?`,
  "Pociąg jest opóźniony o dwadzieścia minut.",
  ["20 minutos.", "10 minutos.", "2 minutos."],
);

// PARTE 3 — GRAMÁTICA Y VOCABULARIO (16)
x.mc(
  "pl-es-exam-a1-g-age",
  "review",
  `${P3}¿Cómo se dice «tengo veinticinco años»?`,
  "La edad va con mieć.",
  ["Mam dwadzieścia pięć lat.", "Jestem dwadzieścia pięć lat.", "Mam dwadzieścia pięć roku."],
);
x.gap(
  "pl-es-exam-a1-g-nie-ma",
  "review",
  `${P3}Completa con el genitivo después de nie ma.`,
  "Nie ma + genitivo: windy, parkingu.",
  "W hotelu nie ma ___ (winda) ani ___ (parking).",
  [["windy"], ["parkingu"]],
);
x.mc(
  "pl-es-exam-a1-g-lubie",
  "review",
  `${P3}Completa: Bardzo lubię ___.`,
  "Lubić + acusativo: kawa → kawę.",
  ["kawę", "kawa", "kawy"],
);
x.mc(
  "pl-es-exam-a1-g-podoba",
  "review",
  `${P3}Completa: Te buty bardzo mi się ___.`,
  "Podobać się concuerda con lo que gusta: buty (plural) → podobają.",
  ["podobają", "podoba", "podobam"],
);
x.mc(
  "pl-es-exam-a1-g-sie",
  "review",
  `${P3}Completa: Codziennie ___ o siódmej.`,
  "Wstawać: (ja) wstaję.",
  ["wstaję", "wstać", "wstajesz się"],
);
x.mc(
  "pl-es-exam-a1-g-musze",
  "review",
  `${P3}¿Cómo se dice «tengo que trabajar el sábado»?`,
  "Musieć + infinitivo.",
  ["Muszę pracować w sobotę.", "Mam pracować w sobota.", "Muszę pracuję w sobotę."],
);
x.mc(
  "pl-es-exam-a1-g-possessive",
  "review",
  `${P3}Completa: To jest ___ siostra, Anna.`,
  "Siostra es femenino: moja.",
  ["moja", "mój", "moje"],
);
x.mc(
  "pl-es-exam-a1-g-comparative",
  "review",
  `${P3}¿Qué frase es correcta?`,
  "Comparativo + niż.",
  [
    "Kraków jest mniejszy niż Warszawa.",
    "Kraków jest bardziej mały niż Warszawa.",
    "Kraków jest mniejszy jak Warszawa.",
  ],
);
x.mc(
  "pl-es-exam-a1-g-jechac",
  "review",
  `${P3}¿Qué frase es correcta?`,
  "En vehículo: jechać + instrumental.",
  [
    "Jutro jadę do Wrocławia pociągiem.",
    "Jutro idę do Wrocławia pociągiem.",
    "Jutro jadę do Wrocław pociąg.",
  ],
);
x.mc(
  "pl-es-exam-a1-g-future",
  "review",
  `${P3}Completa: Jutro ___ padać śnieg.`,
  "Futuro de być + infinitivo imperfectivo: będzie padać.",
  ["będzie", "jest", "będę"],
);
x.mc(
  "pl-es-exam-a1-g-imperative",
  "review",
  `${P3}A un señor, de usted: «Gire a la izquierda».`,
  "Proszę + infinitivo.",
  ["Proszę skręcić w lewo.", "Skręć w lewo, proszę pana.", "Proszę skręcasz w lewo."],
);
x.mc(
  "pl-es-exam-a1-g-boli",
  "review",
  `${P3}¿Qué frase es correcta?`,
  "Boli / bolą + mnie (acusativo); plecy es plural.",
  ["Bolą mnie plecy.", "Boli mi moje plecy.", "Boli mnie plecy."],
);
x.gap(
  "pl-es-exam-a1-g-prepositions",
  "review",
  `${P3}Completa las preposiciones.`,
  "W + locativo (dónde); do + genitivo (adónde); od + genitivo (desde).",
  "Mieszkam ___ Krakowie, jutro jadę ___ Gdańska, a polskiego uczę się ___ roku.",
  [["w"], ["do"], ["od"]],
);
x.mc(
  "pl-es-exam-a1-g-hour",
  "review",
  `${P3}¿Cómo se dice «a las ocho»?`,
  "O + locativo femenino del ordinal.",
  ["o ósmej", "o osiem", "o ósma"],
);
x.match(
  "pl-es-exam-a1-g-numbers",
  "review",
  `${P3}Une cada número con su nombre.`,
  "Piętnaście, pięćdziesiąt, pięćset: no los confundas.",
  [
    ["15", "piętnaście"],
    ["50", "pięćdziesiąt"],
    ["500", "pięćset"],
    ["1000", "tysiąc"],
  ],
);
x.match(
  "pl-es-exam-a1-g-vocabulary",
  "review",
  `${P3}Une las palabras por temas.`,
  "Pociąg — peron, apteka — syrop, hotel — pokój, restauracja — rachunek.",
  [
    ["pociąg", "peron"],
    ["apteka", "syrop"],
    ["hotel", "pokój"],
    ["restauracja", "rachunek"],
  ],
);

// PARTE 4 — EXPRESIÓN ESCRITA (2)
x.write(
  "pl-es-exam-a1-w1-flat",
  "review",
  `${P4}Tarea 1: contesta en polaco al anuncio del texto 1 (30–50 palabras). Preséntate, di de dónde eres y a qué te dedicas, describe cómo eres y haz una pregunta.`,
  "Lista de control (6 puntos): saludo, quién eres, de dónde, trabajo / estudios, cómo eres, pregunta.",
  "Dzień dobry, mam na imię Carmen, jestem z Hiszpanii i mam dwadzieścia sześć lat. Pracuję w biurze w centrum Krakowa. Jestem spokojna i nie palę. Pokój bardzo mi się podoba. Czy mogę go zobaczyć w czwartek wieczorem? Pozdrawiam, Carmen.",
  ["saludo", "quién eres", "de dónde eres", "trabajo o estudios", "cómo eres", "pregunta"],
  30,
  60,
  6,
);
x.write(
  "pl-es-exam-a1-w2-email",
  "review",
  `${P4}Tarea 2: contesta en polaco al correo de Kasia del texto 2 (50–80 palabras). Di qué vas a hacer el fin de semana, si puedes cenar con ella el lunes (hora y lugar) y deséale salud a su hermana.`,
  "Lista de control (6 puntos): saludo, plan del fin de semana (futuro), respuesta a la invitación, hora y lugar, deseo para la hermana, despedida.",
  "Cześć, Kasia! Super, Wrocław jest piękny! W ten weekend będę w domu: w sobotę posprzątam mieszkanie, a w niedzielę pojadę do znajomych na obiad. W poniedziałek mam czas i chętnie zjem z tobą kolację! Może spotkamy się o dziewiętnastej w restauracji Pod Lipą? Ja też uwielbiam jazz, więc opowiesz mi o koncercie. Zdrowia dla siostry! Buziaki, Lucía.",
  [
    "saludo",
    "plan del fin de semana",
    "respuesta a la invitación",
    "hora y lugar",
    "deseo para la hermana",
    "despedida",
  ],
  50,
  100,
  8,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, COURSE));
