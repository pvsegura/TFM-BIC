// Spanish for Polish speakers — B1 unit 9A (Busco un piso que tenga…: relative clauses with indicative / subjunctive, donde, en el que, con quien) exercises.
//   node infrastructure/content-authoring/b1-unit-9a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u9-flat.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(9, "es-b1-unit-9-flat", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u9a-listen-wants",
  "perceive",
  "Dialog: jakiego mieszkania szuka Ola?",
  "Busco un piso que tenga terraza, que esté cerca del metro y que no cueste más de novecientos euros.",
  [
    "Z tarasem, blisko metra, do 900 euro.",
    "Z ogrodem, w centrum, do 700 euro.",
    "Z windą i garażem, bez limitu ceny.",
  ],
);
b.mc(
  "es-b1-u9a-listen-acogedor",
  "perceive",
  "Dialog: co według Marty znaczy acogedor w ogłoszeniu?",
  "Acogedor significa que mide veinte metros.",
  ["Że mieszkanie jest bardzo małe.", "Że jest bardzo ciepłe.", "Że właściciel jest miły."],
);
b.tf(
  "es-b1-u9a-listen-reformar",
  "perceive",
  "Dialog: mieszkanie „a reformar” ma nową kuchnię.",
  "Que no tiene cocina.",
  false,
);
b.mc(
  "es-b1-u9a-listen-work",
  "perceive",
  "Dialog: po co Oli drugi pokój?",
  "Quiero una habitación donde pueda trabajar.",
  ["Żeby w nim pracować.", "Dla kota.", "Żeby go podnajmować."],
);
b.mc(
  "es-b1-u9a-listen-terrace",
  "perceive",
  "Dialog: ostatnie mieszkanie nie ma tarasu. Co ma w zamian?",
  "Tiene una vecina que tiene terraza y que te invita a cenar los viernes.",
  ["Sąsiadkę z tarasem, która zaprasza na kolację.", "Duży balkon.", "Ogród na dachu."],
);
b.mc(
  "es-b1-u9a-listen-neighbour",
  "perceive",
  "Dialog: kim jest ta sąsiadka?",
  "Yo. Vivo justo enfrente.",
  ["To sama Marta.", "Właścicielka mieszkania.", "Babcia Oli."],
);
// CONECTAR
b.match("es-b1-u9a-match-flat", "connect", "Połącz słowa z tłumaczeniem.", "Mieszkanie.", [
  ["el estudio", "kawalerka"],
  ["amueblado", "umeblowane"],
  ["la fianza", "kaucja"],
  ["gastos incluidos", "opłaty wliczone"],
]);
b.match(
  "es-b1-u9a-match-euphemisms",
  "connect",
  "Połącz słowo z ogłoszenia z tym, co najczęściej znaczy.",
  "Eufemizmy ogłoszeń.",
  [
    ["acogedor", "bardzo małe"],
    ["con encanto", "stare"],
    ["a reformar", "do remontu"],
    ["bien comunicado", "przy głośnej ulicy"],
  ],
);
b.mc(
  "es-b1-u9a-habitaciones",
  "connect",
  "Piso de dos habitaciones: ile ma sypialni?",
  "Habitación = sypialnia; salon się nie liczy.",
  ["Dwie sypialnie, a do tego salon.", "Dwa pokoje razem z salonem.", "Jeden pokój i kuchnię."],
);
b.mc("es-b1-u9a-exterior", "connect", "Co znaczy piso exterior?", "Okna na ulicę.", [
  "Mieszkanie z oknami na ulicę.",
  "Dom z ogródkiem.",
  "Mieszkanie poza miastem.",
]);
// ESTRUCTURAR
b.gap(
  "es-b1-u9a-gap-search",
  "structure",
  "Uzupełnij czasownikami tener, estar, costar (szukasz, nie znasz).",
  "Busco un piso que + subjuntivo.",
  "Busco un piso que ___ terraza, que ___ cerca del metro y que no ___ mucho.",
  [["tenga"], ["esté"], ["cueste"]],
);
b.gap(
  "es-b1-u9a-gap-known",
  "structure",
  "Uzupełnij czasownikami tener, estar, costar (już je znalazłeś).",
  "He encontrado un piso que + indicativo.",
  "He encontrado un piso que ___ terraza, que ___ cerca del metro y que ___ 850 euros.",
  [["tiene"], ["está"], ["cuesta"]],
);
b.mc(
  "es-b1-u9a-mood-search",
  "structure",
  "„Szukam współlokatorki, która nie pali.” Co wybierasz?",
  "Szukana, nieznana osoba: subjuntivo.",
  [
    "Busco una compañera de piso que no fume.",
    "Busco una compañera de piso que no fuma.",
    "Busco una compañera de piso que no fumará.",
  ],
);
b.mc(
  "es-b1-u9a-mood-known",
  "structure",
  "„Mam współlokatorkę, która mówi po polsku.” Co wybierasz?",
  "Znana osoba: indicativo.",
  [
    "Tengo una compañera de piso que habla polaco.",
    "Tengo una compañera de piso que hable polaco.",
    "Tengo una compañera de piso quien habla polaco.",
  ],
);
b.match(
  "es-b1-u9a-match-mood",
  "structure",
  "Połącz początek z końcem.",
  "Istnieje i znasz: indicativo; szukasz albo zaprzeczasz: subjuntivo.",
  [
    ["No hay ningún piso que", "sea perfecto."],
    ["Vivo en un piso que", "es muy luminoso."],
    ["¿Conoces a alguien que", "alquile una habitación?"],
    ["Conozco a una chica que", "alquila una habitación."],
  ],
);
b.gap(
  "es-b1-u9a-gap-negation",
  "structure",
  "Uzupełnij czasownikami ser, vivir.",
  "No hay ningún… / no conozco a nadie que + subjuntivo.",
  "No hay ningún piso que ___ barato en el centro. No conozco a nadie que ___ en ese barrio.",
  [["sea"], ["viva"]],
);
b.mc(
  "es-b1-u9a-answer",
  "structure",
  "¿Hay algún piso que tenga ascensor? — Tak, jest jedno. Co odpowiadasz?",
  "Odpowiedź twierdząca: indicativo.",
  [
    "Sí, hay uno que tiene ascensor.",
    "Sí, hay uno que tenga ascensor.",
    "Sí, hay uno que tendrá ascensor.",
  ],
);
b.gap(
  "es-b1-u9a-gap-relatives",
  "structure",
  "Uzupełnij: donde / con quien / en el que.",
  "Miejsce: donde albo en el que; osoba po przyimku: con quien.",
  "Es la terraza ___ desayunamos. Es la chica con ___ vivo. Es el barrio en el ___ nací.",
  [["donde", "en la que"], ["quien", "la que"], ["que"]],
);
b.mc(
  "es-b1-u9a-preposition",
  "structure",
  "„Dziewczyna, z którą mieszkam.” Co wybierasz?",
  "Przyimek przed zaimkiem, bez powtórzenia.",
  ["La chica con quien vivo.", "La chica que vivo con ella.", "La chica que vivo con."],
);
b.tf(
  "es-b1-u9a-busco-tiene",
  "structure",
  "Busco un piso que tiene terraza oznacza, że szukasz jednego konkretnego mieszkania, które już znasz.",
  "Indicativo = znane, istniejące.",
  true,
);
b.order(
  "es-b1-u9a-order-search",
  "structure",
  "Ułóż: Chcę pokoju, w którym mogłabym pracować.",
  "Donde + subjuntivo.",
  ["Quiero", "una habitación", "donde", "pueda trabajar."],
);
b.order(
  "es-b1-u9a-order-nobody",
  "structure",
  "Ułóż: Nie znam nikogo, kto wynajmuje pokój.",
  "No conozco a nadie que + subjuntivo.",
  ["No conozco", "a nadie", "que", "alquile una habitación."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u9a-to-search",
  "transform",
  "Zamień na poszukiwanie, zaczynając od Busco un piso que: Tengo un piso que tiene ascensor.",
  "Tiene → tenga.",
  ["Busco un piso que tenga ascensor."],
);
b.ta(
  "es-b1-u9a-to-negative",
  "transform",
  "Zaprzecz, zaczynając od No hay ningún piso que: Hay un piso que cuesta 500 euros.",
  "Cuesta → cueste.",
  ["No hay ningún piso que cueste 500 euros."],
);
b.ta(
  "es-b1-u9a-to-question",
  "transform",
  "Zamień na pytanie, zaczynając od ¿Conoces a alguien que: Conozco a alguien que habla polaco.",
  "Habla → hable.",
  ["¿Conoces a alguien que hable polaco?"],
);
b.ta(
  "es-b1-u9a-join-donde",
  "transform",
  "Połącz przez donde: Es el bar. Conocí a Diego en el bar.",
  "Es el bar donde…",
  ["Es el bar donde conocí a Diego.", "Es el bar en el que conocí a Diego."],
);
b.ta(
  "es-b1-u9a-translate-furnished",
  "transform",
  "Napisz po hiszpańsku: Szukam umeblowanego mieszkania, które ma dwie sypialnie.",
  "Busco un piso amueblado que…",
  ["Busco un piso amueblado que tenga dos habitaciones."],
);
b.ta(
  "es-b1-u9a-translate-gastos",
  "transform",
  "Zapytaj po hiszpańsku: Czy opłaty są wliczone?",
  "Los gastos…",
  ["¿Los gastos están incluidos?", "¿Están incluidos los gastos?"],
);
// SONAR
b.mc(
  "es-b1-u9a-sound-caro",
  "sound",
  "Które słowo znaczy „drogi” (pojedyncze r, jedno uderzenie)?",
  "Caro / carro.",
  ["caro", "carro", "corro"],
);
b.mc(
  "es-b1-u9a-sound-rr",
  "sound",
  "W którym słowie jest mocne drganie rr?",
  "Rr albo r na początku słowa.",
  ["terraza", "alquiler", "caro"],
);
b.tf(
  "es-b1-u9a-sound-initial",
  "sound",
  "R na początku słowa, jak w reformar, wymawia się mocno, jak rr.",
  "Re-FOR-mar: początkowe r drga.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u9a-culture-fianza",
  "culture",
  "Ile wynosi zwykle ustawowa kaucja (fianza) przy wynajmie mieszkania w Hiszpanii?",
  "Tak stanowi hiszpańska ustawa o najmie (LAU).",
  ["Jeden miesięczny czynsz.", "Pół roku czynszu.", "Nie ma kaucji."],
);
b.mc(
  "es-b1-u9a-culture-agency",
  "culture",
  "Kto od 2023 roku płaci w Hiszpanii agencji nieruchomości przy wynajmie mieszkania?",
  "Ley de vivienda.",
  ["Właściciel.", "Najemca.", "Pół na pół."],
);
b.tf(
  "es-b1-u9a-read-cat",
  "culture",
  "Tekst Se busca compañera de piso: dziewczyny szukają kogoś, kto robi imprezy co weekend.",
  "Ni tampoco a alguien que haga fiestas cada fin de semana.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u9a-write-ad",
  "express",
  "Napisz ogłoszenie: szukasz współlokatora albo współlokatorki do swojego mieszkania.",
  "Sprawdź: que + subjuntivo przy wymaganiach, que + indicativo przy opisie mieszkania, donde / en el que, no busco a nadie que…",
  "Se busca compañero de piso. Tengo un piso de dos habitaciones que está en el barrio de Gràcia y que tiene un balcón donde da el sol por la tarde. Busco a alguien que trabaje o estudie, que sea tranquilo y que sepa cocinar algo más que pasta. No busco a nadie que fume en casa. La habitación libre tiene una mesa en la que puedes trabajar. El alquiler son 450 euros con gastos incluidos. ¿Te interesa? Escríbeme.",
  ["que + subjuntivo", "que + indicativo", "donde / en el que", "no busco a nadie que"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u9a-write-dream",
  "express",
  "Opisz swoje wymarzone mieszkanie i porównaj je z tym, w którym mieszkasz teraz.",
  "Sprawdź: quiero / busco un piso que + subjuntivo, vivo en un piso que + indicativo, no hay ninguno que…",
  "Ahora vivo en un piso que está en el centro y que es muy ruidoso. Es exterior, pero no tiene balcón. Mi piso ideal es diferente: quiero un piso que esté cerca de un parque, que tenga una terraza donde pueda leer y que no sea muy caro. También me gustaría tener vecinos que sean simpáticos. Ya sé que no hay ningún piso que sea perfecto, pero buscar es gratis.",
  [
    "vivo en un piso que + indicativo",
    "quiero un piso que + subjuntivo",
    "donde",
    "no hay ninguno que",
  ],
  50,
  120,
  9,
);
console.log("B1 9A", b.save(), "unit 9 total", renumber(9, B1));

planImages([
  {
    asset: "b1-u9-flat.webp",
    prompt:
      "Two young women sitting close together on a sofa in a Madrid flat, looking at flat adverts on a laptop, one laughing and pointing at a photo on the screen, the other with a sceptical raised eyebrow, a mug of tea and a notebook with a hand-drawn floor plan on the coffee table, warm afternoon light from a balcony window, photorealistic colour photograph, no text, no letters, no readable screen, no logos",
  },
]);
