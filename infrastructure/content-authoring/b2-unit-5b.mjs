// Spanish for Polish speakers — B2 unit 5B (Por mucho que insistas: intensive concessions; por mucho / más que, por muy
// + adjective + que, por mucho/a + noun + que, reduplicated subjunctive, aun + gerundio, y eso que) exercises.
//   node infrastructure/content-authoring/b2-unit-5b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u5-keys.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(5, "es-b2-unit-5-insistence", 400, B2);
// PERCIBIR
b.mc("es-b2-u5b-listen-fee", "perceive", "Dialog: czego chce agent od Marty?", "Los honorarios…", [
  "Opłaty dla agencji w wysokości jednego czynszu.",
  "Trzech miesięcy kaucji.",
  "Podpisu bez czytania umowy.",
]);
b.mc("es-b2-u5b-listen-law", "perceive", "Dialog: co według Marty mówi ustawa?", "Lo paga…", [
  "Że opłatę płaci właściciel.",
  "Że opłata jest zakazana tylko w Madrycie.",
  "Że płacą pół na pół.",
]);
b.mc("es-b2-u5b-listen-ola", "perceive", "Dialog: co odpowiada Ola?", "Por mucho que insista…", [
  "Że nie zapłacą, choćby agent nie wiem jak nalegał.",
  "Że zapłacą połowę.",
  "Że poszukają innej agencji.",
]);
b.mc(
  "es-b2-u5b-listen-agent",
  "perceive",
  "Dialog: co w końcu proponuje agent?",
  "Déjame que hable…",
  ["Porozmawiać z właścicielem.", "Obniżyć czynsz.", "Pokazać inne mieszkanie."],
);
b.tf(
  "es-b2-u5b-listen-written",
  "perceive",
  "Dialog: Ola prosi o odpowiedź na piśmie.",
  "Por escrito.",
  true,
);
b.tf(
  "es-b2-u5b-listen-calm",
  "perceive",
  "Dialog: Marta była całkiem spokojna na spotkaniu.",
  "Me temblaban las piernas.",
  false,
);
// CONECTAR
b.match(
  "es-b2-u5b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el propietario", "właściciel"],
    ["por escrito", "na piśmie"],
    ["roncar", "chrapać"],
    ["la compañera de piso", "współlokatorka"],
  ],
);
b.mc(
  "es-b2-u5b-corresponde",
  "connect",
  "Co znaczy Ese pago no nos corresponde?",
  "Corresponder.",
  ["Ta opłata to nie nasz obowiązek.", "Ta opłata nam się podoba.", "Tej opłaty nie rozumiemy."],
);
b.mc(
  "es-b2-u5b-de-parte",
  "connect",
  "Jak powiesz „Prawo jest po twojej stronie”?",
  "Estar de parte de…",
  ["La ley está de tu parte.", "La ley es a tu lado.", "La ley está por tu parte."],
);
b.tf(
  "es-b2-u5b-temblar",
  "connect",
  "W Me temblaban las piernas podmiotem są las piernas.",
  "Jak gustar.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u5b-por-mucho",
  "structure",
  "„Choćbyś nie wiem jak nalegał, nie pójdę.” Co wybierasz?",
  "Por mucho que + subjuntivo.",
  [
    "Por mucho que insistas, no voy a ir.",
    "Por mucho que insistes, no voy a ir.",
    "Por muy que insistas, no voy a ir.",
  ],
);
b.mc(
  "es-b2-u5b-por-muy",
  "structure",
  "„Choćby był nie wiem jak drogi, kupię go.” Co wybierasz?",
  "Por muy + przymiotnik + que.",
  [
    "Por muy caro que sea, lo compraré.",
    "Por mucho caro que sea, lo compraré.",
    "Por muy que sea caro, lo compraré.",
  ],
);
b.mc(
  "es-b2-u5b-por-mas",
  "structure",
  "„Choćbyś nie wiem jak szukał, nie znajdziesz go.” Co wybierasz?",
  "Por más que.",
  [
    "Por más que busques, no lo encontrarás.",
    "Por más que buscarás, no lo encontrarás.",
    "Por más busques, no lo encontrarás.",
  ],
);
b.gap(
  "es-b2-u5b-gap-noun",
  "structure",
  "Uzupełnij formę mucho z uzgodnieniem: horas, dinero, vueltas.",
  "Mucho / mucha / muchos / muchas.",
  "Por ___ horas que trabaje, no termina. Por ___ dinero que tenga, no es feliz. Por ___ vueltas que le des, es lo mismo.",
  [["muchas"], ["mucho"], ["muchas"]],
);
b.match(
  "es-b2-u5b-match-reduplicated",
  "structure",
  "Połącz zwrot z tłumaczeniem.",
  "Podwójny subjuntivo.",
  [
    ["pase lo que pase", "cokolwiek się stanie"],
    ["digan lo que digan", "niech mówią, co chcą"],
    ["sea como sea", "tak czy inaczej"],
    ["cueste lo que cueste", "za wszelką cenę"],
  ],
);
b.mc(
  "es-b2-u5b-indicative",
  "structure",
  "Szukasz teraz i nic nie znajdujesz. „Choć szukam i szukam, nic nie znajduję.” Co wybierasz?",
  "To, co już się dzieje: indicativo.",
  [
    "Por más que busco, no encuentro nada.",
    "Por más que busque, no encuentro nada.",
    "Por más que buscaré, no encuentro nada.",
  ],
);
b.mc(
  "es-b2-u5b-y-eso-que",
  "structure",
  "„Zdenerwowałam się, a przecież wszystko miałam przygotowane.” Co wybierasz?",
  "Y eso que + indicativo.",
  [
    "Me puse nerviosa, y eso que lo tenía todo preparado.",
    "Me puse nerviosa, y eso que lo tuviera todo preparado.",
    "Me puse nerviosa, eso y que lo tenía todo preparado.",
  ],
);
b.mc(
  "es-b2-u5b-aun-gerundio",
  "structure",
  "Co znaczy Aun sabiendo la verdad, no dijo nada?",
  "Aun + gerundio.",
  [
    "Nawet znając prawdę, nic nie powiedział.",
    "Kiedy już znał prawdę, nic nie powiedział.",
    "Jeszcze nie znając prawdy, nic nie powiedział.",
  ],
);
b.gap(
  "es-b2-u5b-gap-reduplicated",
  "structure",
  "Uzupełnij podwójny subjuntivo: pasar, decir (ellos), costar.",
  "Ten sam czasownik dwa razy.",
  "___ lo que pase, te llamo. Digan lo que ___, yo voy. Cueste lo que ___, lo conseguiré.",
  [["Pase"], ["digan"], ["cueste"]],
);
b.tf(
  "es-b2-u5b-mucho-adj",
  "structure",
  "Por mucho bonito que sea to poprawne zdanie.",
  "Muy + przymiotnik.",
  false,
);
b.order(
  "es-b2-u5b-order-muy",
  "structure",
  "Ułóż: Choćby mieszkanie było nie wiem jak ładne, nie zrobię nic nielegalnego.",
  "Por muy… que.",
  ["Por muy bonito", "que sea el piso,", "no voy a hacer", "nada ilegal."],
);
b.order(
  "es-b2-u5b-order-eso",
  "structure",
  "Ułóż: Trzęsły mi się nogi, a przecież wszystko miałam przygotowane.",
  "Y eso que.",
  ["Me temblaban las piernas,", "y eso que", "lo tenía todo", "preparado."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u5b-to-por-mucho",
  "transform",
  "Zamień na por mucho que: Aunque grites, no te van a oír.",
  "Por mucho que + subjuntivo.",
  ["Por mucho que grites, no te van a oír.", "No te van a oír por mucho que grites."],
);
b.ta(
  "es-b2-u5b-to-por-muy",
  "transform",
  "Zamień na por muy… que: Aunque sea muy tarde, llámame.",
  "Por muy tarde que…",
  ["Por muy tarde que sea, llámame.", "Llámame por muy tarde que sea."],
);
b.ta(
  "es-b2-u5b-to-aun",
  "transform",
  "Zamień na aun + gerundio: Aunque sabía la respuesta, no levantó la mano.",
  "Aun sabiendo…",
  ["Aun sabiendo la respuesta, no levantó la mano."],
);
b.ta(
  "es-b2-u5b-translate-pase",
  "transform",
  "Powiedz po hiszpańsku: Cokolwiek się stanie, zadzwoń do mnie.",
  "Pase lo que pase.",
  ["Pase lo que pase, llámame.", "Llámame pase lo que pase."],
);
b.ta(
  "es-b2-u5b-translate-eso",
  "transform",
  "Powiedz po hiszpańsku: Zmarzłam, a przecież miałam płaszcz.",
  "Y eso que + indicativo.",
  [
    "Pasé frío, y eso que llevaba abrigo.",
    "Tuve frío, y eso que llevaba abrigo.",
    "Pasé frío, y eso que tenía abrigo.",
  ],
);
b.ta(
  "es-b2-u5b-fix-error",
  "transform",
  "Popraw błąd: Por muy que estudies, no aprobarás sin practicar.",
  "Muy czy mucho?",
  [
    "Por mucho que estudies, no aprobarás sin practicar.",
    "Por más que estudies, no aprobarás sin practicar.",
  ],
);
// SONAR
b.mc(
  "es-b2-u5b-sound-stress",
  "sound",
  "Które słowo mówiący podkreśla w Por mucho que insistas?",
  "Słowo „ilości”.",
  ["mucho", "por", "que"],
);
b.mc("es-b2-u5b-sound-pase", "sound", "Jak brzmi pase lo que pase?", "Dwa szczyty.", [
  "[PA-se-lo-ke-PA-se]",
  "[pa-SE-lo-ke-pa-SE]",
  "[pa-se-LO-ke-pa-se]",
]);
b.tf(
  "es-b2-u5b-sound-eso",
  "sound",
  "Y eso que wymawia się płynnie, mniej więcej [je-SO-ke].",
  "Bez przerw.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u5b-culture-law",
  "culture",
  "Tekst: kto według ustawy z 2023 roku płaci koszty agencji przy wynajmie mieszkania?",
  "Ley de vivienda.",
  ["Właściciel.", "Najemca.", "Pół na pół."],
);
b.mc(
  "es-b2-u5b-culture-end",
  "culture",
  "Tekst: jak skończyła się historia?",
  "Dos días después…",
  [
    "Właściciel zapłacił opłatę, a Marta podpisała umowę.",
    "Marta zapłaciła opłatę.",
    "Marta zrezygnowała z mieszkania.",
  ],
);
b.tf(
  "es-b2-u5b-culture-garantia",
  "culture",
  "Przy wynajmie mieszkania w Hiszpanii dodatkowe zabezpieczenie (garantía adicional) może wynosić dowolną kwotę.",
  "Limit.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u5b-write-complaint",
  "express",
  "Napisz maila do firmy, która chce od ciebie opłaty, której nie powinieneś płacić. Bądź stanowczy, ale grzeczny.",
  "Sprawdź: por mucho que / por más que, por muy… que, pase lo que pase, y eso que, por escrito, ton formalny (usted).",
  "Estimados señores: Les escribo porque en la última factura aparece un cargo de mantenimiento que no he solicitado. Por mucho que lo busco en mi contrato, no lo encuentro. Por muy pequeña que sea la cantidad, no pienso pagar algo que no me corresponde. Y eso que llevo cinco años siendo cliente de su empresa. Les ruego que anulen el cargo y me confirmen la respuesta por escrito. Pase lo que pase, espero una solución esta semana. Atentamente, Marta Nowak",
  ["por mucho que / por más que", "por muy… que", "y eso que", "pase lo que pase"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u5b-write-decision",
  "express",
  "Opowiedz o decyzji, której nie zmienisz, choćby inni nie wiem co mówili (przeprowadzka, zmiana pracy, podróż).",
  "Sprawdź: por mucho que, por muy… que, digan lo que digan, aun + gerundio, y eso que.",
  "He decidido dejar mi trabajo y estudiar cocina. Mis padres no están contentos, pero digan lo que digan, voy a hacerlo. Por mucho que me repitan que es arriesgado, sé que es lo que quiero. Por muy difícil que sea empezar a los treinta, prefiero intentarlo. Aun sabiendo que ganaré menos, me siento feliz. Y eso que hace un año no sabía ni hacer una tortilla.",
  ["por mucho que", "por muy… que", "digan lo que digan", "aun + gerundio / y eso que"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u5-keys.webp",
    prompt:
      "Close-up of a young dark-haired Spanish woman's hand holding up a set of new apartment keys with a small key ring, in an empty bright flat with high ceilings, tiled floor with a traditional Valencian hydraulic tile pattern and a small balcony with an iron railing in the background; a blonde friend smiling and clapping softly out of focus behind her, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u5-warsaw-flat.webp",
    prompt:
      "A young blonde Polish woman holding up new apartment keys in an empty, freshly painted flat in an old Warsaw tenement building, wooden parquet floor, tall window with a view of green trees on a Mokotów street, a dark-haired friend smiling beside her holding a cardboard box, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 5B", b.save(), "unit 5 total", renumber(5, B2));
