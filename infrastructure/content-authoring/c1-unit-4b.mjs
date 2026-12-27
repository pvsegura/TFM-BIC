// Spanish for Polish speakers — C1 unit 4B (Ante el tribunal: defending a thesis — se analiza / se analizan,
// cabe / conviene + infinitive, resulta + adj + que + subjuntivo, en cuanto a, a modo de conclusión,
// no se trata de… sino de, answering a critical question) exercises.
//   node infrastructure/content-authoring/c1-unit-4b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u4-defence.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(4, "es-c1-unit-4-defence", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u4b-listen-period",
  "perceive",
  "Dialog: jaki okres analizuje Ola?",
  "Entre 2010 y 2025.",
  ["Lata 2010–2025.", "Lata 2000–2010.", "Tylko rok 2025."],
);
b.mc(
  "es-c1-u4b-listen-data",
  "perceive",
  "Dialog: na czym opiera się praca Oli?",
  "Datos y entrevistas.",
  [
    "Na danych urzędu miasta i dwudziestu wywiadach z kupcami.",
    "Na ankiecie wśród turystów.",
    "Tylko na artykułach prasowych.",
  ],
);
b.mc(
  "es-c1-u4b-listen-result",
  "perceive",
  "Dialog: jaki jest główny wynik?",
  "Una de cada tres.",
  [
    "Zamknął się co trzeci tradycyjny sklep.",
    "Zamknęła się połowa sklepów.",
    "Żaden sklep się nie zamknął.",
  ],
);
b.tf(
  "es-c1-u4b-listen-causes",
  "perceive",
  "Dialog: według Oli wszystkie zamknięcia wynikają z wysokich czynszów.",
  "No todos los cierres…",
  false,
);
b.mc("es-c1-u4b-listen-question", "perceive", "Dialog: o co pyta profesor Soler?", "La muestra.", [
  "Czy dwadzieścia wywiadów to nie za mało, żeby uogólniać.",
  "Dlaczego Ola wybrała Ruzafę.",
  "Ile kosztował czynsz w 2010 roku.",
]);
b.mc(
  "es-c1-u4b-listen-proposal",
  "perceive",
  "Dialog: co Ola proponuje urzędowi miasta?",
  "Locales municipales.",
  [
    "Wspierać młodych kupców niższymi czynszami w lokalach miejskich.",
    "Zamknąć centrum dla samochodów.",
    "Zakazać nowych kawiarni.",
  ],
);
// CONECTAR
b.match(
  "es-c1-u4b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el tribunal", "komisja egzaminacyjna"],
    ["la muestra", "próba badawcza"],
    ["la jubilación", "przejście na emeryturę"],
    ["generalizar", "uogólniać"],
  ],
);
b.mc("es-c1-u4b-deberse", "connect", "Co znaczy El retraso se debe a la lluvia?", "Deberse a.", [
  "Opóźnienie wynika z deszczu.",
  "Opóźnienie musi poczekać na deszcz.",
  "Deszcz jest winien opóźnienie pieniądze.",
]);
b.mc("es-c1-u4b-relevo", "connect", "Co znaczy falta de relevo generacional?", "Relevo.", [
  "Nie ma komu przejąć interesu po starszym pokoleniu.",
  "Młodzi nie lubią sportu.",
  "Brakuje pracowników na nocną zmianę.",
]);
b.mc("es-c1-u4b-enhorabuena", "connect", "Co powiesz Oli po udanej obronie?", "Po sukcesie.", [
  "¡Enhorabuena!",
  "¡Que aproveche!",
  "¡Buen viaje!",
]);
// ESTRUCTURAR
b.mc("es-c1-u4b-se-plural", "structure", "Które zdanie jest poprawne?", "Zgoda z rzeczownikiem.", [
  "Se analizan los datos del ayuntamiento.",
  "Se analiza los datos del ayuntamiento.",
  "Se analizamos los datos del ayuntamiento.",
]);
b.mc("es-c1-u4b-se-singular", "structure", "Które zdanie jest poprawne?", "Se + 3. os. lp.", [
  "Se observa que muchas tiendas cierran pronto.",
  "Se observan que muchas tiendas cierran pronto.",
  "Se observo que muchas tiendas cierran pronto.",
]);
b.mc(
  "es-c1-u4b-cabe",
  "structure",
  "„Należy zaznaczyć, że…” Co wybierasz?",
  "Cabe + bezokolicznik.",
  ["Cabe señalar que…", "Cabe de señalar que…", "Cabe que señalar…"],
);
b.mc(
  "es-c1-u4b-resulta",
  "structure",
  "Które zdanie jest poprawne?",
  "Resulta + przymiotnik + que + subjuntivo.",
  [
    "Resulta llamativo que tantas tiendas cierren en dos años.",
    "Resulta llamativo que tantas tiendas cierran en dos años.",
    "Resulta llamativo de que tantas tiendas cierren en dos años.",
  ],
);
b.mc(
  "es-c1-u4b-en-cuanto",
  "structure",
  "„Jeśli chodzi o przyczyny…” Co wybierasz?",
  "En cuanto a.",
  ["En cuanto a las causas…", "En cuanto las causas…", "Cuanto a las causas…"],
);
b.tf(
  "es-c1-u4b-en-cuanto-time",
  "structure",
  "En cuanto llegue, te llamo znaczy „Gdy tylko przyjdę, zadzwonię do ciebie”.",
  "En cuanto bez a.",
  true,
);
b.mc(
  "es-c1-u4b-se-trata",
  "structure",
  "Które zdanie jest poprawne?",
  "No se trata de…, sino de…",
  [
    "No se trata de generalizar, sino de describir tendencias.",
    "No se trata de generalizar, pero de describir tendencias.",
    "No trata generalizar, sino describir tendencias.",
  ],
);
b.mc(
  "es-c1-u4b-posibilidad",
  "structure",
  "Które zdanie jest poprawne?",
  "Cabe la posibilidad de que + subjuntivo.",
  [
    "Cabe la posibilidad de que la situación sea distinta.",
    "Cabe la posibilidad de que la situación es distinta.",
    "Cabe la posibilidad que la situación será distinta.",
  ],
);
b.match(
  "es-c1-u4b-match-functions",
  "structure",
  "Połącz formułę z jej funkcją.",
  "Formuły porządkujące.",
  [
    ["en primer lugar", "kolejność"],
    ["en lo que respecta a", "temat"],
    ["a partir de los datos", "źródło"],
    ["a modo de conclusión", "zakończenie"],
  ],
);
b.gap(
  "es-c1-u4b-gap-se",
  "structure",
  "Uzupełnij formą z se: presentar, recoger, observar.",
  "Zgoda z rzeczownikiem albo zdaniem.",
  "Primero se ___ los resultados. Después se ___ veinte entrevistas. Por último, se ___ que el barrio ha cambiado.",
  [["presentan"], ["recogen"], ["observa"]],
);
b.gap(
  "es-c1-u4b-gap-formulas",
  "structure",
  "Uzupełnij: cabe, conviene, resulta.",
  "Cabe señalar, conviene destacar, resulta llamativo.",
  "___ señalar que la muestra es pequeña. ___ destacar, sin embargo, los resultados. ___ llamativo que nadie lo haya estudiado antes.",
  [["Cabe"], ["Conviene"], ["Resulta"]],
);
b.order(
  "es-c1-u4b-order-conclusion",
  "structure",
  "Ułóż: Tytułem podsumowania warto podkreślić, że dzielnica się zmieniła.",
  "A modo de conclusión.",
  ["A modo de conclusión,", "conviene destacar", "que el barrio", "ha cambiado."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u4b-to-se",
  "transform",
  "Przepisz bezosobowo z se: Analizo dos hipótesis.",
  "Se + lm.",
  ["Se analizan dos hipótesis."],
);
b.ta(
  "es-c1-u4b-fix-se",
  "transform",
  "Popraw błąd: Se presenta los resultados en el capítulo tres.",
  "Zgoda liczby.",
  ["Se presentan los resultados en el capítulo tres."],
);
b.ta(
  "es-c1-u4b-to-resulta",
  "transform",
  "Zacznij od Resulta sorprendente que: Nadie ha estudiado este barrio.",
  "Subjuntivo.",
  ["Resulta sorprendente que nadie haya estudiado este barrio."],
);
b.ta(
  "es-c1-u4b-to-no-se-trata",
  "transform",
  "Połącz w jedno zdanie z no se trata de…, sino de…: No queremos criticar al ayuntamiento. Queremos proponer soluciones.",
  "No se trata de…, sino de…",
  [
    "No se trata de criticar al ayuntamiento, sino de proponer soluciones.",
    "No se trata de criticar al ayuntamiento sino de proponer soluciones.",
  ],
);
b.ta(
  "es-c1-u4b-translate-cabe",
  "transform",
  "Powiedz po hiszpańsku: Należy zaznaczyć, że próba jest mała.",
  "Cabe señalar.",
  ["Cabe señalar que la muestra es pequeña.", "Cabe destacar que la muestra es pequeña."],
);
b.ta(
  "es-c1-u4b-answer-question",
  "transform",
  "Odpowiedz na krytyczne pytanie: doceń je, przyznaj rację (próba jest mała) i zacznij od Es una buena pregunta.",
  "Es una buena pregunta. Efectivamente…",
  [
    "Es una buena pregunta. Efectivamente, la muestra es pequeña.",
    "Es una buena pregunta. Efectivamente, la muestra es pequeña…",
  ],
);
// SONAR
b.mc("es-c1-u4b-sound-pause", "sound", "Gdzie najlepiej zrobić pauzę?", "Po formule.", [
  "En primer lugar | se presentan los datos.",
  "En | primer lugar se presentan los datos.",
  "En primer lugar se presentan | los datos.",
]);
b.mc("es-c1-u4b-sound-conclusion", "sound", "Gdzie pada akcent w conclusión?", "-sión.", [
  "con-clu-SIÓN",
  "CON-clu-sión",
  "con-CLU-sión",
]);
b.tf(
  "es-c1-u4b-sound-emphasis",
  "sound",
  "W zdaniu no ha perdido comercio, sino comercio de proximidad warto mocniej zaakcentować słowa, które niosą wniosek.",
  "Akcent zdaniowy.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u4b-culture-public",
  "culture",
  "Tekst: kto może przyjść na obronę TFM?",
  "Acto público.",
  [
    "Zwykle każdy: rodzina, przyjaciele, osoby zainteresowane.",
    "Tylko członkowie komisji.",
    "Tylko inni studenci z grupy.",
  ],
);
b.tf(
  "es-c1-u4b-culture-weakness",
  "culture",
  "Tekst: przyznanie się do słabości pracy zwykle jest źle oceniane przez komisję.",
  "Al contrario.",
  false,
);
b.mc(
  "es-c1-u4b-culture-usted",
  "culture",
  "Dlaczego profesorowie mówią do Oli usted w czasie obrony?",
  "Sytuacja oficjalna.",
  [
    "Bo obrona ma oficjalny charakter; potem wracają do tú.",
    "Bo są na nią źli.",
    "Bo nie znają jej wcześniej.",
  ],
);
// EXPRESAR
b.write(
  "es-c1-u4b-write-presentation",
  "express",
  "Napisz tekst krótkiej prezentacji wyników małego badania (ankieta, analiza cen, porównanie miast). Użyj se, cabe señalar, en cuanto a, resulta + przymiotnik + que + subjuntivo i a modo de conclusión.",
  "Sprawdź: zgoda w konstrukcjach z se, subjuntivo po resulta… que, en cuanto a (z a), formuły porządkujące, wyraźny wniosek.",
  "Buenos días. En este trabajo se analizan los hábitos de lectura de treinta compañeros de trabajo. En primer lugar, se presentan los resultados de una encuesta; en segundo lugar, se comparan con datos nacionales. A partir de las respuestas, se observa que casi todos leen en el móvil. Cabe señalar, sin embargo, que la muestra es pequeña. En cuanto a los géneros, la novela policiaca es la favorita. Resulta llamativo que nadie lea poesía. A modo de conclusión, conviene destacar que no se lee menos, sino de otra manera.",
  ["formuły akademickie", "se z poprawną zgodą", "struktura"],
  60,
  130,
  9,
);
b.write(
  "es-c1-u4b-write-answer",
  "express",
  "Członek komisji pyta: «¿No cree que su estudio es demasiado local para sacar conclusiones generales?». Napisz odpowiedź: doceń pytanie, przyznaj ograniczenie, wyjaśnij cel i zaproponuj dalsze badania.",
  "Sprawdź: es una buena pregunta, efectivamente…, no se trata de…, sino de…, cabe la posibilidad de que + subjuntivo, uprzejmy i pewny ton.",
  "Es una buena pregunta. Efectivamente, el estudio se limita a un solo barrio y no permite generalizar. Por eso no se trata de explicar lo que ocurre en toda la ciudad, sino de describir un caso con detalle. Cabe la posibilidad de que en otros barrios las causas sean distintas. En ese sentido, sería interesante comparar Ruzafa con otros barrios en un trabajo futuro.",
  ["struktura odpowiedzi", "ostrożność", "rejestr"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u4-defence.webp",
    prompt:
      "A thesis defence in a university seminar room in Valencia: a young blonde woman in a smart blazer stands presenting next to a projected slide with a simple bar chart (no readable text), three professors sit behind a long table listening, one older woman with grey hair and glasses smiling, a few relatives sitting in the audience, bright natural light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 4B", b.save(), "unit 4 total", renumber(4, C1));
