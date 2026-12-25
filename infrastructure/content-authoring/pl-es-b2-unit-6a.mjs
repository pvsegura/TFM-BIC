// Polish for Spanish speakers — B2 unit 6A (Zrobiłaś się bardzo warszawska: verbs of change; zostać / stać się +
// instrumental, stać się / zrobić się + adjective, impersonal zrobiło się, zmienić się w, one-word change verbs)
// exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-6a.mjs
// No image block until b2-u6-wianki.webp (prompt in b2-unit-6a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(6, "pl-es-b2-unit-6-changes", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u6a-listen-tomek",
  "perceive",
  "Diálogo: ¿qué ha llegado a ser Tomek?",
  "Zostałeś…",
  ["Guía de montaña en los Tatra.", "Director de un banco.", "Profesor de yoga."],
);
b.mc(
  "pl-es-b2-u6a-listen-looks",
  "perceive",
  "Diálogo: ¿cómo ha cambiado el aspecto de Tomek?",
  "Schudłeś…",
  [
    "Ha adelgazado y se ha dejado barba.",
    "Ha engordado y se ha cortado el pelo.",
    "Se ha quedado calvo.",
  ],
);
b.mc(
  "pl-es-b2-u6a-listen-nowicka",
  "perceive",
  "Diálogo: ¿qué le ha pasado a la señora Nowicka?",
  "Stała się…",
  [
    "Le han salido canas y se ha convertido en una estrella de internet.",
    "Se ha mudado a Varsovia.",
    "Se ha jubilado y vive en la montaña.",
  ],
);
b.mc(
  "pl-es-b2-u6a-listen-boss",
  "perceive",
  "Diálogo: ¿qué ha sido del antiguo jefe de Lucía?",
  "Wyłysiał…",
  [
    "Se quedó calvo, se hizo budista y da clases de yoga.",
    "Llegó a director de un banco.",
    "Se hizo guía de montaña.",
  ],
);
b.tf(
  "pl-es-b2-u6a-listen-bartek",
  "perceive",
  "Diálogo: Bartek se ha vuelto muy divertido y espontáneo.",
  "Stał się…",
  false,
);
b.tf(
  "pl-es-b2-u6a-listen-red",
  "perceive",
  "Diálogo: Lucía se pone roja cuando Kasia le pregunta por Bartek.",
  "Czerwieni się.",
  true,
);
// CONECTAR
b.match(
  "pl-es-b2-u6a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["zapuścić brodę", "dejarse barba"],
    ["założyć konto", "abrir una cuenta"],
    ["fajerwerki", "los fuegos artificiales"],
    ["wianek", "la corona de flores"],
  ],
);
b.mc(
  "pl-es-b2-u6a-co-slychac",
  "connect",
  "Preguntas por una amiga común, Ania. ¿Qué dices?",
  "U + genitivo.",
  ["Co słychać u Ani?", "Co słychać Ania?", "Co słychać dla Ani?"],
);
b.mc("pl-es-b2-u6a-zamurowalo", "connect", "¿Qué significa Zamurowało mnie?", "Muro.", [
  "Me he quedado de piedra.",
  "Me han encerrado.",
  "Me he puesto muy serio.",
]);
b.tf("pl-es-b2-u6a-zwariowac", "connect", "Zwariować significa «volverse loco».", "Wariat.", true);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u6a-zostac",
  "structure",
  "«Se hizo médica.» ¿Qué eliges?",
  "Zostać + instrumental.",
  ["Została lekarką.", "Została lekarka.", "Zrobiła się lekarką."],
);
b.mc(
  "pl-es-b2-u6a-stac-sie",
  "structure",
  "«El pequeño pueblo se convirtió en un destino turístico.» ¿Qué eliges?",
  "Stać się + instrumental.",
  [
    "Mała wioska stała się popularnym kurortem.",
    "Mała wioska stała się popularny kurort.",
    "Mała wioska została się popularnym kurortem.",
  ],
);
b.mc(
  "pl-es-b2-u6a-zrobic-sie",
  "structure",
  "«Se ha hecho de noche.» ¿Qué eliges?",
  "Impersonal + adverbio.",
  ["Zrobiło się ciemno.", "Zrobiła się ciemna.", "Zrobiło się ciemne."],
);
b.mc(
  "pl-es-b2-u6a-one-verb",
  "structure",
  "«Se puso pálida cuando lo vio.» ¿Qué eliges?",
  "Un solo verbo.",
  [
    "Zbladła, kiedy go zobaczyła.",
    "Zrobiła się blado, kiedy go zobaczyła.",
    "Została bladą, kiedy go zobaczyła.",
  ],
);
b.match(
  "pl-es-b2-u6a-match-verbs",
  "structure",
  "Une cada verbo con su traducción.",
  "Verbos de cambio de una palabra.",
  [
    ["posiwieć", "encanecer"],
    ["wyłysieć", "quedarse calvo"],
    ["przytyć", "engordar"],
    ["wydorośleć", "hacerse mayor"],
  ],
);
b.gap(
  "pl-es-b2-u6a-gap-instr",
  "structure",
  "Completa con el instrumental: przewodnik, gwiazda, dyrektor.",
  "-em / -ą.",
  "Tomek został ___. Pani Nowicka stała się ___ internetu. Bartek został ___ banku.",
  [["przewodnikiem"], ["gwiazdą"], ["dyrektorem"]],
);
b.gap(
  "pl-es-b2-u6a-gap-past",
  "structure",
  "Completa en pasado: schudnąć (él), posiwieć (ella), zwariować (yo, mujer).",
  "Schudł, posiwiała…",
  "Tomek ___ dziesięć kilo. Babcia ___ bardzo wcześnie. Prawie ___ z tym hałasem!",
  [["schudł"], ["posiwiała"], ["zwariowałam"]],
);
b.mc(
  "pl-es-b2-u6a-zmienic",
  "structure",
  "«Se ha convertido en otra persona.» ¿Qué eliges?",
  "Zmienić się w + acusativo.",
  [
    "Zmienił się w innego człowieka.",
    "Zmienił się w innym człowieku.",
    "Zmienił się innym człowiekiem.",
  ],
);
b.mc(
  "pl-es-b2-u6a-dative",
  "structure",
  "«A él le entró frío.» ¿Qué eliges?",
  "Zrobiło się + dativo.",
  ["Zrobiło mu się zimno.", "Zrobił się zimno.", "Zrobiło go się zimno."],
);
b.tf(
  "pl-es-b2-u6a-zostal-nom",
  "structure",
  "Został lekarz es una frase correcta.",
  "Instrumental.",
  false,
);
b.order(
  "pl-es-b2-u6a-order-stal",
  "structure",
  "Ordena: Se volvió seriísimo y se convirtió en otra persona.",
  "Stać się, zmienić się w.",
  ["Stał się", "strasznie poważny", "i zmienił się", "w innego człowieka."],
);
b.order(
  "pl-es-b2-u6a-order-gwiazda",
  "structure",
  "Ordena: La señora Nowicka se ha convertido en una estrella de internet.",
  "Stać się + instrumental.",
  ["Pani Nowicka", "stała się", "gwiazdą", "internetu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u6a-translate-red",
  "transform",
  "Dilo en polaco (mujer): Me puse roja cuando vi la factura.",
  "Zaczerwienić się.",
  [
    "Zaczerwieniłam się, kiedy zobaczyłam rachunek.",
    "Zaczerwieniłam się, gdy zobaczyłam rachunek.",
    "Zaczerwieniłam się, kiedy zobaczyłam fakturę.",
  ],
);
b.ta(
  "pl-es-b2-u6a-translate-rich",
  "transform",
  "Dilo en polaco: Se hizo rico vendiendo pisos.",
  "Stać się / wzbogacić się.",
  [
    "Wzbogacił się na sprzedaży mieszkań.",
    "Stał się bogaty, sprzedając mieszkania.",
    "Wzbogacił się, sprzedając mieszkania.",
  ],
);
b.ta(
  "pl-es-b2-u6a-translate-blank",
  "transform",
  "Dilo en polaco (mujer): En el examen me quedé en blanco.",
  "Pustka w głowie.",
  ["Na egzaminie miałam pustkę w głowie.", "Miałam pustkę w głowie na egzaminie."],
);
b.ta(
  "pl-es-b2-u6a-translate-shy",
  "transform",
  "Dilo en polaco: Desde la mudanza, mi hermana se ha vuelto muy tímida.",
  "Zrobić się / stać się + adjetivo.",
  [
    "Od przeprowadzki moja siostra zrobiła się bardzo nieśmiała.",
    "Od przeprowadzki moja siostra stała się bardzo nieśmiała.",
    "Od przeprowadzki siostra zrobiła się bardzo nieśmiała.",
  ],
);
b.ta(
  "pl-es-b2-u6a-translate-director",
  "transform",
  "Dilo en polaco: Después de muchos años llegó a ser directora del colegio.",
  "Zostać + instrumental.",
  [
    "Po wielu latach została dyrektorką szkoły.",
    "Po wielu latach w końcu została dyrektorką szkoły.",
  ],
);
b.ta(
  "pl-es-b2-u6a-fix-error",
  "transform",
  "Corrige el error: Zrobiło się zimne i poszliśmy do domu.",
  "Adverbio en -o.",
  ["Zrobiło się zimno i poszliśmy do domu."],
);
// SONAR
b.mc("pl-es-b2-u6a-sound-schudl", "sound", "¿Cuántas sílabas tiene schudł?", "Ł final.", [
  "Una: [sjudw]",
  "Dos: [s-JUDW]",
  "Tres: [se-ju-dew]",
]);
b.mc(
  "pl-es-b2-u6a-sound-posiwiala",
  "sound",
  "¿Dónde va el acento en posiwiała?",
  "Penúltima sílaba.",
  ["po-si-WIA-ła", "PO-si-wia-ła", "po-si-wia-ŁA"],
);
b.tf(
  "pl-es-b2-u6a-sound-sie",
  "sound",
  "En zaczerwieniła się el acento va en NI, porque się no cuenta.",
  "Penúltima del verbo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u6a-culture-when",
  "culture",
  "Texto: ¿cuándo se celebran los Wianki?",
  "Najkrótsza noc.",
  [
    "En junio, cerca de la noche más corta del año.",
    "En Nochevieja.",
    "El primer domingo de agosto.",
  ],
);
b.mc(
  "pl-es-b2-u6a-culture-wreath",
  "culture",
  "Texto: según la tradición, ¿qué pasaba con el chico que sacaba una corona del agua?",
  "Wyłowił wianek…",
  [
    "Iba a casarse con la chica de la corona.",
    "Tenía mala suerte todo el año.",
    "Se convertía en jefe del pueblo.",
  ],
);
b.tf(
  "pl-es-b2-u6a-culture-fern",
  "culture",
  "Según la leyenda, quien encuentra el kwiat paproci se hace rico y feliz.",
  "Kwiat paproci.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u6a-write-reunion",
  "express",
  "Cuenta en polaco un reencuentro con antiguos compañeros: qué han llegado a ser, cómo ha cambiado su carácter y cómo reaccionaste.",
  "Comprueba: zostać + instrumental, stać się / zrobić się + adjetivo, verbos de una palabra (posiwiał, schudła…), zamurowało mnie.",
  "W zeszłym miesiącu byłam na spotkaniu klasowym. Wiele osób się zmieniło. Ania została prawniczką, a potem sędzią. Mój najlepszy kolega zrobił się bardzo spokojny, odkąd jest ojcem. Najbardziej nieśmiały chłopak w klasie stał się aktorem. Kiedy zobaczyłam go na scenie, zamurowało mnie. Nasz nauczyciel posiwiał, ale wcale się nie zestarzał. A kiedy ktoś pokazał zdjęcia z wycieczki, zaczerwieniłam się.",
  ["zostać + instrumental", "stać się / zrobić się", "verbos de una palabra", "zamurowało mnie"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u6a-write-myself",
  "express",
  "Describe en polaco cómo has cambiado tú en los últimos años: carácter, costumbres, reacciones.",
  "Comprueba: zrobiłem się / zrobiłam się…, zostałem / zostałam + instrumental, schudłem / przytyłam…, zmieniłem się w…",
  "W ostatnich pięciu latach bardzo się zmieniłam. Kiedyś denerwowałam się wszystkim, a teraz zrobiłam się spokojniejsza. Trzy lata temu zostałam wegetarianką i zaczęłam biegać, więc trochę schudłam. Kiedy straciłam pracę, myślałam, że to koniec, ale zostałam tłumaczką na własny rachunek i jestem bardziej zadowolona. Chyba trochę wydoroślałam. Ale wciąż czerwienię się, kiedy mówię publicznie.",
  ["zrobiłam się", "zostałam + instrumental", "schudłam / wydoroślałam", "stać się / zmienić się"],
  50,
  110,
  9,
);
console.log("B2 6A", b.save(), "unit 6 total", renumber(6, PL));
