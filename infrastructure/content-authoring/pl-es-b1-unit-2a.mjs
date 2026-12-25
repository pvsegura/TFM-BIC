// Polish for Spanish speakers — B1 unit 2A (Wszystkiego dobrego! wishes, żeby + past, życzyć, oby, niech) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-2a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u2-wishes.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(2, "pl-es-b1-unit-2-wishes", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u2a-listen-gift",
  "perceive",
  "Diálogo: ¿qué le regalan a Ania?",
  "To życzenia. Chcemy, żebyś w Walencji otwierała jedno w każdą niedzielę.",
  [
    "Una caja con deseos, uno para cada domingo.",
    "Un abrigo para el invierno.",
    "Un billete de avión para Navidad.",
  ],
);
b.mc(
  "pl-es-b1-u2a-listen-javier",
  "perceive",
  "Diálogo: ¿qué desea Javier y por qué?",
  "Obyś znalazła mieszkanie z ogrzewaniem.",
  [
    "Un piso con calefacción, porque en las casas de Valencia puede hacer frío.",
    "Un piso con terraza, porque hace mucho sol.",
    "Un piso barato, porque los alquileres han subido.",
  ],
);
b.mc(
  "pl-es-b1-u2a-listen-tomek",
  "perceive",
  "Diálogo: ¿qué no escribió Tomek, aunque es lo que quiere?",
  "Tak naprawdę chcę, żebyś szybko wróciła.",
  ["Que Ania vuelva pronto.", "Que Ania tenga suerte.", "Que Ania haga amigos."],
);
b.tf(
  "pl-es-b1-u2a-listen-christmas",
  "perceive",
  "Diálogo: Ania no piensa ir a Polonia en Navidad.",
  "Ja też chcę przyjechać na święta. Już sprawdziłam loty!",
  false,
);
b.mc(
  "pl-es-b1-u2a-listen-aunt",
  "perceive",
  "Diálogo: ¿quién espera a Ania el domingo en Valencia?",
  "Moja ciocia mieszka w Walencji i chce, żebyś w niedzielę zjadła z nią obiad.",
  ["La tía de Javier.", "La hermana de Kasia.", "Su nuevo jefe."],
);
// CONECTAR
b.match(
  "pl-es-b1-u2a-match-situations",
  "connect",
  "Relaciona la situación con el deseo.",
  "Cada ocasión tiene su fórmula.",
  [
    ["Un amigo está enfermo.", "Wracaj do zdrowia!"],
    ["Alguien empieza a comer.", "Smacznego!"],
    ["Tu hermano se va en coche.", "Szerokiej drogi!"],
    ["Una amiga tiene una entrevista.", "Powodzenia!"],
    ["Una compañera cumple años.", "Wszystkiego najlepszego!"],
  ],
);
b.match(
  "pl-es-b1-u2a-match-vocab",
  "connect",
  "Relaciona las palabras con su traducción.",
  "Es el vocabulario de una despedida.",
  [
    ["pożegnanie", "despedida"],
    ["życzenie", "deseo"],
    ["ogrzewanie", "calefacción"],
    ["podziękować", "dar las gracias"],
    ["zapomnieć", "olvidarse"],
  ],
);
b.mc(
  "pl-es-b1-u2a-szczescie",
  "connect",
  "¿Qué dos palabras españolas caben en szczęście?",
  "Compara mieć szczęście y być szczęśliwym.",
  ["Suerte y felicidad.", "Salud y dinero.", "Amor y amistad."],
);
b.mc(
  "pl-es-b1-u2a-powodzenia-case",
  "connect",
  "¿Por qué Powodzenia! está en genitivo?",
  "Detrás de la palabra hay un verbo que no se dice.",
  ["Porque se sobreentiende życzę ci.", "Porque es una negación.", "Porque es un plural."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u2a-gap-zeby",
  "structure",
  "Completa con żebym, żebyś, żeby, żebyśmy o żebyście.",
  "La persona está en la conjunción: busca quién hace la segunda acción.",
  "Chcę, ___ ty przyszła. Mama chce, ___ ja zadzwonił. Chcą, ___ my pomogli. Chcemy, ___ wy zostali. Szef chce, ___ Ania napisała raport.",
  [["żebyś"], ["żebym"], ["żebyśmy"], ["żebyście"], ["żeby"]],
);
b.mc(
  "pl-es-b1-u2a-other-person",
  "structure",
  "«Quiero que vengas a mi fiesta» (a una mujer). ¿Qué eliges?",
  "Conjunción con terminación personal + verbo sin ella.",
  [
    "Chcę, żebyś przyszła na moją imprezę.",
    "Chcę, że przyjdziesz na moją imprezę.",
    "Chcę, żeby przyszłaś na moją imprezę.",
  ],
);
b.mc(
  "pl-es-b1-u2a-same-person",
  "structure",
  "«Quiero volver a Varsovia» (habla un hombre). ¿Qué eliges?",
  "La persona no cambia.",
  ["Chcę wrócić do Warszawy.", "Chcę, żebym wrócił do Warszawy.", "Chcę, że wrócę do Warszawy."],
);
b.mc(
  "pl-es-b1-u2a-hope",
  "structure",
  "«Espero que vuelvas pronto.» ¿Qué eliges?",
  "Mieć nadzieję pide że + futuro.",
  [
    "Mam nadzieję, że szybko wrócisz.",
    "Mam nadzieję, żebyś szybko wróciła.",
    "Mam nadzieję szybko wrócisz.",
  ],
);
b.gap(
  "pl-es-b1-u2a-gap-choose",
  "structure",
  "Completa con że o żeby.",
  "Una esperanza o un pensamiento frente a un deseo sobre otra persona.",
  "Mam nadzieję, ___ zdasz egzamin. Chcę, ___ Ania była szczęśliwa. Myślę, ___ masz rację. Babcia chce, ___ dzieci więcej jadły.",
  [["że"], ["żeby"], ["że"], ["żeby"]],
);
b.gap(
  "pl-es-b1-u2a-gap-past-form",
  "structure",
  "Completa con la forma en -ł: przyjść (Ania), być (Tomek), zadzwonić (rodzice), odpocząć (wy, solo mujeres).",
  "Tiene forma de pasado, pero habla del futuro; concuerda en género y número.",
  "Chcę, żeby Ania ___ wcześniej. Chcemy, żeby Tomek ___ z nami. Chcę, żeby rodzice ___ wieczorem. Chcę, żebyście ___ po podróży.",
  [["przyszła"], ["był"], ["zadzwonili"], ["odpoczęły"]],
);
b.gap(
  "pl-es-b1-u2a-gap-genitive",
  "structure",
  "Completa en genitivo: zdrowie, miłość, szczęście, udane wakacje.",
  "Życzyć pide genitivo para lo que se desea.",
  "Życzę ci dużo ___. Życzymy wam ___ na całe życie. Życzę pani ___ w nowej pracy. Życzę państwu ___!",
  [["zdrowia"], ["miłości"], ["szczęścia"], ["udanych wakacji"]],
);
b.mc(
  "pl-es-b1-u2a-dative",
  "structure",
  "«Te deseo suerte.» ¿Qué eliges?",
  "La persona va en dativo y lo deseado, en genitivo.",
  ["Życzę ci szczęścia.", "Życzę cię szczęście.", "Życzę ci szczęście."],
);
b.mc(
  "pl-es-b1-u2a-oby",
  "structure",
  "«¡Ojalá no llueva!» ¿Qué eliges?",
  "Oby va con forma de pasado.",
  ["Oby nie padało!", "Oby nie będzie padać!", "Oby nie padać!"],
);
b.mc(
  "pl-es-b1-u2a-niech",
  "structure",
  "Hablas de Tomek con su hermana: «¡Que venga mañana!» ¿Qué eliges?",
  "Niech + tercera persona en futuro perfectivo.",
  ["Niech przyjdzie jutro!", "Niech przyszedł jutro!", "Niech przyjść jutro!"],
);
b.match(
  "pl-es-b1-u2a-match-structures",
  "structure",
  "Une cada comienzo con su final.",
  "Infinitivo, forma en -ł, futuro o genitivo: cada comienzo pide uno.",
  [
    ["Chcę", "odpocząć."],
    ["Chcę, żebyś", "odpoczął."],
    ["Mam nadzieję, że", "odpoczniesz."],
    ["Życzę ci", "spokojnego urlopu."],
  ],
);
b.order(
  "pl-es-b1-u2a-order-aunt",
  "structure",
  "Ordena: Mi tía quiere que comas con ella (a una mujer).",
  "Coma antes de żebyś y el verbo en -ła.",
  ["Moja ciocia", "chce,", "żebyś", "zjadła", "z nią obiad."],
);
b.gap(
  "pl-es-b1-u2a-gap-oby-niech",
  "structure",
  "Completa con oby o niech.",
  "Mira el verbo: la forma en -ł pide una palabra, y el futuro o el presente, la otra.",
  "___ jutro było ciepło! ___ Tomek do mnie zadzwoni. ___ pani usiądzie, bardzo proszę. ___ pociąg się nie spóźnił!",
  [["Oby"], ["Niech"], ["Niech"], ["Oby"]],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u2a-to-want",
  "transform",
  "Empieza por Chcę, żebyś (a un hombre): Zadzwoń do mnie.",
  "El imperativo se convierte en forma de pasado masculina.",
  ["Chcę, żebyś do mnie zadzwonił.", "Chcę, żebyś zadzwonił do mnie."],
);
b.ta(
  "pl-es-b1-u2a-to-hope",
  "transform",
  "Cambia Chcę por Mam nadzieję: Chcę, żebyście nas odwiedzili.",
  "De żeby + pasado a że + futuro.",
  ["Mam nadzieję, że nas odwiedzicie.", "Mam nadzieję, że odwiedzicie nas."],
);
b.ta(
  "pl-es-b1-u2a-translate-happy",
  "transform",
  "Escribe en polaco: Quiero que seas feliz. (a una mujer)",
  "Być en forma de pasado femenina.",
  ["Chcę, żebyś była szczęśliwa."],
);
b.ta(
  "pl-es-b1-u2a-translate-wish",
  "transform",
  "Escribe en polaco: Os deseamos salud y suerte.",
  "Wam en dativo y dos genitivos.",
  ["Życzymy wam zdrowia i szczęścia.", "Życzymy wam szczęścia i zdrowia."],
);
b.ta(
  "pl-es-b1-u2a-translate-tickets",
  "transform",
  "Escribe en polaco con oby: ¡Ojalá haya entradas! (entradas = bilety)",
  "Być en pasado, plural no masculino personal.",
  ["Oby były bilety!", "Oby były bilety.", "Oby bilety były!"],
);
b.ta(
  "pl-es-b1-u2a-translate-live",
  "transform",
  "Escribe en polaco: Quiero vivir en Polonia.",
  "Misma persona en las dos partes.",
  ["Chcę mieszkać w Polsce.", "Chcę żyć w Polsce."],
);
// SONAR
b.mc(
  "pl-es-b1-u2a-sound-wszystkiego",
  "sound",
  "¿Cómo empieza a sonar wszystkiego?",
  "La w va ante una consonante sorda.",
  ["Con [fsz].", "Con [vesz].", "Con [usz]."],
);
b.tf(
  "pl-es-b1-u2a-sound-szcz",
  "sound",
  "En szczęścia hay una vocal corta entre sz y cz.",
  "Las dos consonantes van seguidas.",
  false,
);
b.mc(
  "pl-es-b1-u2a-sound-zycze",
  "sound",
  "¿Cómo suena la ę de życzę?",
  "Al final de palabra casi pierde la nasal.",
  ["Casi como una e.", "Como «en».", "Como una o nasal."],
);
// CULTURA
b.mc(
  "pl-es-b1-u2a-culture-oplatek",
  "culture",
  "Estás invitado a una Wigilia y alguien se te acerca con una oblea. ¿Qué haces?",
  "Es el momento de los deseos, antes de empezar la cena.",
  [
    "Parto un trozo de la suya y le deseo algo bueno.",
    "Me la como entera y doy las gracias.",
    "La guardo hasta el final de la cena.",
  ],
);
b.mc(
  "pl-es-b1-u2a-culture-nie-dziekuje",
  "culture",
  "Dices Powodzenia! y te contestan Nie dziękuję! ¿Por qué?",
  "Dar las gracias estropearía la suerte, según la superstición.",
  ["Para no atraer la mala suerte.", "Porque están enfadados.", "Porque ya han hecho el examen."],
);
b.tf(
  "pl-es-b1-u2a-read-flat",
  "culture",
  "Texto Pierwsza niedziela: Ania encontró un piso con calefacción.",
  "W mieszkaniu jest strasznie zimno. Javier miał rację.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u2a-write-card",
  "express",
  "Un amigo se va un año a Argentina. Escríbele una tarjeta de despedida.",
  "Comprueba: życzę ci + genitivo, oby u obyś, chcę, żebyś… y mam nadzieję, że…",
  "Drogi Tomku! Jak szybko przyszedł ten dzień! Życzę ci wszystkiego dobrego w Buenos Aires: szczęścia, zdrowia i ciekawych przyjaciół. Obyś nauczył się naprawdę tańczyć tango! Chcę, żebyś pisał do mnie co tydzień i żebyś wysyłał zdjęcia. Mam nadzieję, że odwiedzę cię na wiosnę. Będę bardzo za tobą tęsknić. Powodzenia! Ściskam cię mocno, Lucía.",
  ["życzę ci + genitivo", "oby u obyś", "chcę, żebyś…", "mam nadzieję, że…"],
  40,
  110,
  9,
);
b.write(
  "pl-es-b1-u2a-write-toast",
  "express",
  "Escribe un brindis corto para la boda o el cumpleaños de alguien cercano.",
  "Comprueba: te diriges a los invitados, cuentas un recuerdo en pasado, deseas algo en genitivo o con niech, y terminas con Za…!",
  "Chwileczkę, proszę! Poznałam Kasię dziesięć lat temu, pierwszego dnia studiów. Ona zgubiła plecak, a ja spóźniłam się na autobus. Od tamtej pory dużo się razem śmiejemy. Kasiu, Pawle, życzę wam długiego i wesołego życia, wielu podróży i zawsze czasu dla przyjaciół. Niech każdy dzień będzie dobry! Za młodą parę!",
  ["saludo a los invitados", "un recuerdo", "deseos", "final del brindis"],
  35,
  100,
  8,
);
console.log("B1 2A", b.save(), "unit 2 total", renumber(2, PL));
