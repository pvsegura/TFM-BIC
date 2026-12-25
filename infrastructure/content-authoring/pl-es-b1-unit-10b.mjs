// Polish for Spanish speakers — B1 unit 10B (Zacząć od nowa: przestać / zacząć + imperfective infinitive, znowu,
// nadal / dalej, już nie, adverbial participle in -ąc; life changes) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-10b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u10-painter.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(10, "pl-es-b1-unit-10-changes", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u10b-listen-paint",
  "perceive",
  "Diálogo: ¿qué empezó a hacer pan Zbigniew en primavera?",
  "Zacząłem… wiosną.",
  ["Pintar.", "Tocar la guitarra.", "Correr."],
);
b.mc("pl-es-b1-u10b-listen-smoke", "perceive", "Diálogo: ¿qué ha dejado de hacer?", "Przestałem…", [
  "Fumar.",
  "Tomar café.",
  "Comer dulces.",
]);
b.mc(
  "pl-es-b1-u10b-listen-doctor",
  "perceive",
  "Diálogo: ¿cómo se lo dijo el médico?",
  "Patrząc mi w oczy.",
  ["Una vez, tranquilo, mirándole a los ojos.", "Gritando, muchas veces.", "Por carta."],
);
b.tf(
  "pl-es-b1-u10b-listen-pharmacy",
  "perceive",
  "Diálogo: pan Zbigniew sigue trabajando en la farmacia.",
  "Nie, już nie. Jestem na emeryturze.",
  false,
);
b.mc(
  "pl-es-b1-u10b-listen-coffee",
  "perceive",
  "Diálogo: ¿qué sigue haciendo por las mañanas?",
  "Dalej chodzę rano…",
  [
    "Tomar café con los compañeros de la farmacia.",
    "Nadar en la piscina.",
    "Trabajar en la farmacia.",
  ],
);
b.mc("pl-es-b1-u10b-listen-guitar", "perceive", "Diálogo: ¿y la guitarra?", "Nadal nie gram.", [
  "Sigue sin tocarla.",
  "Ha vuelto a tocarla.",
  "La ha vendido.",
]);
// CONECTAR
b.match(
  "pl-es-b1-u10b-match-changes",
  "connect",
  "Une cada expresión con su traducción.",
  "Cambios de vida.",
  [
    ["przejść na emeryturę", "jubilarse"],
    ["przeprowadzić się", "mudarse"],
    ["zapisać się na kurs", "apuntarse a un curso"],
    ["zacząć od zera", "empezar de cero"],
  ],
);
b.mc("pl-es-b1-u10b-emerytura", "connect", "¿Qué significa Jestem na emeryturze?", "Emerytura.", [
  "Estoy jubilado.",
  "Estoy de vacaciones.",
  "Estoy enfermo.",
]);
b.mc("pl-es-b1-u10b-rzucic", "connect", "¿Qué significa Rzuciłam pracę?", "Rzucić = dejar.", [
  "Dejé el trabajo.",
  "Tiré el trabajo a la basura.",
  "Encontré trabajo.",
]);
b.mc("pl-es-b1-u10b-utw", "connect", "¿Qué es un Uniwersytet Trzeciego Wieku?", "Tercera edad.", [
  "Una universidad para mayores.",
  "La tercera universidad más antigua.",
  "Una universidad de tres años.",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u10b-zaczac-imperf",
  "structure",
  "«Empecé a leer un libro.» ¿Qué eliges?",
  "Zacząć + imperfectivo.",
  ["Zacząłem czytać książkę.", "Zacząłem przeczytać książkę.", "Zacząłem do czytania książkę."],
);
b.mc(
  "pl-es-b1-u10b-przestac",
  "structure",
  "«Ha dejado de comer carne.» (ella) ¿Qué eliges?",
  "Przestać + infinitivo, sin preposición.",
  ["Przestała jeść mięso.", "Przestała zjeść mięso.", "Przestała od jedzenia mięsa."],
);
b.gap(
  "pl-es-b1-u10b-gap-aspect",
  "structure",
  "Completa con el infinitivo imperfectivo: pisać / napisać, uczyć się / nauczyć się.",
  "Tras zacząć y przestać: imperfectivo.",
  "Zaczęłam ___ książkę. Przestał ___ się niemieckiego.",
  [["pisać"], ["uczyć"]],
);
b.mc("pl-es-b1-u10b-znowu", "structure", "«Ha vuelto a llamarme.» ¿Qué eliges?", "Znowu + verbo.", [
  "Znowu do mnie zadzwonił.",
  "Wrócił do mnie zadzwonić.",
  "Wrócił zadzwonić do mnie.",
]);
b.mc(
  "pl-es-b1-u10b-nadal",
  "structure",
  "«Sigo viviendo con mis padres.» ¿Qué eliges?",
  "Nadal + presente.",
  ["Nadal mieszkam z rodzicami.", "Idę mieszkając z rodzicami.", "Dalej mieszkałem z rodzicami."],
);
b.gap(
  "pl-es-b1-u10b-gap-adverbs",
  "structure",
  "Completa con znowu, nadal o już nie.",
  "Volver a / seguir / ya no.",
  "___ się uczę, jak na studiach. ___ mieszkam w tym samym mieszkaniu. ___ palę, rzuciłem.",
  [["Znowu", "Znów"], ["Nadal", "Dalej", "Wciąż"], ["Już nie"]],
);
b.mc("pl-es-b1-u10b-nadal-nie", "structure", "«Sigo sin entenderlo.» ¿Qué eliges?", "Nadal nie…", [
  "Nadal tego nie rozumiem.",
  "Idę bez rozumienia.",
  "Dalej bez rozumieć.",
]);
b.match(
  "pl-es-b1-u10b-match-participle",
  "structure",
  "Une la 3.ª persona del plural con su forma en -ąc.",
  "Ellos + -c.",
  [
    ["pracują", "pracując"],
    ["patrzą", "patrząc"],
    ["idą", "idąc"],
    ["mają", "mając"],
  ],
);
b.mc(
  "pl-es-b1-u10b-participle-use",
  "structure",
  "«Escuchando la radio, preparaba la cena.» ¿Qué eliges?",
  "Mismo sujeto, acciones a la vez.",
  [
    "Słuchając radia, robiłam kolację.",
    "Słuchając radia, kolacja była gotowa.",
    "Słuchać radia, robiłam kolację.",
  ],
);
b.tf(
  "pl-es-b1-u10b-same-subject",
  "structure",
  "Idąc do domu, zaczął padać deszcz es una frase correcta en polaco.",
  "Sujetos distintos: kiedy.",
  false,
);
b.tf(
  "pl-es-b1-u10b-no-periphrasis",
  "structure",
  "«Estoy trabajando» se dice en polaco simplemente pracuję, sin forma en -ąc.",
  "El polaco no tiene «estar + gerundio».",
  true,
);
b.order(
  "pl-es-b1-u10b-order-przestal",
  "structure",
  "Ordena: Mi padre dejó de fumar después de cuarenta años.",
  "Przestać + infinitivo.",
  ["Mój tata", "przestał palić", "po czterdziestu", "latach."],
);
b.order(
  "pl-es-b1-u10b-order-pracujac",
  "structure",
  "Ordena: Trabajando en la farmacia, soñaba con pintar.",
  "Forma en -ąc al principio.",
  ["Pracując", "w aptece,", "marzyłem", "o malowaniu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u10b-to-znowu",
  "transform",
  "Di lo mismo con znowu: Wróciłem do nauki gry na pianinie (gram jak kiedyś).",
  "Znowu + presente.",
  ["Znów gram na pianinie.", "Znowu gram na pianinie."],
);
b.ta(
  "pl-es-b1-u10b-to-nadal",
  "transform",
  "Di lo mismo con nadal: Pracowałem w tym hotelu i pracuję w nim dalej.",
  "Nadal + presente.",
  ["Nadal pracuję w tym hotelu."],
);
b.ta(
  "pl-es-b1-u10b-to-juz-nie",
  "transform",
  "Responde en negativo con już nie: Mieszkasz jeszcze w Krakowie?",
  "Nie, już nie…",
  ["Nie, już nie mieszkam w Krakowie.", "Nie, już nie mieszkam tam.", "Nie, już nie."],
);
b.ta(
  "pl-es-b1-u10b-to-participle",
  "transform",
  "Une las frases con una forma en -ąc: Jechałam autobusem. Czytałam książkę.",
  "Jadą → jadąc.",
  ["Jadąc autobusem, czytałam książkę.", "Czytałam książkę, jadąc autobusem."],
);
b.ta(
  "pl-es-b1-u10b-translate-stop",
  "transform",
  "Dilo en polaco (mujer): Dejé de ver la tele.",
  "Przestać + oglądać.",
  ["Przestałam oglądać telewizję.", "Przestałam oglądać telewizor."],
);
b.ta(
  "pl-es-b1-u10b-translate-start",
  "transform",
  "Dilo en polaco: Mi abuela empezó a aprender inglés.",
  "Zacząć + uczyć się.",
  ["Moja babcia zaczęła się uczyć angielskiego.", "Moja babcia zaczęła uczyć się angielskiego."],
);
// SONAR
b.mc(
  "pl-es-b1-u10b-sound-ac",
  "sound",
  "¿Cómo suena el final de malując?",
  "Ą delante de c: on; c = ts.",
  ["[-yonts]", "[-yak]", "[-yą]"],
);
b.mc(
  "pl-es-b1-u10b-sound-stress",
  "sound",
  "¿Dónde va el acento en pracując?",
  "Penúltima sílaba.",
  ["pra-CU-jąc", "PRA-cu-jąc", "pra-cu-JĄC"],
);
b.tf(
  "pl-es-b1-u10b-sound-zaczalem",
  "sound",
  "En zacząłem, ą delante de ł pierde la nasal y suena o: [za-CHO-wem].",
  "Como en wziąłem.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u10b-culture-age",
  "culture",
  "¿Cuál es la edad general de jubilación en Polonia?",
  "Distinta para mujeres y hombres.",
  ["60 años las mujeres y 65 los hombres.", "67 años para todos.", "55 años para todos."],
);
b.mc(
  "pl-es-b1-u10b-culture-utw",
  "culture",
  "¿Qué se necesita normalmente para un Uniwersytet Trzeciego Wieku?",
  "Wystarczy być na emeryturze…",
  [
    "Estar jubilado o tener cierta edad.",
    "Un título universitario.",
    "Aprobar un examen de acceso.",
  ],
);
b.tf(
  "pl-es-b1-u10b-read-halina",
  "culture",
  "Texto Uniwersytet Trzeciego Wieku: pani Halina dejó de estudiar a los quince años porque tenía que trabajar.",
  "Bo musiałam pracować.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b1-u10b-write-changes",
  "express",
  "Describe cómo ha cambiado tu vida en los últimos cinco años: qué dejaste, qué empezaste, qué sigues haciendo.",
  "Comprueba: przestać / zacząć + imperfectivo, znowu, nadal / dalej, już nie, una forma en -ąc.",
  "W ostatnich pięciu latach moje życie bardzo się zmieniło. Przeprowadziłam się z Madrytu do Gdańska i zmieniłam pracę. Dwa lata temu przestałam jeść mięso i zaczęłam biegać nad morzem. Znowu gram na pianinie, chociaż przestałam grać w wieku piętnastu lat. Nadal pracuję w informatyce, ale już nie chodzę do biura: pracuję z domu. Pracując z domu, mam więcej czasu dla siebie. Niestety nadal nie rozumiem, dlaczego w Polsce w lipcu pada deszcz.",
  ["przestać / zacząć", "znowu", "nadal / już nie", "forma en -ąc"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u10b-write-person",
  "express",
  "Describe a un familiar o conocido que empezó de nuevo.",
  "Comprueba: przestać / zacząć en pasado, w wieku + genitivo, nadal / już nie, mismo sujeto con -ąc.",
  "Moja ciocia Pilar przez trzydzieści lat pracowała w banku w Saragossie. W wieku pięćdziesięciu pięciu lat przestała pracować i przeprowadziła się na wieś. Tam zaczęła uprawiać warzywa i pisać książkę z przepisami. Znowu uczy się angielskiego, bo chce sama podróżować po Europie. Już nie nosi garsonki, tylko kalosze, ale dalej wstaje o szóstej, jak w banku. Pracując w ogrodzie, śpiewa. Mówi, że nigdy nie była tak szczęśliwa.",
  ["przestać / zacząć", "znowu", "już nie / dalej", "forma en -ąc"],
  50,
  120,
  9,
);
console.log("B1 10B", b.save(), "unit 10 total", renumber(10, PL));
