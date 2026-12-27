// Polish for Spanish speakers — C2 unit 9A (Raport w sprawie jogurtów: report structure, verbs for figures, agreement
// with numbers, liczba / ilość, percentage points, zaleca się, tactful -no / -to) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-9a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u9-fridge-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(9, "pl-es-c2-unit-9-report", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u9a-listen-tea",
  "perceive",
  "Diálogo: ¿por qué habla Tomek del té?",
  "Ile stygnie herbata.",
  [
    "Para decir que la directora lee poco rato",
    "Para proponer una pausa",
    "Porque la nevera no enfría",
  ],
);
b.mc(
  "pl-es-c2-u9a-listen-marcin",
  "perceive",
  "Diálogo: ¿cómo se defiende pan Marcin?",
  "Laktoza.",
  [
    "Dice que no puede tomar lácteos",
    "Dice que los lunes no trabaja",
    "Dice que prefiere el queso",
  ],
);
b.mc("pl-es-c2-u9a-listen-monday", "perceive", "Diálogo: ¿qué ocurre los lunes?", "O dziewiątej.", [
  "Se reúne la dirección",
  "Se limpia la nevera",
  "Se reparten yogures",
]);
b.mc(
  "pl-es-c2-u9a-listen-clue",
  "perceive",
  "Diálogo: ¿qué frase delata a la directora?",
  "Wczoraj powiedziała…",
  [
    "Que la empresa tiene yogures estupendos",
    "Que ella no desayuna nunca",
    "Que hay que comprar otra nevera",
  ],
);
b.mc("pl-es-c2-u9a-listen-tact", "perceive", "Diálogo: ¿cómo evita Tomek señalarla?", "Uznawano.", [
  "Con una forma sin sujeto",
  "Con una nota anónima",
  "Culpando a pan Marcin",
]);
b.tf(
  "pl-es-c2-u9a-listen-invoice",
  "perceive",
  "Diálogo: la empresa compra yogures y constan en las facturas.",
  "Ja bym to widział.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u9a-match-parts",
  "connect",
  "Une cada parte con su contenido.",
  "Części raportu.",
  [
    ["cel", "para qué se escribe"],
    ["metoda", "cómo se reunieron los datos"],
    ["wyniki", "qué muestran los datos"],
    ["zalecenia", "qué conviene hacer"],
  ],
);
b.mc(
  "pl-es-c2-u9a-wniosek",
  "connect",
  "Złożyłam wniosek o urlop. ¿Qué hice?",
  "Depende del verbo.",
  ["Presentar una solicitud", "Sacar una conclusión", "Cancelar las vacaciones"],
);
b.mc("pl-es-c2-u9a-odsetki", "connect", "Bank nalicza odsetki. ¿Qué cobra?", "En plural cambia.", [
  "Intereses",
  "Porcentajes de voto",
  "Billetes",
]);
b.mc(
  "pl-es-c2-u9a-goodfaith",
  "connect",
  "Zrobił to w dobrej wierze. ¿Cómo actuó?",
  "Sin malicia.",
  ["Creyendo que hacía bien", "Por motivos religiosos", "Con mucha prisa"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u9a-agree-34", "structure", "Wpłynęły 34 ___.", "Acaba en cuatro.", [
  "zgłoszenia",
  "zgłoszeń",
  "zgłoszeniami",
]);
b.mc("pl-es-c2-u9a-agree-25", "structure", "25 osób ___ na ankietę.", "Neutro singular.", [
  "odpowiedziało",
  "odpowiedzieli",
  "odpowiedziały",
]);
b.mc("pl-es-c2-u9a-percent", "structure", "60% badanych ___ kawę.", "Verbo en singular.", [
  "pije",
  "piją",
  "pijący",
]);
b.mc("pl-es-c2-u9a-liczba", "structure", "Rośnie ___ klientów.", "Se cuentan.", [
  "liczba",
  "ilość",
  "suma",
]);
b.mc("pl-es-c2-u9a-ilosc", "structure", "Zmniejszono ___ cukru w jogurcie.", "Se mide.", [
  "ilość",
  "liczbę",
  "numer",
]);
b.mc(
  "pl-es-c2-u9a-points",
  "structure",
  "De 20% a 30%. ¿Qué frase es correcta?",
  "Diferencia entre porcentajes.",
  ["Wzrost o 10 punktów procentowych", "Wzrost o 10%", "Wzrost do 10 punktów procentowych"],
);
b.mc("pl-es-c2-u9a-swiatlo", "structure", "W świetle ___ zmiana jest konieczna.", "Genitivo.", [
  "wyników",
  "wyniki",
  "wynikom",
]);
b.mc(
  "pl-es-c2-u9a-zaleca",
  "structure",
  "Zaleca się ___ zebrania na godzinę dziesiątą.",
  "Sustantivo verbal.",
  ["przeniesienie", "przeniesienia", "przeniesieniem"],
);
b.match(
  "pl-es-c2-u9a-match-kind",
  "structure",
  "¿Dato, conclusión, recomendación o limitación?",
  "No los mezcles.",
  [
    ["Średnia wynosi trzy sztuki.", "dato"],
    ["Z tego wynika, że problem narasta.", "conclusión"],
    ["Zaleca się zakup drugiej lodówki.", "recomendación"],
    ["Nie zapytano gości.", "limitación"],
  ],
);
b.gap(
  "pl-es-c2-u9a-gap-verbs",
  "structure",
  "Completa: wynosi, stanowią, waha się.",
  "Verbos para cifras.",
  "Średnia ___ 12. Liczba osób ___ od 8 do 15. Kobiety ___ połowę zespołu.",
  [["wynosi"], ["waha się"], ["stanowią"]],
);
b.gap(
  "pl-es-c2-u9a-gap-frame",
  "structure",
  "Completa: celem, na podstawie, wynika.",
  "Esqueleto del informe.",
  "___ raportu jest ocena kuchni. Powstał ___ ankiety. Z danych ___, że brakuje kubków.",
  [["Celem"], ["na podstawie"], ["wynika"]],
);
b.tf(
  "pl-es-c2-u9a-procentow",
  "structure",
  "Pięć procentów es la forma correcta de leer 5%.",
  "No cambia tras número.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u9a-to-clean",
  "transform",
  "Quita el relleno: Zmiany wprowadzono w miesiącu maju.",
  "El mes ya se sabe que es un mes.",
  ["Zmiany wprowadzono w maju."],
);
b.ta(
  "pl-es-c2-u9a-to-verb",
  "transform",
  "Usa un solo verbo: Firma dokonała zakupu lodówki.",
  "Acusativo.",
  ["Firma kupiła lodówkę.", "Firma zakupiła lodówkę."],
);
b.ta(
  "pl-es-c2-u9a-to-impersonal",
  "transform",
  "Escóndelo con -no / -to: Dyrektorka otworzyła cudzą paczkę.",
  "Desaparece el sujeto.",
  ["Otwarto cudzą paczkę.", "Otworzono cudzą paczkę."],
);
b.ta(
  "pl-es-c2-u9a-to-recommend",
  "transform",
  "Hazlo impersonal con Zaleca się + sustantivo verbal: Podpisujcie produkty!",
  "Genitivo después.",
  ["Zaleca się podpisywanie produktów.", "Zaleca się podpisanie produktów."],
);
b.ta(
  "pl-es-c2-u9a-to-conclude",
  "transform",
  "Empieza con Z danych wynika, że: Problem dotyczy poniedziałków.",
  "Indicativo.",
  ["Z danych wynika, że problem dotyczy poniedziałków."],
);
b.ta("pl-es-c2-u9a-fix-liczba", "transform", "Corrige: Wzrosła ilość pracowników.", "Personas.", [
  "Wzrosła liczba pracowników.",
]);
// SONAR
b.mc(
  "pl-es-c2-u9a-sound-genitive",
  "sound",
  "¿Cómo se lee „z 34 zgłoszeń”?",
  "Las cifras se declinan.",
  [
    "z trzydziestu czterech zgłoszeń",
    "z trzydzieści cztery zgłoszeń",
    "z trzydziestoma czterema zgłoszeń",
  ],
);
b.mc("pl-es-c2-u9a-sound-half", "sound", "¿Cómo se puede leer 3,5?", "Con «i».", [
  "trzy i pół",
  "trzy kropka pół",
  "pół trzy",
]);
b.tf(
  "pl-es-c2-u9a-sound-pause",
  "sound",
  "Una pausa mínima antes de la cifra ayuda al oyente a apuntarla.",
  "Wynosi | trzy.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u9a-culture-labels",
  "culture",
  "Informe: ¿sirvió de algo etiquetar más los productos?",
  "Lecz…",
  ["No, las pérdidas no bajaron", "Sí, el problema desapareció", "No se midió"],
);
b.mc("pl-es-c2-u9a-culture-note", "culture", "Informe: ¿qué revela la nota a mano?", "Wiśniowe.", [
  "Que la directora admite haberlos comido",
  "Que rechaza la propuesta",
  "Que sospecha de Lucía",
]);
b.tf(
  "pl-es-c2-u9a-culture-plain",
  "culture",
  "El prosty język recomienda poner lo importante al final del texto.",
  "Frases cortas y orden.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u9a-write-report",
  "express",
  "Escribe en polaco el informe de una página sobre un misterio de tu casa u oficina: conclusión delante, tres cifras bien concordadas, una limitación, un hallazgo incómodo en -no / -to y dos zalecenia con fecha.",
  "Comprueba: liczba o ilość, puntos o porcentaje, nada de relleno.",
  "Wniosek. Zaleca się zakup drugiego kota. // Cel i metoda. Celem raportu jest ustalenie, kto budzi domowników o piątej rano. Przez 14 dni notowano godzinę i rodzaj hałasu. Ograniczenie: osoba notująca czasem zasypiała. // Wyniki. Odnotowano 23 pobudki. 19 z nich miało miejsce przed szóstą. Odsetek pobudek połączonych ze zrzuceniem kubka wzrósł z 20% do 50%, czyli o 30 punktów procentowych. Z danych wynika, że kot się nudzi. Ustalono również, że w nocy podawano mu szynkę, co mogło utrwalić zachowanie. // Zalecenia. 1. Zaprzestać nocnego karmienia od poniedziałku. 2. Schować kubki do piątku.",
  ["estructura", "cifras", "tacto"],
  60,
  170,
  13,
);
b.write(
  "pl-es-c2-u9a-write-lift",
  "express",
  "Resume en polaco, en 50 palabras como máximo, un informe larguísimo para alguien que solo tiene lo que tarda en enfriarse un té. Después añade una frase: qué has quitado y por qué.",
  "Comprueba: decisión en la primera frase, máximo tres cifras.",
  "Trzeba wymienić windę do końca września. W tym roku stanęła jedenaście razy, a naprawy kosztowały już 18 tysięcy złotych. Nowa kosztuje 90 tysięcy, z czego połowę można spłacać. Potrzebujemy zgody do piątku. // Usunęłam wspomnienia lokatorów z zacięć, choć dwie pary poznały się właśnie w tej windzie. To świetna historia, ale nie argument.",
  ["síntesis", "decisión", "selección"],
  30,
  90,
  8,
);
planImages([
  {
    asset: "c2-u9-fridge-pl.webp",
    prompt:
      "Office kitchen in Warsaw on a Monday morning: an elegant director in her fifties in a blazer stands by an open fridge with a cherry yogurt and a spoon in her hand, frozen in embarrassed surprise, in the doorway a young dark-haired Spanish woman hides a one-page report behind her back, a man in his thirties studies the ceiling and a bespectacled accountant hugs a carton of plant milk, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 9A", b.save(), "unit 9 total", renumber(9, PL));
