// Polish for Spanish speakers — B1 unit 2B (Kiedy będę duża… time clauses with the future, dopóki nie, zostać + instr.) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-2b.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u2-letter.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(2, "pl-es-b1-unit-2-dreams", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u2b-listen-letter",
  "perceive",
  "Diálogo: ¿a quién estaba dirigida la carta?",
  "Do samej siebie. „Droga Kasiu z przyszłości!”",
  ["A la Kasia del futuro.", "A la abuela de Kasia.", "A los Reyes Magos."],
);
b.mc(
  "pl-es-b1-u2b-listen-job",
  "perceive",
  "Diálogo: ¿qué quería ser la pequeña Kasia?",
  "Kiedy będę duża, zostanę lekarką dinozaurów.",
  ["Médica de dinosaurios.", "Arqueóloga.", "Adiestradora de perros."],
);
b.mc(
  "pl-es-b1-u2b-listen-dog",
  "perceive",
  "Diálogo: ¿cuándo adoptará Kasia un perro?",
  "Gdy tylko się przeprowadzę, adoptuję jednego.",
  ["En cuanto cambie de piso.", "En cuanto compre una casa con piscina.", "Dentro de diez años."],
);
b.mc(
  "pl-es-b1-u2b-listen-grandma",
  "perceive",
  "Diálogo: ¿qué condición pone la abuela?",
  "Mówi, że się do mnie nie wprowadzi, dopóki nie będzie basenu.",
  ["Tiene que haber piscina.", "No puede haber perros.", "La casa tiene que estar cerca del mar."],
);
b.tf(
  "pl-es-b1-u2b-listen-placki",
  "perceive",
  "Diálogo: la abuela de Magda ya reconoce que los placki de Magda son mejores.",
  "Będę smażyć placki, dopóki babcia nie powie, że są lepsze niż jej.",
  false,
);
b.mc(
  "pl-es-b1-u2b-listen-keep",
  "perceive",
  "Diálogo: ¿por qué cree Kasia que puede guardar la carta?",
  "Po dwudziestu latach wszystko się znajduje.",
  [
    "Porque lo que pierde acaba apareciendo con los años.",
    "Porque nunca pierde nada.",
    "Porque tiene una caja fuerte.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u2b-match-life",
  "connect",
  "Relaciona las expresiones con su traducción.",
  "Son etapas de la vida y planes.",
  [
    ["przejść na emeryturę", "jubilarse"],
    ["przeprowadzić się", "mudarse"],
    ["oszczędzać", "ahorrar"],
    ["dorosnąć", "hacerse mayor"],
    ["spełnić marzenie", "cumplir un sueño"],
  ],
);
b.mc(
  "pl-es-b1-u2b-cactus",
  "connect",
  "— Kiedy Paweł posprząta pokój? — Prędzej mi kaktus na ręku wyrośnie! ¿Cuándo lo ordenará?",
  "En una mano no crecen plantas.",
  ["Nunca.", "En primavera.", "Enseguida."],
);
b.mc(
  "pl-es-b1-u2b-marzenie-sen",
  "connect",
  "«Mi sueño es dar la vuelta al mundo.» ¿Qué palabra usas?",
  "El polaco separa lo que se sueña despierto de lo que se sueña durmiendo.",
  ["Marzenie.", "Sen.", "Spanie."],
);
b.gap(
  "pl-es-b1-u2b-gap-vocab",
  "connect",
  "Completa con: oszczędzam, emeryturę, studia, firmę.",
  "Ahorro, jubilación, carrera y negocio.",
  "Co miesiąc ___ dwieście złotych. Dziadek przeszedł na ___ w zeszłym roku. Kiedy skończę ___, poszukam pracy. Siostra chce założyć własną ___.",
  [["oszczędzam"], ["emeryturę"], ["studia"], ["firmę"]],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u2b-money",
  "structure",
  "«Cuando tenga dinero, compraré un coche» (habla un hombre). ¿Qué eliges?",
  "Futuro en las dos partes.",
  [
    "Kiedy będę miał pieniądze, kupię samochód.",
    "Kiedy mam pieniądze, kupię samochód.",
    "Kiedy miałbym pieniądze, kupię samochód.",
  ],
);
b.match(
  "pl-es-b1-u2b-match-time",
  "structure",
  "Relaciona cada frase con lo que expresa.",
  "Decide el tiempo del verbo.",
  [
    ["Kiedy wracam, jem kolację.", "costumbre"],
    ["Kiedy wróciłem, zjadłem kolację.", "una vez en el pasado"],
    ["Kiedy wrócę, zjem kolację.", "futuro"],
    ["Kiedy wracasz?", "pregunta"],
  ],
);
b.gap(
  "pl-es-b1-u2b-gap-future",
  "structure",
  "Completa en futuro: dorosnąć (ja), skończyć (ty), przyjść (goście), być (ciepło).",
  "Todo está por pasar.",
  "Kiedy ___, zostanę pilotem. Daj mi znać, jak ___. Gdy tylko ___ goście, zjemy kolację. Pojedziemy nad morze, kiedy ___ ciepło.",
  [["dorosnę"], ["skończysz"], ["przyjdą"], ["będzie"]],
);
b.mc(
  "pl-es-b1-u2b-order-aspect",
  "structure",
  "Kiedy będę wracać z pracy, kupię chleb. ¿Cuándo comprará el pan?",
  "Będę + imperfectivo es el fondo de la otra acción.",
  ["De camino a casa.", "Después de llegar a casa.", "Antes de ir al trabajo."],
);
b.mc(
  "pl-es-b1-u2b-arrive",
  "structure",
  "«Llámame cuando llegues» (en coche, a un amigo). ¿Qué eliges?",
  "Primero termina el viaje y luego viene la llamada: perfectivo.",
  ["Zadzwoń, jak dojedziesz.", "Zadzwoń, jak dojeżdżasz.", "Zadzwoń, jak dojechałeś."],
);
b.mc(
  "pl-es-b1-u2b-until",
  "structure",
  "«Esperaré hasta que vuelvas.» ¿Qué eliges?",
  "Límite final: hace falta la negación.",
  ["Poczekam, dopóki nie wrócisz.", "Poczekam, dopóki wrócisz.", "Poczekam, zanim nie wracasz."],
);
b.gap(
  "pl-es-b1-u2b-gap-dopoki",
  "structure",
  "Completa con dopóki o dopóki nie.",
  "¿«Todo el tiempo que» o «hasta que»?",
  "___ mieszkam w Polsce, będę jeść pierogi. Nie wyjdziesz, ___ skończysz lekcji. ___ jest ładna pogoda, siedzimy w ogrodzie. Szukałam, ___ znalazłam kluczy.",
  [["Dopóki"], ["dopóki nie"], ["Dopóki"], ["dopóki nie"]],
);
b.gap(
  "pl-es-b1-u2b-gap-linkers",
  "structure",
  "Completa con: gdy tylko, zanim, aż.",
  "Primer instante, orden inverso y límite final sin negación.",
  "___ wyjedziesz na urlop, podlej kwiaty. ___ się czegoś dowiem, napiszę do ciebie. Poczekajmy tutaj, ___ przestanie padać.",
  [["Zanim"], ["Gdy tylko", "Jak tylko", "Kiedy"], ["aż"]],
);
b.gap(
  "pl-es-b1-u2b-gap-professions",
  "structure",
  "Completa en instrumental: lekarka, pilot, artysta, nauczycielka.",
  "Masculinos en -em; femeninos y masculinos en -a, en -ą.",
  "Ania chce zostać ___. Tomek chce zostać ___. Mój brat zawsze chciał zostać ___. Po studiach zostałam ___.",
  [["lekarką"], ["pilotem"], ["artystą"], ["nauczycielką"]],
);
b.mc(
  "pl-es-b1-u2b-kim",
  "structure",
  "Preguntas a una niña qué quiere ser de mayor. ¿Qué eliges?",
  "Zostać pide instrumental, también en la pregunta.",
  [
    "Kim chcesz zostać, jak dorośniesz?",
    "Kto chcesz zostać, jak dorośniesz?",
    "Kogo chcesz zostać, jak dorośniesz?",
  ],
);
b.mc(
  "pl-es-b1-u2b-marzyc",
  "structure",
  "«Sueño con unas vacaciones en las montañas.» ¿Qué eliges?",
  "Marzyć o + locativo.",
  ["Marzę o wakacjach w górach.", "Marzę z wakacjami w górach.", "Marzę wakacje w górach."],
);
b.order(
  "pl-es-b1-u2b-order-retire",
  "structure",
  "Ordena: Cuando me jubile, daré la vuelta al mundo.",
  "La frase con kiedy va delante y termina en coma.",
  ["Kiedy", "przejdę", "na emeryturę,", "objadę", "świat."],
);
b.mc(
  "pl-es-b1-u2b-habit",
  "structure",
  "«Cuando tengo tiempo, leo» (siempre lo hago; habla una mujer). ¿Qué eliges?",
  "Las costumbres van en presente en las dos partes.",
  ["Kiedy mam czas, czytam.", "Kiedy będę miała czas, czytam.", "Kiedy miałam czas, przeczytam."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u2b-to-future",
  "transform",
  "Pásalo al futuro (empieza por Kiedy): Kiedy wracam do Madrytu, odwiedzam Anę.",
  "Dos perfectivos: wrócić y odwiedzić.",
  ["Kiedy wrócę do Madrytu, odwiedzę Anę."],
);
b.ta(
  "pl-es-b1-u2b-join-soon",
  "transform",
  "Une y empieza por Gdy tylko: Dowiem się czegoś. Od razu do ciebie napiszę.",
  "Los dos verbos siguen en futuro.",
  [
    "Gdy tylko się czegoś dowiem, napiszę do ciebie.",
    "Gdy tylko się czegoś dowiem, od razu do ciebie napiszę.",
    "Gdy tylko czegoś się dowiem, napiszę do ciebie.",
    "Gdy tylko dowiem się czegoś, napiszę do ciebie.",
    "Gdy tylko dowiem się czegoś, od razu do ciebie napiszę.",
  ],
);
b.ta(
  "pl-es-b1-u2b-dopoki-to-az",
  "transform",
  "Di lo mismo con aż: Poczekam, dopóki nie skończysz.",
  "Con aż desaparece la negación.",
  ["Poczekam, aż skończysz."],
);
b.ta(
  "pl-es-b1-u2b-translate-live",
  "transform",
  "Escribe en polaco (habla una mujer): Cuando viva en Polonia, compraré una bici.",
  "Będę + mieszkać o będę + mieszkała; después, perfectivo.",
  [
    "Kiedy będę mieszkać w Polsce, kupię rower.",
    "Kiedy będę mieszkała w Polsce, kupię rower.",
    "Gdy będę mieszkać w Polsce, kupię rower.",
    "Gdy będę mieszkała w Polsce, kupię rower.",
    "Kiedy będę mieszkać w Polsce, kupię sobie rower.",
    "Kiedy będę mieszkała w Polsce, kupię sobie rower.",
  ],
);
b.ta(
  "pl-es-b1-u2b-translate-actor",
  "transform",
  "Escribe en polaco: Mi hermana quiere ser actriz. (usa zostać)",
  "Aktorka en instrumental.",
  ["Moja siostra chce zostać aktorką.", "Siostra chce zostać aktorką."],
);
// SONAR
b.mc(
  "pl-es-b1-u2b-sound-a",
  "sound",
  "¿Cómo suena la ą final de lekarką?",
  "La letra engaña: no es una a.",
  ["Como una o nasal, sin cerrar la boca.", "Como una a nasal.", "Como «om», cerrando los labios."],
);
b.match(
  "pl-es-b1-u2b-sound-person",
  "sound",
  "Relaciona la forma con la persona. Léelas en voz alta.",
  "La ę final es casi una e; la ą final conserva la nasal.",
  [
    ["wrócę", "yo volveré"],
    ["wrócą", "ellos volverán"],
    ["kupię", "yo compraré"],
    ["kupią", "ellos comprarán"],
  ],
);
b.tf(
  "pl-es-b1-u2b-sound-loss",
  "sound",
  "La ą final pierde casi toda la nasal, igual que la ę final.",
  "La ę final se debilita; la ą final no.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u2b-culture-roczek",
  "culture",
  "En un roczek, el niño coge un libro de la bandeja. ¿Qué dice en broma la familia?",
  "Cada objeto anuncia un futuro.",
  ["Que le gustará estudiar.", "Que será rico.", "Que será cura."],
);
b.mc(
  "pl-es-b1-u2b-read-return",
  "culture",
  "Carta de Javier: ¿cuándo volverá a España para siempre?",
  "Wrócę, kiedy znudzą mi się pierogi. A prędzej mi kaktus na ręku wyrośnie!",
  ["Seguramente nunca.", "Dentro de diez años.", "En cuanto ahorre un poco."],
);
b.tf(
  "pl-es-b1-u2b-read-tree",
  "culture",
  "Carta de Javier: está seguro de que su naranjo aguantará el invierno polaco.",
  "Nie wiem, czy przeżyje zimę.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u2b-write-letter",
  "express",
  "Escribe una carta a tu yo de dentro de diez años.",
  "Comprueba: Kiedy będziesz czytać ten list…; una costumbre en presente; tres planes con kiedy, gdy tylko o dopóki nie + futuro; zostać + instrumental; un deseo final.",
  "Drogi Marcosie! Kiedy będziesz czytać ten list, będziesz miał czterdzieści dwa lata. Mam nadzieję, że jeszcze masz włosy. Dzisiaj mieszkasz w Krakowie i kiedy pada, marzysz o plaży. Mam dla ciebie trzy plany. Gdy tylko skończę kurs polskiego, pojadę na miesiąc na Mazury. Kiedy zaoszczędzę dość pieniędzy, założę małą kawiarnię. I nie przestanę śpiewać, dopóki nie zostanę piosenkarzem. Jeśli jeszcze tego nie zrobiłeś, zacznij jutro. Obyś był szczęśliwy! Ściskam cię, twój młodszy Marcos.",
  ["inicio de la carta", "una costumbre", "tres planes en futuro", "un deseo"],
  50,
  140,
  11,
);
b.write(
  "pl-es-b1-u2b-write-messages",
  "express",
  "Te vas una semana y un amigo se queda en tu piso. Escríbele cinco instrucciones cortas con kiedy, gdy tylko, zanim, dopóki nie o jeśli.",
  "Comprueba: imperativo en la frase principal y futuro en la otra.",
  "Cześć, Paweł! Kiedy przyjedziesz, otwórz okna. Gdy tylko będziesz mógł, podlej kwiaty w salonie. Jeśli zadzwoni sąsiadka, powiedz jej, że wracam w niedzielę. Zanim wyjdziesz, zgaś światło. We wtorek zostań w domu, dopóki nie przyjdzie pan od internetu. Dzięki za wszystko! Kiedy wrócę, zaproszę cię na kolację.",
  ["cinco instrucciones", "futuro tras kiedy y gdy tylko", "zanim o dopóki nie"],
  30,
  90,
  8,
);
console.log("B1 2B", b.save(), "unit 2 total", renumber(2, PL));
