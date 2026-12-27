// Spanish for Polish speakers — C2 unit 11B (A falta de una palabra mejor: translating untranslatable words, hartarse
// de, no… hasta, dar tiempo a, apañárselas, hacer una gestión) exercises.
//   node infrastructure/content-authoring/c2-unit-11b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u11-letter.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(11, "es-c2-unit-11-untranslatable", 400, C2);
// PERCIBIR
b.mc("es-c2-u11b-listen-what", "perceive", "Dialog: co robi Ola?", "Léemela.", [
  "Tłumaczy na hiszpański list cioci",
  "Pisze list do cioci",
  "Zamawia bilet do Polski",
]);
b.mc(
  "es-c2-u11b-listen-taper",
  "perceive",
  "Dialog: jak ciocia przewiozła puchero?",
  "Le cayó bien a otra.",
  ["Zjednała sobie obsługę lotniska", "Wypełniła formularz", "Nadała je pocztą"],
);
b.mc(
  "es-c2-u11b-listen-mano",
  "perceive",
  "Dialog: co Amparo nazywa „tener mano”?",
  "Znajomości.",
  ["Dojścia i umiejętność ich użycia", "Silne ręce", "Kradzież"],
);
b.mc(
  "es-c2-u11b-listen-feeling",
  "perceive",
  "Dialog: co ciocia czuła na lotnisku?",
  "Tres letras.",
  ["Mieszankę smutku, zazdrości i chęci powrotu", "Czystą złość", "Ulgę"],
);
b.mc(
  "es-c2-u11b-listen-nuria",
  "perceive",
  "Dialog: co radzi Nuria?",
  "Lo que nos acabas de decir.",
  [
    "Wpisać do listu ustne wyjaśnienie",
    "Zostawić polskie słowo z przypisem",
    "Opuścić ten fragment",
  ],
);
b.tf(
  "es-c2-u11b-listen-bye",
  "perceive",
  "Dialog: Amparo woli dosłowne „agárrate”.",
  "Es lo suyo.",
  true,
);
// CONECTAR
b.match("es-c2-u11b-match-words", "connect", "Połącz słowo z opisem.", "Bez paszportu.", [
  ["friolero", "temu zawsze zimno"],
  ["trasnochar", "nie spać do późna"],
  ["empalagar", "być zbyt słodkim"],
  ["consuegros", "rodzice obu małżonków wobec siebie"],
]);
b.mc(
  "es-c2-u11b-apanar",
  "connect",
  "No hay horno, pero ya me las apañaré. Co mówię?",
  "Bez pomocy.",
  ["Że sobie poradzę", "Że rezygnuję", "Że kupię piec"],
);
b.mc("es-c2-u11b-gestion", "connect", "Muszę coś załatwić w urzędzie. Co powiesz?", "Urzędowo.", [
  "Tengo que hacer una gestión.",
  "Tengo que apañármelas.",
  "Tengo que tramar algo.",
]);
b.mc("es-c2-u11b-cara", "connect", "¡Qué cara tienes! Co słyszysz?", "Nie o urodzie.", [
  "Zarzut bezczelności",
  "Komplement",
  "Pytanie o zdrowie",
]);
// ESTRUCTURAR
b.mc("es-c2-u11b-hasta", "structure", "Dopiero w poniedziałek przyjdę.", "Granica czasu.", [
  "No vendré hasta el lunes.",
  "Vendré solo el lunes.",
  "Vendré hasta el lunes.",
]);
b.mc("es-c2-u11b-hartar", "structure", "Nachodziłem się dzisiaj!", "Do przesytu.", [
  "¡Hoy me he hartado de andar!",
  "¡Hoy he acabado de andar!",
  "¡Hoy he vuelto a andar!",
]);
b.mc("es-c2-u11b-tiempo", "structure", "No me dio tiempo ___ despedirme.", "Przyimek.", [
  "a",
  "en",
  "por",
]);
b.mc(
  "es-c2-u11b-tiempo-person",
  "structure",
  "A los niños no ___ dio tiempo a terminar.",
  "Komu?",
  ["les", "los", "se"],
);
b.mc("es-c2-u11b-dodzwonic", "structure", "Wreszcie się do niego dodzwoniłam.", "Udało się.", [
  "Por fin conseguí hablar con él.",
  "Por fin dejé de llamarlo.",
  "Por fin me harté de llamarlo.",
]);
b.mc(
  "es-c2-u11b-kombinuje",
  "structure",
  "Rodzic patrzy na podejrzanie cichego syna: „Co ty znowu kombinujesz?”",
  "Kontekst!",
  ["¿Qué estás tramando ahora?", "¿Cómo te las apañas?", "¿Qué gestión haces?"],
);
b.mc(
  "es-c2-u11b-gloss",
  "structure",
  "Które zdanie najzgrabniej objaśnia słowo w liście?",
  "Bez gwiazdki.",
  [
    "El sábado es mi santo, que aquí se celebra más que el cumpleaños.",
    "El sábado es mi imieniny (N. del T.: fiesta onomástica).",
    "El sábado es mi imieniny.",
  ],
);
b.mc("es-c2-u11b-first", "structure", "Od jakiego pytania zaczyna tłumacz?", "Funkcja.", [
  "Co to słowo robi w tym miejscu?",
  "Ile ma liter?",
  "Jaka jest jego etymologia?",
]);
b.match("es-c2-u11b-match-exit", "structure", "Połącz przekład z wyjściem.", "Pięć wyjść.", [
  ["los pierogi", "zapożyczenie"],
  ["una sopa agria de harina de centeno", "opis"],
  ["„Na zdrowie!” po kichnięciu → «¡Jesús!»", "zwyczaj czytelnika"],
  ["„Załatwione” → «Ya puedes recogerlo»", "zmiana punktu widzenia"],
]);
b.gap(
  "es-c2-u11b-gap-tools",
  "structure",
  "Uzupełnij: falta, parecido.",
  "Zawahanie tłumacza.",
  "Es, a ___ de una palabra mejor, nostalgia. Lo más ___ sería «morriña».",
  [["falta"], ["parecido"]],
);
b.gap(
  "es-c2-u11b-gap-periphrases",
  "structure",
  "Uzupełnij: hasta, harté, tiempo.",
  "Zamiast przedrostków.",
  "Me ___ de llamar. No contestó ___ las diez y no me dio ___ a explicárselo.",
  [["harté"], ["hasta"], ["tiempo"]],
);
b.tf(
  "es-c2-u11b-one",
  "structure",
  "Skoro „załatwić” raz przetłumaczono jako resolver, w całym tekście trzeba używać resolver.",
  "Zależy od miejsca.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u11b-to-hasta",
  "transform",
  "Przetłumacz (enterarse, ayer): Dowiedziałem się dopiero wczoraj.",
  "Przeczenie i granica.",
  ["No me enteré hasta ayer."],
);
b.ta(
  "es-c2-u11b-to-hartarse",
  "transform",
  "Przetłumacz z hartarse, pretérito indefinido: Naczekałam się.",
  "De + bezokolicznik.",
  ["Me harté de esperar."],
);
b.ta(
  "es-c2-u11b-to-tiempo",
  "transform",
  "Przetłumacz z dar tiempo, pretérito indefinido: Nie zdążyliśmy zjeść.",
  "Nos.",
  ["No nos dio tiempo a comer."],
);
b.ta(
  "es-c2-u11b-to-conseguir",
  "transform",
  "Przetłumacz z conseguir i hablar con, presente: Nie mogę się dodzwonić do Marty.",
  "Bez przedrostka.",
  ["No consigo hablar con Marta."],
);
b.ta(
  "es-c2-u11b-to-friolero",
  "transform",
  "Powiedz jednym przymiotnikiem (ser, muy; mówi kobieta): Zawsze mi zimno.",
  "Pochodzi od frío.",
  ["Soy muy friolera."],
);
b.ta(
  "es-c2-u11b-fix-solo",
  "transform",
  "Popraw (chodzi o „dopiero w domu”): Solo en casa lo entendí.",
  "No… hasta, z llegar a casa.",
  ["No lo entendí hasta llegar a casa.", "No lo entendí hasta que llegué a casa."],
);
// SONAR
b.mc(
  "es-c2-u11b-sound-loan",
  "sound",
  "Jak wymówić pierogi w hiszpańskim zdaniu?",
  "Bez zatrzymania.",
  ["Płynnie, z hiszpańskim rytmem", "Z długą pauzą przed i po", "Szeptem"],
);
b.mc(
  "es-c2-u11b-sound-hasta",
  "sound",
  "Na co pada nacisk w No me enteré hasta ayer?",
  "Granica.",
  ["Na ayer", "Na me", "Na hasta"],
);
b.tf(
  "es-c2-u11b-sound-rhythm",
  "sound",
  "Krótkie zdanie oryginału warto oddać krótkim zdaniem.",
  "Muzyka też.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u11b-culture-santo",
  "culture",
  "List: dlaczego ciocia woli imieniny od urodzin?",
  "Nadie pregunta.",
  ["Bo nikt nie pyta o wiek", "Bo wypadają latem", "Bo dostaje dwa prezenty"],
);
b.mc(
  "es-c2-u11b-culture-modulation",
  "culture",
  "Czym jest modulacja w przekładzie?",
  "Vinay i Darbelnet.",
  ["Zmianą punktu widzenia", "Zmianą głosu lektora", "Skracaniem tekstu o połowę"],
);
b.tf(
  "es-c2-u11b-culture-note",
  "culture",
  "Przypis tłumacza to najlepsze pierwsze rozwiązanie w prywatnym liście.",
  "Wyjście ostatnie.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u11b-write-translate",
  "express",
  "Przełóż na hiszpański, bez przypisów i nie słowo w słowo: „Kochani! Naczekaliśmy się na pociąg, dopiero o północy byliśmy w domu. Bilety na koncert załatwione, tylko nie pytajcie jak. Trochę mi żal, że nie zdążyliśmy pogadać. Trzymajcie się!”",
  "Sprawdź: no… hasta, dar tiempo, załatwione po ludzku, ciepłe pożegnanie.",
  "Queridos: nos hartamos de esperar el tren y no llegamos a casa hasta medianoche. Las entradas para el concierto ya están en mi bolsillo, pero no me preguntéis cómo. Me he quedado con la espinita de que no nos diera tiempo a charlar con calma. Cuidaos mucho.",
  ["sens", "peryfrazy", "ton"],
  30,
  90,
  7,
);
b.write(
  "es-c2-u11b-write-word",
  "express",
  "Wybierz polskie słowo, którego brakuje ci po hiszpańsku, i napisz o nim krótki tekst dla hiszpańskiej gazetki: trzy sytuacje, trzy różne przekłady, jedno zdanie o tym, co przepada. Użyj a falta de una palabra mejor i lo más parecido.",
  "Sprawdź: konkretne sceny, brak definicji ze słownika, puenta.",
  "En polaco tenemos un verbo, «ogarnąć», que sirve para casi todo. Si mi madre entra en mi cuarto y dice que lo «ogarnie», significa que ordene. Si una amiga llora por un examen y le digo que se «ogarnie», le pido, a falta de una palabra mejor, que se recomponga. Y si mi jefe pregunta quién «ogarnia» las facturas, quiere saber quién se encarga y, sobre todo, quién las entiende. Lo más parecido en español sería «controlar», pero ahí se pierde el gesto: el verbo polaco abraza. Primero rodea las cosas con los brazos y luego ya se verá.",
  ["sytuacje", "wyjścia", "styl"],
  70,
  170,
  12,
);
planImages([
  {
    asset: "c2-u11-letter.webp",
    prompt:
      "Small old bakery in Valencia after closing time: a young blonde woman sits at a floury table with a handwritten letter and a pencil, frowning in thought with three fingers raised, an energetic woman in her late sixties leans in impatiently, a baker in a white apron rests her chin on her hands, crumpled paper drafts, a cup of coffee, a postcard with a harbour crane, warm lamp light, tender comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 11B", b.save(), "unit 11 total", renumber(11, C2));
