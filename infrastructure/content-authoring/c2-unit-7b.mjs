// Spanish for Polish speakers — C2 unit 7B (¿Quién necesita el último autobús?: rhetorical questions, figures of
// repetition, preterition, concession, convencer / persuadir de que) exercises.
//   node infrastructure/content-authoring/c2-unit-7b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u7-bus.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(7, "es-c2-unit-7-persuasion", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u7b-listen-argument",
  "perceive",
  "Dialog: jaki jest argument ratusza?",
  "Once de media.",
  ["Autobus wozi za mało osób.", "Autobus hałasuje.", "Kierowcy nie chcą jeździć nocą."],
);
b.mc(
  "es-c2-u7b-listen-faces",
  "perceive",
  "Dialog: co Ola robi z liczbą jedenaście?",
  "Once caras.",
  ["Zamienia ją w konkretnych ludzi", "Podważa jej prawdziwość", "Ukrywa ją przed radą"],
);
b.mc(
  "es-c2-u7b-listen-cleaner",
  "perceive",
  "Dialog: dlaczego przykład Amparo jest celny?",
  "El propio ayuntamiento.",
  ["Dotyczy samych radnych", "Jest najśmieszniejszy", "Mówi o jej rodzinie"],
);
b.mc(
  "es-c2-u7b-listen-cars",
  "perceive",
  "Dialog: na czym polega sztuczka z samochodami?",
  "¡Pero si ya has hablado!",
  [
    "Wspomina się o nich, twierdząc, że się nie wspomina.",
    "Prosi się burmistrza o podwiezienie.",
    "Przemilcza się temat całkowicie.",
  ],
);
b.mc("es-c2-u7b-listen-end", "perceive", "Dialog: jak zakończą wystąpienie?", "Hay sitio.", [
  "Zaproszeniem do autobusu",
  "Groźbą protestu",
  "Prośbą o taksówki",
]);
b.tf(
  "es-c2-u7b-listen-five",
  "perceive",
  "Dialog: Ola chce jak najwięcej pytań retorycznych.",
  "Un interrogatorio.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u7b-match-idioms",
  "connect",
  "Połącz wyrażenie z sensem.",
  "Słowa, które trafiają lub nie.",
  [
    ["dar en el clavo", "trafić w sedno"],
    ["caer en saco roto", "pójść na marne"],
    ["hacer mella", "zrobić wrażenie"],
    ["dar la razón", "zgodzić się z kimś"],
  ],
);
b.mc(
  "es-c2-u7b-pleno",
  "connect",
  "El tema se tratará en el pleno del jueves. Gdzie?",
  "Rada w komplecie.",
  ["Na posiedzeniu rady", "Na pełnym stadionie", "W zatłoczonym autobusie"],
);
b.mc(
  "es-c2-u7b-suprimir",
  "connect",
  "Han suprimido dos trenes. Co się stało z pociągami?",
  "Zła wiadomość.",
  ["Zlikwidowano je", "Przyspieszono je", "Opóźniono je"],
);
b.mc("es-c2-u7b-apelar", "connect", "El orador apeló ___ la memoria de todos.", "Stały przyimek.", [
  "a",
  "de",
  "por",
]);
// ESTRUCTURAR
b.mc(
  "es-c2-u7b-acaso",
  "structure",
  "¿Acaso soy tu criado? Jaką odpowiedź narzuca pytanie?",
  "Mówiący ją zna.",
  ["Nie, nie jesteś", "Tak, jesteś", "Nie wiadomo"],
);
b.mc(
  "es-c2-u7b-sirve",
  "structure",
  "¿De qué sirve que me ___ perdón si mañana harás lo mismo?",
  "Ocena faktu.",
  ["pidas", "pides", "pedirás"],
);
b.mc("es-c2-u7b-sirve-inf", "structure", "¿De qué sirve ___ si nadie escucha?", "Bez que.", [
  "hablar",
  "hable",
  "hablando",
]);
b.mc(
  "es-c2-u7b-seria",
  "structure",
  "¿Qué ___ de este barrio sin la panadería?",
  "Pustka w wyobraźni.",
  ["sería", "es", "habría"],
);
b.mc(
  "es-c2-u7b-convencer-ind",
  "structure",
  "Me convenció de que el autobús ___ necesario.",
  "Prawda, nie prośba.",
  ["era", "fuera", "sea"],
);
b.mc(
  "es-c2-u7b-convencer-subj",
  "structure",
  "Convencimos al concejal de que ___ con nosotros.",
  "Nakłonienie.",
  ["viniera", "venía", "vino"],
);
b.mc("es-c2-u7b-pret", "structure", "Które zdanie to preterición?", "Mówi, że nie mówi.", [
  "No mencionaré siquiera que llegaste borracho.",
  "No sé si llegaste borracho.",
  "Nadie dijo que llegaras borracho.",
]);
b.mc(
  "es-c2-u7b-inclusive",
  "structure",
  "Które pytanie najlepiej włącza słuchacza?",
  "Bez oskarżenia.",
  [
    "¿Quién de nosotros no ha tenido miedo de noche?",
    "¿Es que ustedes no tienen miedo?",
    "¿Por qué no piensan nunca en nadie?",
  ],
);
b.match("es-c2-u7b-match-figures", "structure", "Połącz przykład z figurą.", "Repetir con arte.", [
  ["Por ellos vine, por ellos hablo, por ellos sigo.", "anáfora"],
  ["Nació pobre, vivió pobre, murió pobre.", "epífora"],
  ["Prometen mucho, cumplen poco.", "antítesis"],
  ["Un gesto, una costumbre, una ley.", "gradación"],
]);
b.gap(
  "es-c2-u7b-gap-questions",
  "structure",
  "Uzupełnij: acaso, de qué, hasta cuándo.",
  "Pytania bez pytania.",
  "¿___ sirve protestar? ¿___ vamos a callar? ¿___ no somos vecinos?",
  [["De qué"], ["Hasta cuándo"], ["Acaso"]],
);
b.gap(
  "es-c2-u7b-gap-concede",
  "structure",
  "Uzupełnij: cierto, precisamente.",
  "Ustąp i zwróć.",
  "___, somos pocos. Pero ___ por eso cada uno cuenta.",
  [["Cierto"], ["precisamente"]],
);
b.tf(
  "es-c2-u7b-acaso-subj",
  "structure",
  "W zdaniu Acaso llueva mañana słowo acaso znaczy „być może”.",
  "Przed subjuntivo.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u7b-to-acaso",
  "transform",
  "Zamień na pytanie z Acaso: Los niños no se educan solos.",
  "Zaprzeczenie znika.",
  ["¿Acaso los niños se educan solos?", "¿Acaso se educan solos los niños?"],
);
b.ta(
  "es-c2-u7b-to-quien",
  "transform",
  "Zamień na pytanie z Quién no ha…: Todos hemos mentido alguna vez.",
  "Każdy, więc: kto nie?",
  ["¿Quién no ha mentido alguna vez?"],
);
b.ta(
  "es-c2-u7b-to-sirve",
  "transform",
  "Zamień na pytanie z De qué sirve + bezokolicznik: No sirve de nada llorar.",
  "Odpowiedź: na nic.",
  ["¿De qué sirve llorar?"],
);
b.ta(
  "es-c2-u7b-to-pret",
  "transform",
  "Zastosuj preterición, z No voy a recordar que: Usted llegó tarde.",
  "Fakt zostaje w indicativo.",
  ["No voy a recordar que usted llegó tarde."],
);
b.ta(
  "es-c2-u7b-to-anaphora",
  "transform",
  "Dopisz trzecie zdanie z anaforą (nie ma chleba): Sin ella no hay luz. Sin ella no hay agua.",
  "Ten sam początek.",
  ["Sin ella no hay pan."],
);
b.ta(
  "es-c2-u7b-fix-deque",
  "transform",
  "Popraw: Me convencieron que me quedara.",
  "Brakuje przyimka.",
  ["Me convencieron de que me quedara."],
);
// SONAR
b.mc("es-c2-u7b-sound-fall", "sound", "Jak zwykle kończy się pytanie retoryczne?", "Nie czeka.", [
  "Głos opada",
  "Głos gwałtownie rośnie",
  "Głos urywa się w połowie słowa",
]);
b.mc(
  "es-c2-u7b-sound-anaphora",
  "sound",
  "Gdzie kładziesz nacisk w anaforze?",
  "Początek już znamy.",
  ["Na nowym słowie", "Na powtarzanym początku", "Na każdym słowie po równo"],
);
b.tf(
  "es-c2-u7b-sound-loud",
  "sound",
  "Zaproszenie na końcu działa najlepiej wykrzyczane.",
  "Ciszej.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u7b-culture-encarna",
  "culture",
  "Wystąpienie: dlaczego Encarna jest wymieniona ostatnia?",
  "Esta sala.",
  ["Bo jej praca dotyczy tej sali i słuchaczy", "Bo ma najdłuższe imię", "Bo nie jeździ autobusem"],
);
b.mc(
  "es-c2-u7b-culture-company",
  "culture",
  "Wystąpienie: o co prosi końcówka?",
  "Que nos acompañen.",
  ["O wspólną jazdę nocnym autobusem", "O podpisanie petycji", "O dymisję radnych"],
);
b.tf(
  "es-c2-u7b-culture-honest",
  "culture",
  "Sama obecność figur retorycznych świadczy o manipulacji.",
  "Liczy się to, co pod nimi.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u7b-write-plea",
  "express",
  "Napisz dwuminutowe wystąpienie w obronie czegoś małego, co chcą zlikwidować: ławki, targu, kina, drzewa. Jedno ustępstwo, anafora, antyteza, najwyżej dwa pytania retoryczne i zaproszenie na końcu.",
  "Sprawdź: liczba zamieniona w twarz, pytania włączają słuchacza, brak oskarżeń.",
  "Vecinos: quieren quitar el banco de la calle Mayor. Es cierto, está viejo. Le falta una tabla y le sobran corazones grabados. // En ese banco descansa Pilar, que tiene ochenta y seis años y vive a doscientos metros del mercado. En ese banco esperan los que han olvidado las llaves. En ese banco me dijeron que sí. // ¿Cuánto cuesta arreglarlo? Una tabla. ¿Cuánto cuesta que Pilar deje de salir de casa? Eso no viene en el presupuesto. Quitarlo es cuestión de un minuto; sustituirlo, de una vida. // El sábado a las once llevo un martillo y café. Traigan ustedes los clavos.",
  ["argumentacja", "figury", "zakończenie"],
  70,
  180,
  13,
);
b.write(
  "es-c2-u7b-write-reply",
  "express",
  "Jesteś radnym, który popiera likwidację autobusu. Odpowiedz sąsiadom uczciwie i z klasą: przyznaj rację w dwóch punktach, użyj antytezy i zaproponuj coś konkretnego.",
  "Sprawdź: szacunek, ustępstwo, fakt do sprawdzenia, propozycja z datą.",
  "Señores vecinos: tienen razón en dos cosas. Encarna limpia esta sala, y yo no sabía su nombre. Y once personas no son una media. Ahora bien, con lo que cuesta esa línea pagamos también dos profesoras de refuerzo. No elijo entre lo útil y lo inútil; elijo entre lo útil y lo necesario. Les propongo una prueba: un minibús, desde el 1 de marzo, durante seis meses, con las mismas paradas. En septiembre contaremos juntos, no viajeros, sino turnos cubiertos. Y esta noche iré con ustedes. Guárdenme sitio.",
  ["ustępstwo", "logika", "ton"],
  55,
  150,
  10,
);
planImages([
  {
    asset: "c2-u7-bus.webp",
    prompt:
      "Night bus interior in Valencia at half past midnight: a nurse in a coat over her uniform, a young Cuban man with a bakery apron in his bag, a waiter, a cleaning lady with tired kind eyes and, squeezed among them in a suit, a slightly embarrassed city councillor holding the rail, an elderly lady offers him a sweet, warm interior light against dark street, gently comic realistic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 7B", b.save(), "unit 7 total", renumber(7, C2));
