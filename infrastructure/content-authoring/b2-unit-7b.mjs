// Spanish for Polish speakers — B2 unit 7B (Por la presente…: formal writing; nominalisation, formal connectors no
// obstante, asimismo, dado que, por consiguiente, a fin de que; EXPONE / SOLICITA; solicitar que + subjuntivo) exercises.
//   node infrastructure/content-authoring/b2-unit-7b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u7-letter.webp arrives
// (b2-u7-letter-pl.webp is the pl-es 7B photo, kept here so all B2 prompts live in plan.json).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(7, "es-b2-unit-7-formal", 400, B2);
// PERCIBIR
b.mc(
  "es-b2-u7b-listen-problem",
  "perceive",
  "Dialog: na co skarży się Marta?",
  "El bar de abajo…",
  [
    "Na głośną muzykę z tarasu baru do drugiej w nocy.",
    "Na zapach z kuchni restauracji.",
    "Na sąsiadów z trzeciego piętra.",
  ],
);
b.mc(
  "es-b2-u7b-listen-draft",
  "perceive",
  "Dialog: co Ola myśli o pierwszej wersji Marty?",
  "Parece un wasap.",
  ["Że wygląda jak wiadomość na WhatsAppie.", "Że jest idealna.", "Że jest za długa."],
);
b.mc(
  "es-b2-u7b-listen-noun",
  "perceive",
  "Dialog: jak Marta zamienia „desde que abrieron la terraza”?",
  "Sustantivo.",
  [
    "Desde la apertura de la terraza.",
    "Desde que la terraza fue abierta por ellos.",
    "Desde el abrir de la terraza.",
  ],
);
b.mc(
  "es-b2-u7b-listen-request",
  "perceive",
  "Dialog: o co Marta prosi w punkcie „solicita”?",
  "Una inspección.",
  ["O kontrolę godzin i poziomu hałasu.", "O zamknięcie baru na zawsze.", "O odszkodowanie."],
);
b.tf(
  "es-b2-u7b-listen-neighbours",
  "perceive",
  "Dialog: sąsiedzi z trzeciego piętra są gotowi podpisać pismo.",
  "Están dispuestos.",
  true,
);
b.tf(
  "es-b2-u7b-listen-post",
  "perceive",
  "Dialog: Marta wyśle pismo zwykłym listem bez rejestracji.",
  "Sede electrónica.",
  false,
);
// CONECTAR
b.match(
  "es-b2-u7b-match-verbs",
  "connect",
  "Połącz czasownik potoczny z formalnym.",
  "Język urzędowy.",
  [
    ["hacer", "realizar"],
    ["pedir", "solicitar"],
    ["decir", "comunicar"],
    ["mandar", "remitir"],
  ],
);
b.mc("es-b2-u7b-expone", "connect", "Co piszesz w części EXPONE?", "Struktura instancia.", [
  "Fakty, w punktach.",
  "Prośbę.",
  "Formułę pożegnalną.",
]);
b.mc("es-b2-u7b-titular", "connect", "Jak formalnie nazwiesz właściciela baru?", "El dueño → …", [
  "El titular del local.",
  "El jefe del bar.",
  "El tío del bar.",
]);
b.tf(
  "es-b2-u7b-registro",
  "connect",
  "Registro de entrada to numer, który potwierdza, że urząd przyjął twoje pismo.",
  "Quedar registrado.",
  true,
);
// ESTRUCTURAR
b.match(
  "es-b2-u7b-match-nouns",
  "structure",
  "Połącz czasownik z rzeczownikiem.",
  "Nominalizacja.",
  [
    ["abrir", "la apertura"],
    ["cerrar", "el cierre"],
    ["instalar", "la instalación"],
    ["aumentar", "el aumento"],
  ],
);
b.mc(
  "es-b2-u7b-no-obstante",
  "structure",
  "„Rozmawiałam z właścicielem; niemniej jednak sytuacja się nie zmieniła.” Co wybierasz?",
  "Kontrast.",
  [
    "He hablado con el titular; no obstante, la situación no ha cambiado.",
    "He hablado con el titular; asimismo, la situación no ha cambiado.",
    "He hablado con el titular; por consiguiente, la situación no ha cambiado.",
  ],
);
b.mc(
  "es-b2-u7b-asimismo",
  "structure",
  "Chcesz dodać informację. Który spójnik wybierasz?",
  "Ponadto.",
  ["Asimismo", "No obstante", "Sin embargo"],
);
b.mc(
  "es-b2-u7b-dado-que",
  "structure",
  "Formalnie: „Ponieważ sytuacja dotyczy całego budynku…”",
  "Przyczyna.",
  [
    "Dado que la situación afecta a todo el edificio…",
    "Así que la situación afecta a todo el edificio…",
    "Asimismo la situación afecta a todo el edificio…",
  ],
);
b.gap(
  "es-b2-u7b-gap-subj",
  "structure",
  "Uzupełnij w presente de subjuntivo: realizar, revisar, informar (ustedes).",
  "Solicitar / rogar que + subjuntivo.",
  "Solicito que se ___ una inspección. Pido que se ___ el horario de cierre. Ruego que me ___ de la decisión.",
  [["realice"], ["revise"], ["informen"]],
);
b.gap(
  "es-b2-u7b-gap-nominal",
  "structure",
  "Uzupełnij rzeczownikiem: abrir, molestar (l. mn.), cerrar.",
  "Nominalizacja.",
  "Desde la ___ del local, hay ruido. Los vecinos han manifestado las mismas ___. Solicito que se compruebe el horario de ___.",
  [["apertura"], ["molestias"], ["cierre"]],
);
b.mc(
  "es-b2-u7b-a-fin-de",
  "structure",
  "„Zwróciłam się do właściciela, aby rozwiązać problem.” Co wybierasz?",
  "A fin de + bezokolicznik.",
  [
    "Me he dirigido al titular a fin de solucionar el problema.",
    "Me he dirigido al titular a fin solucionar el problema.",
    "Me he dirigido al titular a fin de que solucionar el problema.",
  ],
);
b.mc(
  "es-b2-u7b-closing",
  "structure",
  "Którą formułą kończysz pismo do urzędu?",
  "Formuła końcowa.",
  ["Sin otro particular, le saluda atentamente.", "¡Un abrazo fuerte!", "Venga, hasta luego."],
);
b.tf(
  "es-b2-u7b-indicative",
  "structure",
  "Solicito que se realiza una inspección to poprawne zdanie.",
  "Subjuntivo.",
  false,
);
b.tf(
  "es-b2-u7b-que",
  "structure",
  "W instancia każdy punkt EXPONE zwykle zaczyna się od que: Primero: que…",
  "Struktura.",
  true,
);
b.order(
  "es-b2-u7b-order-solicita",
  "structure",
  "Ułóż: Wnoszę o przeprowadzenie kontroli poziomu hałasu.",
  "Solicitar que + subjuntivo.",
  ["Solicito", "que se realice", "una inspección", "del nivel de ruido."],
);
b.order(
  "es-b2-u7b-order-presente",
  "structure",
  "Ułóż: Niniejszym zwracam się do Państwa w związku z hałasem z lokalu.",
  "Por la presente.",
  ["Por la presente", "me dirijo a ustedes", "en relación con", "el ruido del local."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u7b-to-formal-1",
  "transform",
  "Zamień na formalnie (nominalizacja): Desde que abrieron la terraza, no puedo dormir.",
  "Desde la apertura…",
  [
    "Desde la apertura de la terraza, no puedo descansar.",
    "Desde la apertura de la terraza, no puedo dormir.",
    "Desde la apertura de la terraza no puedo descansar.",
  ],
);
b.ta(
  "es-b2-u7b-to-formal-2",
  "transform",
  "Zamień na formalnie: Hablé con el dueño, pero no hizo nada.",
  "No obstante.",
  [
    "He hablado con el titular del local; no obstante, la situación no ha cambiado.",
    "Hablé con el propietario; no obstante, no hizo nada.",
    "He hablado con el propietario; no obstante, no ha hecho nada.",
    "Hablé con el titular del local; no obstante, no hizo nada.",
  ],
);
b.ta(
  "es-b2-u7b-to-formal-3",
  "transform",
  "Zamień na formalnie: ¿Podéis mirar el horario del bar?",
  "Solicito que…",
  [
    "Solicito que se revise el horario del local.",
    "Solicito que se compruebe el horario del local.",
    "Solicito que se revise el horario del bar.",
  ],
);
b.ta(
  "es-b2-u7b-to-colloquial",
  "transform",
  "Zamień na potocznie: Asimismo, los vecinos han manifestado las mismas molestias.",
  "Además…",
  [
    "Además, a los vecinos también les molesta.",
    "Además, los vecinos también se quejan.",
    "Y a los vecinos también les molesta.",
  ],
);
b.ta(
  "es-b2-u7b-translate-wait",
  "transform",
  "Powiedz po hiszpańsku formalnie: Oczekuję na Państwa odpowiedź.",
  "Quedar a la espera.",
  ["Quedo a la espera de su respuesta."],
);
b.ta(
  "es-b2-u7b-fix-error",
  "transform",
  "Popraw błąd: Pero, asimismo, el problema continúa.",
  "Kontrast.",
  ["No obstante, el problema continúa.", "Sin embargo, el problema continúa."],
);
// SONAR
b.mc("es-b2-u7b-sound-cion", "sound", "Gdzie jest akcent w inspección?", "-ción.", [
  "Na ostatniej sylabie: [ins-pek-θION]",
  "Na pierwszej: [INS-pek-θion]",
  "Na środkowej: [ins-PEK-θion]",
]);
b.mc("es-b2-u7b-sound-apertura", "sound", "Gdzie jest akcent w apertura?", "Słowo na samogłoskę.", [
  "[a-per-TU-ra]",
  "[A-per-tu-ra]",
  "[a-per-tu-RA]",
]);
b.tf(
  "es-b2-u7b-sound-asimismo",
  "sound",
  "Asimismo to jedno słowo z akcentem na MIS: [a-si-MIS-mo].",
  "Jedno słowo.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u7b-culture-where",
  "culture",
  "Jak można złożyć pismo do hiszpańskiego urzędu?",
  "Registro.",
  [
    "Osobiście w rejestrze albo przez sede electrónica.",
    "Tylko osobiście, w kolejce.",
    "Tylko przez telefon.",
  ],
);
b.mc(
  "es-b2-u7b-culture-reading",
  "culture",
  "Tekst: co zrobiła Marta, zanim napisała do urzędu?",
  "En dos ocasiones…",
  [
    "Dwa razy rozmawiała z właścicielem lokalu.",
    "Zadzwoniła na policję.",
    "Napisała opinię w internecie.",
  ],
);
b.tf(
  "es-b2-u7b-culture-ordenanzas",
  "culture",
  "Przepisy o hałasie (ordenanzas) są takie same we wszystkich gminach Hiszpanii.",
  "Cada ayuntamiento.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u7b-write-instancia",
  "express",
  "Napisz krótkie pismo do ratusza o problemie w twojej okolicy (zepsuta latarnia, śmieci, hałas) według struktury EXPONE / SOLICITA.",
  "Sprawdź: dane, EXPONE z punktami (Primero: que…), nominalizacja, dwa spójniki formalne, SOLICITA: que + subjuntivo, formuła końcowa.",
  "Ana López, con domicilio en la calle Cuba de Valencia, EXPONE: Primero: que desde el 3 de septiembre la farola situada frente al número 12 no funciona. Segundo: que, dado que la calle es muy oscura, varios vecinos han sufrido caídas. Asimismo, la avería se comunicó por teléfono hace dos semanas; no obstante, no se ha reparado. SOLICITA: que se proceda a la reparación de la farola a la mayor brevedad posible. Quedo a la espera de su respuesta. Atentamente, Ana López.",
  ["EXPONE / SOLICITA", "nominalización", "no obstante / asimismo / dado que", "que + subjuntivo"],
  60,
  120,
  9,
);
b.write(
  "es-b2-u7b-write-client",
  "express",
  "Napisz formalny mail do klienta w imieniu firmy: przepraszasz za opóźnienie i proponujesz rozwiązanie.",
  "Sprawdź: Estimado/a…, en relación con, nominalizacja (el retraso, la entrega), no obstante, por consiguiente, a fin de que + subjuntivo, formuła końcowa.",
  "Estimada señora Fernández: Me dirijo a usted en relación con la traducción del contrato. Lamentamos comunicarle que la entrega sufrirá un retraso de dos días debido a un problema técnico. No obstante, el texto ya está revisado en un ochenta por ciento. Por consiguiente, le proponemos enviarle hoy una primera parte a fin de que su equipo pueda empezar a trabajar. Quedamos a su disposición para cualquier consulta. Atentamente, Marta Nowak.",
  [
    "en relación con",
    "nominalización",
    "no obstante / por consiguiente",
    "a fin de que + subjuntivo",
  ],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u7-letter.webp",
    prompt:
      "Late evening in a small Valencia flat: a young dark-haired Spanish woman in pyjamas sits at a desk by an open balcony door with a laptop, frowning in concentration, while a blonde friend leans over her shoulder pointing at the screen; through the balcony, the warm lights of a busy bar terrace below with people at tables, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
  {
    asset: "b2-u7-letter-pl.webp",
    prompt:
      "Late evening in a flat in an old Warsaw tenement: a dark-haired Spanish woman in a sweatshirt sits at a kitchen table with a laptop and a cup of tea, typing with a determined face, while a blonde Polish friend reads a printed document beside her; through the window, the glowing sign-free entrance of a pub on the ground floor across the courtyard, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
]);
console.log("B2 7B", b.save(), "unit 7 total", renumber(7, B2));
