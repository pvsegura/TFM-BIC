// Polish for Spanish speakers — B2 final exam (own model, not an official exam), unit 12B.
//   node infrastructure/content-authoring/pl-es-b2-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const x = kit(12, "pl-es-b2-unit-12-exam", 14000, PL);
const P1 = "Examen B2 · Parte 1 (lectura). ";
const P2 = "Examen B2 · Parte 2 (comprensión auditiva). ";
const P3 = "Examen B2 · Parte 3 (gramática). ";
const P4 = "Examen B2 · Parte 4 (expresión escrita). ";
const mc = (id, part, prompt, hint, options) =>
  x.mc(`pl-es-exam-b2-${id}`, "review", part + prompt, hint, options);
const tf = (id, part, prompt, hint, value) =>
  x.tf(`pl-es-exam-b2-${id}`, "review", part + prompt, hint, value);
const gap = (id, prompt, hint, text, answers) =>
  x.gap(`pl-es-exam-b2-${id}`, "review", P3 + prompt, hint, text, answers);

// PARTE 1 — LECTURA (12)
mc("r1-why", P1, "Texto 1: ¿por qué cerró el panadero?", "Dość.", [
  "Estaba harto de que todos quisieran el pan con prisas.",
  "Se arruinó.",
  "Se jubiló.",
]);
tf(
  "r1-haste",
  P1,
  "Texto 1: la autora cree que la prisa es mala en sí misma.",
  "Nie chodzi o to…",
  false,
);
mc("r1-queue", P1, "Texto 1: ¿de qué se enteraba en la cola?", "Sąsiedzi.", [
  "De las novedades de los vecinos.",
  "De los precios del supermercado.",
  "De los horarios del autobús.",
]);
mc("r1-thesis", P1, "Texto 1: ¿por qué defender las tiendas pequeñas?", "Nie z nostalgii.", [
  "Porque allí todavía nos miramos a los ojos.",
  "Solo por nostalgia.",
  "Porque son más baratas que internet.",
]);
mc("r2-job", P1, "Texto 2: ¿qué hacía Łucja antes de las abejas?", "Od jedenastu lat.", [
  "Trabajaba como ingeniera.",
  "Vendía miel en un mercado.",
  "Estudiaba medicina.",
]);
mc("r2-mother", P1, "Texto 2: ¿qué le pidió su madre?", "Odłożyć.", [
  "Que no dejara el trabajo sin ahorros para un año.",
  "Que vendiera las colmenas.",
  "Que no comprara guantes.",
]);
tf("r2-sudden", P1, "Texto 2: la decisión fue repentina.", "Od dawna.", false);
mc("r2-rich", P1, "Texto 2: ¿qué dice del dinero?", "Bogata.", [
  "No se ha hecho rica ni lo pretende.",
  "Gana mucho más que antes.",
  "Tuvo que volver a la empresa.",
]);
mc("r3-works", P1, "Texto 3: ¿qué obras habrá?", "Sieć wodociągowa.", [
  "Cambio de la red de agua.",
  "Reforma de la biblioteca.",
  "Construcción de un aparcamiento.",
]);
tf(
  "r3-notice",
  P1,
  "Texto 3: los cortes de agua se anunciarán con al menos dos días de antelación.",
  "48 godzin.",
  true,
);
mc("r3-parking", P1, "Texto 3: ¿qué piden a los vecinos?", "Wdzięczni.", [
  "Que no aparquen en la calle durante las obras.",
  "Que no abran las tiendas.",
  "Que paguen la tasa por adelantado.",
]);
mc("r3-reduction", P1, "Texto 3: ¿quién puede pedir la rebaja de la tasa?", "Przedsiębiorcy.", [
  "Los comerciantes afectados, hasta el 31 de julio.",
  "Todos los vecinos, hasta el 3 de junio.",
  "Solo los propietarios de pisos.",
]);
// PARTE 2 — COMPRENSIÓN AUDITIVA (8)
mc("l1-problem", P2, "Grabación 1: ¿qué no funciona?", "Piec.", [
  "La caldera.",
  "El ascensor.",
  "Internet.",
]);
mc("l1-why", P2, "Grabación 1: ¿por qué no puede quedarse Iwona?", "Egzamin.", [
  "Tiene un examen.",
  "Va al médico.",
  "Se va de viaje.",
]);
mc("l1-deadline", P2, "Grabación 1: ¿hasta cuándo debe avisar Karol si no puede?", "Przed środą.", [
  "Antes del miércoles.",
  "El jueves a las diez.",
  "Antes del viernes.",
]);
mc("l2-when", P2, "Grabación 2: ¿cuándo podría reabrir la biblioteca?", "Jesienią.", [
  "En otoño.",
  "En junio.",
  "Dentro de dos años.",
]);
tf(
  "l2-certain",
  P2,
  "Grabación 2: la causa del retraso se da como un hecho confirmado.",
  "Podobno.",
  false,
);
mc("l3-before", P2, "Grabación 3: ¿dónde trabajaba antes Tomek?", "Wcześniej.", [
  "En una tienda.",
  "En una biblioteca.",
  "En una empresa de programación.",
]);
mc("l3-change", P2, "Grabación 3: ¿por qué quiere cambiar de empresa?", "Kontakt.", [
  "Quiere más contacto con los usuarios.",
  "Está mal en la actual.",
  "Quiere cobrar más.",
]);
mc("l3-send", P2, "Grabación 3: ¿qué debe enviar antes del viernes?", "Przykład.", [
  "Un ejemplo de su trabajo.",
  "Un título.",
  "Un contrato.",
]);
// PARTE 3 — GRAMÁTICA Y LÉXICO (16)
mc("g-gdyby", P3, "Gdybym ___ więcej czasu, uczyłbym się grać na pianinie.", "Hipótesis.", [
  "miał",
  "mam",
  "mieć",
]);
mc("g-gdyby-past", P3, "Gdybyśmy wyszli wcześniej, ___ na pociąg.", "Pasado irreal.", [
  "zdążylibyśmy",
  "zdążymy",
  "zdążyliśmy",
]);
mc("g-oby", P3, "«Ojalá haga buen tiempo mañana.» ¿Qué eliges?", "Deseo.", [
  "Oby jutro była ładna pogoda.",
  "Gdyby jutro była ładna pogoda, to nie.",
  "Żal mi ładnej pogody.",
]);
mc("g-zeby", P3, "Nauczycielka prosiła, żebyśmy ___ punktualnie.", "Peticiones.", [
  "przychodzili",
  "przychodzimy",
  "przyjdziemy",
]);
mc("g-jakby", P3, "Mówi tak, ___ wszystko wiedział.", "Apariencia.", ["jakby", "żeby", "choć"]);
mc("g-prefix", P3, "Nie mogę ___ tej książki; ciągle ktoś mi przeszkadza.", "Prze- + czytać.", [
  "przeczytać",
  "rozczytać",
  "zaczytać",
]);
mc("g-choc", P3, "___ pada, idziemy na spacer.", "Concesión.", ["Choć", "Więc", "Zatem"]);
mc("g-zostac", P3, "Po studiach została ___.", "Instrumental.", ["lekarką", "lekarka", "lekarki"]);
mc("g-czyj", P3, "To sąsiadka, ___ pies szczeka w nocy.", "Posesión.", [
  "której",
  "która",
  "którą",
]);
mc("g-wszy", P3, "___ list, zadzwoniłem do firmy.", "Participio anterior.", [
  "Przeczytawszy",
  "Czytając",
  "Przeczytany",
]);
mc("g-grzecznosc", P3, "Byłbym wdzięczny, gdyby pani ___ fakturę.", "Petición cortés.", [
  "przysłała",
  "przyśle",
  "przysyłać",
]);
mc("g-dwoje", P3, "Mam ___ dzieci: syna i córkę.", "Numeral colectivo.", [
  "dwoje",
  "dwóch",
  "dwie",
]);
gap("g-gap-im", "Completa: im, tym.", "Proporción.", "___ więcej ćwiczę, ___ mniej się boję.", [
  ["Im"],
  ["tym"],
]);
gap(
  "g-gap-chodzi",
  "Completa: chodzi, tylko.",
  "Matizar.",
  "Nie ___ o to, że nie chcę, ___ nie mogę.",
  [["chodzi"], ["tylko"]],
);
gap(
  "g-gap-guess",
  "Completa las suposiciones: chyba, musiał.",
  "Suposición.",
  "___ się spóźni: ___ uciec mu pociąg.",
  [["Chyba"], ["musiał"]],
);
mc("g-register", P3, "¿Qué frase es propia de un escrito oficial?", "Registro.", [
  "Zwracam się z prośbą o obniżenie opłaty.",
  "Ej, obniżcie mi tę opłatę, co?",
  "No to chcę płacić mniej.",
]);
// PARTE 4 — ESCRITURA (2)
x.write(
  "pl-es-exam-b2-w1-letter",
  "review",
  `${P4}Tarea 1: como dueño de un bar en la ulica Główna, escribe al ayuntamiento pidiendo una rebaja de la tasa de terraza (90–130 palabras).`,
  "Lista de control (6 puntos): saludo formal, quién eres, situación y motivo, petición (zwracam się z prośbą / byłbym wdzięczny), adjunto o plazo, despedida formal.",
  "Szanowni Państwo, jestem właścicielem baru „Plac” przy ulicy Głównej 12. Zgodnie z Państwa pismem prace wodociągowe potrwają osiem tygodni. Od ich rozpoczęcia ogródek przed barem stoi prawie pusty z powodu kurzu i hałasu, a obroty wyraźnie spadły. W związku z tym zwracam się z prośbą o obniżenie opłaty za ogródek za ten okres. Byłbym wdzięczny za informację, czy oprócz formularza potrzebne są inne dokumenty. Wypełniony formularz przesyłam w załączniku. Czekam na odpowiedź. Z poważaniem, Andrzej Nowak",
  ["saludo formal", "quién eres", "situación", "petición", "adjunto o plazo", "despedida"],
  65,
  150,
  11,
);
x.write(
  "pl-es-exam-b2-w2-article",
  "review",
  `${P4}Tarea 2: escribe un artículo de opinión en respuesta al texto 1: ¿merece la pena defender el comercio pequeño? (120–200 palabras).`,
  "Lista de control (6 puntos): título y tesis, dos argumentos, ejemplo, otra postura (to prawda, że… ale), estructuras de B2 (choć, gdyby, im… tym…), conclusión.",
  "Kto zapyta nas, co słychać? Moim zdaniem małych sklepów warto bronić. Po pierwsze, ożywiają ulice: im więcej otwartych sklepów, tym przyjemniej i bezpieczniej w okolicy. Po drugie, sprzedawca zna swoich klientów. To moja farmaceutka pierwsza zauważyła, że dziadek źle się czuje. To prawda, że zakupy przez internet są wygodne i czasem tańsze, i nie chcę, żeby ktoś z nich rezygnował. Jednak gdybyśmy wszyscy kupowali tylko z kanapy, za kilka lat nie byłoby ani jednej piekarni. Choć każde pojedyncze zakupy wydają się nieważne, razem decydują o tym, jakie będzie nasze miasto. Nie chodzi o to, żebyśmy żyli jak dawniej, tylko żebyśmy wybierali z otwartymi oczami. Krótko mówiąc, ja nadal będę stać w kolejce, choćby po to, żeby ktoś zapytał mnie, co u mnie.",
  [
    "título y tesis",
    "dos argumentos",
    "ejemplo",
    "to prawda, że… ale",
    "estructuras de B2",
    "conclusión",
  ],
  100,
  220,
  11,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, PL));
