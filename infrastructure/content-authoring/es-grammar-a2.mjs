// Writes the Spanish grammar reference beyond A1 for Polish speakers
// (content/languages/es/grammar/es-ref-*.json), explained in Polish. Topics of A2 carry their level;
// later ones carry none, because B1 is not available yet and a published topic must not name an
// unavailable level: their description says for which level they are.
//   node infrastructure/content-authoring/es-grammar-a2.mjs
import fs from "node:fs";

const DIR = "content/languages/es/grammar";
const topics = [];
let order = 200;
const P = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ustedes"];
const ex = (text, translation, note) => ({ text, translation, ...(note ? { note } : {}) });
const table = (columns, rows, caption) => ({ ...(caption ? { caption } : {}), columns, rows });
const conj = (verbs, caption) =>
  table(
    ["Osoba", ...verbs.map((v) => v[0])],
    P.map((p, i) => [p, ...verbs.map((v) => v[1].split(" ")[i].replaceAll("_", " "))]),
    caption,
  );
function topic(id, level, category, title, description, sections) {
  order += 10;
  topics.push({
    schemaVersion: 1,
    id: `es-ref-${id}`,
    languageId: "es",
    status: "published",
    order,
    category,
    ...(level ? { levelId: level } : {}),
    instructionLanguage: "pl",
    title,
    description,
    sections,
  });
}

// ── A2 ───────────────────────────────────────────────────────────────────────────────────────

topic(
  "gerund",
  "a2",
  "verbs",
  "Estar + gerundio: co robisz w tej chwili",
  "Czynność w toku: estoy comiendo.",
  [
    {
      text: "Estar + gerundio mówi, że czynność trwa właśnie teraz: Estoy comiendo (właśnie jem). Gerundio tworzymy, zamieniając końcówkę -ar na -ando, a -er i -ir na -iendo. Forma jest nieodmienna: zmienia się tylko estar. Po polsku używamy tu zwykłego czasu teraźniejszego, dlatego Polacy często o tej konstrukcji zapominają.",
      table: table(
        ["Bezokolicznik", "Gerundio", "Przykład"],
        [
          ["hablar", "hablando", "Estoy hablando por teléfono."],
          ["comer", "comiendo", "Estamos comiendo."],
          ["escribir", "escribiendo", "Está escribiendo un mensaje."],
          ["leer", "leyendo", "¿Qué estás leyendo?"],
          ["dormir", "durmiendo", "Los niños están durmiendo."],
          ["pedir", "pidiendo", "Están pidiendo la cuenta."],
          ["decir", "diciendo", "¿Qué estás diciendo?"],
        ],
      ),
    },
    {
      heading: "Kiedy nie używać",
      text: "Nie używamy tej formy, gdy mówimy o planach (inaczej niż w angielskim) ani o stanach takich jak saber, tener czy querer. „Jutro wyjeżdżam” to Mañana me voy, a nie Mañana me estoy yendo. Zaimki stoją przed estar albo doczepiają się do gerundio: Me estoy duchando = Estoy duchándome.",
      examples: [
        ex("No puedo hablar, estoy conduciendo.", "Nie mogę rozmawiać, prowadzę."),
        ex("Está lloviendo.", "Pada deszcz."),
        ex(
          "Llevo dos años estudiando español.",
          "Uczę się hiszpańskiego od dwóch lat.",
          "Llevar + czas + gerundio: jak długo coś trwa.",
        ),
      ],
    },
  ],
);

topic(
  "present-perfect",
  "a2",
  "verbs",
  "Pretérito perfecto: he hablado",
  "Przeszłość związana z teraźniejszością.",
  [
    {
      text: "Pretérito perfecto składa się z haber w czasie teraźniejszym i nieodmiennego imiesłowu (participio). Imiesłów tworzymy, zamieniając -ar na -ado, a -er i -ir na -ido. Haber i imiesłowu nie wolno rozdzielać: No he comido, nigdy No he yo comido ani He no comido.",
      table: conj([
        ["hablar", "he_hablado has_hablado ha_hablado hemos_hablado habéis_hablado han_hablado"],
        ["comer", "he_comido has_comido ha_comido hemos_comido habéis_comido han_comido"],
        ["vivir", "he_vivido has_vivido ha_vivido hemos_vivido habéis_vivido han_vivido"],
      ]),
    },
    {
      heading: "Nieregularne imiesłowy",
      table: table(
        ["Bezokolicznik", "Imiesłów", "Bezokolicznik", "Imiesłów"],
        [
          ["hacer", "hecho", "escribir", "escrito"],
          ["decir", "dicho", "abrir", "abierto"],
          ["ver", "visto", "poner", "puesto"],
          ["volver", "vuelto", "romper", "roto"],
          ["morir", "muerto", "cubrir", "cubierto"],
        ],
      ),
    },
    {
      heading: "Kiedy używać",
      text: "W Hiszpanii używamy go, gdy okres, o którym mówimy, jeszcze trwa (hoy, esta semana, este año) oraz gdy pytamy o doświadczenia bez podania daty (alguna vez, nunca, ya, todavía no). Na Wyspach Kanaryjskich i w dużej części Ameryki Łacińskiej w tych sytuacjach częściej usłyszysz pretérito indefinido: Hoy comí tarde.",
      examples: [
        ex("Hoy he trabajado mucho.", "Dzisiaj dużo pracowałem / pracowałam."),
        ex("¿Has estado alguna vez en Sevilla?", "Byłeś / byłaś kiedyś w Sewilli?"),
        ex("Todavía no hemos cenado.", "Jeszcze nie jedliśmy kolacji."),
        ex(
          "Ya he visto esa película.",
          "Już widziałem / widziałam ten film.",
          "Imiesłów się nie zmienia: kobieta też mówi he visto.",
        ),
      ],
    },
  ],
);

topic(
  "past-simple",
  "a2",
  "verbs",
  "Pretérito indefinido: hablé, comí, fui",
  "Zakończone wydarzenia w przeszłości.",
  [
    {
      text: "Pretérito indefinido opowiada o wydarzeniach zakończonych w zamkniętym okresie: ayer, la semana pasada, en 2019, hace dos años. Czasowniki na -er i -ir mają te same końcówki. Akcent w pierwszej i trzeciej osobie jest bardzo ważny: hablo to „mówię”, a habló to „powiedział”.",
      table: conj([
        ["hablar", "hablé hablaste habló hablamos hablasteis hablaron"],
        ["comer", "comí comiste comió comimos comisteis comieron"],
        ["vivir", "viví viviste vivió vivimos vivisteis vivieron"],
      ]),
    },
    {
      heading: "Najważniejsze nieregularne",
      text: "Ser i ir mają identyczne formy; znaczenie wynika z kontekstu: Fui al cine (poszedłem do kina), Fue un buen día (to był dobry dzień).",
      table: conj([
        ["ser / ir", "fui fuiste fue fuimos fuisteis fueron"],
        ["hacer", "hice hiciste hizo hicimos hicisteis hicieron"],
        ["dar", "di diste dio dimos disteis dieron"],
      ]),
    },
    {
      heading: "Czasowniki ze zmienionym tematem",
      text: "Te czasowniki mają wspólne końcówki: -e, -iste, -o, -imos, -isteis, -ieron i nie mają akcentu graficznego. Gdy temat kończy się na j, w trzeciej osobie liczby mnogiej jest -eron: dijeron, trajeron.",
      table: table(
        ["Bezokolicznik", "Temat", "yo", "ellos"],
        [
          ["tener", "tuv-", "tuve", "tuvieron"],
          ["estar", "estuv-", "estuve", "estuvieron"],
          ["poder", "pud-", "pude", "pudieron"],
          ["poner", "pus-", "puse", "pusieron"],
          ["saber", "sup-", "supe", "supieron"],
          ["venir", "vin-", "vine", "vinieron"],
          ["querer", "quis-", "quise", "quisieron"],
          ["decir", "dij-", "dije", "dijeron"],
          ["traer", "traj-", "traje", "trajeron"],
        ],
      ),
      examples: [
        ex("Ayer fuimos a la playa.", "Wczoraj poszliśmy na plażę."),
        ex("Nací en 1990.", "Urodziłem / urodziłam się w 1990 roku."),
        ex("¿Qué hiciste el sábado?", "Co robiłeś / robiłaś w sobotę?"),
      ],
    },
  ],
);

topic(
  "imperfect",
  "a2",
  "verbs",
  "Pretérito imperfecto: hablaba, comía",
  "Zwyczaje, opisy i tło w przeszłości.",
  [
    {
      text: "Imperfecto opisuje przeszłość „od środka”: jak było, co się zwykle robiło, co trwało, gdy coś się wydarzyło. Często odpowiada mu polski czasownik niedokonany: „mieszkałem”, „jeździliśmy”. To najłatwiejszy czas przeszły: ma tylko trzy czasowniki nieregularne, ser, ir i ver.",
      table: conj([
        ["hablar", "hablaba hablabas hablaba hablábamos hablabais hablaban"],
        ["comer", "comía comías comía comíamos comíais comían"],
        ["ser", "era eras era éramos erais eran"],
        ["ir", "iba ibas iba íbamos ibais iban"],
        ["ver", "veía veías veía veíamos veíais veían"],
      ]),
    },
    {
      heading: "Trzy najczęstsze użycia",
      examples: [
        ex(
          "De pequeña vivía en Gdansk.",
          "Jako dziecko mieszkałam w Gdańsku.",
          "Sytuacja, która trwała w przeszłości.",
        ),
        ex(
          "Todos los veranos íbamos al mar.",
          "Każdego lata jeździliśmy nad morze.",
          "Zwyczaj, powtarzająca się czynność.",
        ),
        ex(
          "Era tarde y hacía frío.",
          "Było późno i zimno.",
          "Opis, tło opowieści: godzina, pogoda, wygląd, nastrój.",
        ),
      ],
    },
    {
      heading: "Grzeczna prośba",
      text: "Imperfecto łagodzi też prośbę, podobnie jak polskie „chciałem zapytać”: Quería una mesa para dos, por favor.",
    },
  ],
);

topic(
  "past-tenses-choice",
  "a2",
  "verbs",
  "Który czas przeszły wybrać?",
  "Perfecto, indefinido i imperfecto obok siebie.",
  [
    {
      text: "Najpierw zadaj sobie pytanie: opowiadam wydarzenie czy opisuję sytuację? Opis i zwyczaj to imperfecto. Wydarzenie w okresie, który się skończył, to indefinido, a w okresie, który jeszcze trwa, to perfecto. Polski aspekt pomaga, ale nie rozstrzyga: „mieszkałem tam dwa lata” to czasownik niedokonany, a po hiszpańsku Viví allí dos años, bo okres jest zamknięty.",
      table: table(
        ["Pytanie", "Czas", "Typowe słowa", "Przykład"],
        [
          [
            "Jak było? Co się zwykle robiło?",
            "imperfecto",
            "antes, siempre, de pequeño",
            "Antes fumaba mucho.",
          ],
          [
            "Co się wydarzyło (okres zamknięty)?",
            "indefinido",
            "ayer, en 2020, hace un mes",
            "Ayer cené fuera.",
          ],
          [
            "Co się wydarzyło (okres trwa)?",
            "perfecto",
            "hoy, esta semana, ya",
            "Hoy he cenado fuera.",
          ],
        ],
      ),
    },
    {
      heading: "Razem w jednym zdaniu",
      text: "Imperfecto maluje tło, a indefinido wprowadza wydarzenie, które je przerywa.",
      examples: [
        ex("Dormía cuando sonó el teléfono.", "Spałem, kiedy zadzwonił telefon."),
        ex(
          "Como llovía, nos quedamos en casa.",
          "Ponieważ padało, zostaliśmy w domu.",
          "Padało: tło. Zostaliśmy: decyzja, wydarzenie.",
        ),
      ],
    },
    {
      heading: "To samo słowo, inne znaczenie",
      table: table(
        ["Imperfecto", "Znaczenie", "Indefinido", "Znaczenie"],
        [
          ["sabía", "wiedziałem", "supe", "dowiedziałem się"],
          ["conocía", "znałem", "conocí", "poznałem"],
          ["quería", "chciałem", "no quise", "odmówiłem, nie zechciałem"],
          ["podía", "mogłem", "pude", "udało mi się"],
        ],
      ),
    },
  ],
);

topic(
  "object-pronouns",
  "a2",
  "pronouns",
  "Zaimki lo, la, le, se: go, ją, jemu, jej",
  "Dopełnienie bliższe i dalsze oraz ich kolejność.",
  [
    {
      text: "Dopełnienie bliższe (kogo? co?) i dalsze (komu? czemu?) różnią się tylko w trzeciej osobie. Zaimek stoi przed odmienionym czasownikiem: Lo veo (widzę go). Doczepia się na końcu bezokolicznika, gerundio i trybu rozkazującego twierdzącego: verlo, viéndolo, míralo.",
      table: table(
        ["Osoba", "Bliższe (kogo? co?)", "Dalsze (komu?)"],
        [
          ["yo", "me", "me"],
          ["tú", "te", "te"],
          ["él / usted", "lo (osoba też: le)", "le"],
          ["ella / usted", "la", "le"],
          ["nosotros", "nos", "nos"],
          ["vosotros", "os", "os"],
          ["ellos / ustedes", "los", "les"],
          ["ellas / ustedes", "las", "les"],
        ],
      ),
    },
    {
      heading: "Dwa zaimki naraz",
      text: "Najpierw „komu”, potem „co”: Te lo doy (daję ci to). Gdy spotykają się dwa zaimki trzeciej osoby, le i les zmieniają się w se: nie le lo doy, ale Se lo doy (daję mu / jej / im to).",
      examples: [
        ex("—¿Tienes las llaves? —Sí, las tengo.", "—Masz klucze? —Tak, mam je."),
        ex("¿Me lo puedes explicar?", "Możesz mi to wyjaśnić?"),
        ex("Se lo digo mañana.", "Powiem mu / jej to jutro."),
        ex(
          "A Marta le gusta el regalo.",
          "Marcie podoba się prezent.",
          "Hiszpański często powtarza dopełnienie dalsze: a Marta… le.",
        ),
      ],
    },
  ],
);

topic(
  "comparatives",
  "a2",
  "adjectives",
  "Porównania: más que, menos que, tan como",
  "Stopień wyższy, równy i najwyższy.",
  [
    {
      text: "Hiszpański nie ma odpowiednika polskiego -szy: przymiotnik się nie zmienia, a stopień pokazują más (bardziej) i menos (mniej). „Niż” to que, a przy liczbach de: más de cien euros (ponad sto euro).",
      table: table(
        ["Porównanie", "Budowa", "Przykład"],
        [
          ["więcej / bardziej niż", "más … que", "Madrid es más grande que Toledo."],
          ["mniej niż", "menos … que", "El tren es menos caro que el avión."],
          ["taki sam jak (cecha)", "tan … como", "Ana es tan alta como su madre."],
          ["tyle samo co (ilość)", "tanto/-a/-os/-as … como", "Tengo tantos libros como tú."],
          ["najbardziej", "el / la más … de", "Es la calle más bonita de la ciudad."],
          ["bardzo, niezwykle", "-ísimo / -ísima", "Está riquísimo."],
        ],
      ),
    },
    {
      heading: "Nieregularne",
      table: table(
        ["Przymiotnik", "Stopień wyższy", "Uwaga"],
        [
          ["bueno", "mejor", "lepszy; nie más bueno (o jakości)"],
          ["malo", "peor", "gorszy"],
          ["grande", "mayor / más grande", "mayor: starszy lub ważniejszy; más grande: większy"],
          ["pequeño", "menor / más pequeño", "menor: młodszy; más pequeño: mniejszy"],
        ],
      ),
      examples: [
        ex("Mi hermano es mayor que yo.", "Mój brat jest starszy ode mnie."),
        ex("Este café es mejor que el otro.", "Ta kawa jest lepsza niż tamta."),
      ],
    },
  ],
);

topic(
  "future",
  "a2",
  "verbs",
  "Czas przyszły: hablaré, tendré",
  "Futuro simple oraz jego nieregularne tematy.",
  [
    {
      text: "Futuro tworzymy inaczej niż inne czasy: końcówki dodajemy do całego bezokolicznika i są one takie same dla wszystkich czasowników: -é, -ás, -á, -emos, -éis, -án.",
      table: conj([
        ["hablar", "hablaré hablarás hablará hablaremos hablaréis hablarán"],
        ["comer", "comeré comerás comerá comeremos comeréis comerán"],
        ["tener", "tendré tendrás tendrá tendremos tendréis tendrán"],
      ]),
    },
    {
      heading: "Nieregularne tematy",
      table: table(
        ["Bezokolicznik", "yo", "Bezokolicznik", "yo"],
        [
          ["tener", "tendré", "poder", "podré"],
          ["poner", "pondré", "saber", "sabré"],
          ["venir", "vendré", "haber", "habré"],
          ["salir", "saldré", "querer", "querré"],
          ["hacer", "haré", "decir", "diré"],
        ],
      ),
    },
    {
      heading: "Futuro, ir a czy czas teraźniejszy?",
      text: "O planach mówimy najczęściej ir a + bezokolicznik (Voy a llamar a mi madre) albo czasem teraźniejszym (Mañana trabajo). Futuro pasuje do prognoz, obietnic i przypuszczeń. Może też wyrażać domysł o teraźniejszości: Serán las ocho (jest chyba ósma).",
      examples: [
        ex("Mañana lloverá en el norte.", "Jutro na północy będzie padać."),
        ex("Te llamaré, te lo prometo.", "Zadzwonię, obiecuję."),
        ex("¿Dónde estará Pablo?", "Gdzie może być Pablo?", "Przypuszczenie, nie przyszłość."),
      ],
    },
  ],
);

topic("por-para", "a2", "prepositions", "Por czy para?", "Przyczyna i droga albo cel i termin.", [
  {
    text: "Oba przyimki tłumaczymy często jako „dla”, „za” albo „przez”, dlatego lepiej pamiętać o ich sensie. Para patrzy do przodu: na cel, odbiorcę, termin. Por patrzy wstecz lub dookoła: na przyczynę, drogę, wymianę, środek.",
    table: table(
      ["Para", "Przykład", "Por", "Przykład"],
      [
        ["cel (żeby)", "Estudio para aprobar.", "przyczyna (z powodu)", "Lo hago por ti."],
        ["odbiorca (dla)", "Es un regalo para Eva.", "wymiana (za)", "Lo compré por 20 euros."],
        ["termin (na)", "Es para el lunes.", "przybliżone miejsce i czas", "Vive por aquí."],
        ["kierunek (do)", "Salgo para Madrid.", "droga (przez)", "Pasamos por el centro."],
        ["opinia (według)", "Para mí, es caro.", "środek (przez)", "Te llamo por teléfono."],
        ["praca u kogoś", "Trabaja para un banco.", "częstość (na)", "Dos veces por semana."],
      ],
    ),
  },
  {
    heading: "Porównaj",
    examples: [
      ex("Lo hago para ti.", "Robię to dla ciebie.", "Dostaniesz to: odbiorca."),
      ex("Lo hago por ti.", "Robię to ze względu na ciebie.", "Jesteś powodem."),
      ex("Gracias por todo.", "Dziękuję za wszystko.", "Po gracias zawsze por."),
    ],
  },
  {
    heading: "Gotowe wyrażenia",
    text: "Warto zapamiętać w całości: por favor (proszę), por fin (wreszcie), por ejemplo (na przykład), por supuesto (oczywiście), por la mañana (rano), por si acaso (na wszelki wypadek), para siempre (na zawsze), para nada (wcale nie).",
  },
]);

topic(
  "negative-indefinite",
  "a2",
  "pronouns",
  "Alguien, nadie, algo, nada, alguno, ninguno",
  "Zaimki nieokreślone i podwójne przeczenie.",
  [
    {
      text: "Tak jak w polskim, przeczenie jest podwójne: No veo a nadie (nikogo nie widzę). Różnica: gdy słowo przeczące stoi przed czasownikiem, no znika: Nadie lo sabe (nikt tego nie wie), nigdy Nadie no lo sabe.",
      table: table(
        ["O czym", "Twierdzenie", "Przeczenie"],
        [
          ["osoby", "alguien (ktoś)", "nadie (nikt)"],
          ["rzeczy", "algo (coś)", "nada (nic)"],
          ["jeden z grupy", "alguno/-a/-os/-as (jakiś)", "ninguno/-a (żaden)"],
          ["czas", "alguna vez (kiedyś)", "nunca (nigdy)"],
          ["też", "también (też)", "tampoco (też nie)"],
        ],
      ),
    },
    {
      heading: "Algún, ningún",
      text: "Przed rzeczownikiem męskim w liczbie pojedynczej alguno i ninguno skracają się do algún i ningún: ningún problema. Ninguno prawie zawsze występuje w liczbie pojedynczej: No tengo ningún libro (nie mam żadnych książek).",
      examples: [
        ex("¿Hay alguien en casa?", "Czy jest ktoś w domu?"),
        ex("No he comprado nada.", "Nic nie kupiłem / kupiłam."),
        ex(
          "No conozco a nadie aquí.",
          "Nikogo tu nie znam.",
          "Alguien i nadie jako dopełnienie mają przed sobą a.",
        ),
      ],
    },
  ],
);

topic(
  "periphrases",
  "a2",
  "verbs",
  "Tener que, hay que, acabar de, volver a…",
  "Konstrukcje dwóch czasowników, których używa się codziennie.",
  [
    {
      text: "Hiszpański chętnie łączy odmieniony czasownik z bezokolicznikiem lub gerundio. Całość ma własne znaczenie, które po polsku oddajemy zwykle jednym słowem.",
      table: table(
        ["Konstrukcja", "Znaczenie", "Przykład"],
        [
          ["tener que + inf.", "musieć", "Tengo que irme."],
          ["hay que + inf.", "trzeba", "Hay que pagar aquí."],
          ["deber + inf.", "powinien, mieć obowiązek", "Debes descansar."],
          ["acabar de + inf.", "dopiero co", "Acabo de llegar."],
          ["volver a + inf.", "znowu coś zrobić", "Vuelve a llamar."],
          ["empezar a + inf.", "zacząć", "Empieza a llover."],
          ["dejar de + inf.", "przestać", "He dejado de fumar."],
          ["seguir + gerundio", "nadal coś robić", "Sigo viviendo aquí."],
          ["soler + inf.", "zwykle coś robić", "Suelo cenar a las nueve."],
        ],
      ),
    },
    {
      heading: "Uwaga na przeczenie",
      text: "No hay que znaczy „nie trzeba”, ale często także „nie należy”; No tienes que to „nie musisz”. Gdy coś jest zabronione, powiedz No se puede albo No debes.",
      examples: [
        ex("No tienes que venir.", "Nie musisz przychodzić."),
        ex("Aquí no se puede aparcar.", "Tu nie wolno parkować."),
      ],
    },
  ],
);

// ── Beyond A2 (no level: B1 is not available yet) ────────────────────────────────────────────

topic(
  "conditional",
  null,
  "verbs",
  "Condicional: hablaría, me gustaría",
  "Tryb przypuszczający i grzeczne prośby. Dla poziomu A2+/B1.",
  [
    {
      text: "Condicional odpowiada polskiemu „-by”: hablaría = mówiłbym / mówiłabym. Tak jak w futuro, końcówki dodajemy do całego bezokolicznika (-ía, -ías, -ía, -íamos, -íais, -ían), a nieregularne tematy są te same co w futuro: tendría, haría, podría, diría.",
      table: conj([
        ["hablar", "hablaría hablarías hablaría hablaríamos hablaríais hablarían"],
        ["poder", "podría podrías podría podríamos podríais podrían"],
        ["hacer", "haría harías haría haríamos haríais harían"],
      ]),
    },
    {
      heading: "Kiedy używać",
      examples: [
        ex("Me gustaría reservar una mesa.", "Chciałbym / chciałabym zarezerwować stolik."),
        ex("¿Podría ayudarme?", "Czy mógłby Pan / mogłaby Pani mi pomóc?", "Grzeczna prośba."),
        ex("Yo que tú, hablaría con ella.", "Na twoim miejscu porozmawiałbym z nią.", "Rada."),
        ex(
          "Dijo que vendría.",
          "Powiedział, że przyjdzie.",
          "Przyszłość widziana z przeszłości; po polsku zostaje czas przyszły.",
        ),
      ],
    },
  ],
);

topic(
  "subjunctive-forms",
  null,
  "verbs",
  "Subjuntivo: jak się tworzy",
  "Formy presente de subjuntivo. Dla poziomu B1.",
  [
    {
      text: "Weź formę yo czasu teraźniejszego, odetnij -o i zamień samogłoski: czasowniki na -ar dostają e, a te na -er i -ir dostają a. Dzięki temu nieregularności z formy yo przechodzą dalej: tengo → tenga, hago → haga, conozco → conozca.",
      table: conj([
        ["hablar", "hable hables hable hablemos habléis hablen"],
        ["comer", "coma comas coma comamos comáis coman"],
        ["vivir", "viva vivas viva vivamos viváis vivan"],
        ["tener", "tenga tengas tenga tengamos tengáis tengan"],
      ]),
    },
    {
      heading: "Sześć naprawdę nieregularnych",
      text: "To czasowniki, których forma yo nie kończy się na -o.",
      table: conj([
        ["ser", "sea seas sea seamos seáis sean"],
        ["estar", "esté estés esté estemos estéis estén"],
        ["ir", "vaya vayas vaya vayamos vayáis vayan"],
        ["haber", "haya hayas haya hayamos hayáis hayan"],
        ["saber", "sepa sepas sepa sepamos sepáis sepan"],
        ["dar", "dé des dé demos deis den"],
      ]),
    },
    {
      heading: "Zmiany w pisowni i w temacie",
      text: "Żeby zachować wymowę, zmienia się pisownia: buscar → busque, llegar → llegue, empezar → empiece. Czasowniki z e → ie i o → ue zmieniają się tak jak w teraźniejszym (quiera, pero queramos), a te z grupy -ir zmieniają także formy nosotros i vosotros: pida, pidamos; duerma, durmamos.",
    },
  ],
);

topic(
  "subjunctive-uses",
  null,
  "verbs",
  "Subjuntivo: kiedy go używać",
  "Życzenia, emocje, wątpliwości i przyszłość po cuando. Dla poziomu B1.",
  [
    {
      text: "Indicativo stwierdza fakt, subjuntivo pokazuje, że patrzymy na coś jako życzenie, ocenę, możliwość albo rzecz jeszcze nieistniejącą. Dobra wiadomość dla Polaków: tam, gdzie po polsku mówimy „żeby”, hiszpański prawie zawsze ma subjuntivo: Quiero que vengas (chcę, żebyś przyszedł).",
      table: table(
        ["Sytuacja", "Subjuntivo", "Po polsku"],
        [
          ["życzenie, prośba", "Quiero que me ayudes.", "Chcę, żebyś mi pomógł."],
          ["emocja", "Me alegro de que estés aquí.", "Cieszę się, że tu jesteś."],
          ["ocena", "Es importante que descanses.", "Ważne, żebyś odpoczywał."],
          ["wątpliwość, przeczenie", "No creo que sea caro.", "Nie sądzę, żeby to było drogie."],
          ["cel", "Te lo digo para que lo sepas.", "Mówię ci to, żebyś wiedział."],
          ["przyszłość po cuando", "Cuando llegues, llámame.", "Kiedy przyjedziesz, zadzwoń."],
          ["ojalá", "¡Ojalá haga sol!", "Oby było słońce!"],
        ],
      ),
    },
    {
      heading: "Ten sam podmiot: bezokolicznik",
      text: "Gdy obie czynności wykonuje ta sama osoba, używamy bezokolicznika: Quiero ir (chcę iść). Gdy osoby są różne, używamy que + subjuntivo: Quiero que vayas (chcę, żebyś poszedł).",
    },
    {
      heading: "Creo que, no creo que",
      text: "Po creo que, pienso que, es verdad que stoi indicativo, bo coś stwierdzamy. Po przeczeniu wchodzi subjuntivo: Creo que tiene razón, ale No creo que tenga razón.",
      examples: [
        ex("Espero que te guste.", "Mam nadzieję, że ci się spodoba."),
        ex(
          "Cuando llego a casa, ceno.",
          "Kiedy wracam do domu, jem kolację.",
          "Zwyczaj, nie przyszłość: indicativo.",
        ),
        ex("Quizás venga mañana.", "Może przyjdzie jutro."),
      ],
    },
  ],
);

topic(
  "si-clauses",
  null,
  "connectors",
  "Zdania z si: jeśli, gdyby",
  "Warunki możliwe, mało prawdopodobne i niespełnione. Dla poziomu B1/B2.",
  [
    {
      text: "Najważniejsza zasada: bezpośrednio po warunkowym si nie stoi ani futuro, ani condicional, ani presente de subjuntivo. Po polsku mówimy „jeśli będziesz mieć czas”, a po hiszpańsku Si tienes tiempo.",
      table: table(
        ["Warunek", "Po si", "Druga część", "Przykład"],
        [
          ["możliwy", "presente", "presente, futuro, rozkaz", "Si tengo tiempo, iré."],
          [
            "mało prawdopodobny",
            "imperfecto de subjuntivo",
            "condicional",
            "Si tuviera tiempo, iría.",
          ],
          [
            "niespełniony w przeszłości",
            "pluscuamperfecto de subjuntivo",
            "condicional compuesto",
            "Si hubiera tenido tiempo, habría ido.",
          ],
        ],
      ),
    },
    {
      heading: "Skąd się bierze tuviera",
      text: "Imperfecto de subjuntivo tworzymy od formy ellos z indefinido: tuvieron → tuviera, hablaron → hablara, fueron → fuera. Końcówki: -ra, -ras, -ra, -ramos, -rais, -ran. Istnieje też równorzędna wersja na -se: tuviese.",
      examples: [
        ex("Si llueve, nos quedamos en casa.", "Jeśli będzie padać, zostaniemy w domu."),
        ex("Si fuera rico, viajaría más.", "Gdybym był bogaty, więcej bym podróżował."),
        ex(
          "No sé si vendrá.",
          "Nie wiem, czy przyjdzie.",
          "To inne si: „czy”. Po nim futuro jest poprawne.",
        ),
      ],
    },
  ],
);

topic(
  "relatives",
  null,
  "connectors",
  "Que, quien, donde, lo que: który, gdzie, to co",
  "Łączenie zdań bez błędów. Dla poziomu A2+/B1.",
  [
    {
      text: "Polskiemu „który” w większości zdań odpowiada nieodmienne que: dla osób i rzeczy, w każdym rodzaju i liczbie. Przed que nie stawiamy przecinka, jeśli zdanie precyzuje, o kogo lub o co chodzi: El chico que vive aquí es de Cádiz.",
      table: table(
        ["Słowo", "Znaczenie", "Przykład"],
        [
          ["que", "który, która, które", "El libro que leo es corto."],
          ["quien / quienes", "ten, kto; po przyimku: którym", "La persona con quien vivo."],
          ["el que, la que…", "ten, który; po przyimku", "La casa en la que nací."],
          ["donde", "gdzie, w którym", "El bar donde trabajo."],
          ["lo que", "to, co", "No entiendo lo que dices."],
          ["cuyo / cuya", "którego, której (książkowe)", "Un autor cuya obra admiro."],
        ],
      ),
    },
    {
      heading: "Szukam kogoś, kto…",
      text: "Gdy mówimy o osobie lub rzeczy, której jeszcze nie znamy, po que stoi subjuntivo: Busco un piso que tenga balcón (szukam mieszkania, które ma balkon, jakiegokolwiek). Gdy je znamy: Vivo en un piso que tiene balcón.",
      examples: [
        ex("La película que vimos ayer era buena.", "Film, który widzieliśmy wczoraj, był dobry."),
        ex("Haz lo que quieras.", "Rób, co chcesz."),
      ],
    },
  ],
);

topic(
  "ser-estar-adjectives",
  null,
  "adjectives",
  "Ser i estar z tym samym przymiotnikiem",
  "Es listo czy está listo? Znaczenie się zmienia. Dla poziomu A2+/B1.",
  [
    {
      text: "Niektóre przymiotniki łączą się z oboma czasownikami, ale znaczą co innego. Ser opisuje cechę, estar stan lub rezultat. Najbezpieczniej uczyć się ich parami.",
      table: table(
        ["Przymiotnik", "Z ser", "Z estar"],
        [
          ["listo", "bystry", "gotowy"],
          ["aburrido", "nudny", "znudzony"],
          ["malo", "zły, niedobry", "chory; zepsuty (o jedzeniu)"],
          ["bueno", "dobry", "smaczny (o jedzeniu)"],
          ["rico", "bogaty", "pyszny"],
          ["verde", "zielony", "niedojrzały"],
          ["seguro", "bezpieczny; pewny", "przekonany"],
          ["callado", "małomówny", "milczący w tej chwili"],
        ],
      ),
    },
    {
      heading: "W zdaniach",
      examples: [
        ex("Pablo es muy listo.", "Pablo jest bardzo bystry."),
        ex("¿Estás listo?", "Jesteś gotowy?"),
        ex("La clase es aburrida y yo estoy aburrido.", "Zajęcia są nudne, a ja się nudzę."),
        ex("La sopa está muy buena.", "Zupa jest bardzo smaczna."),
      ],
    },
    {
      heading: "Dwa częste pytania",
      text: "Żonaty/zamężna mówimy zwykle z estar: Está casada. Martwy zawsze z estar: Está muerto, chociaż to stan ostateczny. Dlatego reguła „ser = na stałe, estar = na chwilę” bywa zawodna: lepiej myśleć „cecha” i „stan”.",
    },
  ],
);

for (const t of topics) fs.writeFileSync(`${DIR}/${t.id}.json`, `${JSON.stringify(t, null, 2)}\n`);
console.log("wrote", topics.length, "topics");
