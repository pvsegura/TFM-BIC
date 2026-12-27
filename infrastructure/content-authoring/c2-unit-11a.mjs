// Spanish for Polish speakers — C2 unit 11A (¿Qué ha dicho tu tía?: oral mediation from Polish, viene a decir que,
// lo que quiere decir es que, tal cual, pregunta que si, dice que + subjunctive) exercises.
//   node infrastructure/content-authoring/c2-unit-11a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u11-table.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(11, "es-c2-unit-11-mediation", 0, C2);
// PERCIBIR
b.mc("es-c2-u11a-listen-role", "perceive", "Dialog: jaką rolę ma Ola?", "Między dwoma językami.", [
  "Przekazuje słowa cioci po hiszpańsku",
  "Gotuje obiad",
  "Uczy ciocię hiszpańskiego",
]);
b.mc(
  "es-c2-u11a-listen-doubt",
  "perceive",
  "Dialog: co wzbudza podejrzenie Amparo?",
  "Un rato largo.",
  ["Ciocia mówiła dużo dłużej niż Ola", "Ola się zaczerwieniła", "Ciocia nie tknęła zupy"],
);
b.mc(
  "es-c2-u11a-listen-no",
  "perceive",
  "Dialog: co naprawdę znaczyła odmowa cioci?",
  "La primera vez.",
  ["Że gospodyni ma nalegać", "Że zupa jej nie smakuje", "Że się śpieszy"],
);
b.mc(
  "es-c2-u11a-listen-literal",
  "perceive",
  "Dialog: co Ola przekazuje słowo w słowo?",
  "Un momento.",
  ["Informację o alergii", "Opinię o zupie", "Żart o słowniku"],
);
b.mc("es-c2-u11a-listen-dessert", "perceive", "Dialog: co będzie na deser?", "Fuera la tarta.", [
  "Pomarańcze",
  "Ciasto migdałowe",
  "Nic",
]);
b.tf(
  "es-c2-u11a-listen-real",
  "perceive",
  "Dialog: zdanie o słowniku to dokładny cytat z cioci.",
  "¿Ella o tú?",
  false,
);
// CONECTAR
b.match(
  "es-c2-u11a-match-words",
  "connect",
  "Połącz wyrażenie z definicją.",
  "Skrzynka mediatora.",
  [
    ["tal cual", "bez żadnej zmiany"],
    ["a grandes rasgos", "ogólnie, bez szczegółów"],
    ["suavizar", "odebrać ostrość"],
    ["malentendido", "skutek złego zrozumienia"],
  ],
);
b.mc(
  "es-c2-u11a-frutos",
  "connect",
  "Es alérgico a los frutos secos. Czego nie podasz?",
  "Fałszywy przyjaciel.",
  ["Orzechów", "Rodzynek", "Suszonych śliwek"],
);
b.mc("es-c2-u11a-huesos", "connect", "Estás en los huesos. Co radzi babcia?", "Waga.", [
  "Zjedz coś!",
  "Idź do ortopedy!",
  "Przestań kłamać!",
]);
b.mc(
  "es-c2-u11a-interprete",
  "connect",
  "Mi hermana hizo de intérprete en la boda. Co robiła?",
  "Ustnie.",
  ["Tłumaczyła rozmowy", "Śpiewała", "Przepisywała zaproszenia"],
);
// ESTRUCTURAR
b.mc("es-c2-u11a-subj", "structure", "«Siadaj!» → Mi abuela dice que te ___.", "Polecenie.", [
  "sientes",
  "sientas",
  "sentarás",
]);
b.mc("es-c2-u11a-ind", "structure", "«Marta siedzi obok» → Dice que Marta ___ al lado.", "Fakt.", [
  "se sienta",
  "se siente",
  "se sentara",
]);
b.mc(
  "es-c2-u11a-quesi",
  "structure",
  "«Boli?» → El médico pregunta ___ le duele.",
  "Potoczne podwójne wejście.",
  ["que si", "si que", "que cuando si"],
);
b.mc(
  "es-c2-u11a-viene",
  "structure",
  "Ha hablado diez minutos, pero ___ decir que está cansado.",
  "Streszczenie.",
  ["viene a", "va de", "llega en"],
);
b.mc("es-c2-u11a-loque", "structure", "___ quiere decir es que le da vergüenza.", "Intencja.", [
  "Lo que",
  "El que",
  "Que",
]);
b.mc(
  "es-c2-u11a-complaints",
  "structure",
  "Siempre se queja: ___ la comida, que si el precio.",
  "Wyliczanka.",
  ["que si", "si es", "que por"],
);
b.mc(
  "es-c2-u11a-move",
  "structure",
  "Szef Polaka: „Nie podpiszę tego bez prawnika”. Co robisz?",
  "Umowa i odmowa.",
  ["Przekazuję wiernie", "Łagodzę: dice que quizá", "Pomijam, bo to niezręczne"],
);
b.mc("es-c2-u11a-pierogi", "structure", "Jak przekazać „ruskie”?", "No hay una palabra exacta.", [
  "Son algo así como raviolis de patata y queso.",
  "Son rusos.",
  "Es una comida que no existe.",
]);
b.match(
  "es-c2-u11a-match-move",
  "structure",
  "Połącz polską wypowiedź z ruchem mediatora.",
  "Zamiar.",
  [
    ["Biorę leki na serce.", "wiernie"],
    ["O rany, ale tu gorąco i głośno, i ciasno…", "skrócić narzekanie"],
    ["Gość w dom, Bóg w dom!", "wyjaśnić przysłowie"],
    ["Sukienka dziwna, ale odważna.", "złagodzić"],
  ],
);
b.gap(
  "es-c2-u11a-gap-tools",
  "structure",
  "Uzupełnij: rasgos, cual, así.",
  "Trzy narzędzia.",
  "A grandes ___, está de acuerdo. Lo de la fecha te lo digo tal ___. Es algo ___ como un sí.",
  [["rasgos"], ["cual"], ["así"]],
);
b.gap(
  "es-c2-u11a-gap-commands",
  "structure",
  "Uzupełnij formami: esperar (usted), tener (él).",
  "Prośba i fakt.",
  "Dice que ___ usted un momento, que él ___ una llamada.",
  [["espere"], ["tiene"]],
);
b.tf(
  "es-c2-u11a-opinion",
  "structure",
  "Własną opinię mediator powinien wyraźnie oddzielić od cudzych słów.",
  "Esto lo digo yo.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u11a-to-order",
  "transform",
  "Przekaż po hiszpańsku, zaczynając od Dice que (do przyjaciela, tú): „Niech zadzwoni jutro”. (llamar, mañana)",
  "Subjuntivo.",
  ["Dice que llames mañana."],
);
b.ta(
  "es-c2-u11a-to-question",
  "transform",
  "Przekaż z Pregunta que si (usted, vivir, aquí): „Mieszka pani tutaj?”",
  "Bez znaku zapytania.",
  [
    "Pregunta que si vive aquí.",
    "Pregunta que si vive usted aquí.",
    "Pregunta que si usted vive aquí.",
  ],
);
b.ta(
  "es-c2-u11a-to-fact",
  "transform",
  "Przekaż wiernie z Dice que (tener, fiebre, desde ayer): „Mam gorączkę od wczoraj”.",
  "Trzecia osoba.",
  ["Dice que tiene fiebre desde ayer."],
);
b.ta(
  "es-c2-u11a-to-meaning",
  "transform",
  "Wyjaśnij z Lo que quiere decir es que (estar, enfadado): „Świetnie. Po prostu świetnie”, mówi on przez zęby.",
  "Zamiar, nie słowa.",
  ["Lo que quiere decir es que está enfadado."],
);
b.ta(
  "es-c2-u11a-to-viene",
  "transform",
  "Streść z Viene a decir que (no, poder, venir): „No wiesz, ja bym bardzo chciał, ale praca, dzieci, samochód…”",
  "Jedno zdanie.",
  ["Viene a decir que no puede venir."],
);
b.ta(
  "es-c2-u11a-fix-mood",
  "transform",
  "Popraw (przekazujesz prośbę): Dice que hablas más despacio, por favor.",
  "Tryb.",
  ["Dice que hables más despacio, por favor."],
);
// SONAR
b.mc("es-c2-u11a-sound-dice", "sound", "Jak wymawia się dice que w mediacji?", "Rama i obraz.", [
  "Szybko i nisko, a treść wyraźniej",
  "Najgłośniej w zdaniu",
  "Z długą pauzą po dice",
]);
b.mc(
  "es-c2-u11a-sound-look",
  "sound",
  "Na kogo patrzy mediator, mówiąc?",
  "Niech rozmawiają ze sobą.",
  ["Na osobę, do której mówi", "Na podłogę", "Na osobę, którą tłumaczy"],
);
b.tf(
  "es-c2-u11a-sound-quesi",
  "sound",
  "W wyliczance que si…, que si… melodia unosi się przy każdym członie.",
  "Schody.",
  true,
);
// CULTURA
b.mc("es-c2-u11a-culture-mistake", "culture", "Lektura: jaki błąd popełniła Ola?", "«Es viuda».", [
  "Za bardzo skróciła smutną opowieść",
  "Pomyliła nazwę zupy",
  "Przetłumaczyła obelgę",
]);
b.mc(
  "es-c2-u11a-culture-best",
  "culture",
  "Lektura: kiedy mediacja udaje się najlepiej?",
  "Geranios.",
  [
    "Gdy ludzie przestają potrzebować mediatora",
    "Gdy wszyscy milczą",
    "Gdy tłumacz mówi najwięcej",
  ],
);
b.tf(
  "es-c2-u11a-culture-doctor",
  "culture",
  "U lekarza najlepszym tłumaczem jest zawsze ktoś z rodziny.",
  "Bliscy łagodzą.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u11a-write-relay",
  "express",
  "Wujek mówi po polsku do hiszpańskiego gospodarza: „Pokój ładny, nie powiem, ale kran kapie całą noc, oka nie zmrużyłem. Niech pan to dziś naprawi, bo inaczej się wyprowadzam. A, i żona ma astmę, więc żadnych psów”. Przekaż to po hiszpańsku tak, by gospodarz naprawił kran i nikt się nie obraził.",
  "Sprawdź: astma i termin wiernie, ton złagodzony, wiadomo, kto mówi.",
  "Mi tío dice que la habitación le parece muy bonita. Hay un problema con el grifo: gotea y no ha podido dormir en toda la noche. Pide que se lo arreglen hoy mismo; si no es posible, tendrán que buscar otro sitio, y se lo digo tal cual porque habla en serio. Otra cosa importante: su mujer tiene asma, así que en la habitación no puede entrar ningún perro. Y esto ya lo digo yo: con el grifo arreglado, le aseguro que será el huésped más simpático de la casa.",
  ["wierność faktów", "ton", "głosy"],
  50,
  130,
  10,
);
b.write(
  "es-c2-u11a-write-custom",
  "express",
  "Twoja hiszpańska przyjaciółka idzie na polskie imieniny i nic nie rozumie: buty w przedpokoju, „nie trzeba było” na widok prezentu, trzecia dokładka. Wyjaśnij jej głosowo (zapisz), co te rzeczy znaczą. Użyj lo que quieren decir es que i algo así como.",
  "Sprawdź: zwyczaj, znaczenie, rada, trochę humoru.",
  "A ver, te hago de intérprete antes de que entres. Si ves zapatos en la entrada, quítate los tuyos: te darán unas zapatillas, algo así como un uniforme de invitado. Cuando entregues el regalo dirán que no hacía falta. No te lo lleves: lo que quieren decir es que gracias, y mucho. Con la comida, el primer no no cuenta, y el segundo, según la tía. Si de verdad no puedes más, deja algo en el plato, porque un plato vacío pide socorro. Y si alguien te dice que estás en tu casa, disfruta, pero no abras la nevera.",
  ["wyjaśnienie", "przykłady", "ton"],
  60,
  150,
  11,
);
planImages([
  {
    asset: "c2-u11-table.webp",
    prompt:
      "Family lunch at a small table in an old flat in Valencia with geraniums on the balcony: an energetic Spanish woman in her late sixties ladles more broth into the bowl of a sturdy Polish woman of about sixty who raises her hands in polite refusal, between them a young blonde woman turns her head from one to the other with an amused, tired look, an almond tart waits on the sideboard, warm midday light, affectionate comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 11A", b.save(), "unit 11 total", renumber(11, C2));
