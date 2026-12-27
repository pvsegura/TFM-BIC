// Spanish for Polish speakers — C2 unit 10A (Elogio de la cola: the personal column, uno se…, mira que…, cuál no
// sería mi sorpresa, dicho sea de paso, para colmo, a este paso) exercises.
//   node infrastructure/content-authoring/c2-unit-10a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u10-queue.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(10, "es-c2-unit-10-column", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u10a-listen-nobody",
  "perceive",
  "Dialog: co znaczy „aquí no hay nadie”?",
  "¿Quién está hablando?",
  ["W tekście nie słychać autorki.", "Gazetki nikt nie czyta.", "W piekarni jest pusto."],
);
b.mc(
  "es-c2-u10a-listen-goal",
  "perceive",
  "Dialog: czemu Ola pisała tak sztywno?",
  "Quería sonar…",
  ["Chciała brzmieć obiektywnie", "Skopiowała cudzy tekst", "Nie lubi kolejek"],
);
b.mc(
  "es-c2-u10a-listen-out",
  "perceive",
  "Dialog: z czym Ola wyszła pierwszego dnia z piekarni?",
  "Nie tylko pan.",
  ["Z chlebem, przepisami i adresem dentysty", "Z numerkiem i ulotką", "Z ofertą pracy"],
);
b.mc(
  "es-c2-u10a-listen-scaffold",
  "perceive",
  "Dialog: czym jest „andamio” w słowach profesor?",
  "Obraz z budowy.",
  [
    "Suchą konstrukcją, która została po wykreśleniu życia",
    "Remontem redakcji",
    "Najlepszym akapitem",
  ],
);
b.mc("es-c2-u10a-listen-end", "perceive", "Dialog: jak radzi zakończyć?", "Volviendo a él.", [
  "Wrócić do początku, ale odmienionego",
  "Wypisać wnioski",
  "Podziękować czytelnikom",
]);
b.tf(
  "es-c2-u10a-listen-pay",
  "perceive",
  "Dialog: Ola dostaje za felieton wynagrodzenie.",
  "Ni un café.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u10a-match-words",
  "connect",
  "Połącz słowo z definicją.",
  "Warsztat felietonisty.",
  [
    ["arranque", "pierwsze zdania"],
    ["remate", "ostatnie uderzenie"],
    ["guiño", "porozumiewawczy żart"],
    ["lugar común", "zużyty frazes"],
  ],
);
b.mc("es-c2-u10a-colmo", "connect", "Perdí el tren y, para colmo, ___.", "Będzie gorzej.", [
  "me robaron el paraguas",
  "llegó el siguiente enseguida",
  "encontré veinte euros",
]);
b.mc(
  "es-c2-u10a-saber",
  "connect",
  "¿Quién dejó aquí este zapato? — Vaya usted a saber. Co to znaczy?",
  "Ramiona w górę.",
  ["Nie mam pojęcia.", "Proszę iść i zapytać.", "Wiem, ale nie powiem."],
);
b.mc(
  "es-c2-u10a-paso",
  "connect",
  "A este paso, me jubilaré en la sala de espera. Co robi autor?",
  "Trend i absurd.",
  ["Przesadza, żeby wyśmiać powolność", "Podaje datę emerytury", "Chwali przychodnię"],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u10a-uno",
  "structure",
  "Con los años, ___ de las cosas importantes.",
  "Czasownik zwrotny.",
  ["uno se da cuenta", "se uno da cuenta", "se se da cuenta"],
);
b.mc(
  "es-c2-u10a-uno-person",
  "structure",
  "Uno ___ que lo sabe todo hasta que tiene hijos.",
  "Która osoba?",
  ["cree", "creo", "creemos"],
);
b.mc(
  "es-c2-u10a-una",
  "structure",
  "Amparo: «Una ya no tiene edad para eso». O kim mówi?",
  "Zasłona z zaimka.",
  ["Przede wszystkim o sobie", "O nieznajomej", "O swojej córce"],
);
b.mc(
  "es-c2-u10a-mira",
  "structure",
  "Mira que te lo ___, y no me hiciste caso.",
  "Fakt, nie życzenie.",
  ["dije", "dijera", "diga"],
);
b.mc(
  "es-c2-u10a-mira-reproach",
  "structure",
  "¡Mira que eres despistado! Co to jest?",
  "Samo, bez pero.",
  ["Czuły lub zirytowany wyrzut", "Prośba o spojrzenie", "Pytanie o charakter"],
);
b.mc(
  "es-c2-u10a-cual",
  "structure",
  "___ mi sorpresa cuando abrió la puerta mi jefe.",
  "Stały szyk.",
  ["Cuál no sería", "Cuál sería no", "Qué no sería"],
);
b.mc(
  "es-c2-u10a-cual-no",
  "structure",
  "Cuál no sería mi alegría cuando llamaste. Czy byłem zadowolony?",
  "Pozorne przeczenie.",
  ["Tak, i to bardzo", "Nie, wcale", "Nie wiadomo"],
);
b.mc("es-c2-u10a-opening", "structure", "Które zdanie najlepiej otwiera felieton?", "Scena.", [
  "Ayer discutí con una puerta automática. Ganó ella.",
  "La automatización es un proceso complejo.",
  "En este texto hablaré de las puertas.",
]);
b.match("es-c2-u10a-match-step", "structure", "Połącz zdanie z krokiem felietonu.", "Szkielet.", [
  ["El ascensor se paró entre el tercero y el cuarto.", "scena"],
  ["En realidad, no sabemos estar callados con nadie.", "idea"],
  ["Yo, lo confieso, también finjo mirar el móvil.", "autokrytyka"],
  ["Cuando arrancó, a los dos nos dio pena.", "remate"],
]);
b.gap(
  "es-c2-u10a-gap-asides",
  "structure",
  "Uzupełnij: colmo, paso, saber.",
  "Trzy wtrącenia.",
  "El jefe, dicho sea de ___, llegó tarde y, para ___, enfadado, vaya usted a ___ por qué.",
  [["paso"], ["colmo"], ["saber"]],
);
b.gap(
  "es-c2-u10a-gap-decir",
  "structure",
  "Uzupełnij: decir, este.",
  "Oczywistość i trend.",
  "Ni que ___ tiene que nadie dimitió. A ___ paso, dimitirá el edificio.",
  [["decir"], ["este"]],
);
b.tf(
  "es-c2-u10a-conclusion",
  "structure",
  "Dobry felieton kończy się akapitem „en conclusión…” z listą wad i zalet.",
  "Wniosek należy do czytelnika.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u10a-to-uno",
  "transform",
  "Ukryj „ja” za uno: Me acostumbro a todo.",
  "Trzecia osoba.",
  ["Uno se acostumbra a todo."],
);
b.ta(
  "es-c2-u10a-to-mira",
  "transform",
  "Zacznij od Mira que…, pero…: He viajado mucho; nunca había visto nada igual.",
  "Reszta bez zmian.",
  ["Mira que he viajado mucho, pero nunca había visto nada igual."],
);
b.ta(
  "es-c2-u10a-to-cual",
  "transform",
  "Zacznij od Cuál no sería: Me sorprendí mucho cuando vi la factura.",
  "Rzeczownik sorpresa.",
  ["Cuál no sería mi sorpresa cuando vi la factura."],
);
b.ta(
  "es-c2-u10a-to-paso",
  "transform",
  "Wstaw dicho sea de paso po podmiocie: El hotel era carísimo.",
  "Dwa przecinki.",
  ["El hotel, dicho sea de paso, era carísimo."],
);
b.ta(
  "es-c2-u10a-to-nique",
  "transform",
  "Zacznij od Ni que decir tiene que: Nadie pidió perdón.",
  "Indicativo zostaje.",
  ["Ni que decir tiene que nadie pidió perdón."],
);
b.ta(
  "es-c2-u10a-fix-sese",
  "transform",
  "Popraw, dodając uno: En verano se se levanta más tarde.",
  "Jedno słowo za dużo.",
  ["En verano uno se levanta más tarde."],
);
// SONAR
b.mc("es-c2-u10a-sound-aside", "sound", "Jak czytać wtrącenie?", "Nawias w głosie.", [
  "Niżej i szybciej niż resztę",
  "Głośniej niż resztę",
  "Sylaba po sylabie",
]);
b.mc(
  "es-c2-u10a-sound-mira",
  "sound",
  "Co robi melodia w Mira que he visto colas, pero…?",
  "Zapowiedź.",
  ["Unosi się i zawisa przed pero", "Opada na colas i się kończy", "Jest płaska"],
);
b.tf(
  "es-c2-u10a-sound-no",
  "sound",
  "W Cuál no sería najmocniej wymawia się no.",
  "Tylko wzmacnia.",
  false,
);
// CULTURA
b.mc("es-c2-u10a-culture-larra", "culture", "Co słyszy cudzoziemiec u Larry?", "Tytuł.", [
  "Żeby przyszedł jutro",
  "Żeby wziął numerek",
  "Żeby wrócił do domu",
]);
b.mc(
  "es-c2-u10a-culture-self",
  "culture",
  "Dlaczego Larra na końcu kpi z siebie?",
  "Bez kazania.",
  ["Żeby nie stawiać się ponad innymi", "Bo zabrakło mu miejsca", "Bo kazała mu redakcja"],
);
b.tf(
  "es-c2-u10a-culture-sit",
  "culture",
  "Po pytaniu ¿quién es el último? można usiąść, nie tracąc kolejki.",
  "Rząd w pamięci.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u10a-write-column",
  "express",
  "Napisz felieton o drobiazgu z codzienności: scena, idea, autokrytyka, powrót do sceny. Użyj uno se… lub una se…, mira que… i jednego wtrącenia (dicho sea de paso, para colmo, a este paso).",
  "Sprawdź: brak tezy na początku, brak wniosków na końcu, słychać ciebie.",
  "El ascensor se paró entre el tercero y el cuarto. Éramos dos: el vecino del quinto, con quien llevo seis años intercambiando buenos días, y yo, que dicho sea de paso ni siquiera sé cómo se llama. // Mira que tuvimos temas: el calor, la avería, el técnico que, para colmo, estaba de vacaciones. A los diez minutos se acabó el tiempo atmosférico y hubo que empezar con el otro. Resulta que toca el clarinete. Resulta que yo lo oigo todas las noches y creía que era una tubería. // Uno se queja de que ya nadie habla y luego mira el móvil entre planta y planta. Yo la primera: hasta finjo mensajes. // Cuando el ascensor arrancó, a los dos se nos escapó un «vaya» que no sonó a alivio. Ayer volvimos a coincidir. Buenos días, Rafael. Subimos por la escalera.",
  ["voz", "estructura", "remate"],
  90,
  230,
  16,
);
b.write(
  "es-c2-u10a-write-opening",
  "express",
  "Weź sztywne zdanie „El uso del teléfono móvil en los transportes públicos genera molestias” i napisz zamiast niego początek felietonu: scena, konkretna osoba, twoja obecność, jedno mrugnięcie.",
  "Sprawdź: żadnych rzeczowników abstrakcyjnych w pierwszym zdaniu.",
  "En el autobús 32 ya sabemos todos que a Toñi la van a operar de la rodilla el jueves. Lo sabe el conductor, lo sé yo y lo sabe un señor de Murcia que solo iba dos paradas. Toñi habla por teléfono con el altavoz puesto, así que también conocemos la opinión de su hermana, que, dicho sea de paso, prefiere otro médico. Yo también.",
  ["scena", "głos", "humor"],
  45,
  120,
  8,
);
planImages([
  {
    asset: "c2-u10-queue.webp",
    prompt:
      "Lively queue inside a small traditional bakery in Valencia on a sunny morning: a young blonde woman raises her hand with a friendly smile to answer a shy young man with a backpack who has just come in, an energetic woman in her late sixties whispers advice to a neighbour, a baker in a white apron hides a catalogue under the counter with a guilty look, baskets of bread, warm light, slightly comic, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 10A", b.save(), "unit 10 total", renumber(10, C2));
