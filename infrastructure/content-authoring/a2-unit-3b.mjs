// Spanish for Polish speakers — A2 unit 3B (¿Qué tal el viaje?) exercises.
//   node infrastructure/content-authoring/a2-unit-3b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(3, "es-a2-unit-3-trip", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u3b-listen-where",
  "perceive",
  "Dialog: gdzie Ola i Marta spędziły długi weekend?",
  "He estado con Marta en el País Vasco: en Bilbao y en San Sebastián.",
  ["W Bilbao i w San Sebastián.", "W Sewilli i w Granadzie.", "W Madrycie i w Toledo."],
);
b.mc(
  "es-a2-u3b-listen-transport",
  "perceive",
  "Dialog: jak dostały się do Bilbao?",
  "El sábado fuimos en avión a Bilbao.",
  ["Samolotem.", "Pociągiem.", "Samochodem."],
);
b.tf(
  "es-a2-u3b-listen-museum",
  "perceive",
  "Dialog: Oli bardzo podobała się sztuka w środku muzeum.",
  "Bueno… el arte moderno no es para mí.",
  false,
);
b.mc(
  "es-a2-u3b-listen-second-day",
  "perceive",
  "Dialog: co robiły następnego dnia w San Sebastián?",
  "Paseamos por la playa de La Concha y por la noche salimos de pintxos.",
  ["Spacerowały po plaży, a wieczorem poszły na pintxos.", "Zwiedzały muzeum.", "Pływały w morzu."],
);
b.mc(
  "es-a2-u3b-listen-best",
  "perceive",
  "Dialog: co było najlepsze?",
  "Lo mejor fue la tortilla de bacalao.",
  ["Tortilla z dorszem.", "Muzeum Guggenheima.", "Plaża La Concha."],
);
b.mc(
  "es-a2-u3b-listen-worst",
  "perceive",
  "Dialog: co było najgorsze?",
  "La lluvia. Llovió los tres días.",
  ["Deszcz przez trzy dni.", "Hotel.", "Długa podróż autobusem."],
);
b.tf(
  "es-a2-u3b-listen-phone",
  "perceive",
  "Dialog: Marta w końcu odzyskała telefon.",
  "Al final llamamos a la compañía de autobuses y recuperamos el móvil.",
  true,
);
// CONECTAR
b.match(
  "es-a2-u3b-match-travel",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Hacer la maleta = spakować się; recuerdos = pamiątki.",
  [
    ["hacer la maleta", "spakować się"],
    ["comprar recuerdos", "kupić pamiątki"],
    ["el casco viejo", "stare miasto"],
    ["salir de tapas", "pójść na tapas"],
    ["hacer fotos", "robić zdjęcia"],
  ],
);
b.match(
  "es-a2-u3b-match-connectors",
  "connect",
  "Połącz łączniki z tłumaczeniem.",
  "Łączniki porządkują opowieść o podróży.",
  [
    ["el primer día", "pierwszego dnia"],
    ["al día siguiente", "następnego dnia"],
    ["el último día", "ostatniego dnia"],
    ["al final", "w końcu"],
  ],
);
b.mc(
  "es-a2-u3b-mc-pintxo",
  "connect",
  "Czym jest pintxo?",
  "Małą przekąską na kromce chleba, często nabitą na wykałaczkę (od pinchar — nakłuwać).",
  ["Małą przekąską na chlebie.", "Baskijskim deserem.", "Rodzajem wina."],
);
b.mc(
  "es-a2-u3b-mc-recuerdo",
  "connect",
  "Co może znaczyć recuerdo?",
  "I „wspomnienie”, i „pamiątkę” — od recordar.",
  ["Wspomnienie albo pamiątkę.", "Tylko zdjęcie.", "Bilet powrotny."],
);
b.ta(
  "es-a2-u3b-ta-word-pack",
  "connect",
  "Napisz po hiszpańsku: spakować walizkę.",
  "Hacer la maleta.",
  ["hacer la maleta"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u3b-gap-story",
  "structure",
  "Uzupełnij opowieść w indefinido.",
  "Konkretne dni podróży → indefinido: fuimos, visitamos, paseamos.",
  "El sábado ___ (nosotras, ir) a Bilbao. El primer día ___ (visitar) el museo y al día siguiente ___ (pasear) por la playa.",
  [["fuimos"], ["visitamos"], ["paseamos"]],
);
b.gap(
  "es-a2-u3b-gap-despues",
  "structure",
  "Uzupełnij después de / antes de + bezokolicznik.",
  "Po después de i antes de — bezokolicznik.",
  "Después de ___ (comer), paseamos. Antes de ___ (volver), compramos recuerdos.",
  [["comer"], ["volver"]],
);
b.mc(
  "es-a2-u3b-mc-despues",
  "structure",
  "Które zdanie jest poprawne?",
  "Después de + bezokolicznik: después de cenar.",
  [
    "Después de cenar, salimos de pintxos.",
    "Después de cenamos, salimos de pintxos.",
    "Después que cenar, salimos de pintxos.",
  ],
);
b.gap(
  "es-a2-u3b-gap-gustar",
  "structure",
  "Uzupełnij gustó / gustaron albo encantó / encantaron.",
  "Jedna rzecz → -ó; wiele rzeczy → -aron.",
  "Me ___ (encantar) los pintxos. No me ___ (gustar) la lluvia. Me ___ (gustar) mucho las playas.",
  [["encantaron"], ["gustó"], ["gustaron"]],
);
b.mc(
  "es-a2-u3b-mc-primer",
  "structure",
  "Które wyrażenie jest poprawne?",
  "Primero → primer przed rzeczownikiem męskim.",
  ["el primer día", "el primero día", "en el primero día"],
);
b.mc(
  "es-a2-u3b-mc-siguiente",
  "structure",
  "„Następnego dnia pojechałyśmy do San Sebastián.” Co wybierasz?",
  "Następnego dnia = al día siguiente.",
  [
    "Al día siguiente fuimos a San Sebastián.",
    "El día siguiente fuimos a San Sebastián.",
    "En el día siguiente hemos ido a San Sebastián.",
  ],
);
b.mc(
  "es-a2-u3b-mc-lo-mejor",
  "structure",
  "Jak powiesz „Najgorsza była pogoda”?",
  "Lo peor fue + rzeczownik.",
  ["Lo peor fue el tiempo.", "El peor fue el tiempo.", "Lo peor ha sido el tiempo ayer."],
);
b.order(
  "es-a2-u3b-order-before",
  "structure",
  "Ułóż: Przed wyjściem sprawdziłam pogodę.",
  "Antes de + bezokolicznik, potem zdanie główne.",
  ["Antes de", "salir,", "miré", "el tiempo."],
);
b.order(
  "es-a2-u3b-order-best",
  "structure",
  "Ułóż: Najlepsze były plaże.",
  "Lo mejor + fueron (bo playas w liczbie mnogiej) + las playas.",
  ["Lo mejor", "fueron", "las playas."],
);
// SONAR
b.mc("es-a2-u3b-sound-fui", "sound", "Ile sylab ma fui?", "Jedną: u + i tworzą dyftong.", [
  "Jedną.",
  "Dwie.",
  "Trzy.",
]);
b.mc(
  "es-a2-u3b-sound-fueron",
  "sound",
  "Jak podzielić fueron na sylaby?",
  "Fue-ron: ue w jednej sylabie.",
  ["fue-ron", "fu-e-ron", "f-ue-ron"],
);
b.tf(
  "es-a2-u3b-sound-bilbao",
  "sound",
  "W Bilbao a i o tworzą jedną sylabę.",
  "Nie: a i o to „mocne” samogłoski, więc Bil-ba-o.",
  false,
);
// CULTURA
b.mc(
  "es-a2-u3b-culture-puente",
  "culture",
  "Kultura: jakie święta tworzą puente de diciembre?",
  "6 grudnia (Konstytucja) i 8 grudnia (Niepokalane Poczęcie).",
  ["6 i 8 grudnia.", "24 i 25 grudnia.", "1 i 6 stycznia."],
);
b.tf(
  "es-a2-u3b-culture-euskera",
  "culture",
  "Kultura: język baskijski jest blisko spokrewniony z hiszpańskim.",
  "Nie: euskera nie jest spokrewniona z żadnym innym językiem w Europie.",
  false,
);
b.mc(
  "es-a2-u3b-reading-compostela",
  "culture",
  "Lectura: ile kilometrów trzeba przejść, żeby dostać Compostelę?",
  "Hay que caminar por lo menos los últimos cien kilómetros.",
  ["Co najmniej ostatnie sto.", "Co najmniej pięćset.", "Dwadzieścia."],
);
b.mc(
  "es-a2-u3b-reading-worst",
  "culture",
  "Lectura: co było najgorsze na Camino?",
  "Lo peor fueron los pies: el tercer día tuve dos ampollas enormes.",
  ["Stopy i pęcherze.", "Upał w nocy.", "Jedzenie w schroniskach."],
);
b.tf(
  "es-a2-u3b-reading-polish",
  "culture",
  "Lectura: siedemdziesięcioletnia Polka szła szybciej niż bracia.",
  "Una señora de Polonia de setenta años que caminó más rápido que nosotros.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u3b-translate-first",
  "transform",
  "Napisz po hiszpańsku: Pierwszego dnia zwiedziliśmy muzeum.",
  "El primer día visitamos el museo.",
  ["El primer día visitamos el museo."],
);
b.ta(
  "es-a2-u3b-translate-after",
  "transform",
  "Napisz po hiszpańsku: Po obiedzie spacerowaliśmy po plaży.",
  "Después de comer, paseamos por la playa.",
  [
    "Después de comer, paseamos por la playa.",
    "Después de comer paseamos por la playa.",
    "Después de la comida, paseamos por la playa.",
  ],
);
b.ta(
  "es-a2-u3b-translate-loved",
  "transform",
  "Napisz po hiszpańsku: Zachwyciły mnie pintxos.",
  "Me encantaron los pintxos.",
  ["Me encantaron los pintxos."],
);
b.ta(
  "es-a2-u3b-translate-rain",
  "transform",
  "Napisz po hiszpańsku: Padało przez trzy dni.",
  "Llovió tres días.",
  ["Llovió tres días.", "Llovió los tres días.", "Llovió durante tres días."],
);
b.ta(
  "es-a2-u3b-translate-worst",
  "transform",
  "Napisz po hiszpańsku: Najgorszy był deszcz.",
  "Lo peor fue la lluvia.",
  ["Lo peor fue la lluvia."],
);
// EXPRESAR
b.write(
  "es-a2-u3b-write-trip",
  "express",
  "Opisz podróż (prawdziwą albo wymyśloną) dzień po dniu i oceń ją. Zacznij od zdania w perfecto, a szczegóły podaj w indefinido.",
  "Sprawdź: He estado en… / el primer día…, al día siguiente…, el último día…, después de / antes de + bezokolicznik, lo mejor / lo peor fue…, me encantó / me encantaron.",
  "Este verano he estado en Asturias con mi pareja. El primer día visitamos Oviedo y comimos fabada. Al día siguiente fuimos a los Picos de Europa y caminamos cinco horas. Después de caminar, tomamos sidra en un pueblo. El último día llovió mucho. Lo mejor fueron las montañas y lo peor, el tiempo. ¡Me encantó Asturias!",
  ["perfecto na początek", "trzy dni z łącznikami", "después de / antes de", "ocena"],
  45,
  130,
  10,
);
b.write(
  "es-a2-u3b-write-postcard",
  "express",
  "Napisz krótką wiadomość do koleżanki z podróży: gdzie jesteś, co już zrobiłeś, co było najlepsze.",
  "¡Hola! Estoy en… He visitado… Ayer fuimos… Lo mejor fue… ¡Besos!",
  "¡Hola, Carmen! Estoy en Lisboa con mi hermana. Hoy hemos visitado el castillo y hemos comido bacalao. Ayer fuimos a Sintra en tren: ¡precioso! Lo mejor fue el atardecer en el río. Volvemos el domingo. ¡Besos!",
  ["perfecto dla dziś", "indefinido dla wczoraj", "ocena"],
  25,
  80,
  6,
);
console.log("3B", b.save(), "unit 3 total", renumber(3, A2));

planImages([
  {
    asset: "a2-u3-trip.png",
    prompt:
      "two young women with backpacks and umbrellas walking along a seaside promenade above a wide curved sandy bay, green hills and an elegant old city in the background, light rain, cheerful mood, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
