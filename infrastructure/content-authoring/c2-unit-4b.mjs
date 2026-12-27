// Spanish for Polish speakers — C2 unit 4B (¿Y eso quién lo dice?: dequeísmo and queísmo, haber, leísmo, detrás de mí,
// eastern regionalisms, loanwords) exercises.
//   node infrastructure/content-authoring/c2-unit-4b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u4-redpen.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(4, "es-c2-unit-4-norm", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u4b-listen-de",
  "perceive",
  "Dialog: co profesora Vidal skreśla w zdaniu o śniadaniu?",
  "Coś zbędnego.",
  ["Przyimek de", "Słowo sagrado", "Cały plakat"],
);
b.mc(
  "es-c2-u4b-listen-why",
  "perceive",
  "Dialog: skąd według niej biorą się błędy?",
  "Queriendo sonar serio.",
  ["Z chęci, by brzmieć poważnie", "Z pośpiechu", "Z internetu"],
);
b.mc(
  "es-c2-u4b-listen-sabe",
  "perceive",
  "Dialog: dlaczego nie poprawia me sabe mal?",
  "Aquí lo dice todo el mundo.",
  ["Bo to miejscowy zwyczaj", "Bo nie usłyszała", "Bo boi się Amparo"],
);
b.mc(
  "es-c2-u4b-listen-advice",
  "perceive",
  "Dialog: co radzi Oli zrobić najpierw?",
  "Kolejność ma znaczenie.",
  ["Zapytać, kto, gdzie i po co tak mówi", "Otworzyć słownik", "Unikać wątpliwych słów"],
);
b.mc(
  "es-c2-u4b-listen-had",
  "perceive",
  "Dialog: co ma do zarzucenia zdaniu Amparo o kolejce?",
  "Aunque fueran doscientas.",
  ["Liczbę czasownika", "Liczbę osób", "Miejsce kolejki"],
);
b.tf(
  "es-c2-u4b-listen-brunch",
  "perceive",
  "Dialog: profesora Vidal zakazuje słowa brunch.",
  "En cursiva.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u4b-match-local",
  "connect",
  "Połącz wyrażenie ze wschodu Hiszpanii z ogólnym.",
  "Ślady walenckiego i katalońskiego.",
  [
    ["hacer tarde", "llegar tarde"],
    ["plegar", "salir de trabajar"],
    ["me sabe mal", "lo siento, me apena"],
  ],
);
b.mc(
  "es-c2-u4b-sobra",
  "connect",
  "Aquí sobra una coma. Co radzi redaktorka?",
  "Verbo de editora.",
  ["Usunąć przecinek", "Dodać przecinek", "Zamienić go na kropkę"],
);
b.mc(
  "es-c2-u4b-fish",
  "connect",
  "W Bilbao ktoś mówi: Este pescado me sabe mal. O czym mówi?",
  "Znaczenie ogólne.",
  ["O smaku ryby", "O żalu nad rybą", "O spóźnieniu na obiad"],
);
b.mc("es-c2-u4b-calco", "connect", "Czym jest calco?", "Przezroczysty papier.", [
  "Obcym wzorem odtworzonym własnymi słowami",
  "Słowem pisanym kursywą",
  "Błędem ortograficznym",
]);
// ESTRUCTURAR
b.mc("es-c2-u4b-creo", "structure", "Creo ___ se han equivocado.", "Creo eso.", [
  "que",
  "de que",
  "en que",
]);
b.mc(
  "es-c2-u4b-cuenta",
  "structure",
  "Me di cuenta ___ faltaba una letra. (tekst staranny)",
  "Me di cuenta de eso.",
  ["de que", "que", "en que"],
);
b.mc("es-c2-u4b-confio", "structure", "Confiamos ___ les guste.", "Własny przyimek.", [
  "en que",
  "de que",
  "que",
]);
b.mc(
  "es-c2-u4b-recordar",
  "structure",
  "Które zdanie jest poprawne?",
  "Recordar algo, acordarse de algo.",
  ["Recuerdo que hacía frío.", "Recuerdo de que hacía frío.", "Acuerdo que hacía frío."],
);
b.mc("es-c2-u4b-hubo", "structure", "El año pasado ___ dos incendios.", "Liczba pojedyncza.", [
  "hubo",
  "hubieron",
  "han habido",
]);
b.mc("es-c2-u4b-las", "structure", "—¿Había manzanas? —Sí, ___.", "Manzanas są dopełnieniem.", [
  "las había",
  "habían",
  "ellas había",
]);
b.mc("es-c2-u4b-le", "structure", "W którym zdaniu norma dopuszcza le?", "Jeden mężczyzna.", [
  "A tu hermano le vi en el tren.",
  "A tu hermana le vi en el tren.",
  "El tren le vi salir.",
]);
b.mc("es-c2-u4b-detras", "structure", "Hay alguien ___.", "Tekst staranny.", [
  "detrás de ti",
  "detrás tuyo",
  "detrás tú",
]);
b.match(
  "es-c2-u4b-match-drawers",
  "structure",
  "Połącz formę z szufladą.",
  "Kto tak mówi i gdzie?",
  [
    ["opino de que", "błąd"],
    ["hacer tarde", "lokalne"],
    ["detrás mío", "potoczne"],
    ["a Juan le vi", "dopuszczone"],
  ],
);
b.gap(
  "es-c2-u4b-gap-de",
  "structure",
  "Wstaw que albo de que.",
  "Test z eso.",
  "Pienso ___ exageras. Me alegro ___ hayas venido. Estoy convencida ___ te gustará.",
  [["que"], ["de que"], ["de que"]],
);
b.gap(
  "es-c2-u4b-gap-haber",
  "structure",
  "Wstaw haber: imperfecto, indefinido, futuro.",
  "Zawsze pojedynczo.",
  "Antes ___ tres hornos. En 1957 ___ inundaciones. El año que viene ___ más obras.",
  [["había"], ["hubo"], ["habrá"]],
);
b.tf(
  "es-c2-u4b-lado",
  "structure",
  "Al lado mío jest poprawne, bo lado to rzeczownik.",
  "Inaczej niż detrás.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u4b-fix-1",
  "transform",
  "Popraw: Opino de que el cartel es bonito.",
  "Jedno słowo mniej.",
  ["Opino que el cartel es bonito."],
);
b.ta(
  "es-c2-u4b-fix-2",
  "transform",
  "Popraw do wersji starannej: Estoy seguro que habían errores.",
  "Dwie poprawki.",
  ["Estoy seguro de que había errores."],
);
b.ta(
  "es-c2-u4b-fix-3",
  "transform",
  "Popraw do wersji starannej: Se sentó delante mío.",
  "Zaimek po de.",
  ["Se sentó delante de mí."],
);
b.ta(
  "es-c2-u4b-fix-4",
  "transform",
  "Popraw: A Nuria le vi en la puerta.",
  "Kobieta, dopełnienie bliższe.",
  ["A Nuria la vi en la puerta."],
);
b.ta(
  "es-c2-u4b-to-general",
  "transform",
  "Powiedz tak, by zrozumiano w Sewilli, użyj llegar: Perdona, he hecho tarde.",
  "Bez regionalizmu.",
  ["Perdona, he llegado tarde."],
);
b.ta(
  "es-c2-u4b-to-acordarse",
  "transform",
  "Zamień recordar na acordarse: Recuerdo que lo dijiste.",
  "Pojawia się przyimek.",
  ["Me acuerdo de que lo dijiste."],
);
// SONAR
b.mc(
  "es-c2-u4b-sound-stop",
  "sound",
  "Jak Hiszpan najczęściej wymówi stop?",
  "Dodatkowa samogłoska.",
  ["[es-TOP]", "[STOP]", "[to-ES]"],
);
b.mc(
  "es-c2-u4b-sound-adapted",
  "sound",
  "Które słowo jest zapisane w pełni po hiszpańsku?",
  "Bez kursywy.",
  ["eslogan", "brunch", "software"],
);
b.tf(
  "es-c2-u4b-sound-habia",
  "sound",
  "W zdaniu Había veinte personas na końcu czasownika słychać n.",
  "Liczba pojedyncza.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u4b-culture-ladies",
  "culture",
  "Ogłoszenie: co wyjaśnia żart o A las señoras las miraremos?",
  "Zaimek.",
  [
    "Że le nie zastępuje kobiet w dopełnieniu bliższym",
    "Że panie płacą mniej",
    "Że panie stoją w innej kolejce",
  ],
);
b.mc(
  "es-c2-u4b-culture-outsider",
  "culture",
  "Ogłoszenie: dlaczego kończy się słowami Si es usted de fuera: cerramos?",
  "Tłumaczenie regionalizmu.",
  [
    "Bo plegamos nie wszędzie jest zrozumiałe",
    "Bo obcych się nie obsługuje",
    "Bo piekarnia bankrutuje",
  ],
);
b.tf(
  "es-c2-u4b-culture-academy",
  "culture",
  "Słownik i ortografię hiszpańską Real Academia Española opracowuje sama, bez udziału innych krajów.",
  "Akademie współpracują.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u4b-write-kind",
  "express",
  "Znajomy przysłał ci do przeczytania ogłoszenie: «Pensamos de que habían demasiadas normas. Estamos seguros que os gustará». Odpisz mu: popraw błędy, krótko wyjaśnij i zadbaj, żeby się nie obraził.",
  "Sprawdź: trzy poprawki, wyjaśnienie testem, komplement, ciepły ton.",
  "¡Hola, Marcos! Me encanta el anuncio, sobre todo la idea de reírte de las normas en la primera línea. Solo te cambiaría tres cositas. En «pensamos de que» sobra el «de»: piensas algo, no «de algo». En cambio, en «estamos seguros» falta, porque estás seguro de algo. Y «habían» va en singular, «había», aunque las normas fueran mil. Quedaría así: «Pensamos que había demasiadas normas. Estamos seguros de que os gustará». Lo demás no lo toques, que tiene gracia. Un abrazo.",
  ["poprawność", "wyjaśnienie", "takt"],
  50,
  150,
  10,
);
b.write(
  "es-c2-u4b-write-opinion",
  "express",
  "Napisz felieton w kilku zdaniach: czy należy poprawiać innych? Podaj jeden przykład błędu, jeden regionalizmu i jeden zapożyczenia, i zajmij stanowisko.",
  "Sprawdź: trzy przykłady, jasna teza, zapożyczenie zapisane zgodnie z normą.",
  "Corregir a los demás es como apagarles la luz del baño: a veces ayuda, pero conviene llamar antes. Si un alumno escribe «opino de que», se lo digo, porque ese «de» le va a costar un suspenso. Si mi vecina dice que «ha hecho tarde», me callo: no se equivoca, es de aquí. Y si el bar de la esquina anuncia un brunch, me limito a pedir que lo pongan en cursiva y que no se enfríe. Creo que la norma sirve para elegir, no para humillar. Quien corrige sin que se lo pidan no defiende la lengua: defiende su sitio en la mesa.",
  ["teza", "przykłady", "styl"],
  60,
  160,
  10,
);
planImages([
  {
    asset: "c2-u4-redpen.webp",
    prompt:
      "Traditional bakery in Valencia in the morning: an elegant grey-haired woman in her sixties with glasses leans over a large poster on the counter with a red pen raised like a surgeon, a young man of about 21 watches in alarm, a woman in her late fifties in a baker's apron folds her arms amused, an elderly lady in her late sixties with a shopping basket protests with a finger up, croissants in the display, comic warm mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 4B", b.save(), "unit 4 total", renumber(4, C2));
