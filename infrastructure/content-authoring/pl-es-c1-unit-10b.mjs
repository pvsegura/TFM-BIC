// Polish for Spanish speakers — C1 unit 10B (Sądząc po odpowiedzi…: fixed participle connectors — biorąc pod
// uwagę, sądząc po, nie licząc, pomijając, nie mówiąc już o, począwszy od, zważywszy, w zależności od) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-10b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u10-plums-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(10, "pl-es-c1-unit-10-translator", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u10b-listen-ill",
  "perceive",
  "Diálogo: ¿qué tenía Lucía en realidad?",
  "Miała gorączkę.",
  ["Un resfriado", "Un dolor de estómago", "Una alergia a las ciruelas"],
);
b.mc(
  "pl-es-c1-u10b-listen-gift",
  "perceive",
  "Diálogo: ¿qué le ha enviado la señora Nowicka?",
  "Kurierem.",
  ["Un kilo de ciruelas pasas", "Un libro de gramática", "Un jarabe"],
);
b.mc(
  "pl-es-c1-u10b-listen-error",
  "perceive",
  "Diálogo: ¿qué palabra tradujo mal el programa?",
  "Dolencia equivocada.",
  ["constipada", "fiebre", "comida"],
);
b.mc(
  "pl-es-c1-u10b-listen-hug",
  "perceive",
  "Diálogo: ¿de quién es la frase del estómago?",
  "Bez tłumacza.",
  ["De Lucía, que escribía con fiebre", "Del programa", "De Tomek"],
);
b.tf(
  "pl-es-c1-u10b-listen-believed",
  "perceive",
  "Diálogo: la señora Nowicka se creyó el mensaje de principio a fin.",
  "Od razu się domyśliła.",
  false,
);
b.mc(
  "pl-es-c1-u10b-listen-why",
  "perceive",
  "Diálogo: entonces, ¿por qué mandó el regalo?",
  "Nie mogąc się powstrzymać.",
  ["Para gastar una broma", "Porque le sobraban", "Por error del mensajero"],
);
// CONECTAR
b.match(
  "pl-es-c1-u10b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["przeziębienie", "resfriado"],
    ["zaparcie", "estreñimiento"],
    ["przecinek", "coma"],
    ["okoliczności", "circunstancias"],
  ],
);
b.mc(
  "pl-es-c1-u10b-tlumacz",
  "connect",
  "Szukam dobrego tłumacza. ¿Qué puede buscar?",
  "Dos sentidos.",
  [
    "Una persona que traduce o un programa",
    "Solo un diccionario de papel",
    "Un profesor de gimnasia",
  ],
);
b.mc(
  "pl-es-c1-u10b-domyslic",
  "connect",
  "«¿Cómo has adivinado la verdad?» ¿Qué eliges?",
  "Con genitivo.",
  ["Jak domyśliłaś się prawdy?", "Jak domyśliłaś się prawdę?", "Jak pomyślałaś się prawdy?"],
);
b.tf(
  "pl-es-c1-u10b-constipado",
  "connect",
  "El inglés constipated significa «resfriado».",
  "Falso amigo.",
  false,
);
// ESTRUCTURAR
b.mc("pl-es-c1-u10b-uwage", "structure", "¿Qué frase es correcta?", "Expresión fija.", [
  "Biorąc pod uwagę cenę, to dobry wybór.",
  "Biorąc w uwagę cenę, to dobry wybór.",
  "Biorąc pod uwagą cenę, to dobry wybór.",
]);
b.mc(
  "pl-es-c1-u10b-sadzac",
  "structure",
  "«A juzgar por el acento, es de Galicia.» ¿Qué eliges?",
  "Po + locativo.",
  [
    "Sądząc po akcencie, jest z Galicji.",
    "Sądząc po akcent, jest z Galicji.",
    "Sądząc od akcentu, jest z Galicji.",
  ],
);
b.mc(
  "pl-es-c1-u10b-exception",
  "structure",
  "Biorąc pod uwagę pogodę, koncert odwołano. ¿Es correcta?",
  "Conector fijo.",
  ["Sí, porque funciona como conector.", "No, porque el sujeto cambia.", "No, porque falta kiedy."],
);
b.mc("pl-es-c1-u10b-liczac", "structure", "Było nas dwanaście osób, nie licząc ___.", "Genitivo.", [
  "kota",
  "kot",
  "kotem",
]);
b.mc(
  "pl-es-c1-u10b-bridge",
  "structure",
  "W zależności od ___, czy będzie padać, pójdziemy pieszo albo autobusem.",
  "El puente.",
  ["tego", "to", "tym"],
);
b.mc(
  "pl-es-c1-u10b-mowiac",
  "structure",
  "Nie mam czasu na sen, nie mówiąc już o ___.",
  "O + locativo.",
  ["wakacjach", "wakacje", "wakacji"],
);
b.mc(
  "pl-es-c1-u10b-zwazywszy",
  "structure",
  "Zważywszy, że ma osiem lat, gra znakomicie. ¿Qué significa zważywszy?",
  "Conector culto.",
  ["considerando", "pesando en una balanza", "aunque"],
);
b.match(
  "pl-es-c1-u10b-match-meaning",
  "structure",
  "Une cada expresión con su equivalente.",
  "En bloque.",
  [
    ["sądząc po", "a juzgar por"],
    ["nie licząc", "sin contar"],
    ["pomijając", "dejando aparte"],
    ["począwszy od", "a partir de"],
  ],
);
b.gap(
  "pl-es-c1-u10b-gap-case",
  "structure",
  "Completa en el caso correcto: koszty, mina, poniedziałek.",
  "Acusativo, locativo, genitivo.",
  "Biorąc pod uwagę ___, zostaniemy w domu. Sądząc po jego ___, egzamin był trudny. Sklep będzie zamknięty, począwszy od ___.",
  [["koszty"], ["minie"], ["poniedziałku"]],
);
b.gap(
  "pl-es-c1-u10b-gap-bridge",
  "structure",
  "Completa con tego, tym, to.",
  "El pronombre se declina.",
  "Sądząc po ___, co mówi, jest zadowolony. Pomijając ___, że jest drogo, hotel jest świetny. Wszystko zmieni się w zależności od ___, kto wygra.",
  [["tym"], ["to"], ["tego"]],
);
b.tf(
  "pl-es-c1-u10b-free",
  "structure",
  "Czekając na autobus, zaczął padać śnieg es correcta, igual que Biorąc pod uwagę pogodę, mecz odwołano.",
  "Solo una es expresión fija.",
  false,
);
b.order(
  "pl-es-c1-u10b-order-gift",
  "structure",
  "Ordena: Teniendo en cuenta las circunstancias, es un regalo muy amable.",
  "Conector + pausa + frase.",
  ["Biorąc pod uwagę", "okoliczności,", "to bardzo", "miły prezent."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u10b-to-sadzac",
  "transform",
  "Reformula con sądząc po: Ma zmęczony głos, więc źle spał. (empieza por Sądząc)",
  "Głos → locativo.",
  [
    "Sądząc po głosie, źle spał.",
    "Sądząc po jego głosie, źle spał.",
    "Sądząc po zmęczonym głosie, źle spał.",
  ],
);
b.ta(
  "pl-es-c1-u10b-to-liczac",
  "transform",
  "Reformula con nie licząc: Przyszli wszyscy oprócz Marka.",
  "Genitivo.",
  ["Przyszli wszyscy, nie licząc Marka.", "Nie licząc Marka, przyszli wszyscy."],
);
b.ta(
  "pl-es-c1-u10b-to-zwazywszy",
  "transform",
  "Une con zważywszy, że (empieza por ella): Jest późno. Lepiej zostań.",
  "Dos comas.",
  ["Zważywszy, że jest późno, lepiej zostań."],
);
b.ta(
  "pl-es-c1-u10b-fix-bridge",
  "transform",
  "Corrige el error: W zależności od co powie lekarz, wrócę jutro albo w piątek.",
  "Falta el puente.",
  ["W zależności od tego, co powie lekarz, wrócę jutro albo w piątek."],
);
b.ta(
  "pl-es-c1-u10b-translate-price",
  "transform",
  "Di en polaco: dejando aparte el precio",
  "Acusativo femenino.",
  ["pomijając cenę"],
);
b.ta(
  "pl-es-c1-u10b-translate-cold",
  "transform",
  "Di en polaco (mujer, con być): Estoy resfriada.",
  "Adjetivo.",
  ["Jestem przeziębiona."],
);
// SONAR
b.mc("pl-es-c1-u10b-sound-biorac", "sound", "¿Cómo suena la ą de biorąc?", "Ante c.", [
  "Como «on»",
  "Como «a»",
  "Como «om»",
]);
b.mc(
  "pl-es-c1-u10b-sound-pause",
  "sound",
  "¿Dónde va la pausa en Sądząc po minie, jest zły?",
  "Donde la coma.",
  ["Tras minie", "Tras sądząc", "Tras jest"],
);
b.tf(
  "pl-es-c1-u10b-sound-zwazywszy",
  "sound",
  "Las dos w de zważywszy suenan igual.",
  "Una es sonora y la otra, sorda.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c1-u10b-culture-umbrella",
  "culture",
  "Blog: ¿qué quiere decir Lucía con el paraguas?",
  "Nie należy na nim siadać.",
  [
    "Que el traductor es útil si se usa bien.",
    "Que el traductor solo sirve cuando llueve.",
    "Que el traductor es demasiado caro.",
  ],
);
b.mc(
  "pl-es-c1-u10b-culture-trick",
  "culture",
  "¿Qué truco propone la lección para revisar una traducción?",
  "Ida y vuelta.",
  [
    "Traducir el resultado de nuevo al español.",
    "Traducir palabra por palabra.",
    "Quitar todas las comas.",
  ],
);
b.tf(
  "pl-es-c1-u10b-culture-plums",
  "culture",
  "Las ciruelas pasas se usan en la bebida de frutas secas de Nochebuena.",
  "Kompot z suszu.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u10b-write-opinion",
  "express",
  "¿Deberían los estudiantes usar traductores automáticos para los deberes? Da tu opinión en polaco con biorąc pod uwagę, sądząc po, nie licząc o pomijając, y w zależności od tego.",
  "Comprueba: casos tras cada expresión, el puente to, una opinión clara, un consejo final.",
  "Moim zdaniem tłumacz może pomagać, ale nie powinien pisać za ucznia. Biorąc pod uwagę, jak łatwo go używać, zakaz nie ma sensu. Sądząc po moich kolegach, najwięcej uczy się ten, kto najpierw pisze sam, a dopiero potem sprawdza. Pomijając zabawne błędy, program dobrze poprawia przecinki. W zależności od tego, jaki jest cel, korzystajmy z niego albo zostawmy go w spokoju. Na egzaminie i tak będziemy sami.",
  ["conectores", "casos", "argumento"],
  45,
  120,
  9,
);
b.write(
  "pl-es-c1-u10b-write-apology",
  "express",
  "Un traductor automático ha estropeado tu mensaje a un vecino polaco. Escríbele en polaco: explica el malentendido, discúlpate y propón algo.",
  "Comprueba: Pan / Pani, qué querías decir y qué salió, una expresión con participio, final amable.",
  "Dzień dobry, Panie Zbyszku! Bardzo przepraszam za wczorajszą wiadomość. Chciałem napisać, że Pański pies jest uroczy, a tłumacz napisał, że jest smaczny. Sądząc po zamkniętych drzwiach, trochę się Pan przestraszył. Nie jem psów, a biorąc pod uwagę, że jestem wegetarianinem, nie jem nawet kurczaków. Czy mogę zaprosić Pana i Burka na kawę i kość? Tym razem piszę sam, bez pomocy. Pozdrawiam, Javier",
  ["explicación", "cortesía", "casos"],
  45,
  120,
  9,
);
planImages([
  {
    asset: "c1-u10-plums-pl.webp",
    prompt:
      "Living room of a Warsaw flat in December: a young dark-haired Spanish woman wrapped in a blanket with a red nose and a handkerchief stares in horror at an opened parcel full of dried plums on the table, a woman in her forties reads a message on a phone (screen not readable) covering her mouth with laughter, a man in his thirties calmly eats a dried plum, a cup of tea with lemon, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 10B", b.save(), "unit 10 total", renumber(10, PL));
