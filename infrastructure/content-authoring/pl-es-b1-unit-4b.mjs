// Polish for Spanish speakers — B1 unit 4B (Dobrze się dogadujemy: character, się / siebie / sobie / sobą) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-4b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u4-flatmates.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(4, "pl-es-b1-unit-4-relationships", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u4b-listen-tomek",
  "perceive",
  "Diálogo: ¿qué piensa Tomek de Pablo?",
  "Bardzo go lubię. Dogadujemy się jak bracia.",
  ["Le cae genial y se llevan muy bien.", "No se entienden.", "Casi no lo conoce."],
);
b.mc(
  "pl-es-b1-u4b-listen-socks",
  "perceive",
  "Diálogo: ¿qué le molesta a Tomek?",
  "Jest trochę bałaganiarzem. Zostawia skarpetki w kuchni.",
  [
    "Que Pablo deja los calcetines en la cocina.",
    "Que Pablo canta muy alto.",
    "Que Pablo cocina demasiado.",
  ],
);
b.tf(
  "pl-es-b1-u4b-listen-shy",
  "perceive",
  "Diálogo: según Javier, su primo Pablo es muy tímido.",
  "Javier mówi, że to najbardziej otwarty człowiek na świecie!",
  false,
);
b.mc(
  "pl-es-b1-u4b-listen-labels",
  "perceive",
  "Diálogo: ¿por qué dice Pablo que Tomek es «demasiado» ordenado?",
  "Ponaklejał etykiety na wszystkie szuflady.",
  ["Ha puesto etiquetas en los cajones.", "Limpia las ventanas cada día.", "No le deja cocinar."],
);
b.mc(
  "pl-es-b1-u4b-listen-topic",
  "perceive",
  "Diálogo: ¿de qué hablan sobre todo?",
  "Głównie o Ani. Jest zakochany po uszy.",
  ["De Ania.", "De fútbol.", "Del trabajo."],
);
b.mc(
  "pl-es-b1-u4b-listen-alike",
  "perceive",
  "Diálogo: ¿en qué se parecen Tomek y Pablo?",
  "Obaj jesteśmy strasznie uparci.",
  ["Los dos son cabezotas.", "Los dos son tímidos.", "Los dos son vagos."],
);
// CONECTAR
b.match(
  "pl-es-b1-u4b-match-opposites",
  "connect",
  "Relaciona cada rasgo con su contrario.",
  "Son parejas de carácter.",
  [
    ["hojny", "skąpy"],
    ["porządny", "bałaganiarz"],
    ["pracowity", "leniwy"],
    ["otwarty", "nieśmiały"],
    ["spokojny", "nerwowy"],
  ],
);
b.match(
  "pl-es-b1-u4b-match-friends",
  "connect",
  "Relaciona cada palabra con su grado de amistad.",
  "De menos a más confianza.",
  [
    ["znajomy", "un conocido"],
    ["kolega", "un compañero, un amigo de diario"],
    ["kumpel", "un colega de confianza"],
    ["przyjaciel", "un amigo íntimo"],
  ],
);
b.mc(
  "pl-es-b1-u4b-podobac",
  "connect",
  "Una amiga dice de tu primo: Podoba mi się twój kuzyn. ¿Qué quiere decir?",
  "Con personas, podobać się habla de atracción.",
  ["Que le parece atractivo.", "Que le cae bien como compañero.", "Que no lo conoce."],
);
b.gap(
  "pl-es-b1-u4b-gap-vocab",
  "connect",
  "Completa con: skąpy, leniwa, uparty, szczera.",
  "Tacañería, pereza, cabezonería y sinceridad.",
  "Nigdy nie płaci za kawę, jest strasznie ___. Moja siostra nic nie robi w domu, jest trochę ___. Jest bardzo ___: nigdy nie zmienia zdania. Zawsze mówi prawdę, jest bardzo ___.",
  [["skąpy"], ["leniwa"], ["uparty"], ["szczera"]],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u4b-gap-forms",
  "structure",
  "Completa con się, siebie, sobie o sobą.",
  "Mira qué caso pide el verbo o la preposición.",
  "Znamy ___ od dziecka. Kupiłam ___ nowy płaszcz. Rozmawiamy ze ___ codziennie. Jest z ___ bardzo zadowolony.",
  [["się"], ["sobie"], ["sobą"], ["siebie"]],
);
b.mc(
  "pl-es-b1-u4b-help",
  "structure",
  "«Nos ayudamos el uno al otro.» ¿Qué eliges?",
  "Pomagać pide dativo.",
  ["Pomagamy sobie nawzajem.", "Pomagamy się nawzajem.", "Pomagamy siebie nawzajem."],
);
b.mc(
  "pl-es-b1-u4b-talk",
  "structure",
  "«Hablamos entre nosotros.» ¿Qué eliges?",
  "Z + instrumental; z se convierte en ze.",
  ["Rozmawiamy ze sobą.", "Rozmawiamy z siebie.", "Rozmawiamy się."],
);
b.mc(
  "pl-es-b1-u4b-alike",
  "structure",
  "«Se parecen mucho (el uno al otro).» ¿Qué eliges?",
  "Podobny do + genitivo.",
  ["Są do siebie bardzo podobni.", "Są do sobie bardzo podobni.", "Są się bardzo podobni."],
);
b.match(
  "pl-es-b1-u4b-match-case",
  "structure",
  "Une cada comienzo con su final.",
  "La forma del reflexivo depende del caso.",
  [
    ["Mówi tylko o", "sobie."],
    ["Lubimy", "się."],
    ["Rozmawiają ze", "sobą."],
    ["Jest z", "siebie dumna."],
  ],
);
b.gap(
  "pl-es-b1-u4b-gap-state",
  "structure",
  "Completa con nudny / znudzony o nerwowy / zdenerwowany (en la forma correcta).",
  "¿Así es siempre o así está ahora?",
  "Ten film jest strasznie ___. Dzieci są już ___, chodźmy do domu. Mój szef jest ___ z natury. Dziś jestem ___, bo mam egzamin.",
  [["nudny"], ["znudzone"], ["nerwowy"], ["zdenerwowany", "zdenerwowana"]],
);
b.mc(
  "pl-es-b1-u4b-bored",
  "structure",
  "«Me aburro, vámonos ya.» ¿Qué eliges?",
  "Quien se aburre ahora no es un aburrido.",
  ["Nudzę się, chodźmy już.", "Jestem nudny, chodźmy już.", "Nudzę siebie, chodźmy już."],
);
b.mc(
  "pl-es-b1-u4b-tired",
  "structure",
  "«Este viaje es agotador.» ¿Qué eliges?",
  "Lo que cansa: męczący.",
  ["Ta podróż jest bardzo męcząca.", "Ta podróż jest bardzo zmęczona.", "Ta podróż się męczy."],
);
b.mc(
  "pl-es-b1-u4b-podobny",
  "structure",
  "«Pablo se parece a Javier.» ¿Qué eliges?",
  "Podobny do + genitivo.",
  [
    "Pablo jest podobny do Javiera.",
    "Pablo jest podobny Javierowi.",
    "Pablo jest podobny z Javierem.",
  ],
);
b.gap(
  "pl-es-b1-u4b-gap-instrumental",
  "structure",
  "Completa en instrumental: bałaganiarz, przyjaciółka, pracoholik.",
  "Być + sustantivo de persona va en instrumental.",
  "Mój brat jest okropnym ___. Ania jest moją najlepszą ___. Tata jest prawdziwym ___.",
  [["bałaganiarzem"], ["przyjaciółką"], ["pracoholikiem"]],
);
b.order(
  "pl-es-b1-u4b-order-met",
  "structure",
  "Ordena: Se conocieron en una boda.",
  "Się va en segunda posición.",
  ["Poznali", "się", "na", "weselu."],
);
b.gap(
  "pl-es-b1-u4b-gap-like",
  "structure",
  "Completa con lubię o podoba mi się.",
  "Cariño o atracción.",
  "Bardzo ___ moją babcię. Kasia mówi: „___ ten aktor, jest przystojny”. ___ moich kolegów z pracy.",
  [["lubię"], ["Podoba mi się"], ["Lubię"]],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u4b-to-plural",
  "transform",
  "Di que es mutuo, en plural (nosotros): Znam Kasię od dziecka.",
  "Znać się: conocerse.",
  ["Znamy się od dziecka.", "Kasia i ja znamy się od dziecka."],
);
b.ta(
  "pl-es-b1-u4b-to-reciprocal",
  "transform",
  "Une en una frase con się: Rozumiem Pabla. Pablo rozumie mnie.",
  "Lo mutuo se dice con się.",
  [
    "Rozumiemy się.",
    "Pablo i ja rozumiemy się.",
    "Rozumiemy się nawzajem.",
    "Dobrze się rozumiemy.",
  ],
);
b.ta(
  "pl-es-b1-u4b-to-soften",
  "transform",
  "Suaviza la crítica con trochę: Mój szef jest wymagający.",
  "Trochę va delante del adjetivo.",
  ["Mój szef jest trochę wymagający."],
);
b.ta(
  "pl-es-b1-u4b-translate-ready",
  "transform",
  "Escribe en polaco (habla una mujer): Me he comprado una bici.",
  "Kupić + sobie (dativo) + acusativo.",
  ["Kupiłam sobie rower.", "Kupiłam sobie rowerek."],
);
b.ta(
  "pl-es-b1-u4b-translate-sister",
  "transform",
  "Escribe en polaco: Me llevo bien con mi hermana.",
  "Dogadywać się z + instrumental.",
  [
    "Dobrze dogaduję się z siostrą.",
    "Dobrze się dogaduję z siostrą.",
    "Dogaduję się dobrze z siostrą.",
    "Dobrze dogaduję się z moją siostrą.",
    "Dobrze się dogaduję z moją siostrą.",
  ],
);
b.ta(
  "pl-es-b1-u4b-translate-talk",
  "transform",
  "Escribe en polaco: Solo habla de sí mismo.",
  "O + locativo: sobie.",
  ["Mówi tylko o sobie.", "On mówi tylko o sobie.", "Ona mówi tylko o sobie."],
);
// SONAR
b.mc("pl-es-b1-u4b-sound-sobie", "sound", "¿Cómo empieza sobie?", "Detrás de la s no viene i.", [
  "Con una s normal.",
  "Con una ś suave.",
  "Con sz.",
]);
b.mc(
  "pl-es-b1-u4b-sound-siebie",
  "sound",
  "¿Qué forma empieza con ś suave?",
  "Detrás viene una i.",
  ["siebie", "sobą", "sobie"],
);
b.tf(
  "pl-es-b1-u4b-sound-ze",
  "sound",
  "En ze sobą se hace una pausa larga entre ze y sobą.",
  "Se dice de un tirón: [zesobą].",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u4b-culture-bruderszaft",
  "culture",
  "¿Para qué sirve el bruderszaft?",
  "Es un brindis con los brazos cruzados.",
  ["Para pasar de pan / pani al ty.", "Para celebrar una boda.", "Para despedirse de alguien."],
);
b.mc(
  "pl-es-b1-u4b-read-c",
  "culture",
  "Test del compañero de piso: ¿cómo es quien elige sobre todo c)?",
  "Jesteś trochę uparty i wymagający, ale w twoim domu zawsze jest czysto.",
  [
    "Un poco cabezota y exigente, pero con la casa limpia.",
    "Muy generoso y tranquilo.",
    "Sincero y diplomático.",
  ],
);
b.tf(
  "pl-es-b1-u4b-culture-przyjaciel",
  "culture",
  "Llamar przyjaciel a alguien que acabas de conocer es lo normal en Polonia.",
  "Przyjaciel es un amigo íntimo.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u4b-write-portrait",
  "express",
  "Describe a alguien con quien vives o trabajas: su carácter, una vez que se comportó distinto de lo habitual y cómo os lleváis.",
  "Comprueba: tres adjetivos de carácter, una crítica con trochę, un adjetivo de estado (zmęczony, zdenerwowany…), y dos formas de siebie / sobie / sobą.",
  "Moja współlokatorka ma na imię Lucía. Jest bardzo pracowita, szczera i dość zabawna, chociaż trochę z niej bałaganiara: jej ubrania zawsze leżą na kanapie. Zwykle jest bardzo spokojna, ale w dniu egzaminu na prawo jazdy była strasznie zdenerwowana i nic nie zjadła. Bardzo ją lubię i dobrze się dogadujemy. Jesteśmy do siebie podobne, bo obie jesteśmy uparte, więc czasem kłócimy się o drobiazgi, ale zawsze godzimy się przy kawie i pomagamy sobie.",
  ["carácter", "crítica suavizada", "estado en una situación", "relación con siebie / sobie"],
  50,
  130,
  10,
);
b.write(
  "pl-es-b1-u4b-write-ad",
  "express",
  "Buscas compañero de piso. Escribe un anuncio: cómo eres tú y a quién buscas.",
  "Comprueba: adjetivos de carácter, un defecto sincero, a quién buscas y un final amable.",
  "Szukam współlokatora albo współlokatorki na Mokotowie. Jestem Hiszpanką, mam dwadzieścia osiem lat i pracuję w biurze. Jestem porządna i spokojna, ale trochę uparta, jeśli chodzi o czystość w kuchni. Dobrze dogaduję się z ludźmi otwartymi i szczerymi. Nie lubię, kiedy ktoś zostawia brudne naczynia. Jeśli lubisz gotować i nie jesteś męczący, napisz do mnie. Na pewno się dogadamy!",
  ["cómo eres", "un defecto", "a quién buscas", "final"],
  40,
  110,
  9,
);
console.log("B1 4B", b.save(), "unit 4 total", renumber(4, PL));
