// Spanish for Polish speakers — A2 unit 10B (En el mercado: quedar, algún/ningún, envases) exercises.
//   node infrastructure/content-authoring/a2-unit-10b.mjs
// Images are supplied by the owner (no paid API): a2-u10-market.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const b = kit(10, "es-a2-unit-10-market", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u10b-listen-guests",
  "perceive",
  "Dialog: ile osób przyjdzie na urodziny Marty?",
  "Esta noche vienen ocho personas al cumpleaños de Marta.",
  ["Osiem.", "Cztery.", "Dwanaście."],
);
b.mc(
  "es-a2-u10b-listen-fridge",
  "perceive",
  "Dialog: czego wcale nie ma w lodówce?",
  "No queda nada de queso.",
  ["Sera.", "Mleka.", "Jajek."],
);
b.tf(
  "es-a2-u10b-listen-beer",
  "perceive",
  "Dialog: w domu zostało jeszcze trochę piwa.",
  "No, no queda ninguna.",
  false,
);
b.mc(
  "es-a2-u10b-listen-ham",
  "perceive",
  "Dialog: ile szynki zamawia Ola?",
  "Póngame cuarto y mitad de jamón serrano.",
  ["Cuarto y mitad (375 g).", "Kilo.", "Sto gramów."],
);
b.mc(
  "es-a2-u10b-listen-cheese",
  "perceive",
  "Dialog: ile waży ser, który dostają?",
  "Este pesa seiscientos gramos.",
  ["Sześćset gramów.", "Dokładnie pół kilo.", "Dwieście gramów."],
);
b.mc(
  "es-a2-u10b-listen-olives",
  "perceive",
  "Dialog: dlaczego nie kupują oliwek przy tym stoisku?",
  "Hoy no me queda ninguna. Mirad en el puesto de enfrente.",
  ["Bo sprzedawcy się skończyły.", "Bo są za drogie.", "Bo Piotr ich nie lubi."],
);
b.tf(
  "es-a2-u10b-listen-bag",
  "perceive",
  "Dialog: Ola i Piotr biorą torbę od sprzedawcy.",
  "No, gracias, traemos la nuestra.",
  false,
);
// CONECTAR
b.match(
  "es-a2-u10b-match-containers",
  "connect",
  "Połącz opakowanie z produktem.",
  "Una lata de atún, un cartón de huevos…",
  [
    ["una lata de", "atún"],
    ["un cartón de", "huevos"],
    ["una barra de", "pan"],
    ["una tableta de", "chocolate"],
    ["un brick de", "leche"],
  ],
);
b.match(
  "es-a2-u10b-match-stall",
  "connect",
  "Połącz wyrażenia ze stoiska z tłumaczeniem.",
  "¿Os vale? = Może być?",
  [
    ["¿Os vale?", "Może być?"],
    ["¿Algo más?", "Coś jeszcze?"],
    ["en lonchas finas", "w cienkie plasterki"],
    ["el puesto", "stoisko"],
    ["algo para picar", "coś do przekąszenia"],
  ],
);
b.mc(
  "es-a2-u10b-mc-cuarto-mitad",
  "connect",
  "Ile to jest cuarto y mitad?",
  "Ćwierć kilo (250 g) i połowa ćwiartki (125 g).",
  ["375 gramów.", "250 gramów.", "750 gramów."],
);
b.mc("es-a2-u10b-mc-bote", "connect", "Mermelada zwykle jest w…", "Bote / tarro = słoik.", [
  "un bote.",
  "una barra.",
  "una loncha.",
]);
b.ta(
  "es-a2-u10b-ta-tin",
  "connect",
  "Napisz po hiszpańsku: puszka tuńczyka.",
  "Una lata de atún.",
  ["una lata de atún"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u10b-gap-quedar",
  "structure",
  "Uzupełnij queda albo quedan.",
  "Jedna rzecz / niepoliczalne → queda; liczba mnoga → quedan.",
  "En la nevera ___ poca leche, ___ tres tomates y no ___ nada de pan.",
  [["queda"], ["quedan"], ["queda"]],
);
b.mc(
  "es-a2-u10b-mc-quedan",
  "structure",
  "„Zostały dwa jajka.” Co wybierasz?",
  "Huevos — liczba mnoga → quedan.",
  ["Quedan dos huevos.", "Queda dos huevos.", "Están quedados dos huevos."],
);
b.gap(
  "es-a2-u10b-gap-poco",
  "structure",
  "Uzupełnij poco, poca, pocos albo pocas.",
  "Poco zgadza się z rzeczownikiem.",
  "Queda ___ leche y ___ queso. Quedan ___ huevos y ___ cervezas.",
  [["poca"], ["poco"], ["pocos"], ["pocas"]],
);
b.gap(
  "es-a2-u10b-gap-algun",
  "structure",
  "Uzupełnij algún, alguna, ningún albo ninguna.",
  "Przed rzeczownikiem męskim: algún / ningún; żeńskim: alguna / ninguna.",
  "¿Hay ___ cerveza en la nevera? No, no queda ___. ¿Y ___ queso? No, no hay ___ queso.",
  [["alguna"], ["ninguna"], ["algún"], ["ningún"]],
);
b.mc(
  "es-a2-u10b-mc-ninguno",
  "structure",
  "„Nie zostało żadne jajko.” Co wybierasz?",
  "Podwójne przeczenie: no… ningún, w liczbie pojedynczej.",
  ["No queda ningún huevo.", "No queda algún huevo.", "Queda ningún huevo no."],
);
b.mc(
  "es-a2-u10b-mc-uno",
  "structure",
  "¿Qué queso queréis? Co odpowiesz?",
  "Rzeczownik znika → uno + przymiotnik.",
  ["Uno semicurado.", "Un semicurado.", "El uno semicurado."],
);
b.gap(
  "es-a2-u10b-gap-uno",
  "structure",
  "Uzupełnij uno albo una.",
  "Uno / una zgadza się z rzeczownikiem, którego nie powtarzasz.",
  "¿Qué barra de pan quieres? ___ grande. ¿Y qué trozo de queso? ___ de medio kilo.",
  [["Una"], ["Uno"]],
);
b.mc(
  "es-a2-u10b-mc-me-queda",
  "structure",
  "„Zostało mi mało pieniędzy.” Co wybierasz?",
  "Komu zostało → me queda.",
  ["Me queda poco dinero.", "Tengo quedado poco dinero.", "Me quedo poco dinero."],
);
b.mc(
  "es-a2-u10b-mc-quedar-meaning",
  "structure",
  "Co znaczy quedar w zdaniu: Esta camisa me queda pequeña?",
  "Quedar + przymiotnik o ubraniu: jak leży.",
  ["Ta koszula jest na mnie za mała.", "Zostało mi mało koszul.", "Umówiłem się w koszuli."],
);
b.order(
  "es-a2-u10b-order-ham",
  "structure",
  "Ułóż: Poproszę 37,5 deko szynki w cienkich plasterkach.",
  "Póngame + cuarto y mitad de jamón + en lonchas finas.",
  ["Póngame", "cuarto y mitad", "de jamón", "en lonchas finas."],
);
// SONAR
b.mc(
  "es-a2-u10b-sound-list",
  "sound",
  "Gdzie głos opada w zdaniu: pan, huevos, queso y cerveza?",
  "Tylko na ostatnim elemencie, po y.",
  ["Na cerveza.", "Na pan.", "Na każdym słowie."],
);
b.tf(
  "es-a2-u10b-sound-or",
  "sound",
  "W pytaniu ¿Curado o semicurado? głos na końcu opada, bo są tylko dwie możliwości.",
  "Tak: ¿curado ↗ o semicurado ↘?",
  true,
);
b.mc(
  "es-a2-u10b-sound-yes-no",
  "sound",
  "Jak kończy się melodia pytania ¿Tiene aceitunas?",
  "Pytanie tak / nie idzie w górę.",
  ["W górę.", "W dół.", "Płasko."],
);
// CULTURA
b.mc(
  "es-a2-u10b-culture-mercadona",
  "culture",
  "Kultura: skąd pochodzi największa sieć supermarketów w Hiszpanii?",
  "Mercadona powstała w Walencji.",
  ["Z Walencji.", "Z Madrytu.", "Z Francji."],
);
b.tf(
  "es-a2-u10b-culture-cuchillo",
  "culture",
  "Kultura: najlepszy jamón kroi się ręcznie, nożem.",
  "Tak: cortado a cuchillo, w bardzo cienkie plasterki.",
  true,
);
b.mc(
  "es-a2-u10b-reading-guapa",
  "culture",
  "Lectura: dlaczego sprzedawcy mówią do klientów „guapa” czy „jefe”?",
  "Es el estilo del mercado, cercano y rápido.",
  [
    "Taki jest bezpośredni styl targu.",
    "Bo znają wszystkich klientów.",
    "Bo chcą być niegrzeczni.",
  ],
);
b.mc(
  "es-a2-u10b-reading-pasado",
  "culture",
  "Lectura: co znaczy „Me he pasado un poco. ¿Le vale?”",
  "Sprzedawca odciął trochę więcej, niż zamówiłeś.",
  ["Wyszło trochę więcej, czy może być?", "Spóźniłem się, przepraszam.", "Skończył mi się towar."],
);
b.tf(
  "es-a2-u10b-reading-bags",
  "culture",
  "Lectura: w hiszpańskich sklepach plastikowe torby są darmowe.",
  "No: las bolsas de plástico se pagan.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u10b-translate-left",
  "transform",
  "Napisz po hiszpańsku: Zostało mało chleba.",
  "Queda poco pan.",
  ["Queda poco pan.", "Nos queda poco pan."],
);
b.ta(
  "es-a2-u10b-translate-none",
  "transform",
  "Napisz po hiszpańsku: Nie zostało żadne jabłko (la manzana).",
  "No queda ninguna manzana.",
  ["No queda ninguna manzana.", "No nos queda ninguna manzana."],
);
b.ta(
  "es-a2-u10b-translate-box",
  "transform",
  "Napisz po hiszpańsku: Kupimy skrzynkę piwa i dwie butelki wina.",
  "Compraremos una caja de cervezas y dos botellas de vino.",
  [
    "Compraremos una caja de cervezas y dos botellas de vino.",
    "Vamos a comprar una caja de cervezas y dos botellas de vino.",
    "Compramos una caja de cervezas y dos botellas de vino.",
  ],
);
b.ta(
  "es-a2-u10b-translate-melon",
  "transform",
  "Napisz po hiszpańsku: Który melon? — Jakiś dojrzały (maduro).",
  "¿Qué melón? — Uno maduro.",
  ["¿Qué melón? — Uno maduro.", "¿Cuál? — Uno maduro."],
);
b.ta(
  "es-a2-u10b-translate-tomatoes",
  "transform",
  "Napisz po hiszpańsku: Zostały trzy pomidory.",
  "Liczba mnoga → quedan.",
  ["Quedan tres tomates.", "Nos quedan tres tomates."],
);
// EXPRESAR
b.write(
  "es-a2-u10b-write-fridge",
  "express",
  "Wieczorem przychodzą do ciebie goście. Napisz wiadomość do współlokatora: co zostało w lodówce, czego nie ma i co trzeba kupić (z opakowaniami i miarami).",
  "Sprawdź: queda…, quedan…, no queda ningún / ninguna…; una caja de…, un cartón de…, medio kilo de…",
  "Hola, Ana: esta noche vienen seis amigos. En la nevera quedan cuatro huevos y queda un poco de queso, pero no queda nada de leche y no hay ninguna cerveza. ¿Puedes comprar un brick de leche, una caja de cervezas, dos barras de pan y medio kilo de tomates? Yo compro el jamón en el mercado. ¡Gracias!",
  ["co zostało (queda / quedan)", "ningún / ninguna", "opakowania i miary"],
  40,
  120,
  9,
);
b.write(
  "es-a2-u10b-write-stall",
  "express",
  "Napisz krótki dialog przy stoisku z serami i wędlinami: zamów dwa produkty po wadze, wybierz jeden z uno / una i zapłać.",
  "¿Quién es el último? — Póngame… — ¿Cuál? — Uno… — ¿Algo más? — Nada más, ¿cuánto es?",
  "— Buenos días. Póngame cien gramos de chorizo, por favor. — ¿Picante o dulce? — Uno dulce. Y un trozo de queso tierno. — ¿Este de trescientos gramos te vale? — Sí, perfecto. — ¿Algo más? — No, nada más. ¿Cuánto es? — Son siete con veinte.",
  ["zamówienie po wadze", "uno / una zamiast rzeczownika", "zapłata"],
  25,
  100,
  7,
);
console.log("10B", b.save(), "unit 10 total", renumber(10, A2));

planImages([
  {
    asset: "a2-u10-market.png",
    prompt:
      "A young woman and a young man buying at a delicatessen stall in a covered Spanish food market, the vendor in an apron slicing cured ham by hand with a long knife, whole hams hanging behind him and wheels of cheese on the counter, other stalls with fruit in the background, lively morning atmosphere, photorealistic colour photograph, natural light, no text, no letters, no numbers, no price tags, no signs, no logos",
  },
]);
