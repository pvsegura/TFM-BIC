// Spanish for Polish speakers — A1 unit 12 (Un fin de semana en Valencia) exercises
// plus the cumulative review of units 10–12 (phase "review").
//   node infrastructure/content-authoring/a1-unit-12.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const a = kit(12, "es-unit-12-review", 300);
// PERCIBIR
a.mc(
  "es-u12a-listen-room",
  "perceive",
  "Dialog: jaki pokój rezerwuje Marek?",
  "Una habitación individual, exterior, con balcón.",
  [
    "Jednoosobowy od ulicy, z balkonem.",
    "Dwuosobowy z widokiem na morze.",
    "Jednoosobowy od podwórza.",
  ],
);
a.mc(
  "es-u12a-listen-price",
  "perceive",
  "Dialog: ile kosztuje pokój?",
  "Son setenta euros por noche.",
  ["70 euro za noc.", "17 euro za noc.", "70 euro za cały weekend."],
);
a.tf(
  "es-u12a-listen-breakfast",
  "perceive",
  "Dialog: śniadanie trzeba dopłacić.",
  "Sí, está incluido; se sirve de siete a diez y media.",
  false,
);
a.mc(
  "es-u12a-listen-arrival",
  "perceive",
  "Dialog: kiedy i czym Marek przyjeżdża do Walencji?",
  "Llego en tren a las nueve de la noche.",
  ["Pociągiem o 21:00.", "Samolotem o 9:00.", "Autobusem o 19:00."],
);
a.mc(
  "es-u12a-listen-saturday",
  "perceive",
  "Dialog: co robią w sobotę rano?",
  "Vamos al Mercado Central y luego comemos una paella en la Albufera.",
  ["Idą na targ, a potem jedzą paellę nad Albuferą.", "Idą na plażę.", "Zwiedzają muzeum."],
);
a.mc(
  "es-u12a-listen-sunday",
  "perceive",
  "Dialog: co Ola radzi Markowi zabrać?",
  "Trae un jersey: por la noche hace fresco.",
  ["Sweter, bo wieczorem jest chłodno.", "Parasol, bo będzie padać.", "Krem z filtrem."],
);
// CONECTAR
a.match(
  "es-u12a-match-hotel",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Exterior = od ulicy; habitación doble = pokój dwuosobowy.",
  [
    ["la habitación doble", "pokój dwuosobowy"],
    ["exterior", "od ulicy"],
    ["la llave", "klucz"],
    ["el ascensor", "winda"],
    ["el desayuno incluido", "śniadanie wliczone"],
    ["dejar la habitación", "wymeldować się"],
  ],
);
a.match(
  "es-u12a-match-plans",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "¿Te apetece…? = masz ochotę…?; dar un paseo = pójść na spacer.",
  [
    ["¿Te apetece…?", "Masz ochotę…?"],
    ["dar un paseo", "pójść na spacer"],
    ["ir de compras", "iść na zakupy"],
    ["quedar a las ocho", "umówić się na ósmą"],
    ["tener ganas de", "nie móc się doczekać"],
  ],
);
a.mc(
  "es-u12a-horchata",
  "connect",
  "Czym jest horchata?",
  "Zimny napój z cibory (chufa), typowy dla Walencji.",
  ["Zimnym napojem z Walencji.", "Rodzajem paelli.", "Świętem w marcu."],
);
// ESTRUCTURAR
a.mc(
  "es-u12a-apetece",
  "structure",
  "Jak zaproponujesz koledze wyjście do kina?",
  "¿Te apetece + bezokolicznik?, bez przyimka.",
  ["¿Te apetece ir al cine?", "¿Te apetece de ir al cine?", "¿Tú apeteces ir al cine?"],
);
a.mc(
  "es-u12a-apetecen",
  "structure",
  "Uzupełnij: ¿Os ___ unas tapas?",
  "Apetecer jak gustar: unas tapas (l.mn.) → apetecen.",
  ["apetecen", "apetece", "apetecéis"],
);
a.mc(
  "es-u12a-que-te-parece",
  "structure",
  "Uzupełnij: ¿Qué te parece si ___ a la playa el domingo?",
  "Po ¿qué te parece si…? czas teraźniejszy: vamos.",
  ["vamos", "ir", "vamos a ir de"],
);
a.gap(
  "es-u12a-gap-ser-estar-hay",
  "structure",
  "Uzupełnij es, está, hay albo tiene.",
  "Cecha → es; miejsce → está; istnienie → hay; posiadanie → tiene.",
  "El hotel ___ muy bonito, ___ cerca de la estación, ___ un mercado al lado y la habitación ___ balcón.",
  [["es"], ["está"], ["hay"], ["tiene"]],
);
a.gap(
  "es-u12a-gap-gustar",
  "structure",
  "Uzupełnij formą czasownika (zgoda z rzeczą).",
  "Encanta (la paella), gustan (los museos), duelen (los pies).",
  "Me ___ (encantar) la paella, me ___ (gustar) los museos y, después del paseo, me ___ (doler) los pies.",
  [["encanta"], ["gustan"], ["duelen"]],
);
a.mc(
  "es-u12a-time-forms",
  "structure",
  "Która forma pasuje do zdania „Jutro będzie padać”?",
  "Przewidywanie: ir a + bezokolicznik.",
  ["Mañana va a llover.", "Mañana está lloviendo.", "Mañana llueve ahora."],
);
a.mc(
  "es-u12a-gerundio",
  "structure",
  "Ola dzwoni, a ty właśnie się pakujesz. Co mówisz?",
  "Właśnie teraz: estar + gerundio.",
  ["Estoy haciendo la maleta.", "Voy a hacer la maleta ayer.", "Hago la maleta mañana siempre."],
);
a.mc(
  "es-u12a-usted",
  "structure",
  "Recepcjonistka mówi do gościa (usted), jak dojść do hotelu. Które zdanie pasuje?",
  "Usted: salga, cruce, siga.",
  [
    "Salga de la estación y siga todo recto.",
    "Sal de la estación y sigue todo recto, señor.",
    "Sale de la estación y sigue recto.",
  ],
);
a.order(
  "es-u12a-order-booking",
  "structure",
  "Ułóż: Chciałbym zarezerwować pokój dwuosobowy.",
  "Quería + reservar + una habitación doble.",
  ["Quería", "reservar", "una habitación", "doble."],
);
a.order(
  "es-u12a-order-proposal",
  "structure",
  "Ułóż: Co powiesz na to, żebyśmy pojechali rowerami do parku?",
  "¿Qué te parece si + vamos + en bici + al parque?",
  ["¿Qué te parece si", "vamos", "en bici", "al parque?"],
);
// SONAR
a.mc(
  "es-u12a-sound-valencia",
  "sound",
  "Jak w Madrycie wymawia się Valencia?",
  "V jak b, c przed i jak angielskie th.",
  ["[ba-LEN-θja]", "[wa-LEN-cja]", "[va-len-SI-a]"],
);
a.mc(
  "es-u12a-sound-perro",
  "sound",
  "Które słowo ma mocne, wibrujące rr?",
  "Rr w środku i r na początku słowa — kilka uderzeń języka.",
  ["perro", "pero", "caro"],
);
a.tf(
  "es-u12a-sound-horchata",
  "sound",
  "W słowie horchata wymawia się h na początku.",
  "W hiszpańskim h jest nieme: [or-CHA-ta].",
  false,
);
// CULTURA
a.mc(
  "es-u12a-reading-paella",
  "culture",
  "Lectura: gdzie narodziła się paella walencka?",
  "Allí nació la paella valenciana: en la Albufera.",
  ["Nad Albuferą, jeziorem koło Walencji.", "W Madrycie.", "Na Wyspach Kanaryjskich."],
);
a.mc(
  "es-u12a-reading-artes",
  "culture",
  "Lectura: co jest w Mieście Sztuki i Nauki?",
  "Un museo, un acuario y un cine.",
  ["Muzeum, akwarium i kino.", "Targ i dworzec.", "Plaża i port."],
);
a.mc(
  "es-u12a-culture-fallas",
  "culture",
  "Kultura: kiedy są Fallas?",
  "W marcu; figury pali się w nocy 19 marca.",
  ["W marcu.", "W sierpniu.", "W grudniu."],
);
a.tf(
  "es-u12a-culture-valenciano",
  "culture",
  "Kultura: w Walencji oprócz hiszpańskiego urzędowy jest też walencki.",
  "Valencià, odmiana katalońskiego, jest językiem współurzędowym.",
  true,
);
// TRANSFORMAR
a.ta(
  "es-u12a-translate-breakfast",
  "transform",
  "Napisz po hiszpańsku: Czy śniadanie jest wliczone?",
  "¿Está incluido el desayuno?",
  ["¿Está incluido el desayuno?", "¿El desayuno está incluido?"],
);
a.ta(
  "es-u12a-translate-fancy",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Masz ochotę zjeść paellę?",
  "¿Te apetece comer una paella?",
  ["¿Te apetece comer una paella?", "¿Te apetece comer paella?", "¿Te apetece una paella?"],
);
a.ta(
  "es-u12a-translate-tired",
  "transform",
  "Napisz po hiszpańsku (jesteś kobietą): Jestem w Walencji i jestem zmęczona.",
  "Estoy en Valencia y estoy cansada.",
  ["Estoy en Valencia y estoy cansada."],
);
a.ta(
  "es-u12a-translate-plan",
  "transform",
  "Napisz po hiszpańsku: W sobotę pojedziemy rowerami na plażę.",
  "El sábado vamos a ir en bici a la playa.",
  [
    "El sábado vamos a ir en bici a la playa.",
    "El sábado vamos en bici a la playa.",
    "El sábado vamos a ir a la playa en bici.",
  ],
);
// EXPRESAR
a.write(
  "es-u12a-write-programme",
  "express",
  "Zadanie końcowe: napisz program weekendu w hiszpańskim mieście dla znajomego z Polski: hotel (pokój, cena), pogoda, plan na sobotę i niedzielę (godziny, miejsca, transport, jedzenie) i co trzeba zabrać.",
  "Sprawdź: el hotel está… / es…, va a hacer…, el sábado vamos a…, a las…, en bici / en metro, te apetece…, trae…",
  "¡Hola, Kasia! Ya tengo el plan. El hotel está en el centro, cerca de la estación: es una habitación doble con desayuno, ochenta euros por noche. Va a hacer sol y veintidós grados. El sábado a las diez vamos al Mercado Central y a las dos comemos una paella en la Albufera. Por la tarde vamos en bici a la Ciudad de las Artes y las Ciencias. El domingo, playa y una horchata. ¡Trae un jersey para la noche!",
  ["hotel", "pogoda", "sobota", "niedziela", "co zabrać"],
  50,
  150,
  10,
);
a.write(
  "es-u12a-write-about-me",
  "express",
  "Napisz tekst o sobie na pożegnanie poziomu A1 (do nagrania): kim jesteś, skąd jesteś, gdzie mieszkasz, jak wygląda twój zwykły dzień, co lubisz, a czego nie, i jakie masz plany na najbliższe wakacje.",
  "Ser / estar / tener, czas teraźniejszy z czasownikami zwrotnymi, gustar / encantar, ir a + bezokolicznik.",
  "Me llamo Ania, soy polaca y tengo veintiocho años. Vivo en Cracovia y trabajo en una oficina. Normalmente me levanto a las siete, desayuno café con tostadas y voy al trabajo en tranvía. Me encanta cocinar y leer, pero no me gusta el fútbol. Este verano voy a ir a Valencia: voy a ver las playas y voy a comer una paella de verdad.",
  ["kim jesteś", "dzień", "upodobania", "plany"],
  50,
  150,
  10,
);
console.log("12", a.save());

// Cumulative review of units 10–12 (printed at the end of unit 12).
const r = kit(12, "es-unit-12-review", 1000);
const R = "Powtórka 10–12. ";
r.mc(
  "es-r1012-coja",
  "review",
  `${R}Pani na stacji mówi do ciebie per usted: „___ la línea uno.”`,
  "Coger → yo cojo → usted coja.",
  ["Coja", "Coge", "Coje"],
);
r.match(
  "es-r1012-irregular",
  "review",
  `${R}Połącz bezokolicznik z formą dla tú.`,
  "Ven, sal, haz, pon — krótkie formy nieregularne.",
  [
    ["venir", "ven"],
    ["salir", "sal"],
    ["hacer", "haz"],
    ["poner", "pon"],
  ],
);
r.gap(
  "es-r1012-transport",
  "review",
  `${R}Uzupełnij przyimki.`,
  "Subir a (+ el = al), bajar en, ir a pie.",
  "Subo ___ autobús, bajo ___ la plaza y luego voy ___ pie.",
  [["al"], ["en"], ["a"]],
);
r.mc(
  "es-r1012-llamame",
  "review",
  `${R}Jak powiesz koledze: „Zadzwoń do mnie po przyjeździe”?`,
  "Zaimek na końcu rozkazu: llama + me, z tildą.",
  ["Llámame al llegar.", "Me llama al llegar.", "Llamame al llegar."],
);
r.mc(
  "es-r1012-tardar",
  "review",
  `${R}Jak zapytasz, ile jedzie się do centrum?`,
  "Ile to zajmuje = tardar; bezosobowo se tarda.",
  [
    "¿Cuánto se tarda en llegar al centro?",
    "¿Cuánto tiempo toma al centro?",
    "¿Cuánto dura al centro?",
  ],
);
r.mc(
  "es-r1012-time",
  "review",
  `${R}Jak przeczyta komunikat godzinę 19:45?`,
  "System 24-godzinny czyta się jak liczby.",
  [
    "Las diecinueve cuarenta y cinco.",
    "Las ocho menos cuarto y cinco.",
    "Las siete cuarenta y cinco de la noche.",
  ],
);
r.gap(
  "es-r1012-por-para",
  "review",
  `${R}Uzupełnij por albo para.`,
  "Para = dokąd, na kiedy; por = przez.",
  "Un billete ___ Sevilla ___ mañana. El tren pasa ___ Córdoba.",
  [["para"], ["para"], ["por"]],
);
r.mc(
  "es-r1012-guardelo",
  "review",
  `${R}Kasjerka daje ci bilet: „Proszę go dobrze schować.”`,
  "Usted + lo: guárdelo.",
  ["Guárdelo bien.", "Lo guarde bien.", "Guárdalo usted bien."],
);
r.mc(
  "es-r1012-durar",
  "review",
  `${R}Uzupełnij: El viaje ___ dos horas y media.`,
  "O podróży: durar.",
  ["dura", "tarda en", "es"],
);
r.gap(
  "es-r1012-duele",
  "review",
  `${R}Uzupełnij duele / duelen.`,
  "Doler zgadza się z tym, co boli.",
  "Me ___ la garganta y me ___ los ojos.",
  [["duele"], ["duelen"]],
);
r.mc(
  "es-r1012-tener-estar",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Tener + rzeczownik (fiebre), estar + przymiotnik (enferma).",
  ["Tengo fiebre y estoy enferma.", "Estoy fiebre y soy enferma.", "Tengo fiebre y tengo enferma."],
);
r.gap(
  "es-r1012-desde",
  "review",
  `${R}Uzupełnij desde albo desde hace.`,
  "Moment → desde; okres → desde hace.",
  "Tengo tos ___ el jueves y me duele la cabeza ___ dos días.",
  [["desde"], ["desde hace"]],
);
r.mc(
  "es-r1012-advice",
  "review",
  `${R}Lekarka mówi: „Powinna pani pić dużo wody.”`,
  "Zalecenie: deber + bezokolicznik.",
  ["Debe beber mucha agua.", "Debe de a beber mucha agua.", "Tiene beber mucha agua."],
);
r.mc(
  "es-r1012-tiene-algo",
  "review",
  `${R}W aptece pytasz o coś na kaszel.`,
  "¿Tiene algo para…?",
  ["¿Tiene algo para la tos?", "¿Tengo algo para la tos?", "¿Tiene algo en la tos?"],
);
r.gap(
  "es-r1012-se-toma",
  "review",
  `${R}Uzupełnij se toma / se toman.`,
  "Czasownik zgadza się z tym, co się bierze.",
  "El jarabe ___ por la noche y las pastillas ___ cada ocho horas.",
  [["se toma"], ["se toman"]],
);
r.mc(
  "es-r1012-dejar-de",
  "review",
  `${R}Jak powiesz „Chcę rzucić palenie”?`,
  "Dejar de + bezokolicznik.",
  ["Quiero dejar de fumar.", "Quiero dejar fumar.", "Quiero dejar a fumar."],
);
r.mc(
  "es-r1012-frequency",
  "review",
  `${R}Jak powiesz „dwa razy w tygodniu”?`,
  "Por semana / a la semana.",
  ["Dos veces por semana.", "Dos veces en semana.", "Dos veces de semana."],
);
r.mc(
  "es-r1012-apetece",
  "review",
  `${R}Uzupełnij: ¿Te ___ ir a la playa?`,
  "Apetecer jak gustar: ir (czynność) → apetece.",
  ["apetece", "apeteces", "apetecen"],
);
r.mc(
  "es-r1012-hotel",
  "review",
  `${R}Jak zarezerwujesz pokój dwuosobowy?`,
  "Grzeczna prośba: quería + bezokolicznik.",
  [
    "Quería reservar una habitación doble.",
    "Quiero que reservo una habitación doble.",
    "Quería reservando una habitación doble.",
  ],
);
r.ta(
  "es-r1012-translate-transfer",
  "review",
  `${R}Napisz po hiszpańsku: Muszę się przesiadać?`,
  "¿Tengo que hacer transbordo?",
  ["¿Tengo que hacer transbordo?", "¿Tengo que cambiar de línea?", "¿Tengo que cambiar de tren?"],
);
r.ta(
  "es-r1012-translate-track",
  "review",
  `${R}Napisz po hiszpańsku: Z którego toru odjeżdża pociąg?`,
  "¿De qué vía sale el tren?",
  ["¿De qué vía sale el tren?"],
);
r.ta(
  "es-r1012-translate-back",
  "review",
  `${R}Napisz po hiszpańsku: Bolą mnie plecy od trzech dni.`,
  "Me duele la espalda desde hace tres días.",
  ["Me duele la espalda desde hace tres días."],
);
r.ta(
  "es-r1012-translate-should",
  "review",
  `${R}Napisz po hiszpańsku (do koleżanki): Powinnaś więcej spać.`,
  "Deberías dormir más.",
  ["Deberías dormir más."],
);
r.write(
  "es-r1012-write-route",
  "review",
  `${R}Napisz koledze, jak dojechać z dworca do twojego hotelu (bilet, linia, przystanek, ile się jedzie, droga pieszo) i zaproponuj, co możecie robić wieczorem.`,
  "Coge…, bájate en…, se tarda…, sal…, cruza…, gira…; ¿te apetece…?, ¿qué te parece si…?",
  "¡Hola, Pablo! Compra un billete sencillo en la máquina y coge el metro, la línea tres. Bájate en la cuarta parada: se tarda unos diez minutos. Sal por la salida de la plaza, cruza la calle y gira la primera a la izquierda: el hotel está al final de la calle. Por la noche, ¿te apetece cenar unas tapas? ¿Qué te parece si quedamos a las nueve?",
  ["bilet i linia", "czas", "droga pieszo", "propozycja"],
  40,
  120,
  8,
);
console.log("review 10–12", r.save(), "unit 12 total", renumber(12));

planImages([
  {
    asset: "a1-u12-valencia.webp",
    prompt:
      "a young man and a young woman ride bicycles through a sunny park full of palm trees in a former riverbed, futuristic white modern buildings with curved shapes in the background, blue sky, no text, no letters, no numbers, no signs, no logos",
  },
]);
