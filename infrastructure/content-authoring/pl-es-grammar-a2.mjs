// Writes the Polish grammar reference beyond A1 for Spanish speakers
// (content/languages/pl/grammar/pl-es-ref-*.json), explained in Spanish, levels A2 to B2.
//   node infrastructure/content-authoring/pl-es-grammar-a2.mjs
import fs from "node:fs";

const DIR = "content/languages/pl/grammar";
const topics = [];
let order = 1200;
const P = ["ja", "ty", "on / ona / ono", "my", "wy", "oni / one"];
const ex = (text, translation, note) => ({ text, translation, ...(note ? { note } : {}) });
const table = (columns, rows, caption) => ({ ...(caption ? { caption } : {}), columns, rows });
const conj = (verbs, caption) =>
  table(
    ["Persona", ...verbs.map((v) => v[0])],
    P.map((p, i) => [p, ...verbs.map((v) => v[1].split(" ")[i].replaceAll("_", " "))]),
    caption,
  );
function topic(id, level, category, title, description, sections) {
  order += 10;
  topics.push({
    schemaVersion: 1,
    id: `pl-es-ref-${id}`,
    languageId: "pl",
    status: "published",
    order,
    category,
    levelId: level,
    instructionLanguage: "es",
    title,
    description,
    sections,
  });
}

// ── A2 ───────────────────────────────────────────────────────────────────────────────────────

topic(
  "past-tense",
  "a2",
  "verbs",
  "El pasado: byłem, byłam, robił",
  "Un solo pasado que cambia según el género de quien hace la acción.",
  [
    {
      text: "El polaco tiene un único tiempo pasado. Se forma quitando la -ć del infinitivo y añadiendo -ł-, -ła-, -ło- o, en plural, -li-, -ły- más la marca de persona. La gran novedad para un hispanohablante es que el verbo muestra el género: un hombre dice byłem y una mujer, byłam.",
      table: table(
        ["Persona", "Hombre / masculino", "Mujer / femenino", "Neutro"],
        [
          ["ja", "robiłem", "robiłam", "—"],
          ["ty", "robiłeś", "robiłaś", "—"],
          ["on / ona / ono", "robił", "robiła", "robiło"],
          ["my", "robiliśmy", "robiłyśmy", "—"],
          ["wy", "robiliście", "robiłyście", "—"],
          ["oni / one", "robili", "robiły", "—"],
        ],
      ),
    },
    {
      heading: "En plural: ¿hay algún hombre?",
      text: "Las formas en -li (robili, byliśmy) se usan si en el grupo hay al menos un hombre. Las formas en -ły (robiły, byłyśmy) valen para grupos solo de mujeres, para niños (dzieci), animales y cosas.",
    },
    {
      heading: "Cambios frecuentes",
      table: table(
        ["Infinitivo", "él", "ella", "ellos"],
        [
          ["mieć (tener)", "miał", "miała", "mieli"],
          ["chcieć (querer)", "chciał", "chciała", "chcieli"],
          ["iść (ir a pie)", "szedł", "szła", "szli"],
          ["pójść (ir, irse)", "poszedł", "poszła", "poszli"],
          ["jeść (comer)", "jadł", "jadła", "jedli"],
          ["móc (poder)", "mógł", "mogła", "mogli"],
          ["wziąć (coger)", "wziął", "wzięła", "wzięli"],
        ],
      ),
      examples: [
        ex("Wczoraj byłam w kinie.", "Ayer estuve en el cine. (habla una mujer)"),
        ex("Co robiłeś w weekend?", "¿Qué hiciste el fin de semana? (a un hombre)"),
        ex("Dzieci spały.", "Los niños dormían.", "Dzieci lleva la forma en -ły."),
      ],
    },
  ],
);

topic(
  "future",
  "a2",
  "verbs",
  "El futuro: będę robić y zrobię",
  "Dos futuros, uno para cada aspecto.",
  [
    {
      text: "Los verbos imperfectivos forman el futuro con będę más el infinitivo o la forma de pasado: będę robić = będę robił (hombre) = będę robiła (mujer). Las tres opciones significan lo mismo. Los verbos perfectivos no necesitan auxiliar: su forma de presente ya es futuro: zrobię = haré.",
      table: conj([
        [
          "Imperfectivo (robić)",
          "będę_robić będziesz_robić będzie_robić będziemy_robić będziecie_robić będą_robić",
        ],
        ["Perfectivo (zrobić)", "zrobię zrobisz zrobi zrobimy zrobicie zrobią"],
      ]),
    },
    {
      heading: "¿Cuál elijo?",
      text: "Si importa el resultado o es una acción única, usa el perfectivo: Zrobię to jutro (lo haré mañana, quedará hecho). Si importa el proceso, la duración o la repetición, usa będę: Jutro będę pracować cały dzień.",
      examples: [
        ex("Zadzwonię do ciebie wieczorem.", "Te llamaré por la noche."),
        ex("W wakacje będziemy dużo pływać.", "En vacaciones nadaremos mucho."),
        ex("Będę w domu o szóstej.", "Estaré en casa a las seis.", "Być solo tiene będę."),
      ],
    },
    {
      heading: "El error más común",
      text: "Będę nunca se combina con un perfectivo: będę zrobić no existe. O dices będę robić, o dices zrobię.",
    },
  ],
);

topic(
  "aspect-pairs",
  "a2",
  "verbs",
  "Parejas de aspecto: las más útiles",
  "Cómo se forman y cómo elegir en pasado y en futuro.",
  [
    {
      text: "Para elegir en pasado puedes apoyarte en el español, aunque la correspondencia no es exacta. Si la acción se completó y cuentas el resultado, usa el perfectivo (Kupiłem chleb = compré el pan). Si describes, repites o solo dices que algo se hizo, usa el imperfectivo (Kupowałem chleb w tej piekarni = compraba el pan en esa panadería).",
      table: table(
        ["Imperfectivo", "Perfectivo", "Español", "Formación"],
        [
          ["robić", "zrobić", "hacer", "prefijo z-"],
          ["pisać", "napisać", "escribir", "prefijo na-"],
          ["czytać", "przeczytać", "leer", "prefijo prze-"],
          ["pić", "wypić", "beber", "prefijo wy-"],
          ["uczyć się", "nauczyć się", "aprender", "prefijo na-"],
          ["kupować", "kupić", "comprar", "cambia el sufijo"],
          ["dawać", "dać", "dar", "cambia el sufijo"],
          ["otwierać", "otworzyć", "abrir", "cambia la raíz"],
          ["mówić", "powiedzieć", "decir", "verbos distintos"],
          ["brać", "wziąć", "coger, tomar", "verbos distintos"],
          ["widzieć", "zobaczyć", "ver", "verbos distintos"],
        ],
      ),
    },
    {
      heading: "Palabras que dan pistas",
      text: "Con zawsze, często, codziennie, długo o cały dzień se espera el imperfectivo. Con nagle (de repente), w końcu (por fin), już (ya) o en una serie de acciones seguidas suele ir el perfectivo.",
      examples: [
        ex(
          "Czytałem tę książkę cały tydzień.",
          "Estuve leyendo ese libro toda la semana.",
          "No dice si la terminó.",
        ),
        ex("Przeczytałem tę książkę.", "Me he leído ese libro (entero)."),
        ex("Wstała, zjadła śniadanie i wyszła.", "Se levantó, desayunó y salió."),
      ],
    },
    {
      heading: "Detrás de zacząć y przestać",
      text: "Con zaczynać / zacząć (empezar), kończyć / skończyć (terminar) y przestać (dejar de) solo se usa el infinitivo imperfectivo: Zaczęłam się uczyć polskiego.",
    },
  ],
);

topic(
  "verbs-of-motion",
  "a2",
  "verbs",
  "Verbos de movimiento: iść, chodzić, jechać, jeździć",
  "A pie o en vehículo, ahora o de costumbre.",
  [
    {
      text: "El español dice «ir» para todo. El polaco pregunta dos cosas: ¿a pie o en un vehículo? y ¿es un trayecto concreto o una costumbre? Iść y jechać describen un trayecto en una dirección, ahora o en un plan próximo; chodzić y jeździć, algo que se hace de forma habitual o sin una dirección única.",
      table: table(
        ["Cómo", "Un trayecto (ahora, una vez)", "Costumbre, varias veces"],
        [
          ["a pie", "iść: Idę do sklepu.", "chodzić: Często chodzę do kina."],
          ["en vehículo", "jechać: Jadę do Krakowa.", "jeździć: Jeżdżę do pracy rowerem."],
          ["en avión", "lecieć: Lecę do Madrytu.", "latać: Rzadko latam."],
          ["corriendo", "biec: Biegnę na autobus.", "biegać: Biegam co rano."],
        ],
      ),
    },
    {
      heading: "Presente",
      table: conj([
        ["iść", "idę idziesz idzie idziemy idziecie idą"],
        ["jechać", "jadę jedziesz jedzie jedziemy jedziecie jadą"],
        ["chodzić", "chodzę chodzisz chodzi chodzimy chodzicie chodzą"],
        ["jeździć", "jeżdżę jeździsz jeździ jeździmy jeździcie jeżdżą"],
      ]),
    },
    {
      heading: "Con prefijo",
      text: "Los prefijos indican la dirección y crean un perfectivo: pójść / pojechać (ir, salir hacia), przyjść / przyjechać (venir, llegar), wyjść / wyjechać (salir), wejść (entrar), dojść / dojechać (llegar hasta), przejść (cruzar).",
      examples: [
        ex("Pojechaliśmy nad morze.", "Fuimos al mar (en coche, tren…)."),
        ex("O której przyjedziesz?", "¿A qué hora vendrás? (en vehículo)"),
        ex("Ona już wyszła.", "Ella ya ha salido."),
        ex(
          "Ten pociąg jedzie do Gdańska.",
          "Este tren va a Gdańsk.",
          "Trenes y autobuses usan jechać; los tranvías también.",
        ),
      ],
    },
  ],
);

topic(
  "dative",
  "a2",
  "nouns",
  "El dativo: a quién, para quién",
  "Dar, ayudar, contar algo a alguien.",
  [
    {
      text: "El dativo responde a komu? czemu? (¿a quién?, ¿a qué?) y equivale casi siempre a nuestro complemento indirecto: Daję mamie kwiaty (le doy flores a mi madre). También lo exigen verbos que en español llevan complemento directo, como pomagać (ayudar) o dziękować (agradecer).",
      table: table(
        ["Género", "Terminación", "Ejemplo"],
        [
          ["masculino", "-owi", "syn → synowi, Adam → Adamowi, kolega → koledze (como femenino)"],
          [
            "masculino, pocas palabras",
            "-u",
            "ojciec → ojcu, brat → bratu, pan → panu, pies → psu",
          ],
          [
            "femenino",
            "-e (con cambio) / -i / -y",
            "mama → mamie, siostra → siostrze, babcia → babci",
          ],
          ["neutro", "-u", "dziecko → dziecku"],
          ["plural (todos)", "-om", "rodzice → rodzicom, dzieci → dzieciom"],
        ],
      ),
    },
    {
      heading: "En femenino, como el locativo",
      text: "En femenino singular el dativo y el locativo son iguales: o mamie, mamie; o siostrze, siostrze. Si ya sabes uno, sabes el otro.",
    },
    {
      heading: "Verbos y frases con dativo",
      examples: [
        ex("Pomagam siostrze.", "Ayudo a mi hermana."),
        ex("Dziękuję panu.", "Le doy las gracias. (a un hombre)"),
        ex("Kupiłem dzieciom lody.", "Les compré helados a los niños."),
        ex("Zimno mi.", "Tengo frío.", "Literalmente «frío a mí»: sensaciones con dativo."),
      ],
    },
  ],
);

topic(
  "personal-pronouns-cases",
  "a2",
  "pronouns",
  "Los pronombres en todos los casos: mnie, ciebie, jego, jej",
  "Lo, la, le, conmigo, sin ti.",
  [
    {
      text: "Los pronombres también se declinan. Donde aparecen dos formas, la corta es la normal en mitad de la frase (Widzę cię) y la larga va al principio o para dar énfasis (Ciebie widzę). Detrás de una preposición, las formas de tercera persona empiezan por n-: dla niego, bez niej, z nimi.",
      table: table(
        ["Nominativo", "Genitivo", "Dativo", "Acusativo", "Instrumental", "Locativo"],
        [
          ["ja", "mnie", "mi / mnie", "mnie", "mną", "mnie"],
          ["ty", "cię / ciebie", "ci / tobie", "cię / ciebie", "tobą", "tobie"],
          ["on", "go / jego", "mu / jemu", "go / jego", "nim", "nim"],
          ["ona", "jej", "jej", "ją", "nią", "niej"],
          ["ono", "go / jego", "mu / jemu", "je", "nim", "nim"],
          ["my", "nas", "nam", "nas", "nami", "nas"],
          ["wy", "was", "wam", "was", "wami", "was"],
          ["oni", "ich", "im", "ich", "nimi", "nich"],
          ["one", "ich", "im", "je", "nimi", "nich"],
        ],
      ),
    },
    {
      heading: "En frases",
      examples: [
        ex("Nie znam go.", "No lo conozco.", "Con negación, genitivo."),
        ex("Znam ją.", "La conozco."),
        ex("Idziesz ze mną?", "¿Vienes conmigo?", "Z se convierte en ze delante de mną."),
        ex("To prezent dla niej.", "Es un regalo para ella."),
        ex("Daj mi to.", "Dámelo."),
      ],
    },
  ],
);

topic(
  "nominative-plural",
  "a2",
  "nouns",
  "El plural: domy, kobiety, studenci",
  "Plural de personas masculinas y plural de todo lo demás.",
  [
    {
      text: "El plural polaco divide el mundo en dos: personas de sexo masculino (o grupos con algún hombre) y todo lo demás: mujeres, niños, animales y cosas. El primer grupo tiene terminaciones propias y cambia la consonante; el segundo es bastante regular.",
      table: table(
        ["Tipo", "Singular", "Plural", "Regla"],
        [
          ["femenino en -a", "kobieta, szkoła", "kobiety, szkoły", "-y"],
          ["detrás de k, g", "książka, noga", "książki, nogi", "-i"],
          ["consonante blanda", "ulica, noc", "ulice, noce", "-e"],
          ["masculino (cosa, animal)", "dom, kot, pociąg", "domy, koty, pociągi", "-y / -i"],
          ["masculino blando", "pokój, koń", "pokoje, konie", "-e"],
          ["neutro", "okno, morze", "okna, morza", "-a"],
          ["persona masculina", "student, Polak", "studenci, Polacy", "-i / -y con cambio"],
          ["persona masculina", "pan, syn", "panowie, synowie", "-owie"],
          ["persona masculina", "lekarz, nauczyciel", "lekarze, nauczyciele", "-e"],
        ],
      ),
    },
    {
      heading: "Adjetivos y ten / ci",
      text: "La misma división aparece en los adjetivos y demostrativos: ci mili studenci (esos estudiantes simpáticos), pero te miłe studentki, te małe domy.",
      examples: [
        ex("Moi bracia są wysocy.", "Mis hermanos son altos."),
        ex("Moje siostry są wysokie.", "Mis hermanas son altas."),
      ],
    },
    {
      heading: "Plurales irregulares",
      table: table(
        ["Singular", "Plural", "Español"],
        [
          ["człowiek", "ludzie", "persona, gente"],
          ["dziecko", "dzieci", "niño, niños"],
          ["brat", "bracia", "hermano, hermanos"],
          ["rok", "lata", "año, años"],
          ["ręka", "ręce", "mano, manos"],
          ["oko", "oczy", "ojo, ojos"],
          ["tydzień", "tygodnie", "semana, semanas"],
        ],
      ),
    },
  ],
);

topic(
  "genitive-plural",
  "a2",
  "nouns",
  "El genitivo plural: pięć domów, dużo kobiet",
  "La forma que piden los números a partir de cinco.",
  [
    {
      text: "Lo necesitas todos los días: detrás de los números desde cinco, de dużo (mucho), mało (poco), kilka (algunos), ile (cuánto), de nie ma y de las preposiciones de genitivo. La regla general: el masculino añade -ów y el femenino y el neutro pierden la vocal final.",
      table: table(
        ["Tipo", "Singular", "Genitivo plural", "Regla"],
        [
          ["masculino duro", "dom, kot, student", "domów, kotów, studentów", "-ów"],
          ["masculino blando", "dzień, hotel, lekarz", "dni, hoteli, lekarzy", "-i / -y"],
          ["femenino en -a", "kobieta, godzina", "kobiet, godzin", "sin terminación"],
          ["neutro", "miasto, piwo", "miast, piw", "sin terminación"],
          [
            "con cambio de vocal",
            "książka, jabłko, siostra",
            "książek, jabłek, sióstr",
            "aparece e; o → ó",
          ],
          ["femenino en consonante", "noc, rzecz", "nocy, rzeczy", "-y / -i"],
        ],
      ),
    },
    {
      heading: "Irregulares frecuentes",
      text: "Ludzie → ludzi, dzieci → dzieci, lata → lat, tygodnie → tygodni, bracia → braci, pieniądze → pieniędzy.",
      examples: [
        ex("Mam pięć minut.", "Tengo cinco minutos."),
        ex("Ile masz lat?", "¿Cuántos años tienes?"),
        ex("W mieście jest dużo turystów.", "En la ciudad hay muchos turistas."),
        ex("Nie ma biletów.", "No hay entradas."),
      ],
    },
  ],
);

topic(
  "plural-other-cases",
  "a2",
  "nouns",
  "Dativo, instrumental y locativo plural: -om, -ami, -ach",
  "Tres terminaciones que sirven para casi todos los sustantivos.",
  [
    {
      text: "Una buena noticia: en plural estos tres casos casi no distinguen géneros. Quita la terminación y añade -om, -ami o -ach.",
      table: table(
        ["Caso", "Terminación", "dom", "kobieta", "miasto"],
        [
          ["dativo", "-om", "domom", "kobietom", "miastom"],
          ["instrumental", "-ami", "domami", "kobietami", "miastami"],
          ["locativo", "-ach", "domach", "kobietach", "miastach"],
        ],
      ),
    },
    {
      heading: "Excepciones con -mi",
      text: "Unas pocas palabras muy frecuentes hacen el instrumental en -mi: ludźmi (gente), dziećmi (niños), pieniędzmi (dinero), przyjaciółmi (amigos), braćmi (hermanos), końmi (caballos).",
      examples: [
        ex("Rozmawiam z kolegami.", "Hablo con los compañeros."),
        ex("Byliśmy w górach.", "Estuvimos en la montaña.", "Góry: siempre plural."),
        ex("Pomagam rodzicom.", "Ayudo a mis padres."),
        ex("Mieszkam z przyjaciółmi.", "Vivo con unos amigos."),
      ],
    },
  ],
);

topic(
  "comparatives",
  "a2",
  "adjectives",
  "Comparar: większy, lepszy, najładniejszy",
  "Más que, menos que y el superlativo.",
  [
    {
      text: "El comparativo se forma añadiendo -szy o -ejszy al adjetivo, y el superlativo, poniendo naj- delante del comparativo: młody → młodszy → najmłodszy. Los adjetivos largos y los que vienen de participios usan bardziej (más), como en español: bardziej interesujący. «Menos» es siempre mniej.",
      table: table(
        ["Adjetivo", "Comparativo", "Superlativo", "Español"],
        [
          ["stary", "starszy", "najstarszy", "viejo, mayor"],
          ["ładny", "ładniejszy", "najładniejszy", "bonito"],
          ["tani", "tańszy", "najtańszy", "barato"],
          ["drogi", "droższy", "najdroższy", "caro"],
          ["wysoki", "wyższy", "najwyższy", "alto"],
          ["dobry", "lepszy", "najlepszy", "bueno, mejor"],
          ["zły", "gorszy", "najgorszy", "malo, peor"],
          ["duży", "większy", "największy", "grande"],
          ["mały", "mniejszy", "najmniejszy", "pequeño"],
          ["lekki", "lżejszy", "najlżejszy", "ligero"],
        ],
      ),
    },
    {
      heading: "«Que»: niż u od",
      text: "Puedes decir niż + el mismo caso o od + genitivo: Kasia jest wyższa niż Tomek = Kasia jest wyższa od Tomka. «Tan… como» es tak … jak o taki … jak. «El más… de» lleva z + genitivo: najwyższy z braci.",
      examples: [
        ex("Pociąg jest szybszy niż autobus.", "El tren es más rápido que el autobús."),
        ex("Jestem młodsza od brata.", "Soy más joven que mi hermano."),
        ex("To najlepsza kawa w mieście.", "Es el mejor café de la ciudad."),
        ex("Dzisiaj jest tak zimno jak wczoraj.", "Hoy hace tanto frío como ayer."),
      ],
    },
    {
      heading: "Adverbios",
      text: "Los adverbios acaban en -ej: szybko → szybciej → najszybciej. Irregulares: dobrze → lepiej, źle → gorzej, dużo → więcej, mało → mniej.",
    },
  ],
);

topic(
  "imperative",
  "a2",
  "verbs",
  "El imperativo: chodź, poczekaj, nie rób tego",
  "Órdenes, consejos y peticiones.",
  [
    {
      text: "Se forma a partir del presente. Muchos verbos quitan la terminación de la tercera persona del plural o del singular (robić: robi → rób), los del modelo -am / -em toman la raíz de oni (czytać: czytają → czytaj) y algunos añaden -ij / -yj (zamknąć → zamknij). Para «nosotros» se añade -my y para «vosotros», -cie.",
      table: table(
        ["Infinitivo", "ty", "my", "wy", "Español"],
        [
          ["robić", "rób", "róbmy", "róbcie", "hacer"],
          ["czytać", "czytaj", "czytajmy", "czytajcie", "leer"],
          ["iść", "idź", "idźmy", "idźcie", "ir"],
          ["chodzić", "chodź", "chodźmy", "chodźcie", "ven, vamos, venid"],
          ["być", "bądź", "bądźmy", "bądźcie", "ser, estar"],
          ["mieć", "miej", "miejmy", "miejcie", "tener"],
          ["wziąć", "weź", "weźmy", "weźcie", "coger"],
          ["powiedzieć", "powiedz", "powiedzmy", "powiedzcie", "decir"],
          ["jeść", "jedz", "jedzmy", "jedzcie", "comer"],
        ],
      ),
    },
    {
      heading: "De usted: niech pan / niech pani",
      text: "Con pan, pani y państwo se usa niech + presente: Niech pani usiądzie (siéntese). En carteles e instrucciones, y para ser más cortés, proszę + infinitivo: Proszę czekać (espere, por favor).",
    },
    {
      heading: "Afirmativo perfectivo, negativo imperfectivo",
      text: "Para pedir una acción concreta se usa el perfectivo: Zamknij okno! (cierra la ventana). Para prohibir se usa normalmente el imperfectivo: Nie zamykaj okna! (no cierres la ventana).",
      examples: [
        ex("Poczekaj chwilę!", "¡Espera un momento!"),
        ex("Chodźmy do kina!", "¡Vamos al cine!"),
        ex("Nie martw się.", "No te preocupes."),
        ex("Proszę mówić wolniej.", "Hable más despacio, por favor."),
      ],
    },
  ],
);

topic(
  "swoj",
  "a2",
  "pronouns",
  "Swój: mi, tu, su… del propio sujeto",
  "Por qué se dice Mam swój klucz.",
  [
    {
      text: "Cuando lo poseído pertenece al sujeto de la frase, el polaco prefiere swój, que sirve para todas las personas: Lubię swoją pracę (me gusta mi trabajo). En tercera persona la diferencia es de significado: Ona kocha swojego męża es «ama a su marido» (el de ella); Ona kocha jej męża es «ama al marido de otra».",
      table: table(
        ["Caso", "Masculino", "Femenino", "Neutro", "Plural"],
        [
          ["acusativo", "swój / swojego (ser vivo)", "swoją", "swoje", "swoje / swoich"],
          ["genitivo", "swojego", "swojej", "swojego", "swoich"],
          ["dativo", "swojemu", "swojej", "swojemu", "swoim"],
          ["instrumental", "swoim", "swoją", "swoim", "swoimi"],
          ["locativo", "swoim", "swojej", "swoim", "swoich"],
        ],
      ),
    },
    {
      heading: "Cuándo no se usa",
      text: "Swój no acompaña al sujeto, así que no aparece en nominativo en frases como Moja siostra mieszka w Łodzi. Y con familia y partes del cuerpo se omite a menudo: Idę do mamy (voy a casa de mi madre), Myję ręce (me lavo las manos).",
      examples: [
        ex("Zapomniałem swojego hasła.", "He olvidado mi contraseña."),
        ex("Marek pojechał swoim samochodem.", "Marek fue en su coche (el suyo)."),
      ],
    },
  ],
);

// ── B1 ───────────────────────────────────────────────────────────────────────────────────────

topic(
  "conditional",
  "b1",
  "verbs",
  "El condicional: chciałbym, mogłabyś, gdyby",
  "La partícula -by para deseos, peticiones e hipótesis.",
  [
    {
      text: "Se forma con la tercera persona del pasado más -by- y la marca de persona. Como en el pasado, hay forma masculina y femenina. Con un solo condicional cubres nuestros «querría» y «quisiera».",
      table: table(
        ["Persona", "Hombre", "Mujer"],
        [
          ["ja", "chciałbym", "chciałabym"],
          ["ty", "chciałbyś", "chciałabyś"],
          ["on / ona", "chciałby", "chciałaby"],
          ["my", "chcielibyśmy", "chciałybyśmy"],
          ["wy", "chcielibyście", "chciałybyście"],
          ["oni / one", "chcieliby", "chciałyby"],
        ],
      ),
    },
    {
      heading: "Jeśli y gdyby",
      text: "Para una condición real se usa jeśli o jeżeli, con futuro si se habla del futuro: Jeśli będę miał czas, przyjdę (si tengo tiempo, iré). Para una hipótesis, gdyby, que lleva la marca de persona pegada, en las dos partes con condicional: Gdybym miał czas, przyszedłbym (si tuviera tiempo, iría). La misma frase sirve para el pasado: «si hubiera tenido tiempo, habría ido».",
      examples: [
        ex("Chciałabym zarezerwować stolik.", "Querría reservar una mesa. (mujer)"),
        ex("Czy mógłby pan powtórzyć?", "¿Podría repetir? (a un hombre)"),
        ex(
          "Na twoim miejscu bym poczekał.",
          "Yo en tu lugar esperaría.",
          "-by- puede separarse del verbo.",
        ),
      ],
    },
  ],
);

topic(
  "zeby",
  "b1",
  "connectors",
  "Żeby: para que, que + subjuntivo",
  "Lo que en español es subjuntivo, en polaco es żeby.",
  [
    {
      text: "El polaco no tiene subjuntivo. Donde nosotros decimos «quiero que vengas», usa żeby + pasado, con la marca de persona unida a żeby: Chcę, żebyś przyszedł. Aunque el verbo tenga forma de pasado, no habla del pasado.",
      table: table(
        ["Persona", "Conjunción", "Ejemplo", "Español"],
        [
          ["ja", "żebym", "żebym wiedział", "que yo sepa"],
          ["ty", "żebyś", "żebyś przyszła", "que vengas (mujer)"],
          ["on / ona", "żeby", "żeby zadzwonił", "que él llame"],
          ["my", "żebyśmy", "żebyśmy poszli", "que vayamos"],
          ["wy", "żebyście", "żebyście zjedli", "que comáis"],
          ["oni / one", "żeby", "żeby mieli", "que tengan"],
        ],
      ),
    },
    {
      heading: "Mismo sujeto: infinitivo",
      text: "Si quien quiere y quien hace es la misma persona, basta el infinitivo, como en español: Chcę iść (quiero ir). Para expresar finalidad con el mismo sujeto, żeby + infinitivo: Uczę się polskiego, żeby pracować w Polsce.",
      examples: [
        ex("Mama chce, żebym zadzwonił.", "Mi madre quiere que llame."),
        ex("Powiedz mu, żeby poczekał.", "Dile que espere."),
        ex(
          "Mam nadzieję, że przyjdziesz.",
          "Espero que vengas.",
          "Con mieć nadzieję va że + futuro, no żeby.",
        ),
      ],
    },
  ],
);

topic(
  "ktory",
  "b1",
  "connectors",
  "Który: que, el cual, donde",
  "El relativo se declina y siempre lleva coma.",
  [
    {
      text: "Nuestro «que» relativo equivale a który, que concuerda en género y número con el sustantivo al que se refiere, pero toma el caso que pide su propia frase: To jest film, który lubię; To jest film, o którym mówiłem. Delante de la oración de relativo siempre hay coma.",
      table: table(
        ["Caso", "Masculino", "Femenino", "Neutro", "Plural"],
        [
          ["nominativo", "który", "która", "które", "które / którzy"],
          ["genitivo", "którego", "której", "którego", "których"],
          ["dativo", "któremu", "której", "któremu", "którym"],
          ["acusativo", "który / którego", "którą", "które", "które / których"],
          ["instrumental", "którym", "którą", "którym", "którymi"],
          ["locativo", "którym", "której", "którym", "których"],
        ],
      ),
    },
    {
      heading: "La preposición va delante",
      examples: [
        ex("Kobieta, która tu mieszka, jest lekarką.", "La mujer que vive aquí es médica."),
        ex("Kolega, z którym pracuję, jest z Peru.", "El compañero con el que trabajo es de Perú."),
        ex(
          "Książka, której szukam, jest droga.",
          "El libro que busco es caro.",
          "Szukać pide genitivo.",
        ),
        ex("Miasto, w którym mieszkam, jest małe.", "La ciudad en la que vivo es pequeña."),
        ex("To, co mówisz, jest ciekawe.", "Lo que dices es interesante.", "«Lo que» = to, co."),
      ],
    },
  ],
);

topic(
  "impersonal",
  "b1",
  "verbs",
  "Frases sin sujeto: można, trzeba, wolno, mówi się",
  "Se puede, hay que, se dice, construyeron.",
  [
    {
      text: "Estas palabras no se conjugan y van con infinitivo. Sirven para hablar en general, como nuestro «se puede» o «hay que». El pasado se forma con było y el futuro, con będzie: Trzeba było czekać (hubo que esperar).",
      table: table(
        ["Polaco", "Español", "Ejemplo"],
        [
          ["można", "se puede", "Czy tu można płacić kartą?"],
          ["nie można", "no se puede", "Tu nie można parkować."],
          ["wolno / nie wolno", "está permitido / prohibido", "Nie wolno palić."],
          ["trzeba", "hay que", "Trzeba kupić bilet."],
          ["nie trzeba", "no hace falta", "Nie trzeba rezerwować."],
          ["warto", "vale la pena", "Warto zobaczyć Toruń."],
          ["należy", "se debe (formal)", "Należy okazać paszport."],
        ],
      ),
    },
    {
      heading: "Con się y con -no, -to",
      text: "El verbo en tercera persona del singular con się equivale a nuestro «se»: Jak to się mówi po polsku? (¿cómo se dice en polaco?). Para el pasado sin decir quién lo hizo existen las formas en -no y -to: Zbudowano nowy most (han construido un puente nuevo), Otwarto sklep (han abierto una tienda).",
      examples: [
        ex("W Hiszpanii je się późno.", "En España se come tarde."),
        ex("Zamknięto drogę.", "Han cortado la carretera."),
      ],
    },
  ],
);

topic(
  "numerals-people",
  "b1",
  "numbers",
  "Contar personas: dwaj, dwóch, dwoje",
  "Dos hombres, dos mujeres y dos niños se cuentan de forma distinta.",
  [
    {
      text: "Con cosas, animales y mujeres basta con dwa / dwie, trzy, cztery y el nominativo plural. Con hombres hay dos opciones equivalentes para 2, 3 y 4: dwaj panowie przyszli o dwóch panów przyszło. La segunda usa el genitivo plural y el verbo en singular neutro, y es la única posible desde cinco: pięciu panów.",
      table: table(
        ["Grupo", "2", "3", "5"],
        [
          ["cosas, animales (m / n)", "dwa domy", "trzy domy", "pięć domów"],
          ["mujeres, femeninos", "dwie kobiety", "trzy kobiety", "pięć kobiet"],
          ["hombres", "dwaj panowie / dwóch panów", "trzej panowie / trzech panów", "pięciu panów"],
          ["niños y grupos mixtos", "dwoje dzieci", "troje dzieci", "pięcioro dzieci"],
        ],
      ),
    },
    {
      heading: "El verbo con los números",
      text: "Con 2, 3 y 4 (no personas masculinas) el verbo va en plural: Dwie kobiety czekają. Desde 5 va en singular, y en pasado, en neutro: Pięć kobiet czeka, Pięć kobiet czekało. Los números acabados en 2, 3 o 4 siguen la primera regla (22, 34…), salvo 12, 13 y 14.",
      examples: [
        ex("Mam dwoje dzieci.", "Tengo dos hijos."),
        ex("W grupie jest ośmiu studentów.", "En el grupo hay ocho estudiantes."),
        ex("Dwadzieścia dwa złote.", "Veintidós eslotis."),
        ex("Dwanaście złotych.", "Doce eslotis."),
      ],
    },
  ],
);

topic(
  "vocative",
  "b1",
  "nouns",
  "El vocativo: Panie Marku! Mamo!",
  "Cómo llamar a alguien y cómo empezar una carta.",
  [
    {
      text: "El vocativo se usa para dirigirse a alguien. En la conversación informal muchos polacos dicen simplemente el nombre en nominativo (Marek! o Marku!, las dos se oyen), pero es obligatorio con pan / pani y al escribir: Szanowna Pani, Drogi Tomku.",
      table: table(
        ["Tipo", "Nominativo", "Vocativo"],
        [
          ["femenino en -a", "mama, Anna", "mamo!, Anno!"],
          ["femenino, diminutivo blando", "Kasia, babcia", "Kasiu!, babciu!"],
          ["masculino duro", "Adam, brat, pan", "Adamie!, bracie!, panie!"],
          ["masculino en -k, blando", "Marek, Tomek, tata", "Marku!, Tomku!, tato!"],
          ["títulos", "pani doktor, pan profesor", "pani doktor!, panie profesorze!"],
        ],
      ),
    },
    {
      heading: "En correos y cartas",
      text: "Formal: Szanowny Panie, Szanowna Pani, Szanowni Państwo. Menos formal: Dzień dobry, Panie Marku. A un amigo: Cześć, Aniu! Después del saludo se pone coma y la siguiente línea empieza en minúscula.",
      examples: [
        ex("Panie Tomaszu, mam pytanie.", "Tomasz, tengo una pregunta. (trato de usted)"),
        ex("Kochanie, gdzie są klucze?", "Cariño, ¿dónde están las llaves?"),
      ],
    },
  ],
);

topic(
  "prefixes",
  "b1",
  "word-formation",
  "Los prefijos de los verbos: wy-, przy-, od-, do-, prze-",
  "Un verbo básico, diez significados.",
  [
    {
      text: "Un prefijo convierte el verbo en perfectivo y a menudo cambia su significado. Conocer los más frecuentes te permite entender verbos que nunca has visto. El verbo derivado tiene su propia pareja imperfectiva: podpisać / podpisywać (firmar).",
      table: table(
        ["Prefijo", "Idea", "Con iść", "Con pisać"],
        [
          ["w-", "hacia dentro", "wejść (entrar)", "wpisać (introducir, anotar)"],
          [
            "wy-",
            "hacia fuera, hasta el final",
            "wyjść (salir)",
            "wypisać (rellenar, dar el alta)",
          ],
          ["przy-", "llegada, acercamiento", "przyjść (venir)", "przypisać (atribuir)"],
          [
            "od-",
            "alejamiento, respuesta",
            "odejść (marcharse)",
            "odpisać (contestar por escrito)",
          ],
          ["do-", "hasta un punto, añadir", "dojść (llegar hasta)", "dopisać (añadir)"],
          ["prze-", "a través, de nuevo", "przejść (cruzar)", "przepisać (copiar, recetar)"],
          ["za-", "detrás, de paso", "zajść (pasarse por)", "zapisać (guardar, apuntar)"],
          ["pod-", "debajo, cerca", "podejść (acercarse)", "podpisać (firmar)"],
          ["roz-", "separación", "rozejść się (dispersarse)", "rozpisać (desglosar)"],
        ],
      ),
    },
    {
      heading: "En contexto",
      examples: [
        ex("Zapisz plik.", "Guarda el archivo."),
        ex("Proszę tu podpisać.", "Firme aquí, por favor."),
        ex("Lekarz przepisał mi antybiotyk.", "El médico me ha recetado un antibiótico."),
        ex("Odpiszę ci jutro.", "Te contesto mañana."),
      ],
    },
  ],
);

// ── B2 ───────────────────────────────────────────────────────────────────────────────────────

topic(
  "participles",
  "b2",
  "verbs",
  "Participios y gerundios: robiąc, piszący, napisany",
  "Las cuatro formas que aparecen en textos y noticias.",
  [
    {
      text: "Son propias sobre todo de la lengua escrita. Dos funcionan como adjetivos y se declinan; dos funcionan como nuestro gerundio y son invariables.",
      table: table(
        ["Forma", "De qué verbo", "Ejemplo", "Español"],
        [
          ["-ący, -ąca, -ące", "imperfectivo", "piszący student", "el estudiante que escribe"],
          ["-ny, -ony, -ty", "ambos, transitivos", "napisany list", "la carta escrita"],
          ["-ąc", "imperfectivo", "Czytając, robię notatki.", "Al leer, tomo notas."],
          ["-wszy, -łszy", "perfectivo", "Zjadłszy obiad, wyszedł.", "Habiendo comido, salió."],
        ],
      ),
    },
    {
      heading: "La regla del mismo sujeto",
      text: "La forma en -ąc exige que las dos acciones tengan el mismo sujeto. Idąc do pracy, spotkałem Anię (yendo al trabajo me encontré a Ania) es correcto; Idąc do pracy, padał deszcz no lo es. En ese caso se dice Kiedy szedłem do pracy, padał deszcz.",
    },
    {
      heading: "La pasiva",
      text: "Zostać + participio cuenta el hecho: Most został zbudowany w 2015 roku (el puente fue construido en 2015). Być + participio describe el resultado o un proceso habitual: Sklep jest zamknięty (la tienda está cerrada).",
    },
  ],
);

topic(
  "reported-speech",
  "b2",
  "connectors",
  "Estilo indirecto: powiedział, że przyjdzie",
  "Contar lo que ha dicho otro, sin concordancia de tiempos.",
  [
    {
      text: "Aquí el polaco es más fácil que el español: el verbo se queda en el tiempo que usó la persona. «Dijo que vendría» es Powiedział, że przyjdzie (literalmente «que vendrá»). Solo cambian las personas, los pronombres y las expresiones de tiempo si hace falta.",
      table: table(
        ["Tipo", "Palabra", "Directo", "Indirecto"],
        [
          ["afirmación", "że", "«Jestem chory.»", "Powiedział, że jest chory."],
          ["pregunta sí / no", "czy", "«Masz czas?»", "Zapytała, czy mam czas."],
          [
            "pregunta con interrogativo",
            "gdzie, kiedy…",
            "«Gdzie mieszkasz?»",
            "Zapytał, gdzie mieszkam.",
          ],
          ["orden, petición", "żeby", "«Poczekaj!»", "Poprosił, żebym poczekał."],
        ],
      ),
    },
    {
      heading: "Verbos para no repetir powiedział",
      text: "Dodać (añadir), odpowiedzieć (contestar), twierdzić (afirmar), zapewnić (asegurar), przyznać (reconocer), poprosić (pedir), doradzić (aconsejar), ostrzec (advertir).",
      examples: [
        ex("Mówiła, że nie ma czasu.", "Decía que no tenía tiempo."),
        ex("Nie wiem, czy on przyjdzie.", "No sé si vendrá.", "«Si» de duda = czy, no jeśli."),
      ],
    },
  ],
);

for (const t of topics) fs.writeFileSync(`${DIR}/${t.id}.json`, `${JSON.stringify(t, null, 2)}\n`);
console.log("wrote", topics.length, "topics");
