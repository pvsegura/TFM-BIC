// Polish for Spanish speakers — C2 unit 12A (Final project: an audio documentary; reporting verbs such as ucinać,
// zastrzegać, wtrącać, w miarę jak / w miarę + genitive, dialogue dashes, editing voices) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-12a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u12-recording-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(12, "pl-es-c2-unit-12-project", 0, PL);
// PERCIBIR
b.mc("pl-es-c2-u12a-listen-what", "perceive", "Diálogo: ¿qué prepara Lucía?", "Głosy z klatki.", [
  "Un documental sonoro sobre su edificio",
  "Una guía de Varsovia",
  "Una obra de teatro",
]);
b.mc(
  "pl-es-c2-u12a-listen-problem",
  "perceive",
  "Diálogo: ¿cuál es el problema?",
  "Dwanaście minut.",
  ["Tiene demasiadas grabaciones", "Nadie quiso hablar", "Ha perdido la grabadora"],
);
b.mc("pl-es-c2-u12a-listen-zbyszek", "perceive", "Diálogo: ¿qué exige pan Zbyszek?", "Bohater.", [
  "Salir más tiempo",
  "Que borren su voz",
  "Cobrar",
]);
b.mc(
  "pl-es-c2-u12a-listen-silence",
  "perceive",
  "Diálogo: ¿por qué defiende Asia el silencio?",
  "Siedem sekund.",
  ["Porque dice más que las palabras", "Porque la grabación es mala", "Porque ahorra tiempo"],
);
b.mc(
  "pl-es-c2-u12a-listen-voice",
  "perceive",
  "Diálogo: ¿qué le preocupa a Lucía de su propia voz?",
  "Akcent.",
  ["Que se note que es extranjera", "Que suene muy grave", "Que nadie la entienda"],
);
b.tf(
  "pl-es-c2-u12a-listen-permission",
  "perceive",
  "Diálogo: Lucía publicará la historia de Zofia sin preguntarle.",
  "Najpierw zapytam.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u12a-match-words",
  "connect",
  "Une cada palabra con su definición.",
  "Stół montażowy.",
  [
    ["montaż", "unir y ordenar grabaciones"],
    ["scenariusz", "plan escrito del episodio"],
    ["nagranie", "lo que recoge el micrófono"],
    ["zgoda", "permiso"],
  ],
);
b.mc("pl-es-c2-u12a-ucina", "connect", "— I koniec — ucina babcia. ¿Qué hace?", "Tijera.", [
  "Zanja la conversación",
  "Empieza un cuento",
  "Pide ayuda",
]);
b.mc(
  "pl-es-c2-u12a-zastrzega",
  "connect",
  "— Ale nie zawsze — zastrzega Asia. ¿Qué hace?",
  "Matiz.",
  ["Pone una reserva", "Grita", "Se despide"],
);
b.mc("pl-es-c2-u12a-wtraca", "connect", "¿Quién wtrąca algo?", "Meter en medio.", [
  "Quien lo dice en medio de lo que cuenta otro",
  "Quien habla el primero",
  "Quien se calla",
]);
// ESTRUCTURAR
b.mc("pl-es-c2-u12a-miare-jak", "structure", "___ mówiła, ściszała głos.", "Con verbo.", [
  "W miarę jak",
  "W miarę",
  "Na miarę",
]);
b.mc("pl-es-c2-u12a-miare-gen", "structure", "Pomogę w miarę ___.", "Con sustantivo en genitivo.", [
  "możliwości",
  "możliwościach",
  "możliwościami",
]);
b.mc("pl-es-c2-u12a-order", "structure", "— Tu się urodziłam — ___.", "Orden tras la cita.", [
  "wspomina Zofia",
  "Zofia, że wspomina",
  "Zofię wspomina",
]);
b.mc(
  "pl-es-c2-u12a-verb",
  "structure",
  "— Prawdę mówiąc, bałem się — ___ cicho Zbyszek.",
  "Confesión.",
  ["przyznaje", "rozkazuje", "żartuje"],
);
b.mc(
  "pl-es-c2-u12a-participle",
  "structure",
  "— Nikogo już nie ma — mówi, ___ drzwi.",
  "Gesto simultáneo.",
  ["zamykając", "zamknięty", "zamykany"],
);
b.mc(
  "pl-es-c2-u12a-dash",
  "structure",
  "¿Cómo se marca el diálogo en un texto polaco impreso?",
  "No con comillas angulares.",
  ["Con una raya al comienzo de la línea", "Con dos puntos y mayúsculas", "Con paréntesis"],
);
b.mc("pl-es-c2-u12a-cut", "structure", "¿Qué corte es deshonesto?", "El sentido de quien habla.", [
  "Quitar „nie” de „nie zgadzam się”",
  "Quitar una tos",
  "Acortar una pausa un segundo",
]);
b.mc("pl-es-c2-u12a-open", "structure", "¿Qué comienzo engancha más?", "Sonido, no introducción.", [
  "Skrzypią schody. „Trzeci stopień od góry, proszę uważać”.",
  "Dzień dobry, w tym odcinku opowiem o domu.",
  "Historia kamienicy jest długa i złożona.",
]);
b.match(
  "pl-es-c2-u12a-match-verb",
  "structure",
  "Une la cita con el verbo que la presenta.",
  "¿Cómo se dijo?",
  [
    ["— Nie i już.", "ucina"],
    ["— No dobrze, to ja zbiłem szybę.", "przyznaje się"],
    ["— I z dwójką dzieci!", "dodaje"],
    ["— Dobry był. Czasami.", "zastrzega"],
  ],
);
b.gap(
  "pl-es-c2-u12a-gap-miare",
  "structure",
  "Completa: jak, upływu.",
  "Verbo o genitivo.",
  "W miarę ___ szliśmy w górę, robiło się ciszej. W miarę ___ czasu wszyscy się poznali.",
  [["jak"], ["upływu"]],
);
b.gap(
  "pl-es-c2-u12a-gap-edit",
  "structure",
  "Completa: zgodę, nagrania, scenariusza.",
  "Mesa de montaje.",
  "Najpierw poproś o ___. Potem przesłuchaj ___ i trzymaj się ___.",
  [["zgodę"], ["nagrania"], ["scenariusza"]],
);
b.tf(
  "pl-es-c2-u12a-mowi",
  "structure",
  "Mówi es pobre: hay que sustituirlo siempre por un verbo más vistoso.",
  "Palabra invisible.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u12a-to-miare",
  "transform",
  "Une con W miarę jak: Słucham. Rozumiem coraz więcej.",
  "Dos procesos y una coma.",
  ["W miarę jak słucham, rozumiem coraz więcej."],
);
b.ta(
  "pl-es-c2-u12a-to-dash",
  "transform",
  "Escribe con rayas y orden invertido: Zofia wspomina: „Było zimno”.",
  "Raya, cita, raya, verbo.",
  [
    "— Było zimno — wspomina Zofia.",
    "– Było zimno – wspomina Zofia.",
    "- Było zimno - wspomina Zofia.",
  ],
);
b.ta(
  "pl-es-c2-u12a-to-participle",
  "transform",
  "Une con el participio en -ąc: Mówi to i się uśmiecha.",
  "Mantén to y się.",
  ["Mówi to, uśmiechając się."],
);
b.ta(
  "pl-es-c2-u12a-to-clean",
  "transform",
  "Limpia la transcripción sin perder la voz: „No, yyy, ja to się, yyy, tu urodziłam”. (empieza por Ja)",
  "Sin titubeos.",
  ["Ja się tu urodziłam.", "Ja to się tu urodziłam."],
);
b.ta(
  "pl-es-c2-u12a-to-indirect",
  "transform",
  "Resume con Przyznaje, że (habla Zbyszek): „Tak, bałem się”.",
  "Tercera persona.",
  ["Przyznaje, że się bał."],
);
b.ta(
  "pl-es-c2-u12a-fix-miare",
  "transform",
  "Corrige: W miarę jak możliwości odpowiemy dzisiaj.",
  "Sobra una palabra.",
  ["W miarę możliwości odpowiemy dzisiaj."],
);
// SONAR
b.mc(
  "pl-es-c2-u12a-sound-narrator",
  "sound",
  "¿Cómo se lee la narración de un documental?",
  "Sin competir.",
  ["Con calma, como a una sola persona", "A gritos, como en un mitin", "Lo más deprisa posible"],
);
b.mc(
  "pl-es-c2-u12a-sound-room",
  "sound",
  "¿Para qué se graba un minuto de escalera vacía?",
  "Fondo.",
  ["Para unir cortes sin que se noten huecos", "Para probar la pila", "Para alargar el episodio"],
);
b.tf(
  "pl-es-c2-u12a-sound-accent",
  "sound",
  "Un acento extranjero claro y tranquilo puede narrar un documental polaco.",
  "Głos, nie wada.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u12a-culture-secret",
  "culture",
  "Lectura: ¿qué contó Zofia con la grabadora apagada?",
  "Kawa.",
  ["Por qué guarda la taza de Staszek", "Quién rompió el ascensor", "Cuánto paga de alquiler"],
);
b.mc(
  "pl-es-c2-u12a-culture-off",
  "culture",
  "Lectura: ¿qué hace Lucía con lo que oyó sin grabar?",
  "Zapytałam.",
  ["Pide permiso y respeta la respuesta", "Lo publica igualmente", "Lo cuenta en la escalera"],
);
b.tf(
  "pl-es-c2-u12a-culture-last",
  "culture",
  "Lectura: el episodio termina con un resumen de la narradora.",
  "Schody.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u12a-write-script",
  "express",
  "Escribe en polaco el guion de los dos primeros minutos de tu documental: un sonido, dos voces de mundos distintos (edad, región o registro), tres frases breves de narración y una pregunta que retenga. Marca DŹWIĘK, GŁOS, NARRATORKA.",
  "Comprueba: escena y no introducción, voces distintas, w miarę jak o w miarę + genitivo.",
  "DŹWIĘK: skrzypienie schodów, dyszenie. // GŁOS (pan Zbyszek): Trzeci stopień od góry, proszę uważać. On skrzypi od wojny, ale nas przeżyje. // NARRATORKA: Pan Zbyszek mieszka tu siedemdziesiąt osiem lat. Czyli całe życie i jeszcze trochę. // GŁOS (Kuba): Ja to jestem nowy, no nie, bo dopiero osiem. Siema, pani Zosiu! // DŹWIĘK: trzaśnięcie drzwi, radio, ktoś smaży cebulę. // NARRATORKA: W miarę jak wchodzę wyżej, pachnie coraz bardziej niedzielą. Na każdym piętrze ktoś mówi mi „proszę wejść”. // GŁOS (Zofia): Tylko niech pani nie nagrywa bałaganu. // NARRATORKA: Bałaganu nie ma. Są dwa nakrycia. A mieszka tu jedna osoba.",
  ["sonido y escena", "voces distintas", "narración"],
  70,
  190,
  16,
);
b.write(
  "pl-es-c2-u12a-write-note",
  "express",
  "Valora tu proyecto en una carta en polaco a tu profesora: qué cortaste y por qué dolió, qué dilema tuviste con una voz ajena, qué tres lecciones de C2 te sirvieron y qué no te sale todavía.",
  "Comprueba: datos concretos en lugar de «he aprendido mucho», un «todavía no» sincero.",
  "Szanowna Pani Profesor, wyrzuciłam trzy godziny i czterdzieści osiem minut głosów. Najbardziej żal mi historii o karpiu w windzie: świetna, tylko że nie na temat. Długo myślałam też o panu Zbyszku. Bez jego „proszę ja kogo” brzmiał jak spiker i przestawał być sobą, więc wszystko wróciło na miejsce. Pomogła mi lekcja o rejestrach, lekcja o Śląsku, żeby nikogo nie poprawiać, i mediacja, żeby wiedzieć, kiedy nie wolno wygładzać. Co mi jeszcze nie wychodzi? Końcówki, kiedy się wzruszam. Wtedy wszystkie przypadki robią się mianownikiem. Ale podobno to się zdarza również Polakom. Serdecznie pozdrawiam, Lucía",
  ["concreción", "reflexión", "estilo"],
  65,
  170,
  13,
);
planImages([
  {
    asset: "c2-u12-recording-pl.webp",
    prompt:
      "Stairwell of an old Warsaw tenement house in soft winter light: a young dark-haired woman with headphones sits on the wooden steps holding a small audio recorder, an elderly man with a moustache tells a story with grand gestures pointing at a creaking step, an elegant woman of about eighty listens from her half-open door with a cup in her hand, a young man climbs past with shopping bags, wrought-iron banister, intimate documentary mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 12A", b.save(), "unit 12 total", renumber(12, PL));
