// Spanish for Polish speakers — A1 unit 11B (¿Tiene algo para la garganta?) exercises.
//   node infrastructure/content-authoring/a1-unit-11b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const b = kit(11, "es-unit-11-pharmacy", 700);
// PERCIBIR
b.mc(
  "es-u11b-listen-buy",
  "perceive",
  "Dialog: co Ola kupuje w aptece oprócz leku z recepty?",
  "Pastillas para chupar y un paquete de pañuelos.",
  ["Tabletki do ssania i chusteczki.", "Syrop i termometr.", "Krem i plastry."],
);
b.mc(
  "es-u11b-listen-dose",
  "perceive",
  "Dialog: jak brać tabletki na gardło?",
  "Se toma una cada tres o cuatro horas; como máximo, seis al día.",
  [
    "Jedną co 3–4 godziny, najwyżej sześć dziennie.",
    "Dwie rano i dwie wieczorem.",
    "Jedną po każdym posiłku.",
  ],
);
b.tf(
  "es-u11b-listen-ibuprofen",
  "perceive",
  "Dialog: farmaceuta mówi, że Ola koniecznie musi kupić ibuprofen.",
  "Si ya toma paracetamol, no lo necesita.",
  false,
);
b.mc(
  "es-u11b-listen-advice",
  "perceive",
  "Dialog: co radzi farmaceuta?",
  "Debería dormir más y le recomiendo una manzanilla antes de dormir.",
  ["Więcej spać i pić rumianek przed snem.", "Więcej biegać.", "Pić kawę rano."],
);
b.mc(
  "es-u11b-listen-sofia",
  "perceive",
  "Dialog: co musi zmienić Sofía?",
  "Yo tengo que dejar de fumar.",
  ["Rzucić palenie.", "Mniej pracować.", "Jeść mniej słodyczy."],
);
b.mc(
  "es-u11b-listen-running",
  "perceive",
  "Dialog: jak często Ola będzie biegać?",
  "Voy a correr dos veces por semana por el jardín del Turia.",
  ["Dwa razy w tygodniu.", "Codziennie.", "Raz w miesiącu."],
);
// CONECTAR
b.match(
  "es-u11b-match-pharmacy",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Tirita = plaster; gotas = krople; pomada = maść.",
  [
    ["la tirita", "plaster"],
    ["las gotas", "krople"],
    ["la pomada", "maść"],
    ["el termómetro", "termometr"],
    ["los pañuelos", "chusteczki"],
    ["el sobre", "saszetka"],
  ],
);
b.match(
  "es-u11b-match-habits",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Dejar de = przestać; hacer deporte = uprawiać sport.",
  [
    ["dejar de fumar", "rzucić palenie"],
    ["hacer deporte", "uprawiać sport"],
    ["dormir poco", "mało spać"],
    ["relajarse", "odprężyć się"],
    ["comida sana", "zdrowe jedzenie"],
  ],
);
b.mc("es-u11b-tubo", "connect", "Jak poprosisz o tubkę kremu?", "Krem w tubce: un tubo de crema.", [
  "Un tubo de crema.",
  "Un bote de crema.",
  "Una caja de crema.",
]);
b.mc(
  "es-u11b-cada-dos",
  "connect",
  "Co znaczy cada dos días?",
  "Cada + liczba + dni = co tyle dni.",
  ["Co drugi dzień.", "Dwa razy dziennie.", "Przez dwa dni."],
);
// ESTRUCTURAR
b.mc(
  "es-u11b-tiene-algo",
  "structure",
  "Jak zapytasz w aptece o coś na alergię?",
  "Polskie „na” to para; pytasz farmaceutę: tiene (usted).",
  ["¿Tiene algo para la alergia?", "¿Tengo algo para la alergia?", "¿Tiene algo en la alergia?"],
);
b.gap(
  "es-u11b-gap-se",
  "structure",
  "Uzupełnij se toma albo se toman.",
  "Czasownik zgadza się z tym, co się bierze: un jarabe → se toma; dos pastillas → se toman.",
  "Este jarabe ___ después de comer y estas pastillas ___ dos veces al día.",
  [["se toma"], ["se toman"]],
);
b.mc(
  "es-u11b-se-necesita",
  "structure",
  "Jak zapytasz, czy potrzebna jest recepta?",
  "Bezosobowo: se necesita.",
  ["¿Se necesita receta?", "¿Necesita receta yo?", "¿Es necesita receta?"],
);
b.mc(
  "es-u11b-se-vende",
  "structure",
  "Co znaczy Se vende sin receta?",
  "Se + czasownik = bezosobowe „się”.",
  ["Sprzedaje się bez recepty.", "Sprzedaje pan bez recepty.", "Nie sprzedaje się bez recepty."],
);
b.mc(
  "es-u11b-deberias",
  "structure",
  "Dajesz radę koleżance (tú): „Powinnaś więcej spać.”",
  "Przyjazna rada na ty: deberías + bezokolicznik.",
  ["Deberías dormir más.", "Debería dormir más.", "Deberías a dormir más."],
);
b.gap(
  "es-u11b-gap-advice",
  "structure",
  "Uzupełnij rady (bez przyimków tam, gdzie ich nie trzeba).",
  "Es bueno + bezokolicznik; lo mejor es + bezokolicznik; te recomiendo + rzeczownik.",
  "Es ___ caminar todos los días, lo ___ es dormir ocho horas y te ___ una manzanilla.",
  [["bueno"], ["mejor"], ["recomiendo"]],
);
b.mc(
  "es-u11b-dejar-de",
  "structure",
  "Które zdanie jest poprawne?",
  "Dejar de + bezokolicznik = przestać, rzucić.",
  ["Quiero dejar de fumar.", "Quiero dejar fumar.", "Quiero dejar a fumar."],
);
b.gap(
  "es-u11b-gap-habits",
  "structure",
  "Uzupełnij przyimki (de / a).",
  "Dejar de, empezar a, volver a.",
  "Mi padre deja ___ fumar, mi madre empieza ___ correr y yo vuelvo ___ nadar.",
  [["de"], ["a"], ["a"]],
);
b.mc(
  "es-u11b-por-semana",
  "structure",
  "Jak powiesz „trzy razy w tygodniu”?",
  "Częstotliwość: por semana albo a la semana.",
  ["Tres veces por semana.", "Tres veces en semana.", "Tres veces de semana."],
);
b.order(
  "es-u11b-order-dose",
  "structure",
  "Ułóż: Bierze się jedną tabletkę co osiem godzin.",
  "Se toma + una pastilla + cada ocho horas.",
  ["Se toma", "una pastilla", "cada", "ocho horas."],
);
b.order(
  "es-u11b-order-plan",
  "structure",
  "Ułóż: Od poniedziałku zaczynam biegać dwa razy w tygodniu.",
  "Empiezo a + bezokolicznik; dos veces por semana.",
  ["El lunes", "empiezo a correr", "dos veces", "por semana."],
);
// SONAR
b.mc(
  "es-u11b-sound-paracetamol",
  "sound",
  "Gdzie pada akcent w hiszpańskim paracetamol?",
  "Słowo kończy się na l (nie na n, s ani samogłoskę) → ostatnia sylaba.",
  ["pa-ra-ce-ta-MOL", "pa-ra-ce-TA-mol", "PA-ra-ce-ta-mol"],
);
b.mc(
  "es-u11b-sound-doctor",
  "sound",
  "Jak wymówić po hiszpańsku doctor?",
  "Kończy się na r → akcent na ostatniej sylabie.",
  ["doc-TOR", "DOC-tor", "do-CTOR z dwiema sylabami po polsku"],
);
b.tf(
  "es-u11b-sound-estres",
  "sound",
  "Estrés ma tildę, bo kończy się na s, a akcent pada na ostatnią sylabę.",
  "Słowa na -s z akcentem na końcu potrzebują tildy: es-TRÉS.",
  true,
);
// CULTURA
b.mc(
  "es-u11b-reading-diet",
  "culture",
  "Lectura: czego jeść mało według rad?",
  "Poca carne roja y pocos dulces.",
  ["Czerwonego mięsa i słodyczy.", "Ryb i warzyw.", "Owoców i roślin strączkowych."],
);
b.mc(
  "es-u11b-reading-walk",
  "culture",
  "Lectura: ile minut dziennie dobrze jest chodzić?",
  "Es bueno caminar por lo menos treinta minutos al día.",
  ["Co najmniej trzydzieści.", "Najwyżej dziesięć.", "Dwie godziny."],
);
b.tf(
  "es-u11b-reading-phone",
  "culture",
  "Lectura: radzą odkładać telefon godzinę przed snem.",
  "Deberías dejar el móvil una hora antes de dormir.",
  true,
);
b.mc(
  "es-u11b-culture-paseo",
  "culture",
  "Kultura: czym jest el paseo w Hiszpanii?",
  "Wieczorny spacer, często całą rodziną.",
  ["Wieczornym spacerem.", "Popołudniową drzemką.", "Rodzajem tapas."],
);
b.tf(
  "es-u11b-culture-smoking",
  "culture",
  "Kultura: w hiszpańskich barach można palić w środku.",
  "Od 2011 roku w barach i restauracjach nie wolno palić w środku.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-u11b-translate-headache",
  "transform",
  "Napisz po hiszpańsku (w aptece): Czy ma pan coś na ból głowy?",
  "¿Tiene algo para el dolor de cabeza?",
  ["¿Tiene algo para el dolor de cabeza?"],
);
b.ta(
  "es-u11b-translate-how",
  "transform",
  "Napisz po hiszpańsku: Jak się bierze ten syrop?",
  "¿Cómo se toma este jarabe?",
  ["¿Cómo se toma este jarabe?"],
);
b.ta(
  "es-u11b-translate-should",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Powinieneś pić więcej wody.",
  "Deberías beber más agua.",
  ["Deberías beber más agua.", "Deberías tomar más agua."],
);
b.ta(
  "es-u11b-translate-quit",
  "transform",
  "Napisz po hiszpańsku: Chcę rzucić palenie.",
  "Quiero dejar de fumar.",
  ["Quiero dejar de fumar."],
);
b.ta(
  "es-u11b-translate-week",
  "transform",
  "Napisz po hiszpańsku: Uprawiam sport dwa razy w tygodniu.",
  "Hago deporte dos veces por semana.",
  ["Hago deporte dos veces por semana.", "Hago deporte dos veces a la semana."],
);
// EXPRESAR
b.write(
  "es-u11b-write-habits",
  "express",
  "Opisz swoje nawyki (sen, jedzenie, sport, stres) z częstotliwością i napisz trzy postanowienia: co chcesz przestać robić, co zaczniesz i czego spróbujesz.",
  "Sprawdź: duermo…, como…, hago deporte… veces por semana; quiero dejar de…, voy a empezar a…, intento…",
  "Normalmente duermo seis horas y como mucho chocolate. Hago deporte una vez por semana, pero trabajo mucho y estoy estresado. Quiero cambiar mis hábitos: voy a dejar de tomar café por la tarde, voy a empezar a correr dos veces por semana e intento dormir siete horas cada día.",
  ["nawyki z częstotliwością", "dejar de", "empezar a", "intentar albo volver a"],
  35,
  110,
  8,
);
b.write(
  "es-u11b-write-friend",
  "express",
  "Kolega pisze ci, że jest ciągle zmęczony i źle śpi. Odpowiedz mu z radami (co najmniej trzy różne konstrukcje).",
  "Deberías…, te recomiendo…, es bueno / es importante…, lo mejor es…",
  "¡Hola, Jorge! Lo siento. Deberías dormir más: lo mejor es acostarse antes de las once. Te recomiendo dejar el móvil una hora antes de dormir. También es bueno caminar un poco todos los días y es importante no tomar café por la tarde. ¡Ánimo!",
  ["co najmniej trzy rady", "różne konstrukcje"],
  25,
  90,
  6,
);
console.log("11B", b.save(), "unit 11 total", renumber(11));

planImages([
  {
    asset: "a1-u11-pharmacy.webp",
    prompt:
      "a friendly male pharmacist in a white coat behind a pharmacy counter hands a small box of medicine to a young woman, shelves with plain boxes and bottles behind him, bright clean shop, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
