// Polish for Spanish speakers — B1 unit 1B (Kroki w kuchni: linking a story, duration vs result, mieć + infinitive) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-1b.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u1-goat.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(1, "pl-es-b1-unit-1-mystery", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u1b-listen-place",
  "perceive",
  "Diálogo: ¿por qué Kasia y Javier no pudieron llamar al dueño?",
  "Dalej nie było zasięgu.",
  ["No había cobertura.", "Habían perdido los móviles.", "No tenían su número."],
);
b.mc(
  "pl-es-b1-u1b-listen-missing",
  "perceive",
  "Diálogo: ¿qué desapareció la primera noche?",
  "Chleb, który zostawiliśmy na stole, zniknął.",
  ["El pan.", "El queso.", "La linterna."],
);
b.tf(
  "pl-es-b1-u1b-listen-asleep",
  "perceive",
  "Diálogo: Javier oyó los pasos primero y despertó a Kasia.",
  "Ja już spałem. Kasia mnie obudziła.",
  false,
);
b.mc(
  "pl-es-b1-u1b-listen-second",
  "perceive",
  "Diálogo: ¿qué hicieron la segunda noche?",
  "Schowaliśmy się za drzwiami z latarką.",
  ["Esperaron escondidos.", "Volvieron a Varsovia.", "Durmieron en el coche."],
);
b.mc(
  "pl-es-b1-u1b-listen-entrance",
  "perceive",
  "Diálogo: ¿por dónde entraba la cabra?",
  "Przez małe drzwiczki za stertą drewna.",
  [
    "Por una puertecita que nadie había visto.",
    "Por la ventana del salón.",
    "Por la puerta principal.",
  ],
);
b.mc(
  "pl-es-b1-u1b-listen-why",
  "perceive",
  "Diálogo: ¿por qué iba la cabra precisamente a la cocina?",
  "Dawniej w tej kuchni była obora i koza się tam urodziła.",
  ["Había nacido allí.", "El dueño le dejaba comida.", "Huía de un perro."],
);
// CONECTAR
b.match(
  "pl-es-b1-u1b-match-night",
  "connect",
  "Relaciona las palabras con su traducción.",
  "Es el vocabulario de una noche de miedo.",
  [
    ["zasięg", "cobertura"],
    ["kroki", "pasos"],
    ["latarka", "linterna"],
    ["zniknąć", "desaparecer"],
    ["schować się", "esconderse"],
  ],
);
b.match(
  "pl-es-b1-u1b-match-linkers",
  "connect",
  "Relaciona los enlaces con su traducción.",
  "Cada uno sitúa los hechos en el tiempo.",
  [
    ["gdy tylko", "en cuanto"],
    ["aż", "hasta que"],
    ["zanim", "antes de"],
    ["po kolacji", "después de cenar"],
    ["następnego dnia", "al día siguiente"],
  ],
);
b.mc(
  "pl-es-b1-u1b-all-ears",
  "connect",
  "Tomek dice: Zamieniam się w słuch. ¿Qué quiere decir?",
  "Literalmente: me convierto en oído.",
  ["Te escucho con mucha atención.", "Me duelen los oídos.", "No oigo nada."],
);
b.gap(
  "pl-es-b1-u1b-gap-vocab",
  "connect",
  "Completa con: zasięgu, hałas, drewno, latarkę.",
  "Señal, ruido, leña y luz; fíjate también en el caso.",
  "Nie było prądu, więc zapaliłam ___. Nie mogę tu dzwonić, bo nie ma ___. Było zimno, więc przyniosłem ___ na ogień. Nagle usłyszeliśmy głośny ___.",
  [["latarkę"], ["zasięgu"], ["drewno"], ["hałas"]],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u1b-duration",
  "structure",
  "«Estuve esperándote dos horas» (habla un hombre a una mujer). ¿Qué eliges?",
  "Se dice cuánto duró, no qué resultado tuvo.",
  [
    "Czekałem na ciebie dwie godziny.",
    "Poczekałem na ciebie w dwie godziny.",
    "Zaczekałem na ciebie od dwóch godzin.",
  ],
);
b.mc(
  "pl-es-b1-u1b-result",
  "structure",
  "«Me leí el libro entero en un día» (habla una mujer). ¿Qué eliges?",
  "Resultado completo y tiempo empleado: w + acusativo.",
  [
    "Przeczytałam całą książkę w jeden dzień.",
    "Czytałam całą książkę w jeden dzień.",
    "Przeczytałam całą książkę od jednego dnia.",
  ],
);
b.gap(
  "pl-es-b1-u1b-gap-aspect",
  "structure",
  "Elige la forma correcta: pisała / napisała, gotowaliśmy / ugotowaliśmy, czytałem / przeczytałem.",
  "Cały wieczór y do + hora miden la duración; w + tiempo mide el resultado.",
  "Ania ___ ten raport cały wieczór i jeszcze nie skończyła. ___ obiad w godzinę i zaraz usiedliśmy do stołu. Wczoraj ___ gazetę do północy.",
  [["pisała"], ["Ugotowaliśmy"], ["czytałem"]],
);
b.mc(
  "pl-es-b1-u1b-about-to",
  "structure",
  "«Estaba a punto de salir cuando sonó el teléfono» (habla una mujer). ¿Qué eliges?",
  "Último instante: już + mieć en pasado + infinitivo.",
  [
    "Już miałam wyjść, kiedy zadzwonił telefon.",
    "Już wyszłam, kiedy zadzwonił telefon.",
    "Już miałam wyszłam, kiedy dzwonił telefon.",
  ],
);
b.mc(
  "pl-es-b1-u1b-plan",
  "structure",
  "Miałem do ciebie zadzwonić, ale rozładował mi się telefon. ¿Llamó esta persona?",
  "Mieć + infinitivo en pasado expresa un plan.",
  ["No, solo tenía esa intención.", "Sí, pero poco tiempo.", "Sí, y luego se quedó sin batería."],
);
b.gap(
  "pl-es-b1-u1b-gap-miec",
  "structure",
  "Completa con mieć en pasado: Kasia (ja), nosotros (grupo mixto), mis padres.",
  "Femenino singular y dos plurales con hombres.",
  "Ja, Kasia, ___ dziś odpocząć, ale przyszli goście. ___ zjeść na mieście, ale wszystko było zamknięte. Rodzice ___ przyjechać w poniedziałek, ale spóźnili się na pociąg.",
  [["miałam"], ["Mieliśmy"], ["mieli"]],
);
b.mc(
  "pl-es-b1-u1b-before-leaving",
  "structure",
  "«Antes de salir, cerré la ventana» (habla un hombre). ¿Qué eliges?",
  "Zanim pide un verbo conjugado, aunque la persona no cambie.",
  [
    "Zanim wyszedłem, zamknąłem okno.",
    "Zanim wyjść, zamknąłem okno.",
    "Przed wyszedłem zamknąłem okno.",
  ],
);
b.gap(
  "pl-es-b1-u1b-gap-nouns",
  "structure",
  "Completa con el caso correcto: praca, obiad, kolacja, sen.",
  "Po pide locativo y przed, instrumental.",
  "Po ___ zawsze idę na siłownię. Umyj ręce przed ___. Po ___ graliśmy w karty. Przed ___ czytam kilka stron.",
  [["pracy"], ["obiadem"], ["kolacji"], ["snem"]],
);
b.gap(
  "pl-es-b1-u1b-gap-linkers",
  "structure",
  "Completa con: aż, gdy tylko, zanim, następnego dnia.",
  "Límite final, primer instante, orden inverso y salto de un día.",
  "___ otworzyłam drzwi, kot uciekł. Czekaliśmy w kawiarni, ___ przestało padać. ___ wyjechaliśmy, sprawdziliśmy samochód. W piątek zwiedzaliśmy miasto, a ___ poszliśmy w góry.",
  [["Gdy tylko"], ["aż"], ["Zanim"], ["następnego dnia"]],
);
b.gap(
  "pl-es-b1-u1b-gap-ktory",
  "structure",
  "Completa con który, którą o które.",
  "Masculino de cosa, femenino en acusativo y plural de cosas.",
  "Chleb, ___ kupiłem rano, zniknął. Lampa, ___ kupiłam, nie działa. Drzwi, ___ prowadzą do kuchni, są zamknięte.",
  [["który"], ["którą"], ["które"]],
);
b.order(
  "pl-es-b1-u1b-order-until",
  "structure",
  "Ordena: Nos quedamos allí hasta que se hizo de día.",
  "Primero la frase principal y después el límite.",
  ["Siedzieliśmy", "tam,", "aż", "zrobiło się", "jasno."],
);
b.mc(
  "pl-es-b1-u1b-until",
  "structure",
  "«Esperamos hasta que llegó el autobús.» ¿Qué eliges?",
  "Espera larga en imperfectivo y límite concreto en perfectivo.",
  [
    "Czekaliśmy, aż przyjechał autobus.",
    "Czekaliśmy, aż przyjeżdżał autobus.",
    "Poczekaliśmy, zanim przyjeżdżał autobus.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u1b-to-result",
  "transform",
  "Di que la terminaste en ese tiempo: Czytałam książkę trzy dni.",
  "Cambia el aspecto y añade la preposición w.",
  [
    "Przeczytałam książkę w trzy dni.",
    "W trzy dni przeczytałam książkę.",
    "Przeczytałam tę książkę w trzy dni.",
  ],
);
b.ta(
  "pl-es-b1-u1b-join-after",
  "transform",
  "Une las frases y empieza por Po: Zjedliśmy obiad. Poszliśmy na spacer.",
  "Po + sustantivo en locativo.",
  ["Po obiedzie poszliśmy na spacer."],
);
b.ta(
  "pl-es-b1-u1b-join-before",
  "transform",
  "Une las frases y empieza por Zanim: Zamknęłam okna. Potem wyszłam z domu.",
  "Lo que pasó después va con zanim.",
  ["Zanim wyszłam z domu, zamknęłam okna.", "Zanim wyszłam, zamknęłam okna."],
);
b.ta(
  "pl-es-b1-u1b-translate-beach",
  "transform",
  "Escribe en polaco (grupo mixto): Íbamos a ir a la playa, pero empezó a llover. (playa = plaża)",
  "Plan frustrado: mieć en pasado + infinitivo; na + acusativo.",
  [
    "Mieliśmy iść na plażę, ale zaczęło padać.",
    "Mieliśmy pójść na plażę, ale zaczęło padać.",
    "Mieliśmy jechać na plażę, ale zaczęło padać.",
    "Mieliśmy pojechać na plażę, ale zaczęło padać.",
    "Mieliśmy iść na plażę, ale zaczął padać deszcz.",
  ],
);
b.ta(
  "pl-es-b1-u1b-translate-night",
  "transform",
  "Escribe en polaco (habla una mujer): Estuve leyendo toda la noche.",
  "Duración: imperfectivo + acusativo sin preposición.",
  [
    "Czytałam całą noc.",
    "Całą noc czytałam.",
    "Czytałam przez całą noc.",
    "Przez całą noc czytałam.",
  ],
);
b.ta(
  "pl-es-b1-u1b-translate-soon",
  "transform",
  "Escribe en polaco (habla un hombre): En cuanto lo vi, lo entendí todo. (lo = a él)",
  "Dos hechos completos: zobaczyć y zrozumieć.",
  [
    "Gdy tylko go zobaczyłem, wszystko zrozumiałem.",
    "Gdy tylko go zobaczyłem, zrozumiałem wszystko.",
    "Jak tylko go zobaczyłem, wszystko zrozumiałem.",
    "Jak tylko go zobaczyłem, zrozumiałem wszystko.",
  ],
);
// SONAR
b.mc(
  "pl-es-b1-u1b-sound-krzyk",
  "sound",
  "¿Cómo suena krzyk?",
  "Después de k, la rz pierde la voz.",
  ["[kszyk]", "[kżyk]", "[keryk]"],
);
b.tf(
  "pl-es-b1-u1b-sound-strach",
  "sound",
  "En strach se oye una e muy corta antes de la s.",
  "La palabra empieza directamente por la s, sin vocal de apoyo.",
  false,
);
b.match(
  "pl-es-b1-u1b-sound-noises",
  "sound",
  "Relaciona cada palabra con su significado. Léelas en voz alta.",
  "El sonido de la palabra imita el ruido.",
  [
    ["krzyk", "grito"],
    ["szept", "susurro"],
    ["zgrzyt", "chirrido metálico"],
    ["skrzypieć", "chirriar (una puerta)"],
  ],
);
// CULTURA
b.mc(
  "pl-es-b1-u1b-read-clause",
  "culture",
  "Pan Twardowski: ¿qué truco puso en el contrato?",
  "Diabeł może zabrać jego duszę tylko w Rzymie.",
  [
    "El diablo solo podía llevarse su alma en Roma.",
    "El diablo tenía que esperar cien años.",
    "El contrato no valía de noche.",
  ],
);
b.order(
  "pl-es-b1-u1b-read-order",
  "culture",
  "Pan Twardowski: ordena los hechos.",
  "Sigue las señales: dawno temu, pewnego wieczoru, gdy tylko, wtedy.",
  [
    "Twardowski podpisuje umowę.",
    "Twardowski wchodzi do karczmy.",
    "Diabeł leci z nim w górę.",
    "Twardowski zostaje na Księżycu.",
  ],
  " / ",
);
b.mc(
  "pl-es-b1-u1b-culture-tale",
  "culture",
  "¿Cómo empiezan muchos cuentos polacos?",
  "Los montes y los bosques sitúan la historia muy lejos.",
  ["Za górami, za lasami…", "I żyli długo i szczęśliwie.", "I ja tam byłem, miód i wino piłem."],
);
// EXPRESAR
b.write(
  "pl-es-b1-u1b-write-mystery",
  "express",
  "Escribe una historia corta con un misterio y una solución inesperada. Usa al menos cinco enlaces de la lección.",
  "Comprueba: fondo en imperfectivo, mieliśmy… o już miałem / miałam…, una duración, gdy tylko / aż / zanim / po…, y una solución.",
  "Był zimowy wieczór i byłam sama w domu. Po kolacji oglądałam film do północy. Już miałam iść spać, kiedy usłyszałam głos w salonie. Najpierw stałam bez ruchu. Kiedy szukałam telefonu, głos zaczął śpiewać. Gdy tylko otworzyłam drzwi, wszystko zrozumiałam: robot sprzątający wjechał pod stół i włączył radio. Śmiałam się tak długo, że nie mogłam zasnąć i czytałam, aż zrobiło się jasno.",
  ["fondo en imperfectivo", "mieliśmy… o już miałam…", "cinco enlaces", "solución"],
  50,
  140,
  12,
);
b.write(
  "pl-es-b1-u1b-write-legend",
  "express",
  "Cuéntale a un polaco una leyenda o un cuento de tu país que conozcas bien.",
  "Comprueba: Dawno, dawno temu…; descripción en imperfectivo, hechos en perfectivo; następnego dnia, w końcu.",
  "Dawno, dawno temu w Teruelu mieszkali Isabel i Diego. Kochali się od dziecka, ale Diego był biedny i ojciec Isabel nie zgodził się na ślub. Diego pojechał na wojnę, żeby zarobić pieniądze, a Isabel czekała na niego pięć lat. Kiedy wrócił, ona już wyszła za mąż. Poprosił ją o pocałunek, ale ona powiedziała „nie” i Diego umarł z miłości. Następnego dnia Isabel pocałowała go na pogrzebie i też umarła. Są razem do dziś.",
  ["inicio de cuento", "descripción en imperfectivo", "hechos en perfectivo", "final"],
  50,
  140,
  11,
);
console.log("B1 1B", b.save(), "unit 1 total", renumber(1, PL));
