// Polish for Spanish speakers — C2 unit 1A (Kto to opowiada?: kinds of narrator, mowa pozornie zależna without the
// Spanish backshift) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-1a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u1-cheesecake-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(1, "pl-es-c2-unit-1-narrators", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u1a-listen-suspect",
  "perceive",
  "Diálogo: ¿por qué desconfía Lucía del narrador?",
  "Już się tłumaczy.",
  [
    "Se justifica sin que nadie le pregunte.",
    "Habla en tercera persona.",
    "Contradice a la policía.",
  ],
);
b.mc(
  "pl-es-c2-u1a-listen-clue",
  "perceive",
  "Diálogo: ¿cuál de estas pistas menciona Lucía?",
  "Ucho.",
  [
    "Le tiembla la oreja cuando se abre la nevera.",
    "Lleva un collar rojo.",
    "Duerme debajo de la cama.",
  ],
);
b.mc(
  "pl-es-c2-u1a-listen-who",
  "perceive",
  "Diálogo: ¿quién es el narrador del cuento?",
  "Zawsze patrzą z góry.",
  ["Un perro", "Un detective bajito", "El marido de Halina"],
);
b.mc(
  "pl-es-c2-u1a-listen-thought",
  "perceive",
  "Diálogo: ¿de quién es la frase Przecież wczoraj tu stał?",
  "Bez cudzysłowu.",
  ["De Halina, que lo piensa", "Del narrador, que lo afirma", "De Ewa, que lo comenta"],
);
b.mc(
  "pl-es-c2-u1a-listen-surprise",
  "perceive",
  "Diálogo: ¿qué le llama la atención a Lucía de la gramática?",
  "Nie cofnął się.",
  ["Que el tiempo verbal no retrocede", "Que falta el sujeto", "Que se usa el condicional"],
);
b.tf(
  "pl-es-c2-u1a-listen-zbyszek",
  "perceive",
  "Diálogo: al final, el señor Zbyszek cambia de opinión sobre el narrador.",
  "I tak uważam…",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u1a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Palabras del club.",
  [
    ["cudzysłów", "comillas"],
    ["tłumaczyć się", "justificarse"],
    ["opowiadanie", "cuento"],
    ["świadek", "testigo"],
  ],
);
b.mc(
  "pl-es-c2-u1a-gora",
  "connect",
  "On patrzy na wszystkich z góry, chociaż jest niski. ¿Cómo es?",
  "Sentido figurado.",
  ["Soberbio", "Muy alto", "Miope"],
);
b.mc(
  "pl-es-c2-u1a-bohater",
  "connect",
  "Bohater tej powieści to tchórz i kłamca. ¿Hay contradicción?",
  "Dos sentidos.",
  [
    "No: aquí bohater es el personaje principal.",
    "Sí: un héroe no puede ser cobarde.",
    "Sí: falta la negación.",
  ],
);
b.mc(
  "pl-es-c2-u1a-no-nic",
  "connect",
  "Se ha roto la taza. —No nic, mam drugą. ¿Qué actitud expresa?",
  "Un suspiro.",
  ["Resignación", "Entusiasmo", "Amenaza"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u1a-omniscient",
  "structure",
  "Nikt nie podejrzewał, że Marta kłamie, nawet ona sama. ¿Qué narrador es?",
  "Sabe lo que hay en las cabezas.",
  ["wszechwiedzący", "świadek", "pierwszoosobowy"],
);
b.mc(
  "pl-es-c2-u1a-witness",
  "structure",
  "¿Qué frase escribe un narrator-świadek?",
  "Solo sabe lo que vio.",
  [
    "Widziałam, jak wychodzi z płaczem; nigdy nie poznałam powodu.",
    "Wyszła z płaczem, bo przypomniała sobie ojca.",
    "Wyszłam z płaczem i się nie odwróciłam.",
  ],
);
b.mc(
  "pl-es-c2-u1a-unreliable",
  "structure",
  "Jestem bardzo punktualny. Tylko pociągi zawsze odjeżdżają za wcześnie. ¿Por qué dudamos?",
  "Los hechos hablan.",
  ["Porque se delata él mismo.", "Porque lo sabe todo.", "Porque habla de otra persona."],
);
b.mc(
  "pl-es-c2-u1a-find-free",
  "structure",
  "¿Dónde hay mowa pozornie zależna?",
  "Sin że y sin comillas.",
  [
    "Otworzył lodówkę. Kto zjadł jego budyń?",
    "Otworzył lodówkę i zapytał, kto zjadł jego budyń.",
    "Otworzył lodówkę i krzyknął: „Kto zjadł mój budyń?”.",
  ],
);
b.mc(
  "pl-es-c2-u1a-future",
  "structure",
  "Pensamiento: „Jutro do niego zadzwonię”. En mowa pozornie zależna: ___",
  "Solo cambia la persona.",
  ["Jutro do niego zadzwoni.", "Jutro do niego zadzwoniłaby.", "Jutro do niego zadzwoniła."],
);
b.mc(
  "pl-es-c2-u1a-conditional",
  "structure",
  "«Mañana todo sería distinto», pensaba ella (y estaba segura). ¿Qué eliges?",
  "No es una condición.",
  [
    "Jutro wszystko będzie inaczej.",
    "Jutro wszystko byłoby inaczej.",
    "Jutro wszystko było inaczej.",
  ],
);
b.mc(
  "pl-es-c2-u1a-monologue",
  "structure",
  "Zamknęła drzwi. Co ja zrobiłam? Dlaczego nigdy nie milczę? ¿Qué técnica es?",
  "Primera persona.",
  ["monólogo interior", "mowa zależna", "mowa pozornie zależna"],
);
b.match(
  "pl-es-c2-u1a-match-traces",
  "structure",
  "Une cada huella con la voz a la que pertenece.",
  "Dos voces en una frase.",
  [
    ["tercera persona", "el narrador"],
    ["przecież, no, chyba", "el personaje"],
    ["że y comillas", "nadie: desaparecen"],
    ["saber el futuro", "el narrador omnisciente"],
  ],
);
b.gap(
  "pl-es-c2-u1a-gap-shift",
  "structure",
  "Pasa el pensamiento a mowa pozornie zależna (ella): „Gdzie mam bilet? Kupiłam go wczoraj. Zaraz znajdę”.",
  "Cambia la persona, no el tiempo.",
  "Zajrzała do torby. Gdzie ___ bilet? ___ go wczoraj. Zaraz ___.",
  [["ma"], ["Kupiła"], ["znajdzie"]],
);
b.gap(
  "pl-es-c2-u1a-gap-styles",
  "structure",
  "Completa con niezależna, zależna, pozornie.",
  "Comillas, conjunción o nada.",
  "„Mam dość”, powiedziała: mowa ___. Powiedziała, że ma dość: mowa ___. Rzuciła słuchawkę. Ma dość, naprawdę dość: mowa ___ zależna.",
  [["niezależna"], ["zależna"], ["pozornie"]],
);
b.tf(
  "pl-es-c2-u1a-author",
  "structure",
  "Si el narrador en primera persona alaba el robo, es que el autor está a favor de robar.",
  "Tres instancias distintas.",
  false,
);
b.order(
  "pl-es-c2-u1a-order-scene",
  "structure",
  "Ordena la escena: gesto, pregunta, excusa, narrador que sabe más.",
  "La última palabra es del narrador.",
  [
    "Marcin spojrzał na telefon.",
    "Dlaczego ona nie dzwoni?",
    "Pewnie jest zajęta, jasne.",
    "Nie wiedział, że telefon nie działa od dwóch dni.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u1a-to-free-1",
  "transform",
  "Pasa a mowa pozornie zależna (solo la pregunta, sobre él): Pomyślał: „Kto do mnie napisał?”.",
  "Pronombre de tercera persona.",
  ["Kto do niego napisał?"],
);
b.ta(
  "pl-es-c2-u1a-to-free-2",
  "transform",
  "Pasa a mowa pozornie zależna (solo el pensamiento): Pomyślała: „Jutro zostaję w domu”.",
  "El presente se queda.",
  ["Jutro zostaje w domu."],
);
b.ta(
  "pl-es-c2-u1a-to-direct",
  "transform",
  "Reconstruye el pensamiento en primera persona, sin comillas: Ależ jest zmęczona!",
  "Verbo być.",
  ["Ależ jestem zmęczona!"],
);
b.ta(
  "pl-es-c2-u1a-to-indirect",
  "transform",
  "Pasa a mowa zależna, empieza por Pomyślał, że: Jutro wszystko się zmieni. (usa nazajutrz)",
  "Cambia el adverbio, no el tiempo.",
  ["Pomyślał, że nazajutrz wszystko się zmieni."],
);
b.ta(
  "pl-es-c2-u1a-to-third",
  "transform",
  "Cambia de narrador, a tercera persona (ella): Otworzyłam list i zadrżały mi ręce.",
  "Verbo y dativo.",
  ["Otworzyła list i zadrżały jej ręce."],
);
b.ta(
  "pl-es-c2-u1a-fix-conditional",
  "transform",
  "Corrige el calco del español: Zgasiła światło. Jutro zrobiłaby porządek. (está decidida)",
  "Futuro perfectivo.",
  ["Zgasiła światło. Jutro zrobi porządek."],
);
// SONAR
b.mc(
  "pl-es-c2-u1a-sound-question",
  "sound",
  "¿Cómo suele acabar la melodía de Gdzie jest ten sernik?",
  "Pregunta con palabra interrogativa.",
  ["Baja", "Sube mucho", "Se queda plana y sin acento"],
);
b.mc(
  "pl-es-c2-u1a-sound-wczoraj",
  "sound",
  "¿Cómo suena la w de wczoraj?",
  "Delante de una sorda.",
  ["Como f", "Como v", "Como u"],
);
b.tf(
  "pl-es-c2-u1a-sound-voices",
  "sound",
  "Al leer en voz alta, el cambio de tempo puede marcar que ahora piensa el personaje.",
  "No hace falta añadir palabras.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u1a-culture-irony",
  "culture",
  "Cuento: ¿en qué consiste la ironía de la última frase?",
  "Komu można ufać.",
  [
    "Halina se fía precisamente del culpable.",
    "Halina sabe la verdad y la calla.",
    "Jerzy se comió de verdad la tarta.",
  ],
);
b.mc("pl-es-c2-u1a-culture-lalka", "culture", "¿Quién escribió «Lalka»?", "Siglo XIX.", [
  "Bolesław Prus",
  "Maria Dąbrowska",
  "Zofia Nałkowska",
]);
b.tf(
  "pl-es-c2-u1a-culture-dkk",
  "culture",
  "DKK es el nombre de unos clubes de lectura en bibliotecas públicas.",
  "Dyskusyjny Klub Książki.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u1a-write-scene",
  "express",
  "Escribe en polaco una escena en tercera persona: alguien espera una entrevista de trabajo. Al menos tres pensamientos en mowa pozornie zależna, sin pomyślał, y una última frase de un narrador que sabe más.",
  "Comprueba: gesto antes del pensamiento, tiempos sin retrasar, partículas del personaje, golpe final.",
  "Tomasz po raz piąty poprawił krawat. Kto mu w ogóle kazał włożyć krawat? Dziewczyna naprzeciwko spokojnie czytała. Na pewno zna cztery języki. No to co, on też zna cztery, jeśli liczyć śląski i przekleństwa po niemiecku. Spojrzał na drzwi. Niech wreszcie ktoś wyjdzie! Jutro, choćby się paliło, będzie spał do jedenastej. Dziewczyna zamknęła książkę, wstała i podała mu rękę. Obserwowała go od dwudziestu minut i już wiedziała, że to on dostanie tę pracę.",
  ["mowa pozornie zależna", "tiempos", "final"],
  50,
  140,
  10,
);
b.write(
  "pl-es-c2-u1a-write-unreliable",
  "express",
  "Da voz en polaco a un narrador poco fiable: asegura en primera persona que es paciente, modesto o valiente, y los hechos dicen lo contrario.",
  "Comprueba: el narrador no sabe que se delata, tres hechos lo desmienten, ningún comentario del autor.",
  "Jeśli coś mnie wyróżnia, to cierpliwość. Wczoraj czekałem w kolejce na poczcie prawie cztery minuty. Westchnąłem tylko jedenaście razy, i to cichutko. Starszej pani przede mną życzliwie wytłumaczyłem, że znaczki można kupić także w innym mieście. Nie podziękowała, ale ja się nie obrażam: zapisałem sobie jej nazwisko i tyle. Potem urzędniczka poprosiła, żebym nie krzyczał. Ja, który nigdy nie podnoszę głosu! Na szczęście ochroniarz był bardzo uprzejmy i odprowadził mnie aż na ulicę.",
  ["voz del narrador", "ironía", "corrección"],
  50,
  140,
  10,
);
planImages([
  {
    asset: "c2-u1-cheesecake-pl.webp",
    prompt:
      "Kitchen of a Polish flat seen from low down, almost from a dog's point of view: a medium-sized scruffy dog sits very upright with an exaggeratedly innocent look and a few cheesecake crumbs on his nose, behind him an empty cake plate on the table, a woman in her sixties with her hands on her hips stares suspiciously at a man of the same age who spreads his arms in protest, warm evening light, comic mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 1A", b.save(), "unit 1 total", renumber(1, PL));
