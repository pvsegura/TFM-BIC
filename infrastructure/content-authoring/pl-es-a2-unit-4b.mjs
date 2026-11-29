// Polish for Spanish speakers — A2 unit 4B (Kiedyś i teraz) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-4b.mjs
// Images are supplied by the owner (no paid API): the prompt below only goes to content/images/plan.json.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(4, "pl-es-a2-unit-4-then-now", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u4b-listen-tallest",
  "perceive",
  "Diálogo: ¿cuál era el edificio más alto cuando Halina llegó a Varsovia?",
  "Najwyższy był Pałac Kultury.",
  ["El Palacio de la Cultura.", "Un rascacielos de cristal.", "La catedral."],
);
b.mc(
  "pl-es-a2-u4b-listen-metro",
  "perceive",
  "Diálogo: ¿cuándo se abrió la primera línea de metro?",
  "Pierwsza linia powstała dopiero w 1995 roku.",
  ["En 1995.", "En 1968.", "En 2004."],
);
b.mc(
  "pl-es-a2-u4b-listen-transport",
  "perceive",
  "Diálogo: ¿cómo se movía Halina por la ciudad antes?",
  "Kiedyś wszędzie jeździłam tramwajem albo autobusem.",
  ["En tranvía o en autobús.", "En metro.", "En coche."],
);
b.tf(
  "pl-es-a2-u4b-listen-queues",
  "perceive",
  "Diálogo: en los años ochenta se hacían colas de horas para comprar carne.",
  "W latach osiemdziesiątych stało się godzinami w kolejkach po mięso.",
  true,
);
b.mc(
  "pl-es-a2-u4b-listen-sunday",
  "perceive",
  "Diálogo: ¿qué hace la gente ahora los domingos, según Halina?",
  "Teraz ludzie chodzą na spacery albo do rodziny.",
  ["Pasea o va a ver a la familia.", "Va a los centros comerciales.", "Trabaja."],
);
b.tf(
  "pl-es-a2-u4b-listen-street",
  "perceive",
  "Diálogo: Halina se ha mudado a otra calle.",
  "Nadal mieszkam na tej samej ulicy.",
  false,
);
b.mc(
  "pl-es-a2-u4b-listen-javier",
  "perceive",
  "Diálogo: ¿qué cambio cuenta Javier?",
  "Kiedyś paliłem, ale trzy lata temu przestałem.",
  ["Dejó de fumar hace tres años.", "Empezó a correr.", "Se mudó a Varsovia el año pasado."],
);
// CONECTAR
b.match(
  "pl-es-a2-u4b-match-city",
  "connect",
  "Une cada palabra con su traducción.",
  "Wieżowiec = rascacielos; kolejka = la cola.",
  [
    ["wieżowiec", "el rascacielos"],
    ["kolejka", "la cola"],
    ["bazar", "el mercadillo"],
    ["ścieżka rowerowa", "el carril bici"],
    ["zniknąć", "desaparecer"],
  ],
);
b.match(
  "pl-es-a2-u4b-match-time",
  "connect",
  "Une cada expresión con su traducción.",
  "Palabras para comparar antes y ahora.",
  [
    ["kiedyś", "antes"],
    ["obecnie", "hoy en día"],
    ["już nie", "ya no"],
    ["nadal", "todavía, sigue"],
  ],
);
b.mc(
  "pl-es-a2-u4b-mc-tesknic",
  "connect",
  "¿Cómo se dice «echo de menos a mi familia»?",
  "Tęsknić za + instrumental: za rodziną.",
  ["Tęsknię za rodziną.", "Tęsknię rodzinę.", "Tęsknię do rodziny."],
);
b.mc(
  "pl-es-a2-u4b-mc-kolejka",
  "connect",
  "¿Qué significa «stać w kolejce»?",
  "Stać w kolejce: esperar en una fila.",
  ["Hacer cola.", "Ir en tren.", "Esperar el autobús en la parada."],
);
b.ta(
  "pl-es-a2-u4b-ta-word-skyscraper",
  "connect",
  "Escribe en polaco: el rascacielos.",
  "Wieżowiec.",
  ["wieżowiec"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u4b-gap-then-now",
  "structure",
  "Completa: kiedyś + pasado imperfectivo, teraz + presente (habla una mujer).",
  "Kiedyś jeździłam / pracowałam; teraz jeżdżę / jestem.",
  "Kiedyś ___ (jeździć) tramwajem, teraz ___ (jeździć) metrem. Kiedyś ___ (pracować) w szkole, teraz ___ (być) na emeryturze.",
  [["jeździłam"], ["jeżdżę"], ["pracowałam"], ["jestem"]],
);
b.mc(
  "pl-es-a2-u4b-mc-kiedys",
  "structure",
  "¿Qué frase es correcta? (hombre)",
  "Kiedyś → pasado imperfectivo para la costumbre.",
  ["Kiedyś grałem w tenisa.", "Kiedyś gram w tenisa.", "Kiedyś zagrałem w tenisa codziennie."],
);
b.mc(
  "pl-es-a2-u4b-mc-juz-nie",
  "structure",
  "Has dejado de fumar. ¿Qué dices?",
  "Ya no = już nie.",
  ["Już nie palę.", "Jeszcze nie palę.", "Nadal nie paliłem."],
);
b.gap(
  "pl-es-a2-u4b-gap-nadal",
  "structure",
  "Completa con już nie o nadal.",
  "Już nie = ya no; nadal = todavía, sigo.",
  "Halina ___ ___ pracuje, ale ___ mieszka na tej samej ulicy.",
  [["już"], ["nie"], ["nadal", "wciąż", "ciągle"]],
);
b.gap(
  "pl-es-a2-u4b-gap-three",
  "structure",
  "Completa la historia del cambio (habla un hombre).",
  "Costumbre → imperfectivo; cambio → perfectivo; ahora → presente.",
  "Kiedyś ___ (palić) dużo. Trzy lata temu ___ (przestać) palić. Teraz codziennie ___ (biegać).",
  [["paliłem"], ["przestałem"], ["biegam"]],
);
b.mc(
  "pl-es-a2-u4b-mc-przestac",
  "structure",
  "«Dejé de fumar en 2020» (hombre). ¿Qué frase es correcta?",
  "Przestać (perfectivo, el cambio) + infinitivo imperfectivo: palić.",
  [
    "W 2020 roku przestałem palić.",
    "W 2020 roku przestawałem zapalić.",
    "W 2020 roku przestałem zapalić.",
  ],
);
b.gap(
  "pl-es-a2-u4b-gap-coraz",
  "structure",
  "Completa con el genitivo después de więcej / mniej.",
  "Więcej / mniej + genitivo: turystów, sklepów, czasu.",
  "Na ulicy jest coraz więcej ___ (turyści) i coraz mniej małych ___ (sklepy).",
  [["turystów"], ["sklepów"]],
);
b.mc(
  "pl-es-a2-u4b-mc-wiecej",
  "structure",
  "«Hoy hay más coches que antes.» ¿Qué eliges?",
  "Więcej + genitivo plural; niż kiedyś = que antes.",
  [
    "Dziś jest więcej samochodów niż kiedyś.",
    "Dziś jest więcej samochody niż kiedyś.",
    "Dziś są więcej samochodów jak kiedyś.",
  ],
);
b.order(
  "pl-es-a2-u4b-order-before",
  "structure",
  "Ordena: Antes no había metro.",
  "Kiedyś + nie było + metra (genitivo).",
  ["Kiedyś", "nie było", "metra."],
);
b.order(
  "pl-es-a2-u4b-order-still",
  "structure",
  "Ordena: Sigo viviendo en la misma calle.",
  "Nadal + mieszkam + na tej samej ulicy.",
  ["Nadal", "mieszkam", "na tej samej", "ulicy."],
);
// SONAR
b.mc(
  "pl-es-a2-u4b-sound-wiecej",
  "sound",
  "¿Cómo suena więcej?",
  "Ę delante de c suena como en: [wjencej].",
  ["[wjencej]", "[wiecej] sin nasal", "[wjẽcej] con vocal nasal pura"],
);
b.mc(
  "pl-es-a2-u4b-sound-kapac",
  "sound",
  "¿Cómo suena kąpać?",
  "Ą delante de p suena om: [kompać].",
  ["[kompać]", "[konpać]", "[kapać]"],
);
b.tf(
  "pl-es-a2-u4b-sound-maz",
  "sound",
  "En mąż (ą delante de ż) se mantiene la vocal nasal.",
  "Sí: delante de s, sz, z, ż, w, f la nasal se mantiene como vocal.",
  true,
);
// CULTURA
b.mc(
  "pl-es-a2-u4b-culture-1989",
  "culture",
  "Cultura: ¿en qué año terminó el sistema comunista en Polonia?",
  "En 1989 terminó el sistema comunista.",
  ["En 1989.", "En 1995.", "En 2004."],
);
b.tf(
  "pl-es-a2-u4b-culture-eu",
  "culture",
  "Cultura: Polonia entró en la Unión Europea en 2004.",
  "Sí, el 1 de mayo de 2004.",
  true,
);
b.mc(
  "pl-es-a2-u4b-reading-shelves",
  "culture",
  "Lectura: ¿qué había sobre todo en las estanterías en los años ochenta?",
  "Na półkach był głównie ocet i musztarda.",
  ["Vinagre y mostaza.", "Pan y leche.", "Fruta y verdura."],
);
b.mc(
  "pl-es-a2-u4b-reading-shop",
  "culture",
  "Lectura: ¿qué hay hoy donde estaba la tienda?",
  "W tym miejscu jest kawiarnia z wifi.",
  ["Una cafetería con wifi.", "Un supermercado.", "Un banco."],
);
b.tf(
  "pl-es-a2-u4b-reading-pays",
  "culture",
  "Lectura: Zbigniew paga con el teléfono.",
  "Ja też płacę telefonem, chociaż mam siedemdziesiąt lat!",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u4b-translate-before",
  "transform",
  "Escribe en polaco (habla una mujer): Antes vivía en Sevilla, ahora vivo en Varsovia.",
  "Kiedyś mieszkałam w Sewilli, teraz mieszkam w Warszawie.",
  [
    "Kiedyś mieszkałam w Sewilli, teraz mieszkam w Warszawie.",
    "Kiedyś mieszkałam w Sewilli, a teraz mieszkam w Warszawie.",
    "Dawniej mieszkałam w Sewilli, teraz mieszkam w Warszawie.",
  ],
);
b.ta(
  "pl-es-a2-u4b-translate-no-longer",
  "transform",
  "Escribe en polaco: Ya no trabajo.",
  "Już nie pracuję.",
  ["Już nie pracuję."],
);
b.ta(
  "pl-es-a2-u4b-translate-still",
  "transform",
  "Escribe en polaco: Sigo trabajando en la misma empresa.",
  "Nadal pracuję w tej samej firmie.",
  [
    "Nadal pracuję w tej samej firmie.",
    "Wciąż pracuję w tej samej firmie.",
    "Ciągle pracuję w tej samej firmie.",
  ],
);
b.ta(
  "pl-es-a2-u4b-translate-no-metro",
  "transform",
  "Escribe en polaco: Antes no había metro.",
  "Kiedyś nie było metra.",
  ["Kiedyś nie było metra.", "Dawniej nie było metra."],
);
b.ta(
  "pl-es-a2-u4b-translate-miss",
  "transform",
  "Escribe en polaco: Echo de menos a mi familia.",
  "Tęsknię za rodziną.",
  ["Tęsknię za rodziną.", "Tęsknię za moją rodziną."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u4b-write-city",
  "express",
  "Describe cómo ha cambiado tu ciudad o tu barrio: qué había antes, qué hay ahora, qué ha desaparecido y qué sigue igual.",
  "Comprueba: kiedyś był / była / było / były…, nie było…, teraz jest / są…, już nie…, nadal…, coraz więcej / mniej + genitivo.",
  "Kiedy byłam mała, moja dzielnica w Sewilli była bardzo spokojna. Kiedyś było tam dużo małych sklepów i targ. Teraz jest duże centrum handlowe i coraz więcej samochodów. Piekarni z mojego dzieciństwa już nie ma, ale park nadal jest piękny i dzieci wciąż się tam bawią. Dziś jest więcej ścieżek rowerowych niż kiedyś.",
  ["kiedyś + pasado", "teraz + presente", "już nie / nadal", "coraz więcej / mniej"],
  40,
  120,
  9,
);
b.write(
  "pl-es-a2-u4b-write-life",
  "express",
  "Escribe cómo ha cambiado tu vida en los últimos años: una costumbre de antes, el momento del cambio y cómo es ahora. Añade qué echas de menos.",
  "Kiedyś…, … lat temu przestałem / przestałam… / zacząłem / zaczęłam…, teraz…, tęsknię za…",
  "Kiedyś pracowałem w biurze w Madrycie i codziennie jeździłem samochodem godzinę. Trzy lata temu zacząłem pracować z domu i przeprowadziłem się do Krakowa. Teraz już nie jeżdżę samochodem i codziennie chodzę na spacer. Tęsknię za kolegami z pracy, ale jestem dużo spokojniejszy.",
  ["costumbre de antes", "cambio en perfectivo", "ahora", "tęsknić za"],
  35,
  110,
  8,
);
console.log("4B", b.save(), "unit 4 total", renumber(4, PL));

planImages([
  {
    asset: "a2-pl-u4-then-now.png",
    prompt:
      "An elderly Polish woman and a young man walking together along a street in central Warsaw, the Palace of Culture and Science and modern glass skyscrapers behind them, autumn morning, photorealistic colour photograph, natural light, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
