// Spanish for Polish speakers — C2 unit 5A (Un audio de siete minutos: fast speech, linking, suspended sentences,
// topic first, self-repair) exercises.
//   node infrastructure/content-authoring/c2-unit-5a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u5-audio.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(5, "es-c2-unit-5-fast-speech", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u5a-listen-want",
  "perceive",
  "Dialog: czego naprawdę chce Amparo?",
  "Siedem minut w jednym zdaniu.",
  ["Pomocy przy lampkach na choince", "Pożyczyć drabinę", "Poskarżyć się na Carlosa"],
);
b.mc(
  "es-c2-u5a-listen-correct",
  "perceive",
  "Dialog: co Amparo poprawia na samym początku?",
  "Llamar no.",
  ["Że nie dzwoni, tylko nagrywa", "Imię Pabla", "Godzinę spotkania"],
);
b.mc(
  "es-c2-u5a-listen-almost",
  "perceive",
  "Dialog: jak Pablo radzi reagować na casi me…?",
  "Bez dopytywania.",
  ["Zrobić odpowiednią minę", "Zapytać o szczegóły", "Zadzwonić po lekarza"],
);
b.mc(
  "es-c2-u5a-listen-alone",
  "perceive",
  "Dialog: co przekazuje przeciągnięte Sola?",
  "Trzy sekundy.",
  ["Wyrzut udający zgodę", "Radość z samotności", "Brak czasu"],
);
b.mc(
  "es-c2-u5a-listen-thin",
  "perceive",
  "Dialog: co Pablo miał przemilczeć?",
  "Tajemnica nagrana na głos.",
  ["Uwagę o tym, że Ola jest chuda", "Że będzie turrón", "Że drabina jest stara"],
);
b.tf(
  "es-c2-u5a-listen-understood",
  "perceive",
  "Dialog: Ola nie zrozumiała nagrania i poprosiła o tłumaczenie.",
  "Lo más raro…",
  false,
);
// CONECTAR
b.match(
  "es-c2-u5a-match-fillers",
  "connect",
  "Połącz wyrażenie z funkcją.",
  "Małe słowa, duża robota.",
  [
    ["digo yo", "łagodzi własną opinię"],
    ["y tal", "zastępuje dalsze wyliczanie"],
    ["ni me hables", "ucina przykry temat"],
    ["lo de ayer", "przywołuje znaną sprawę"],
  ],
);
b.mc(
  "es-c2-u5a-ladder",
  "connect",
  "Necesito una escalera de mano. Czego potrzebuję?",
  "Da się ją przenieść.",
  ["Drabiny", "Schodów", "Poręczy"],
);
b.mc(
  "es-c2-u5a-manage",
  "connect",
  "No te preocupes, ya me apaño. Co mówi rozmówca?",
  "Bez pomocy.",
  ["Że sobie poradzi", "Że się obraził", "Że się przebiera"],
);
b.mc("es-c2-u5a-ramble", "connect", "Perdona, que me enrollo. Za co przeprasza?", "Za długo.", [
  "Za gadulstwo",
  "Za spóźnienie",
  "Za bałagan",
]);
// ESTRUCTURAR
b.mc(
  "es-c2-u5a-topic",
  "structure",
  "Które zdanie rzuca temat na początek tak jak w szybkiej mowie?",
  "Pauza zamiast składni.",
  ["Yo, bailar, como que no.", "A mí no me gusta bailar.", "Bailar no es lo mío, la verdad."],
);
b.mc("es-c2-u5a-que", "structure", "¡Ven, que se enfría la sopa! Co robi que?", "Nie „że”.", [
  "Podaje powód ponaglenia",
  "Wprowadza cytat",
  "Porównuje dwie zupy",
]);
b.mc("es-c2-u5a-suspended-1", "structure", "Como no me llame hoy… Jaki koniec pasuje?", "Groźba.", [
  "se va a enterar",
  "me alegraré mucho",
  "ya me llamó ayer",
]);
b.mc(
  "es-c2-u5a-suspended-2",
  "structure",
  "Con lo que me ha costado este vestido… Co zwykle się nie dopowiada?",
  "Żal.",
  ["że szkoda, by się zniszczył", "że był tani", "że trzeba kupić drugi"],
);
b.mc(
  "es-c2-u5a-react",
  "structure",
  "—Si yo te contara… Jaka reakcja jest najbardziej naturalna?",
  "Współczucie przed pytaniem.",
  ["Me lo imagino.", "¿Contar qué, exactamente?", "No, gracias."],
);
b.mc(
  "es-c2-u5a-repair",
  "structure",
  "Nos vemos en junio, ___, en julio.",
  "Pomyłka naprawiona w locie.",
  ["digo", "dígame", "dicho"],
);
b.mc(
  "es-c2-u5a-list",
  "structure",
  "Mi madre todo el día: ___ el abrigo, ___ la bufanda…",
  "Znużona wyliczanka.",
  ["que si", "si que", "como si"],
);
b.mc(
  "es-c2-u5a-ofun",
  "structure",
  "Es de un cabezota… Co mówi o znajomym?",
  "Koniec dopowiada głos.",
  ["Że jest niesamowicie uparty", "Że ma dużą głowę", "Że zna kogoś upartego"],
);
b.match(
  "es-c2-u5a-match-endings",
  "structure",
  "Dopasuj ukryty koniec.",
  "Cztery zdania w powietrzu.",
  [
    ["Si yo te contara…", "no te lo creerías"],
    ["Como lo rompas…", "lo pagas"],
    ["Hombre, si tú lo dices…", "pero lo dudo"],
    ["Es de un frío…", "que hiela la sangre"],
  ],
);
b.gap(
  "es-c2-u5a-gap-small",
  "structure",
  "Wstaw: lo de, digo, digo yo.",
  "Temat, poprawka, złagodzenie.",
  "Oye, por ___ la cena: somos seis, ___, siete. Con dos tortillas bastará, ___.",
  [["lo de"], ["digo"], ["digo yo"]],
);
b.gap(
  "es-c2-u5a-gap-mood",
  "structure",
  "Wstaw contar (yo) i llegar (él) w odpowiedniej formie.",
  "Urwane zdania mają swoje tryby.",
  "Si yo te ___… Y como ___ tarde otra vez…",
  [["contara", "contase"], ["llegue"]],
);
b.tf(
  "es-c2-u5a-tone",
  "structure",
  "Urwane zdanie kończy się głosem zawieszonym, a nie opadającym.",
  "Sygnał dla słuchacza.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u5a-to-written-1",
  "transform",
  "Zapisz starannie, zacznij od No me gusta: Yo, conducir de noche, como que no.",
  "Zwykła składnia.",
  ["No me gusta conducir de noche."],
);
b.ta(
  "es-c2-u5a-to-written-2",
  "transform",
  "Zapisz bez pomyłki: Quedamos a las seis, digo, a las siete.",
  "Zostaje tylko wersja poprawiona.",
  ["Quedamos a las siete."],
);
b.ta(
  "es-c2-u5a-to-spoken",
  "transform",
  "Powiedz jak w szybkiej mowie, z como que no: No me gustan los audios largos. (zacznij od Yo)",
  "Temat, pauza, werdykt.",
  ["Yo, los audios largos, como que no."],
);
b.ta(
  "es-c2-u5a-split-1",
  "transform",
  "Rozdziel słowa i zapisz pytanie: [kea-ses-TA-o-a-SJEN-do] (tú: qué / has / estado / haciendo)",
  "S należy do has.",
  ["¿Qué has estado haciendo?"],
);
b.ta(
  "es-c2-u5a-split-2",
  "transform",
  "Rozdziel słowa: [ba-BER-fjes-ta] (zapowiedź: impreza)",
  "Trzy a w jednym.",
  ["Va a haber fiesta.", "¡Va a haber fiesta!"],
);
b.ta(
  "es-c2-u5a-to-short",
  "transform",
  "Zamknij sprawę w torbie lo de: Te llamo por el asunto del contrato.",
  "Lo de + el.",
  ["Te llamo por lo del contrato."],
);
// SONAR
b.mc(
  "es-c2-u5a-sound-wings",
  "sound",
  "Z czym w potoku mowy brzmi identycznie las alas?",
  "S przeskakuje.",
  ["la sala", "la salsa", "las salas"],
);
b.mc("es-c2-u5a-sound-link", "sound", "Jak zabrzmi el hombre?", "H nie blokuje.", [
  "[e-LOM-bre]",
  "[el | HOM-bre]",
  "[el-KOM-bre]",
]);
b.tf(
  "es-c2-u5a-sound-pause",
  "sound",
  "Między słowami va a hablar Hiszpan robi wyraźne przerwy.",
  "Samogłoski się zlewają.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u5a-culture-mud",
  "culture",
  "Transkrypcja: dlaczego Carlos chodził z mopem?",
  "Lodo.",
  [
    "Telefon usłyszał „błoto” zamiast „ta sprawa z”.",
    "Amparo rozlała wodę.",
    "Pablo zrobił mu kawał.",
  ],
);
b.mc(
  "es-c2-u5a-culture-hanging",
  "culture",
  "Transkrypcja: na czym opiera się ostatnie zdanie?",
  "Colgada, como las luces.",
  ["Na dwóch znaczeniach słowa colgar", "Na pomyłce Amparo", "Na cytacie z Lorki"],
);
b.tf(
  "es-c2-u5a-culture-interrupt",
  "culture",
  "W hiszpańskiej rozmowie wejście komuś w słowo zawsze oznacza brak wychowania.",
  "Zaangażowanie.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u5a-write-transcript",
  "express",
  "Napisz transkrypcję własnej wiadomości głosowej do przyjaciela: prosisz o przysługę i nie umiesz przejść do rzeczy. Użyj lo de, jednej poprawki z digo, que si… que si…, dwóch urwanych zdań i digo yo.",
  "Sprawdź: prośba da się odnaleźć, urwane zdania mają wielokropek, brzmi jak mowa.",
  "Marta, soy yo. Oye, que es por lo del sábado, digo, del domingo. Nada, una tontería. Que resulta que viene mi madre, y ya sabes cómo es: que si el polvo, que si las cortinas, que si no como… Con lo que yo limpio… Total, que el gato, como que no le gusta. Vamos, que le da alergia. Y tú, como tienes terraza, y te llevas tan bien con él, y tal… Serían solo dos noches, digo yo. Si no puedes, nada, ¿eh? Lo meto en el armario. Que es broma. Bueno, te dejo, que me enrollo. Es de un cariñoso…",
  ["składnia mówiona", "poprawki i urwania", "naturalność"],
  60,
  160,
  10,
);
b.write(
  "es-c2-u5a-write-summary",
  "express",
  "Teraz ta sama prośba na piśmie: przerób swoją wiadomość głosową na krótki, uprzejmy i uporządkowany e-mail do osoby, którą słabo znasz.",
  "Sprawdź: prośba w pierwszych zdaniach, pełne zdania, żadnych wypełniaczy.",
  "Hola, Marta: Te escribo para pedirte un favor. Este fin de semana viene mi madre a casa y es alérgica a los gatos. ¿Podrías quedarte con el mío el sábado y el domingo por la noche? Es tranquilo, come dos veces al día y yo te llevaría todo lo necesario. Lo recogería el lunes por la mañana. Entiendo perfectamente que no te venga bien; en ese caso, buscaré otra solución. Muchas gracias por pensarlo. Un saludo, Ola",
  ["porządek", "uprzejmość", "poprawność"],
  45,
  130,
  8,
);
planImages([
  {
    asset: "c2-u5-audio.webp",
    prompt:
      "Christmas evening in an old flat in Valencia: a tall young man of about 21 balances on a stepladder hanging lights on a Christmas tree, a man in his late forties holds the ladder with worried concentration, an elderly lady in her late sixties gives orders with a phone in her hand as if recording a voice message, a young blonde woman on the sofa eats nougat and laughs, warm coloured lights, comic cosy mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 5A", b.save(), "unit 5 total", renumber(5, C2));
