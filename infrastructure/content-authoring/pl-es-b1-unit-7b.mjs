// Polish for Spanish speakers — B1 unit 7B (Zapytał, czy…: past reported speech, the tense does not change) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-7b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u7-date.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(7, "pl-es-b1-unit-7-conversation", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u7b-listen-pierogi",
  "perceive",
  "Diálogo: ¿qué preguntó Bartek primero?",
  "Zapytał mnie, czy lubię pierogi.",
  ["Si a Lucía le gustaban los pierogi.", "Dónde trabajaba Lucía.", "Si Lucía tenía novio."],
);
b.mc(
  "pl-es-b1-u7b-listen-job",
  "perceive",
  "Diálogo: ¿qué contó Bartek de su trabajo?",
  "Powiedział, że pracuje w banku, ale ma dość i chce otworzyć piekarnię.",
  [
    "Que trabaja en un banco, pero quiere abrir una panadería.",
    "Que es panadero en Valencia.",
    "Que busca trabajo en un banco.",
  ],
);
b.tf(
  "pl-es-b1-u7b-listen-valencia",
  "perceive",
  "Diálogo: Bartek nunca ha estado en España.",
  "Powiedział, że był raz w Walencji.",
  false,
);
b.mc(
  "pl-es-b1-u7b-listen-promise",
  "perceive",
  "Diálogo: ¿qué prometió Bartek al final de la noche?",
  "Obiecał, że zadzwoni następnego dnia.",
  ["Llamar al día siguiente.", "Ir a buscarla por la mañana.", "Escribirle por la noche."],
);
b.mc(
  "pl-es-b1-u7b-listen-cousin",
  "perceive",
  "Diálogo: ¿quién es Bartek para Tomek?",
  "To mój kuzyn.",
  ["Su primo.", "Su jefe.", "Su vecino."],
);
b.mc(
  "pl-es-b1-u7b-listen-advice",
  "perceive",
  "Diálogo: ¿qué le aconsejó Tomek a Bartek?",
  "Powiedziałem mu, żeby dzwonił od razu.",
  ["Que llamara enseguida.", "Que esperara un día.", "Que le mandara un SMS."],
);
// CONECTAR
b.match(
  "pl-es-b1-u7b-match-verbs",
  "connect",
  "Une cada verbo con su traducción.",
  "Verbos para contar una conversación.",
  [
    ["opowiedział", "contó"],
    ["odpowiedziała", "contestó"],
    ["wyjaśnił", "explicó"],
    ["obiecał", "prometió"],
  ],
);
b.match(
  "pl-es-b1-u7b-match-dates",
  "connect",
  "Une cada expresión con su traducción.",
  "Citas y relaciones.",
  [
    ["chodzić z kimś", "salir con alguien"],
    ["mieć dość", "estar harto"],
    ["płacić na pół", "pagar a medias"],
    ["kuzynka", "prima"],
  ],
);
b.mc(
  "pl-es-b1-u7b-poznac",
  "connect",
  "«La conocí ayer en una fiesta.» ¿Qué verbo usas?",
  "Primera vez: poznać.",
  [
    "Poznałem ją wczoraj na imprezie.",
    "Znałem ją wczoraj na imprezie.",
    "Spotykałem ją wczoraj na imprezie.",
  ],
);
b.mc(
  "pl-es-b1-u7b-randka",
  "connect",
  "«Tengo cita con el médico.» ¿Qué dices?",
  "Randka es solo la cita romántica.",
  ["Mam wizytę u lekarza.", "Mam randkę z lekarzem.", "Mam spotkanie na lekarza."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u7b-gap-present",
  "structure",
  "Lucía cuenta lo que dijo Bartek: „Pracuję w banku.” „Mam dość.” „Chcę otworzyć piekarnię.”",
  "El tiempo no cambia; solo la persona.",
  "Powiedział, że ___ w banku, że ___ dość i że ___ otworzyć piekarnię.",
  [["pracuje"], ["ma"], ["chce"]],
);
b.gap(
  "pl-es-b1-u7b-gap-past-future",
  "structure",
  "Lucía cuenta: „Byłem w Walencji.” „Zadzwonię.” „Pojadę tam latem.”",
  "Pasado sigue pasado; futuro sigue futuro.",
  "Powiedział, że ___ w Walencji, że ___ i że ___ tam latem.",
  [["był"], ["zadzwoni"], ["pojedzie"]],
);
b.mc(
  "pl-es-b1-u7b-no-shift",
  "structure",
  "«Me dijo que trabajaba en un banco» (y sigue trabajando allí). ¿Qué eliges?",
  "En polaco el tiempo del original se queda.",
  [
    "Powiedział, że pracuje w banku.",
    "Powiedział, że pracował w banku.",
    "Powiedział, że pracowałby w banku.",
  ],
);
b.mc(
  "pl-es-b1-u7b-promise",
  "structure",
  "«Prometió que me llamaría al día siguiente.» ¿Qué eliges?",
  "Zadzwoni (futuro) + następnego dnia.",
  [
    "Obiecał, że zadzwoni następnego dnia.",
    "Obiecał, że zadzwoniłby następnego dnia.",
    "Obiecał, że zadzwoni jutro wczoraj.",
  ],
);
b.mc(
  "pl-es-b1-u7b-pytac-case",
  "structure",
  "«Me preguntó por el trabajo.» ¿Qué eliges?",
  "Pytać kogo (acusativo) o co (acusativo).",
  ["Zapytał mnie o pracę.", "Zapytał mi o pracę.", "Zapytał mnie o pracy."],
);
b.gap(
  "pl-es-b1-u7b-gap-questions",
  "structure",
  "Lucía cuenta las preguntas de Bartek: „Lubisz pierogi?” „Gdzie mieszkasz?” „Kiedy przyjechałaś?”",
  "Czy o la palabra interrogativa; la persona cambia a «yo».",
  "Zapytał, ___ lubię pierogi, ___ mieszkam i ___ przyjechałam.",
  [["czy"], ["gdzie"], ["kiedy"]],
);
b.match(
  "pl-es-b1-u7b-match-time",
  "structure",
  "Une las palabras de la conversación con su forma al contarla.",
  "Miras desde otro día.",
  [
    ["dziś", "tamtego dnia"],
    ["jutro", "następnego dnia"],
    ["wczoraj", "poprzedniego dnia"],
    ["tutaj", "tam"],
  ],
);
b.mc(
  "pl-es-b1-u7b-request",
  "structure",
  "«Le dije que llamara ya.» ¿Qué eliges?",
  "Petición: żeby + pasado.",
  [
    "Powiedziałem mu, żeby dzwonił od razu.",
    "Powiedziałem mu, że dzwoni od razu.",
    "Powiedziałem mu, żeby dzwoni od razu.",
  ],
);
b.tf(
  "pl-es-b1-u7b-pracowal-meaning",
  "structure",
  "Powiedział, że pracował w banku significa que ya no trabaja allí.",
  "Pracował: trabajó antes.",
  true,
);
b.gap(
  "pl-es-b1-u7b-gap-gender",
  "structure",
  "Completa con el verbo en pasado: Bartek ___ (zapytać), a Lucía ___ (odpowiedzieć), że tak.",
  "Él: -ł; ella: -ła.",
  "Bartek ___, czy jest głodna, a Lucía ___, że tak.",
  [["zapytał"], ["odpowiedziała"]],
);
b.order(
  "pl-es-b1-u7b-order-question",
  "structure",
  "Ordena: Me preguntó cuándo había llegado a Polonia.",
  "Zapytał + kiedy + pasado.",
  ["Zapytał,", "kiedy", "przyjechałam", "do Polski."],
);
b.order(
  "pl-es-b1-u7b-order-promise",
  "structure",
  "Ordena: Prometió que volvería en verano.",
  "Obiecał + że + futuro.",
  ["Obiecał,", "że", "wróci", "latem."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u7b-report-statement",
  "transform",
  "Cuenta, empezando por Powiedział, że: „Mieszkam blisko rynku.”",
  "Mieszkam → mieszka.",
  ["Powiedział, że mieszka blisko rynku."],
);
b.ta(
  "pl-es-b1-u7b-report-past",
  "transform",
  "Cuenta, empezando por Powiedziała, że: „Zgubiłam klucze.”",
  "El pasado se queda; la persona cambia.",
  ["Powiedziała, że zgubiła klucze."],
);
b.ta(
  "pl-es-b1-u7b-report-future",
  "transform",
  "Cuenta, empezando por Powiedział, że: „Spóźnię się.”",
  "Spóźnię → spóźni.",
  ["Powiedział, że się spóźni."],
);
b.ta(
  "pl-es-b1-u7b-report-yesno",
  "transform",
  "Cuenta lo que te preguntó, empezando por Zapytał mnie: „Jesteś zmęczona?”",
  "Czy + yo.",
  ["Zapytał mnie, czy jestem zmęczona."],
);
b.ta(
  "pl-es-b1-u7b-report-time",
  "transform",
  "Cuenta, empezando por Powiedział, że: „Jutro jadę do Gdańska.”",
  "Jutro → następnego dnia.",
  [
    "Powiedział, że następnego dnia jedzie do Gdańska.",
    "Powiedział, że jedzie do Gdańska następnego dnia.",
  ],
);
b.ta(
  "pl-es-b1-u7b-translate-asked",
  "transform",
  "Escribe en polaco: Me preguntó dónde trabajo.",
  "Zapytał mnie, gdzie…",
  ["Zapytał mnie, gdzie pracuję.", "Zapytał, gdzie pracuję."],
);
// SONAR
b.mc(
  "pl-es-b1-u7b-sound-l",
  "sound",
  "¿Cómo suena la ł de powiedział?",
  "Como la w inglesa de «water».",
  ["[w]", "[l]", "[ll]"],
);
b.mc(
  "pl-es-b1-u7b-sound-powiedziala",
  "sound",
  "¿Dónde cae el acento en powiedziała?",
  "Penúltima sílaba.",
  ["po-wie-DZIA-ła", "po-WIE-dzia-ła", "po-wie-dzia-ŁA"],
);
b.tf(
  "pl-es-b1-u7b-sound-lismy",
  "sound",
  "Según la norma, en powiedzieliśmy el acento cae en la antepenúltima sílaba: po-wie-DZIE-li-śmy.",
  "Excepción de -liśmy / -łyśmy.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u7b-culture-flowers",
  "culture",
  "Vas a una primera cita en Polonia con flores. ¿Qué ramo es más seguro?",
  "Número impar.",
  ["Tres rosas.", "Cuatro rosas.", "Seis rosas."],
);
b.mc(
  "pl-es-b1-u7b-culture-umowic",
  "culture",
  "Quieres quedar con un amigo, sin romanticismo. ¿Qué dices?",
  "Umówić się.",
  ["Umówimy się w piątek?", "Randka w piątek?", "Chodzimy w piątek?"],
);
b.mc(
  "pl-es-b1-u7b-read-letter",
  "culture",
  "Texto Pierwsza randka moich dziadków: ¿qué pasó al día siguiente?",
  "Następnego dnia u cioci był list.",
  [
    "Llegó una carta del abuelo.",
    "El abuelo fue a casa de la tía.",
    "La abuela volvió a Cracovia.",
  ],
);
// EXPRESAR
b.write(
  "pl-es-b1-u7b-write-chat",
  "express",
  "Ayer conociste a alguien interesante. Escribe a una amiga qué te preguntó, qué te contó y qué te prometió.",
  "Comprueba: powiedział, że… sin cambiar el tiempo, zapytał mnie, czy / skąd…, obiecał, że… + futuro.",
  "Wczoraj na lekcji salsy poznałam chłopaka! Ma na imię Michał. Zapytał mnie, skąd jestem, a ja powiedziałam, że z Sewilli. Opowiedział, że rok mieszkał w Madrycie i że uwielbia tortillę. Potem zapytał, czy chcę iść na drinka po zajęciach. Poszliśmy do baru i powiedział, że pracuje jako pielęgniarz w szpitalu. Na koniec obiecał, że w sobotę nauczy mnie lepiej tańczyć.",
  ["powiedział, że", "zapytał mnie, czy / skąd", "obiecał, że + futuro", "tiempos sin cambiar"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u7b-write-interview",
  "express",
  "Ayer tuviste una entrevista de trabajo. Cuéntale a un compañero qué te preguntaron y qué te dijeron.",
  "Comprueba: zapytali mnie, czy / dlaczego / ile…, powiedzieli, że…, wyjaśnili, że…, następnego dnia.",
  "Rozmowa poszła lepiej, niż myślałem. Najpierw zapytali mnie, dlaczego chcę u nich pracować i czy mówię po angielsku. Powiedziałem, że trzy lata pracowałem w hotelu. Potem wyjaśnili, że praca jest od dziewiątej do piątej i że czasem trzeba wyjeżdżać. Zapytali też, ile chcę zarabiać. Na koniec powiedzieli, że zadzwonią następnego dnia. I dziś zadzwonili: zaczynam w poniedziałek!",
  ["zapytali mnie, czy / dlaczego", "powiedzieli, że", "wyjaśnili, że", "następnego dnia"],
  50,
  120,
  9,
);
console.log("B1 7B", b.save(), "unit 7 total", renumber(7, PL));
