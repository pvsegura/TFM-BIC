// Spanish for Polish speakers — A2 unit 3A (¿Qué te ha pasado? perfecto vs indefinido) exercises.
//   node infrastructure/content-authoring/a2-unit-3a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(3, "es-a2-unit-3-today-yesterday", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u3a-listen-why",
  "perceive",
  "Dialog: dlaczego Ola wstała o dziewiątej?",
  "No ha sonado el despertador y me he levantado a las nueve.",
  ["Budzik nie zadzwonił.", "Była chora.", "Pracowała w nocy."],
);
b.mc(
  "es-a2-u3a-listen-how",
  "perceive",
  "Dialog: jak Ola w końcu dotarła do biura?",
  "Al final he venido andando.",
  ["Przyszła pieszo.", "Przyjechała taksówką.", "Przyjechała następnym autobusem."],
);
b.mc(
  "es-a2-u3a-listen-luis",
  "perceive",
  "Dialog: co przydarzyło się Luisowi wczoraj?",
  "Ayer perdí el tren de las ocho y llegué a las diez.",
  ["Uciekł mu pociąg i dotarł o dziesiątej.", "Zaspał i nie przyszedł.", "Zgubił klucze."],
);
b.tf(
  "es-a2-u3a-listen-meeting",
  "perceive",
  "Dialog: wczorajsze zebranie było bardzo długie.",
  "Empezaron sin mí, ¡y fue la reunión más corta del año!",
  false,
);
b.mc(
  "es-a2-u3a-listen-gdansk",
  "perceive",
  "Dialog: kiedy Ola była ostatnio w Gdańsku i dlaczego?",
  "La última vez fui en 2022, a la boda de una amiga.",
  [
    "W 2022 roku, na ślubie koleżanki.",
    "W zeszłym miesiącu, służbowo.",
    "Dziesięć lat temu, na wakacjach.",
  ],
);
b.tf(
  "es-a2-u3a-listen-luis-poland",
  "perceive",
  "Dialog: Luis był w Polsce dziesięć lat temu, w Krakowie.",
  "Yo estuve en Polonia hace diez años, en Cracovia.",
  true,
);
b.mc(
  "es-a2-u3a-listen-sofia",
  "perceive",
  "Dialog: co mówi Sofía o swoich podróżach?",
  "Nunca he ido a Polonia. Este año casi no he viajado.",
  [
    "Nigdy nie była w Polsce i w tym roku prawie nie podróżowała.",
    "Była w Gdańsku w 2022 roku.",
    "Często jeździ do Krakowa.",
  ],
);
// CONECTAR
b.match(
  "es-a2-u3a-match-problems",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Perder el autobús = spóźnić się na autobus; atasco = korek.",
  [
    ["perder el autobús", "spóźnić się na autobus"],
    ["llegar tarde", "spóźnić się"],
    ["el atasco", "korek"],
    ["dormirse", "zaspać"],
    ["quedarse sin batería", "rozładować się"],
  ],
);
b.match(
  "es-a2-u3a-match-reactions",
  "connect",
  "Połącz reakcje z tłumaczeniem.",
  "Typowe reakcje na czyjąś pechową historię.",
  [
    ["¡Vaya!", "Ojej!"],
    ["¡Qué mala suerte!", "Ale pech!"],
    ["¡No me digas!", "Nie mów!"],
    ["No pasa nada.", "Nic się nie stało."],
  ],
);
b.mc(
  "es-a2-u3a-mc-perder",
  "connect",
  "Co znaczy He perdido el tren?",
  "Perder el tren = nie zdążyć na pociąg (pociąg odjechał bez ciebie).",
  ["Spóźniłem się na pociąg.", "Zgubiłem się w pociągu.", "Zgubiłem bilet na pociąg."],
);
b.mc(
  "es-a2-u3a-mc-reaction",
  "connect",
  "Kolega mówi: He perdido la cartera con todos mis documentos. Jak reagujesz?",
  "Na pecha reaguje się ¡Qué mala suerte! albo ¡Vaya!",
  ["¡Qué mala suerte!", "¡Qué envidia!", "¡Qué bien!"],
);
b.ta(
  "es-a2-u3a-ta-word-traffic",
  "connect",
  "Napisz po hiszpańsku: korek (na ulicy).",
  "El atasco.",
  ["el atasco", "atasco", "un atasco"],
);
// ESTRUCTURAR
b.mc(
  "es-a2-u3a-mc-frame-today",
  "structure",
  "Który czas pasuje? „Esta mañana ___ el autobús.”",
  "Esta mañana → ramka trwa → perfecto: he perdido.",
  ["he perdido", "perdí", "perdo"],
);
b.mc(
  "es-a2-u3a-mc-frame-yesterday",
  "structure",
  "Który czas pasuje? „Ayer ___ el tren de las ocho.”",
  "Ayer → ramka zamknięta → indefinido: perdí.",
  ["perdí", "he perdido", "pierdo"],
);
b.gap(
  "es-a2-u3a-gap-contrast",
  "structure",
  "Uzupełnij: perfecto albo indefinido.",
  "Hoy, este año → perfecto; ayer, en 2022, hace diez años → indefinido.",
  "Hoy ___ (yo, llegar) tarde. Ayer ___ (yo, llegar) a las ocho. En 2022 ___ (yo, ir) a Gdańsk. Este año no ___ (yo, viajar) mucho.",
  [["he llegado"], ["llegué"], ["fui"], ["he viajado"]],
);
b.gap(
  "es-a2-u3a-gap-experience",
  "structure",
  "Uzupełnij rozmowę: pytanie o doświadczenie i szczegóły.",
  "¿Has estado…? (perfecto) — Sí, estuve… hace… (indefinido).",
  "—¿___ (tú, estar) alguna vez en Polonia? —Sí, ___ (yo, estar) en Cracovia hace diez años y me ___ (encantar).",
  [["Has estado"], ["estuve"], ["encantó"]],
);
b.mc(
  "es-a2-u3a-mc-ago",
  "structure",
  "Które zdanie jest poprawne w Hiszpanii?",
  "Hace + czas → indefinido.",
  [
    "Hace diez años estuve en Cracovia.",
    "Hace diez años he estado en Cracovia.",
    "He estado en Cracovia hace diez años ayer.",
  ],
);
b.mc(
  "es-a2-u3a-mc-this-year",
  "structure",
  "Które zdanie odpowiada normie centralnej Hiszpanii?",
  "Este año → ramka trwa → perfecto.",
  ["Este año casi no he viajado.", "Este año casi no viajé ayer.", "Este año casi no viajaba."],
);
b.mc(
  "es-a2-u3a-mc-pasar",
  "structure",
  "Jak zapytać kolegę, który właśnie przyszedł z zabandażowaną ręką?",
  "Pasar w znaczeniu „stać się”: te ha pasado (dziś, przed chwilą).",
  ["¿Qué te ha pasado?", "¿Qué has pasado?", "¿Qué pasaste?"],
);
b.gap(
  "es-a2-u3a-gap-story",
  "structure",
  "Uzupełnij historię z dzisiejszego poranka (perfecto).",
  "Dzisiejsze zdarzenia → he + imiesłów; zwrotne: me he…",
  "Esta mañana ___ (yo, dormirse), ___ (yo, salir) sin desayunar y ___ (yo, llegar) tarde.",
  [["me he dormido"], ["he salido"], ["he llegado"]],
);
b.order(
  "es-a2-u3a-order-last-time",
  "structure",
  "Ułóż: Ostatni raz byłam tam w 2022 roku.",
  "La última vez + fui / estuve + allí + en 2022.",
  ["La última vez", "estuve", "allí", "en 2022."],
);
b.order(
  "es-a2-u3a-order-because",
  "structure",
  "Ułóż: Ponieważ budzik nie zadzwonił, wstałam późno.",
  "Como + przyczyna, potem skutek.",
  ["Como no ha sonado", "el despertador,", "me he levantado", "tarde."],
);
// SONAR
b.tf(
  "es-a2-u3a-sound-exclamation",
  "sound",
  "W wykrzyknieniu ¡Qué mañana! melodia opada na końcu.",
  "Tak: zaczynasz wysoko na qué i opadasz ↘.",
  true,
);
b.mc(
  "es-a2-u3a-sound-question",
  "sound",
  "Słyszysz Qué mañana z melodią wznoszącą się na końcu. Co to znaczy?",
  "Melodia wznosząca → pytanie: ¿Qué mañana? (który poranek?).",
  ["Który poranek?", "Co za poranek!", "Jaki piękny poranek."],
);
b.mc(
  "es-a2-u3a-sound-vaya",
  "sound",
  "Gdzie pada akcent w ¡Vaya!?",
  "Na pierwszą sylabę: VA-ya, z opadającą melodią.",
  ["Na VA.", "Na YA.", "Równo na obu."],
);
// CULTURA
b.tf(
  "es-a2-u3a-culture-punctual",
  "culture",
  "Kultura: w pracy i u lekarza w Hiszpanii oczekuje się punktualności.",
  "Tak; elastyczność dotyczy raczej spotkań towarzyskich.",
  true,
);
b.mc(
  "es-a2-u3a-culture-latam",
  "culture",
  "Kultura: jak Meksykanin zwykle powie „dziś wstałem późno”?",
  "W Ameryce Łacińskiej o dzisiejszych zdarzeniach mówi się w indefinido.",
  ["Hoy me levanté tarde.", "Hoy me he levantado tarde.", "Hoy me levantaba tarde."],
);
b.mc(
  "es-a2-u3a-culture-lio",
  "culture",
  "Kultura: co znaczy ¡Qué lío!?",
  "Ale bałagan, ale zamieszanie!",
  ["Ale zamieszanie!", "Ale nudy!", "Ale szczęście!"],
);
b.mc(
  "es-a2-u3a-reading-today",
  "culture",
  "Lectura: co autorka dziennika zrobiła dziś w południe?",
  "A mediodía he comido un bocadillo delante del ordenador.",
  ["Zjadła kanapkę przy komputerze.", "Poszła na siłownię.", "Zjadła obiad z siostrą."],
);
b.tf(
  "es-a2-u3a-reading-yesterday",
  "culture",
  "Lectura: wczoraj autorka poszła na siłownię przed pracą.",
  "Ayer… fui al gimnasio antes del trabajo.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u3a-translate-today",
  "transform",
  "Napisz po hiszpańsku: Dziś rano spóźniłam się na autobus.",
  "Esta mañana he perdido el autobús.",
  ["Esta mañana he perdido el autobús.", "He perdido el autobús esta mañana."],
);
b.ta(
  "es-a2-u3a-translate-yesterday",
  "transform",
  "Napisz po hiszpańsku: Wczoraj dotarłem do pracy o dziesiątej.",
  "Ayer llegué al trabajo a las diez.",
  ["Ayer llegué al trabajo a las diez.", "Ayer llegué a la oficina a las diez."],
);
b.ta(
  "es-a2-u3a-translate-happened",
  "transform",
  "Napisz po hiszpańsku (do koleżanki, dziś): Co ci się stało?",
  "¿Qué te ha pasado?",
  ["¿Qué te ha pasado?"],
);
b.ta(
  "es-a2-u3a-translate-been",
  "transform",
  "Napisz po hiszpańsku: Byłem w Polsce dwa razy. Ostatni raz byłem tam w 2023 roku.",
  "He estado en Polonia dos veces. La última vez estuve allí en 2023.",
  [
    "He estado en Polonia dos veces. La última vez estuve allí en 2023.",
    "He estado en Polonia dos veces. La última vez fui en 2023.",
    "He estado dos veces en Polonia. La última vez estuve allí en 2023.",
  ],
);
b.ta(
  "es-a2-u3a-translate-luck",
  "transform",
  "Napisz po hiszpańsku: Ale pech! Spokojnie, nic się nie stało.",
  "¡Qué mala suerte! Tranquilo, no pasa nada.",
  ["¡Qué mala suerte! Tranquilo, no pasa nada.", "¡Qué mala suerte! Tranquila, no pasa nada."],
);
// EXPRESAR
b.write(
  "es-a2-u3a-write-diary",
  "express",
  "Napisz wpis do dziennika jak w czytance: co się dziś wydarzyło (perfecto) i jak wyglądał wczorajszy dzień (indefinido).",
  "Sprawdź: hoy / esta mañana / esta tarde + he…; ayer / anoche + indefinido; łączniki primero, luego, al final.",
  "Hoy ha sido un día muy largo. Esta mañana he tenido tres reuniones y no he comido hasta las cuatro. Por la tarde he ido al médico y he vuelto a casa a las ocho. Ayer, en cambio, fue un día tranquilo: trabajé desde casa, salí a correr y cené con mis padres.",
  ["dziś w perfecto", "wczoraj w indefinido", "co najmniej sześć czasowników"],
  40,
  120,
  8,
);
b.write(
  "es-a2-u3a-write-trip",
  "express",
  "Kolega pyta: ¿Has estado alguna vez en el extranjero? Odpowiedz: gdzie byłeś (perfecto), a potem opisz szczegółowo jeden wyjazd (kiedy, z kim, co robiłeś, jak było — indefinido).",
  "He estado en… → La última vez / En 2021 fui…, estuve…, visité…, me encantó / no me gustó…",
  "Sí, he estado en muchos países, pero mi viaje favorito fue a Portugal. Fui en 2021 con dos amigos. Estuvimos diez días en Lisboa y en Oporto, comimos mucho pescado y escuchamos fado. El último día perdimos el avión, ¡pero fue un viaje estupendo!",
  ["perfecto na otwarcie", "szczegóły w indefinido", "data albo hace"],
  35,
  110,
  8,
);
console.log("3A", b.save(), "unit 3 total", renumber(3, A2));

planImages([
  {
    asset: "a2-u3-late.png",
    prompt:
      "an out-of-breath young woman with a bag on her shoulder rushes into a bright office in the morning, a male colleague and a female colleague sitting at their desks look at her and smile, plants and big windows, no text, no letters, no numbers, no signs, no labels, no logos, no clock",
  },
]);
