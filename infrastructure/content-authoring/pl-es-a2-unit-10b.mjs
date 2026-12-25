// Polish for Spanish speakers — A2 unit 10B (Zakupy na imieniny: numbers with nouns, zostało) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-10b.mjs
// Images are supplied by the owner (no paid API): a2-pl-u10-market.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(10, "pl-es-a2-unit-10-market", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u10b-listen-occasion",
  "perceive",
  "Diálogo: ¿qué celebran el sábado?",
  "W sobotę są imieniny Kasi.",
  ["El santo de Kasia.", "El cumpleaños de Tomek.", "La Navidad."],
);
b.mc(
  "pl-es-a2-u10b-listen-fridge",
  "perceive",
  "Diálogo: ¿de qué no queda nada en la nevera?",
  "Sera nie ma wcale.",
  ["Queso.", "Leche.", "Huevos."],
);
b.tf(
  "pl-es-a2-u10b-listen-beer",
  "perceive",
  "Diálogo: queda una cerveza en la nevera.",
  "Nie zostało ani jednego.",
  false,
);
b.mc(
  "pl-es-a2-u10b-listen-guests",
  "perceive",
  "Diálogo: ¿cuántas personas vienen a la fiesta?",
  "Dwanaście.",
  ["Doce.", "Cinco.", "Veinte."],
);
b.mc(
  "pl-es-a2-u10b-listen-ham",
  "perceive",
  "Diálogo: ¿cuánto jamón pide Javier?",
  "Poproszę dwadzieścia deko szynki.",
  ["200 gramos.", "20 gramos.", "2 kilos."],
);
b.mc(
  "pl-es-a2-u10b-listen-jars",
  "perceive",
  "Diálogo: ¿cuántos tarros de pepinillos compra Javier al final?",
  "Jeden słoik… albo nie, dwa słoiki.",
  ["Dos.", "Uno.", "Cinco."],
);
b.tf(
  "pl-es-a2-u10b-listen-bag",
  "perceive",
  "Diálogo: Tomek y Javier compran una bolsa de plástico.",
  "Nie, dziękujemy, mamy swoją torbę.",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u10b-match-containers",
  "connect",
  "Relaciona cada envase con su producto.",
  "Bochenek chleba, kostka masła…",
  [
    ["bochenek", "chleba"],
    ["kostka", "masła"],
    ["słoik", "ogórków"],
    ["zgrzewka", "wody"],
    ["tabliczka", "czekolady"],
  ],
);
b.match(
  "pl-es-a2-u10b-match-stall",
  "connect",
  "Relaciona las frases del puesto con su traducción.",
  "Kto ostatni? = ¿Quién es el último?",
  [
    ["Kto ostatni?", "¿Quién es el último?"],
    ["Ile podać?", "¿Cuánto le pongo?"],
    ["Coś jeszcze?", "¿Algo más?"],
    ["To wszystko.", "Eso es todo."],
    ["w plasterkach", "en lonchas"],
  ],
);
b.mc(
  "pl-es-a2-u10b-mc-deko",
  "connect",
  "¿Cuántos gramos son trzydzieści deko?",
  "Deko = 10 gramos.",
  ["300 gramos.", "30 gramos.", "3 kilos."],
);
b.mc(
  "pl-es-a2-u10b-mc-reklamowka",
  "connect",
  "¿Por qué la bolsa de plástico se llama reklamówka?",
  "Viene de reklama: llevaba el anuncio de la tienda.",
  ["Porque llevaba publicidad impresa.", "Porque se puede devolver.", "Porque es gratis."],
);
b.ta(
  "pl-es-a2-u10b-ta-jar",
  "connect",
  "Escribe en polaco: un tarro de pepinillos.",
  "Słoik ogórków.",
  ["słoik ogórków", "słoik ogórków kiszonych"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u10b-gap-numbers",
  "structure",
  "Completa con la forma correcta de butelka.",
  "1 → butelka; 2–4 → butelki; 5+ → butelek.",
  "Jedna ___ wody, dwie ___ wina i pięć ___ piwa.",
  [["butelka"], ["butelki"], ["butelek"]],
);
b.match(
  "pl-es-a2-u10b-match-five",
  "structure",
  "Relaciona cada palabra con su forma tras pięć.",
  "Con 5 o más: genitivo plural.",
  [
    ["jajko", "jajek"],
    ["słoik", "słoików"],
    ["bułka", "bułek"],
    ["opakowanie", "opakowań"],
    ["bochenek", "bochenków"],
  ],
);
b.mc(
  "pl-es-a2-u10b-mc-dwie",
  "structure",
  "«Dos paquetes» (paczka). ¿Qué eliges?",
  "Paczka es femenino → dwie; con 2–4, nominativo plural.",
  ["dwie paczki", "dwa paczki", "dwie paczek"],
);
b.mc(
  "pl-es-a2-u10b-mc-twelve",
  "structure",
  "«Doce huevos.» ¿Qué eliges?",
  "12, 13 y 14 van con genitivo plural.",
  ["dwanaście jajek", "dwanaście jajka", "dwanaście jajko"],
);
b.gap(
  "pl-es-a2-u10b-gap-zostalo",
  "structure",
  "Completa con zostało o zostały.",
  "2–4 → zostały; 5+, trochę, incontables → zostało.",
  "W lodówce ___ trochę mleka, ___ dwa jajka i ___ pięć jogurtów.",
  [["zostało"], ["zostały"], ["zostało"]],
);
b.mc(
  "pl-es-a2-u10b-mc-jest",
  "structure",
  "«Hay cinco bollos.» ¿Qué eliges?",
  "Con 5 o más: verbo en singular neutro.",
  ["Jest pięć bułek.", "Są pięć bułek.", "Są pięć bułki."],
);
b.mc(
  "pl-es-a2-u10b-mc-none",
  "structure",
  "«No queda ni un huevo.» ¿Qué eliges?",
  "Negación → genitivo: ani jednego jajka.",
  [
    "Nie zostało ani jednego jajka.",
    "Nie zostało ani jedno jajko.",
    "Nie zostały żadne jajka nie.",
  ],
);
b.gap(
  "pl-es-a2-u10b-gap-quantity",
  "structure",
  "Completa con el genitivo.",
  "Trochę, kilka, dużo + genitivo: ser → sera, bułki → bułek, chleb → chleba.",
  "Kup trochę ___ (ser), kilka ___ (bułki) i dużo ___ (chleb).",
  [["sera"], ["bułek"], ["chleba"]],
);
b.mc(
  "pl-es-a2-u10b-mc-ile",
  "structure",
  "«¿Cuántos huevos compramos?» ¿Qué eliges?",
  "Ile + genitivo plural.",
  ["Ile jajek kupimy?", "Ile jajka kupimy?", "Ile jajkami kupimy?"],
);
b.order(
  "pl-es-a2-u10b-order-ham",
  "structure",
  "Ordena: Póngame doscientos gramos de jamón, por favor.",
  "Poproszę + dwadzieścia deko + szynki.",
  ["Poproszę", "dwadzieścia deko", "szynki."],
);
b.order(
  "pl-es-a2-u10b-order-jars",
  "structure",
  "Ordena: Compra unos cuantos tarros de pepinillos.",
  "Kup + kilka + genitivo plural: słoików ogórków.",
  ["Kup", "kilka", "słoików", "ogórków."],
);
// SONAR
b.mc(
  "pl-es-a2-u10b-sound-bulek",
  "sound",
  "¿Cuál es el genitivo plural de bułka?",
  "Aparece una e entre ł y k.",
  ["bułek", "bułk", "bułków"],
);
b.tf(
  "pl-es-a2-u10b-sound-bochenek",
  "sound",
  "En bochenka (genitivo singular) desaparece la e de bochenek.",
  "Sí: la e móvil cae al añadir una terminación.",
  true,
);
b.mc(
  "pl-es-a2-u10b-sound-clue",
  "sound",
  "Oyes «kilka paczek». ¿Qué te dice la e de paczek?",
  "Es la pista de un genitivo plural.",
  ["Que es genitivo plural.", "Que es femenino singular.", "Que es un verbo."],
);
// CULTURA
b.tf(
  "pl-es-a2-u10b-culture-sunday",
  "culture",
  "Cultura: en Polonia los supermercados abren casi todos los domingos.",
  "No: desde 2018 están cerrados la mayoría de los domingos.",
  false,
);
b.mc(
  "pl-es-a2-u10b-culture-katarzyna",
  "culture",
  "Cultura: ¿cuándo es el santo de Katarzyna?",
  "Santa Katarzyna: finales de noviembre.",
  ["El 25 de noviembre.", "El 1 de enero.", "El 24 de junio."],
);
b.mc(
  "pl-es-a2-u10b-culture-hala",
  "culture",
  "Cultura: ¿qué es Hala Mirowska?",
  "Un mercado cubierto de ladrillo en Varsovia.",
  ["Un mercado cubierto de Varsovia.", "Un supermercado alemán.", "Una estación de tren."],
);
b.mc(
  "pl-es-a2-u10b-reading-saturday",
  "culture",
  "Lectura: ¿por qué hay colas largas los sábados?",
  "Dlatego w sobotę w supermarketach są długie kolejki.",
  [
    "Porque el domingo las tiendas cierran.",
    "Porque el sábado hay ofertas.",
    "Porque es día de mercado.",
  ],
);
b.tf(
  "pl-es-a2-u10b-reading-zabka",
  "culture",
  "Lectura: el domingo se puede comprar en una gasolinera o en una tienda pequeña.",
  "W niedzielę można zrobić zakupy na stacji benzynowej albo w małym sklepie osiedlowym.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u10b-translate-left",
  "transform",
  "Escribe en polaco: Queda un poco de leche.",
  "Zostało trochę mleka.",
  ["Zostało trochę mleka.", "Jest trochę mleka."],
);
b.ta(
  "pl-es-a2-u10b-translate-bottles",
  "transform",
  "Escribe en polaco: Compra tres botellas de vino.",
  "Kup trzy butelki wina.",
  ["Kup trzy butelki wina."],
);
b.ta(
  "pl-es-a2-u10b-translate-rolls",
  "transform",
  "Escribe en polaco: Compra seis bollos (bułka).",
  "Kup sześć bułek.",
  ["Kup sześć bułek.", "Kup sześć bułek, proszę."],
);
b.ta(
  "pl-es-a2-u10b-translate-cheese",
  "transform",
  "Escribe en polaco: No hay queso.",
  "Negación → genitivo: ser → sera.",
  ["Nie ma sera.", "Sera nie ma."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u10b-write-list",
  "express",
  "Escribe un mensaje a tu compañero de piso: qué queda en la nevera, qué falta y qué tiene que comprar para la fiesta (con números y envases).",
  "Zostało trochę…, zostały dwa…, nie ma…; kup dwie butelki…, pięć bułek…, kilka…",
  "Cześć! W lodówce zostało trochę sera i zostały trzy jajka, ale nie ma mleka i nie zostało ani jednego piwa. Kup, proszę, dwie butelki wina, zgrzewkę piwa, dziesięć bułek i kilka opakowań paluszków. Ja kupię szynkę na targu. Dzięki!",
  ["zostało / zostały", "números 2–4 y 5+", "envases"],
  30,
  100,
  8,
);
console.log("10B", b.save(), "unit 10 total", renumber(10, PL));

planImages([
  {
    asset: "a2-pl-u10-market.webp",
    prompt:
      "Two young men buying at a cold cuts and cheese counter in a Polish covered market hall with a brick interior, the saleswoman in an apron slicing yellow cheese, jars of pickled cucumbers and sausages on the counter, morning atmosphere, photorealistic colour photograph, natural light, no text, no letters, no numbers, no price tags, no signs, no logos",
  },
]);
