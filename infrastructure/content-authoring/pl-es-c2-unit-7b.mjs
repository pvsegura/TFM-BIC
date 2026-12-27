// Polish for Spanish speakers — C2 unit 7B (Komu przeszkadza bar mleczny?: rhetorical questions with czyż, kto z nas
// nie, co komu po; figures of repetition, preterition, przekonywać / przekonać) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-7b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u7-milkbar-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(7, "pl-es-c2-unit-7-persuasion", 400, PL);
// PERCIBIR
b.mc("pl-es-c2-u7b-listen-owner", "perceive", "Diálogo: ¿en qué tiene razón el dueño?", "Grosze.", [
  "El bar da muy poco dinero.",
  "La comida es mala.",
  "No va nadie.",
]);
b.mc(
  "pl-es-c2-u7b-listen-mother",
  "perceive",
  "Diálogo: ¿qué descubren sobre la madre del dueño?",
  "Przy oknie.",
  ["Come en el bar todos los días", "Quiere abrir el salón canino", "Trabaja en la cocina"],
);
b.mc(
  "pl-es-c2-u7b-listen-shout",
  "perceive",
  "Diálogo: ¿qué ha conseguido Zbyszek en tres años de gritos?",
  "Nie. Ale…",
  ["Cansar al dueño", "Convencerlo", "Que baje el alquiler"],
);
b.mc(
  "pl-es-c2-u7b-listen-credit",
  "perceive",
  "Diálogo: ¿qué secreto conoce Kasia?",
  "Na zeszyt.",
  ["El dueño comía allí fiado", "La señora Halinka debe dinero", "Asia robó un cuaderno"],
);
b.mc(
  "pl-es-c2-u7b-listen-ceiling",
  "perceive",
  "Diálogo: ¿por qué mirarán al techo?",
  "Nie będę przypominać…",
  ["Para insinuar sin acusar", "Porque hay goteras", "Porque les da igual"],
);
b.tf(
  "pl-es-c2-u7b-listen-first",
  "perceive",
  "Diálogo: Kasia propone empezar atacando al dueño.",
  "Przyznajemy mu rację.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u7b-match-idioms",
  "connect",
  "Une la expresión con su sentido.",
  "Palabras que llegan o rebotan.",
  [
    ["trafić w sedno", "dar en el clavo"],
    ["rzucać grochem o ścianę", "hablar a la pared"],
    ["puścić mimo uszu", "hacer oídos sordos"],
    ["na zeszyt", "fiado"],
  ],
);
b.mc("pl-es-c2-u7b-namowic", "connect", "Namówiła mnie ___.", "Para hacer algo.", [
  "na spacer",
  "do spaceru",
  "o spacerze",
]);
b.mc(
  "pl-es-c2-u7b-przekonac-do",
  "connect",
  "Długo nie lubiłam opery, ale Marek mnie ___ przekonał.",
  "Aceptar algo.",
  ["do niej", "na nią", "o nią"],
);
b.mc("pl-es-c2-u7b-odwolac", "connect", "Mówca odwołał się ___.", "Genitivo.", [
  "do naszej pamięci",
  "na naszą pamięć",
  "o naszej pamięci",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u7b-czyz-1",
  "structure",
  "Czyż nie mówiłam? ¿Qué quiere decir?",
  "Respuesta contraria.",
  ["Que ya lo había dicho", "Que no dijo nada", "Que no se acuerda"],
);
b.mc("pl-es-c2-u7b-czyz-2", "structure", "¿Dónde encaja mejor czyż?", "Registro elevado.", [
  "En un discurso",
  "En la cola del súper",
  "En un chat de amigos",
]);
b.mc("pl-es-c2-u7b-kto", "structure", "Kto z nas nie zgubił kiedyś ___?", "Forma negativa.", [
  "kluczy",
  "klucze",
  "kluczom",
]);
b.mc("pl-es-c2-u7b-copo", "structure", "Co mi po ___, skoro pada?", "De qué me sirve.", [
  "rowerze",
  "rower",
  "roweru",
]);
b.mc(
  "pl-es-c2-u7b-lecz",
  "structure",
  "Nie prosimy o pieniądze, ___ o czas.",
  "Solemne, tras negación.",
  ["lecz", "albo", "więc"],
);
b.mc(
  "pl-es-c2-u7b-aspect-1",
  "structure",
  "Godzinę mnie ___, ale nie zmieniłem zdania.",
  "Intento.",
  ["przekonywał", "przekonał", "przekona"],
);
b.mc("pl-es-c2-u7b-aspect-2", "structure", "W końcu ją ___ i idziemy razem do kina.", "Logro.", [
  "namówiłem",
  "namawiałem",
  "namawiam",
]);
b.mc("pl-es-c2-u7b-pret", "structure", "¿Qué frase es una preterición?", "Dice que no dice.", [
  "Nie wspomnę nawet o twoim spóźnieniu.",
  "Nie wiem nic o twoim spóźnieniu.",
  "Nikt nie mówił o twoim spóźnieniu.",
]);
b.match(
  "pl-es-c2-u7b-match-figures",
  "structure",
  "Une el ejemplo con la figura.",
  "Repetir con arte.",
  [
    ["Tu się urodził, tu się ożenił, tu został.", "anafora"],
    ["Rano cisza, w nocy cisza, zawsze cisza.", "epifora"],
    ["Mało mówi, dużo robi.", "antyteza"],
    ["Iskra, płomień, pożar.", "gradacja"],
  ],
);
b.gap(
  "pl-es-c2-u7b-gap-questions",
  "structure",
  "Completa: czyż, od kiedy, jak długo.",
  "Preguntas que no preguntan.",
  "___ jeszcze będziemy milczeć? ___ uprzejmość jest słabością? ___ nie stać nas na więcej?",
  [["Jak długo"], ["Od kiedy"], ["Czyż"]],
);
b.gap(
  "pl-es-c2-u7b-gap-concede",
  "structure",
  "Completa: owszem, właśnie.",
  "Cede y devuelve.",
  "___, jesteśmy mali. Ale ___ dlatego znamy tu każdego.",
  [["Owszem"], ["właśnie"]],
);
b.tf(
  "pl-es-c2-u7b-iscpo",
  "structure",
  "Idę po chleb y Co mi po chlebie usan po con casos distintos.",
  "Acusativo y locativo.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u7b-to-kto",
  "transform",
  "Conviértelo en pregunta con Kto z nas nie: Wszyscy popełniliśmy błąd.",
  "Singular masculino y genitivo.",
  ["Kto z nas nie popełnił błędu?"],
);
b.ta(
  "pl-es-c2-u7b-to-czyz",
  "transform",
  "Conviértelo en pregunta con Czyż: To jest piękne.",
  "Con nie dentro.",
  ["Czyż to nie jest piękne?", "Czyż to nie piękne?"],
);
b.ta(
  "pl-es-c2-u7b-to-copo",
  "transform",
  "Conviértelo en pregunta con Co nam po: Obietnice są nam niepotrzebne.",
  "Locativo plural.",
  ["Co nam po obietnicach?"],
);
b.ta(
  "pl-es-c2-u7b-to-lecz",
  "transform",
  "Une con nie…, lecz: Nie szukamy winnych. Szukamy rozwiązania.",
  "El verbo una sola vez.",
  ["Nie szukamy winnych, lecz rozwiązania.", "Szukamy nie winnych, lecz rozwiązania."],
);
b.ta(
  "pl-es-c2-u7b-to-pret",
  "transform",
  "Aplica la preterición, con Nie będę przypominać, że: Zapomniałeś o rocznicy.",
  "El hecho queda intacto.",
  ["Nie będę przypominać, że zapomniałeś o rocznicy."],
);
b.ta(
  "pl-es-c2-u7b-to-result",
  "transform",
  "Di que lo lograste (mujer): Przekonywałam szefa.",
  "Cambia el aspecto.",
  ["Przekonałam szefa."],
);
// SONAR
b.mc(
  "pl-es-c2-u7b-sound-fall",
  "sound",
  "¿Cómo suele acabar Czyż to nie piękne?",
  "No espera respuesta.",
  ["Bajando", "Subiendo mucho", "Con un grito"],
);
b.mc(
  "pl-es-c2-u7b-sound-two",
  "sound",
  "En Nie o zysk, lecz o ludzi, ¿qué dos palabras llevan el golpe?",
  "La antítesis.",
  ["zysk y ludzi", "nie y lecz", "o y o"],
);
b.tf(
  "pl-es-c2-u7b-sound-after",
  "sound",
  "Tras una preterición conviene un silencio.",
  "El oyente completa.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u7b-culture-owner",
  "culture",
  "Intervención: ¿quién es „człowiek, który dziś jest właścicielem kamienicy”?",
  "Zeszyt.",
  ["El propio Robert", "Pan Zbyszek", "El marido de Halinka"],
);
b.mc(
  "pl-es-c2-u7b-culture-table",
  "culture",
  "Intervención: ¿qué efecto tiene la última frase, Na zeszyt?",
  "Stolik jest zarezerwowany.",
  ["Recuerda la deuda con humor", "Amenaza con un juicio", "Anuncia una subida de precios"],
);
b.tf(
  "pl-es-c2-u7b-culture-1896",
  "culture",
  "Los primeros bares lácteos aparecieron, según casi todas las fuentes, en la época comunista.",
  "1896.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u7b-write-plea",
  "express",
  "Escribe en polaco una defensa de algo pequeño que quieran quitar: un banco, un quiosco, un árbol. Una concesión con owszem, anáfora, nie… lecz…, una pregunta con kto z nas nie y una invitación final.",
  "Comprueba: genitivo tras negación, un número con cara, ninguna acusación.",
  "Szanowni Państwo! Owszem, kiosk pana Mietka jest brzydki. Zielony, krzywy i zimą cieknie. // To tu dzieci kupują pierwszy bilet. To tu sąsiadka zostawia klucze. To tu ktoś zauważył, że pan Leon od dwóch dni nie przyszedł po gazetę, i zadzwonił po pogotowie. Pan Leon żyje. // Kto z nas nie zostawił tam kiedyś parasola? Nie bronimy budki z gazetami, lecz człowieka, który zna nasze imiona. Automat z napojami będzie ładniejszy. Tylko że automat nie zauważy, kiedy nas zabraknie. // W sobotę o dziesiątej malujemy kiosk. Farba jest. Brakuje pędzli i Państwa.",
  ["argumentación", "figuras", "cierre"],
  60,
  160,
  12,
);
b.write(
  "pl-es-c2-u7b-write-owner",
  "express",
  "Eres Robert, el dueño. Contesta en polaco después de comer con tu madre: concede dos puntos, usa una preterición con humor y propón un trato concreto.",
  "Comprueba: tono personal, przyznać rację, propuesta con cifras o fechas.",
  "Szanowni Państwo, byłem, zjadłem, przegrałem. Przyznaję rację w dwóch sprawach: zupa jest lepsza niż kiedyś, a moja mama rzeczywiście mówi o mnie wszystkim. Nie będę wspominać, co mówi o moich fryzurach. Nie jestem jednak instytucją charytatywną i kamienica wymaga nowego dachu. Proponuję umowę na pięć lat, z czynszem niższym o jedną trzecią. W zamian proszę o dwie rzeczy: naleśniki dla mamy i mój zeszyt. Chciałbym go wreszcie zapłacić. Salon dla psów otworzę obok. Psy też będą miały gdzie poczekać. Robert",
  ["concesión", "humor", "propuesta"],
  50,
  140,
  10,
);
planImages([
  {
    asset: "c2-u7-milkbar-pl.webp",
    prompt:
      "Inside a modest traditional Polish milk bar at lunchtime: a businessman in an expensive coat sits awkwardly at a small table opposite his beaming elderly mother who eats pancakes with cheese, a cook in a white apron leans on the counter holding an old notebook with a knowing smile, students and pensioners around, pale tiles, steam from soup, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 7B", b.save(), "unit 7 total", renumber(7, PL));
