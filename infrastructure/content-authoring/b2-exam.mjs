// Spanish for Polish speakers — B2 final exam (own DELE-style model, not the official exam), unit 12B.
//   node infrastructure/content-authoring/b2-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const x = kit(12, "es-b2-unit-12-exam", 2000, B2);
const P1 = "Egzamin B2 · Część 1 (czytanie). ";
const P2 = "Egzamin B2 · Część 2 (słuchanie). ";
const P3 = "Egzamin B2 · Część 3 (gramatyka). ";
const P4 = "Egzamin B2 · Część 4 (pisanie). ";
const mc = (id, part, prompt, hint, options) =>
  x.mc(`es-exam-b2-${id}`, "review", part + prompt, hint, options);
const tf = (id, part, prompt, hint, value) =>
  x.tf(`es-exam-b2-${id}`, "review", part + prompt, hint, value);
const gap = (id, prompt, hint, text, answers) =>
  x.gap(`es-exam-b2-${id}`, "review", P3 + prompt, hint, text, answers);

// CZĘŚĆ 1 — CZYTANIE (12)
mc("r1-why", P1, "Tekst 1: dlaczego piekarz zamknął sklep?", "Zmęczenie.", [
  "Miał dość, że wszyscy chcieli chleb w pośpiechu.",
  "Zbankrutował.",
  "Przeszedł na emeryturę.",
]);
tf("r1-haste", P1, "Tekst 1: autor uważa, że pośpiech sam w sobie jest zły.", "No es que…", false);
mc("r1-queue", P1, "Tekst 1: czego autor dowiadywał się w kolejce?", "Sąsiedzi.", [
  "Co słychać u sąsiadów.",
  "Jakie są ceny w supermarkecie.",
  "Kiedy przyjeżdża autobus.",
]);
mc(
  "r1-thesis",
  P1,
  "Tekst 1: dlaczego według autora warto bronić małych sklepów?",
  "No por nostalgia.",
  ["Bo tam ludzie nadal patrzą sobie w oczy.", "Tylko z nostalgii.", "Bo są tańsze od internetu."],
);
mc("r2-job", P1, "Tekst 2: co robiła Lucía, zanim zajęła się pszczołami?", "Once años.", [
  "Pracowała jako inżynierka.",
  "Sprzedawała miód na targu.",
  "Studiowała medycynę.",
]);
mc("r2-mother", P1, "Tekst 2: o co poprosiła ją matka?", "Ahorros.", [
  "Żeby nie odchodziła z pracy, póki nie odłoży na rok.",
  "Żeby sprzedała ule.",
  "Żeby nie kupowała rękawic.",
]);
tf("r2-sudden", P1, "Tekst 2: decyzja o zmianie była nagła.", "Desde hacía tiempo.", false);
mc("r2-rich", P1, "Tekst 2: co Lucía mówi o pieniądzach?", "Rica.", [
  "Nie wzbogaciła się i nie ma takiego zamiaru.",
  "Zarabia dużo więcej niż wcześniej.",
  "Musiała wrócić do firmy.",
]);
mc("r3-works", P1, "Tekst 3: jakie prace się odbędą?", "Red de agua.", [
  "Wymiana sieci wodociągowej.",
  "Remont biblioteki.",
  "Budowa parkingu.",
]);
tf(
  "r3-notice",
  P1,
  "Tekst 3: o przerwach w dostawie wody poinformują co najmniej dwa dni wcześniej.",
  "48 horas.",
  true,
);
mc("r3-parking", P1, "Tekst 3: o co proszą mieszkańców?", "Agradeceríamos.", [
  "Żeby nie parkowali na calle Mayor podczas prac.",
  "Żeby nie otwierali sklepów.",
  "Żeby płacili opłatę z góry.",
]);
mc("r3-reduction", P1, "Tekst 3: kto może prosić o obniżkę opłaty za ogródek?", "Comerciantes.", [
  "Poszkodowani przedsiębiorcy, do 31 lipca.",
  "Wszyscy mieszkańcy, do 3 czerwca.",
  "Tylko właściciele mieszkań.",
]);
// CZĘŚĆ 2 — SŁUCHANIE (8)
mc("l1-problem", P2, "Nagranie 1: co nie działa?", "Caldera.", [
  "Piec (kocioł).",
  "Winda.",
  "Internet.",
]);
mc("l1-why", P2, "Nagranie 1: dlaczego Irene nie może zostać?", "Examen.", [
  "Ma egzamin.",
  "Idzie do lekarza.",
  "Wyjeżdża.",
]);
mc(
  "l1-deadline",
  P2,
  "Nagranie 1: do kiedy Carlos ma dać znać, jeśli nie może?",
  "Antes del miércoles.",
  ["Przed środą.", "Do czwartku o dziesiątej.", "Do piątku."],
);
mc("l2-when", P2, "Nagranie 2: kiedy biblioteka może zostać otwarta?", "Otoño.", [
  "Jesienią.",
  "W czerwcu.",
  "Za dwa lata.",
]);
tf(
  "l2-certain",
  P2,
  "Nagranie 2: przyczyna opóźnienia jest podana jako potwierdzony fakt.",
  "Al parecer.",
  false,
);
mc("l3-before", P2, "Nagranie 3: gdzie Tomek pracował wcześniej?", "Antes.", [
  "W sklepie.",
  "W bibliotece.",
  "W firmie programistycznej.",
]);
mc("l3-change", P2, "Nagranie 3: dlaczego chce zmienić firmę?", "Personas.", [
  "Chce więcej kontaktu z użytkownikami.",
  "Źle mu w obecnej firmie.",
  "Chce zarabiać więcej.",
]);
mc("l3-send", P2, "Nagranie 3: co ma przesłać przed piątkiem?", "Ejemplo.", [
  "Przykład swojej pracy.",
  "Świadectwo ze szkoły.",
  "Umowę.",
]);
// CZĘŚĆ 3 — GRAMATYKA I SŁOWNICTWO (16)
mc("g-si", P3, "Si ___ más tiempo, aprendería a tocar el piano.", "Hipoteza o teraźniejszości.", [
  "tuviera",
  "tengo",
  "tendría",
]);
mc("g-si-past", P3, "Si ___ antes, habríamos cogido el tren.", "Hipoteza o przeszłości.", [
  "hubiéramos salido",
  "habríamos salido",
  "salimos",
]);
mc("g-ojala", P3, "Ojalá mi abuela ___ verlo. (Ya no vive.)", "Niemożliwe życzenie.", [
  "pudiera",
  "puede",
  "podrá",
]);
mc("g-pidio", P3, "La profesora nos pidió que ___ puntuales.", "Następstwo czasów.", [
  "fuéramos",
  "somos",
  "seremos",
]);
mc("g-como-si", P3, "Habla como si lo ___ todo.", "Como si.", ["supiera", "sabe", "sabrá"]);
mc("g-llevar", P3, "„Od dwóch godzin na ciebie czekam.” Co wybierasz?", "Llevar + gerundio.", [
  "Llevo dos horas esperándote.",
  "Llevo dos horas a esperarte.",
  "Estoy dos horas para esperarte.",
]);
mc("g-mucho", P3, "Por mucho que ___, no te voy a creer.", "Subjuntivo.", [
  "insistas",
  "insistes",
  "insistirás",
]);
mc("g-quedarse", P3, "Al oír la noticia, ___ sin palabras.", "Nagła reakcja.", [
  "se quedó",
  "se hizo",
  "se convirtió",
]);
mc("g-listo", P3, "„Jesteś gotowy?” Co wybierasz?", "Ser czy estar.", [
  "¿Estás listo?",
  "¿Eres listo?",
  "¿Tienes listo?",
]);
mc("g-cuyo", P3, "Es la vecina ___ perro ladra por la noche.", "Posesión.", [
  "cuyo",
  "que su",
  "cuya",
]);
mc("g-segun", P3, "„Podobno ceny wzrosną.” Co wybierasz?", "Dystans do informacji.", [
  "Al parecer, los precios subirán.",
  "Seguro que los precios subirán.",
  "Los precios subirán, lo prometo.",
]);
mc("g-cortes", P3, "Le agradecería que me ___ la factura.", "Uprzejma prośba.", [
  "enviara",
  "envía",
  "enviará",
]);
gap(
  "g-gap-guess",
  "Uzupełnij przypuszczenia: habrá (perder) i serían (ser).",
  "Przypuszczenie.",
  "No ha llegado: ___ ___ el tren. Cuando salí, ___ las ocho.",
  [["habrá"], ["perdido"], ["serían"]],
);
gap(
  "g-gap-nuance",
  "Uzupełnij: es, cuanto, menos.",
  "Niuanse.",
  "No ___ que no quiera. ___ más lo pienso, ___ lo entiendo.",
  [["es"], ["Cuanto"], ["menos"]],
);
gap(
  "g-gap-se",
  "Uzupełnij pasywę zwrotną: vender, buscar.",
  "Liczba czasownika.",
  "En este mercado se ___ frutas. Se ___ camarero.",
  [["venden"], ["busca"]],
);
mc("g-register", P3, "Które zdanie pasuje do pisma urzędowego?", "Rejestr.", [
  "Por la presente solicito una reducción de la tasa.",
  "Oye, ¿me bajáis la tasa, porfa?",
  "Pues nada, que quiero pagar menos.",
]);
// CZĘŚĆ 4 — PISANIE (2)
x.write(
  "es-exam-b2-w1-letter",
  "review",
  `${P4}Zadanie 1: jako właściciel baru przy calle Mayor napisz pismo do ratusza o obniżkę opłaty za ogródek (100–130 słów).`,
  "Lista kontrolna (6 pkt): formalne powitanie, kim jesteś, sytuacja i powód, prośba (solicito / le agradecería que), załącznik lub termin, formalne pożegnanie.",
  "Estimados señores: me dirijo a ustedes como propietario del bar La Plaza, situado en el número 12 de la calle Mayor. Según su carta del mes pasado, las obras de la red de agua durarán ocho semanas. Desde que empezaron, la terraza permanece casi vacía a causa del polvo y del ruido, y los ingresos han bajado considerablemente. Por ello, solicito una reducción de la tasa de terraza correspondiente a este periodo. Les agradecería que me indicaran si necesitan algún documento además del formulario, que adjunto a este escrito. Quedo a la espera de su respuesta. Atentamente, Andrzej Nowak.",
  ["formalne powitanie", "kim jesteś", "sytuacja", "prośba", "załącznik / termin", "pożegnanie"],
  90,
  150,
  11,
);
x.write(
  "es-exam-b2-w2-article",
  "review",
  `${P4}Zadanie 2: napisz artykuł opinii w odpowiedzi na tekst 1: czy warto bronić małych sklepów? (150–200 słów).`,
  "Lista kontrolna (6 pkt): tytuł i teza, dwa argumenty, przykład, druga strona (es cierto que… pero), struktury B2 (aunque, si + subjuntivo, cuanto más), wniosek.",
  "¿Quién nos preguntará cómo estamos? A mi juicio, los pequeños comercios merecen ser defendidos. En primer lugar, dan vida a las calles: cuantas más tiendas abiertas hay, más seguro y agradable resulta un barrio. Además, el comerciante conoce a sus clientes. Mi farmacéutica, por ejemplo, fue la primera en notar que mi abuelo no se encontraba bien. Es cierto que comprar por internet es cómodo y a veces más barato, y no pretendo que nadie renuncie a ello. Sin embargo, si todos compráramos solo desde el sofá, dentro de unos años no quedaría ni una panadería abierta. Aunque cada compra parezca insignificante, entre todas deciden cómo será nuestra ciudad. No es que debamos vivir como antes; es que conviene elegir con los ojos abiertos. En definitiva, yo seguiré haciendo cola, aunque solo sea para que alguien me pregunte cómo estoy.",
  ["tytuł i teza", "dwa argumenty", "przykład", "es cierto que… pero", "struktury B2", "wniosek"],
  130,
  220,
  11,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, B2));
