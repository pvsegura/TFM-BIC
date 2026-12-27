// Spanish for Polish speakers — B1 unit 5B (Por un lado…: debating, argument connectors, lo + adjective) exercises.
//   node infrastructure/content-authoring/b1-unit-5b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u5-meeting.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(5, "es-b1-unit-5-debate", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u5b-listen-topic",
  "perceive",
  "Dialog: o czym rozmawiają sąsiedzi?",
  "Primer punto: el ascensor. Por fin tenemos el presupuesto.",
  [
    "O tym, czy zainstalować windę.",
    "O hałasie na klatce schodowej.",
    "O nowym prezesie wspólnoty.",
  ],
);
b.mc(
  "es-b1-u5b-listen-cost",
  "perceive",
  "Dialog: ile ma zapłacić każdy sąsiad?",
  "Somos diez pisos, así que sale a nueve mil por vecino.",
  ["Dziewięć tysięcy euro.", "Dziewięćdziesiąt tysięcy euro.", "Tysiąc euro."],
);
b.mc(
  "es-b1-u5b-listen-andres",
  "perceive",
  "Dialog: dlaczego Andrés nie chce płacić?",
  "Yo vivo en el bajo. ¿Para qué quiero yo un ascensor?",
  ["Bo mieszka na parterze.", "Bo wkrótce się wyprowadza.", "Bo boi się wind."],
);
b.tf(
  "es-b1-u5b-listen-investment",
  "perceive",
  "Dialog: Ola uważa, że winda to tylko wydatek.",
  "Un piso con ascensor vale más. Es decir, no es un gasto, es una inversión.",
  false,
);
b.mc(
  "es-b1-u5b-listen-vote",
  "perceive",
  "Dialog: jak kończy się głosowanie?",
  "Siete a favor y tres en contra.",
  ["Siedem osób jest za, trzy przeciw.", "Wszyscy są przeciw.", "Głosowanie przełożono."],
);
b.mc(
  "es-b1-u5b-listen-wish",
  "perceive",
  "Dialog: o co prosi Andrés na koniec?",
  "Por lo menos, que el ascensor pare en el bajo.",
  ["Żeby winda zatrzymywała się na parterze.", "Żeby mógł płacić mniej.", "Żeby remont był latem."],
);
// CONECTAR
b.match(
  "es-b1-u5b-match-connectors",
  "connect",
  "Połącz spójnik z tłumaczeniem.",
  "To słowa, które łączą argumenty.",
  [
    ["además", "poza tym"],
    ["sin embargo", "jednak"],
    ["en cambio", "natomiast"],
    ["por eso", "dlatego"],
    ["es decir", "to znaczy"],
  ],
);
b.match(
  "es-b1-u5b-match-function",
  "connect",
  "Połącz spójnik z jego funkcją.",
  "Porządkujesz, dodajesz, wyciągasz wniosek czy podsumowujesz?",
  [
    ["en primer lugar", "porządkuję"],
    ["encima", "dodaję"],
    ["así que", "podaję skutek"],
    ["en resumen", "podsumowuję"],
  ],
);
b.match(
  "es-b1-u5b-match-meeting",
  "connect",
  "Połącz słowa z zebrania z tłumaczeniem.",
  "Słownictwo wspólnoty mieszkaniowej.",
  [
    ["el presupuesto", "kosztorys"],
    ["las obras", "remont"],
    ["el bajo", "parter"],
    ["la junta", "zebranie"],
  ],
);
b.gap(
  "es-b1-u5b-gap-vote",
  "connect",
  "Uzupełnij: favor, contra, votar, comunidad.",
  "Głosowanie na zebraniu.",
  "La ___ de vecinos se reúne hoy. Vamos a ___ el ascensor. Siete vecinos están a ___ y tres en ___.",
  [["comunidad"], ["votar"], ["favor"], ["contra"]],
);
// ESTRUCTURAR
b.mc(
  "es-b1-u5b-two-sides",
  "structure",
  "„Z jednej strony to drogie, z drugiej strony bardzo potrzebne.” Co wybierasz?",
  "Obie strony wprowadza por.",
  [
    "Por un lado es caro; por otro, muy necesario.",
    "De un lado es caro; de otro, muy necesario.",
    "En una mano es caro; en la otra, muy necesario.",
  ],
);
b.gap(
  "es-b1-u5b-gap-contrast",
  "structure",
  "Uzupełnij: pero, sin embargo, en cambio.",
  "Jedno zdanie, nowe zdanie, zestawienie dwóch osób.",
  "Es caro, ___ lo necesitamos. Lo entiendo. ___, es mucho dinero. Tú vives en el cuarto; yo, ___, en el bajo.",
  [["pero"], ["Sin embargo", "sin embargo"], ["en cambio"]],
);
b.mc(
  "es-b1-u5b-en-cambio",
  "structure",
  "Zestawiasz dwie osoby: „Ola chce windy, Andrés natomiast nie.” Co wybierasz?",
  "Natomiast przy dwóch różnych osobach.",
  [
    "Ola quiere el ascensor; Andrés, en cambio, no.",
    "Ola quiere el ascensor; Andrés, es decir, no.",
    "Ola quiere el ascensor; Andrés, además, no.",
  ],
);
b.mc(
  "es-b1-u5b-aunque",
  "structure",
  "„Chociaż mieszkam na parterze, zapłacę.” Co wybierasz?",
  "Przyznajesz znany fakt: indicativo.",
  [
    "Aunque vivo en el bajo, voy a pagar.",
    "Aunque vivir en el bajo, voy a pagar.",
    "Por eso vivo en el bajo, voy a pagar.",
  ],
);
b.gap(
  "es-b1-u5b-gap-cause",
  "structure",
  "Uzupełnij: porque, por eso, así que.",
  "Przyczyna czy skutek?",
  "No subo a la calle ___ no hay ascensor. No hay ascensor. ___ no salgo. Somos diez pisos, ___ sale a nueve mil.",
  [["porque"], ["Por eso", "por eso"], ["así que"]],
);
b.tf(
  "es-b1-u5b-porque-poreso",
  "structure",
  "Por eso i porque znaczą to samo i można je wymieniać.",
  "Porque podaje przyczynę, por eso skutek.",
  false,
);
b.gap(
  "es-b1-u5b-gap-lo",
  "structure",
  "Uzupełnij: bueno, malo, peor, importante.",
  "Lo + przymiotnik w rodzaju nijakim.",
  "Lo ___ es que nos conocemos todos. Lo ___ es que las obras duran mucho. Lo ___ de todo es el ruido. Lo ___ es decidir hoy.",
  [["bueno"], ["malo"], ["peor"], ["importante"]],
);
b.mc(
  "es-b1-u5b-lo-bueno",
  "structure",
  "„Dobre jest to, że możemy spłacić w ratach.” Co wybierasz?",
  "Lo bueno es que + zdanie.",
  [
    "Lo bueno es que podemos pagarlo a plazos.",
    "La buena es que podemos pagarlo a plazos.",
    "Bueno es eso que podemos pagarlo a plazos.",
  ],
);
b.order(
  "es-b1-u5b-order-list",
  "structure",
  "Ułóż wyliczanie argumentów.",
  "Po pierwsze, po drugie, na koniec.",
  ["En primer lugar, es caro;", "en segundo lugar, es lento;", "y, por último, es feo."],
);
b.order(
  "es-b1-u5b-order-sides",
  "structure",
  "Ułóż: Z jednej strony to dużo pieniędzy, z drugiej strony pani Pilar ma 82 lata.",
  "Najpierw por un lado, potem por otro lado.",
  ["Por un lado,", "es mucho dinero;", "por otro lado,", "doña Pilar tiene 82 años."],
);
b.mc(
  "es-b1-u5b-encima",
  "structure",
  "Andrés narzeka: „Jest drogo, a w dodatku brzydko.” Co wybierasz?",
  "Potoczne „w dodatku” z pretensją.",
  ["Es caro y, encima, feo.", "Es caro y, en cambio, feo.", "Es caro y, es decir, feo."],
);
b.mc(
  "es-b1-u5b-es-decir",
  "structure",
  "Chcesz wyjaśnić to samo innymi słowami. Co wybierasz?",
  "To znaczy.",
  [
    "No es un gasto; es decir, es una inversión.",
    "No es un gasto; sin embargo, es una inversión.",
    "No es un gasto; por un lado, es una inversión.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u5b-translate-however",
  "transform",
  "Napisz po hiszpańsku: Rozumiem. Jednak to dużo pieniędzy.",
  "Sin embargo zaczyna nowe zdanie i ma przecinek.",
  ["Lo entiendo. Sin embargo, es mucho dinero.", "Lo entiendo. Sin embargo, es mucho dinero"],
);
b.ta(
  "es-b1-u5b-join-although",
  "transform",
  "Połącz w jedno zdanie, zacznij od Aunque: Es caro. Lo vamos a hacer.",
  "Chociaż = aunque; fakt w indicativo.",
  ["Aunque es caro, lo vamos a hacer.", "Aunque es caro, vamos a hacerlo."],
);
b.ta(
  "es-b1-u5b-join-consequence",
  "transform",
  "Połącz w jedno zdanie z así que: No hay ascensor. Pilar no baja a la calle.",
  "Así que w środku zdania, po przecinku.",
  ["No hay ascensor, así que Pilar no baja a la calle."],
);
b.ta(
  "es-b1-u5b-translate-worst",
  "transform",
  "Napisz po hiszpańsku: Najgorszy jest hałas.",
  "Lo peor + es.",
  ["Lo peor es el ruido."],
);
b.ta(
  "es-b1-u5b-translate-against",
  "transform",
  "Napisz po hiszpańsku: Jestem przeciw.",
  "Estar en contra.",
  ["Estoy en contra."],
);
b.ta(
  "es-b1-u5b-translate-summary",
  "transform",
  "Napisz po hiszpańsku: Podsumowując: to dobra inwestycja.",
  "En resumen.",
  ["En resumen: es una buena inversión.", "En resumen, es una buena inversión."],
);
// SONAR
b.mc(
  "es-b1-u5b-sound-list",
  "sound",
  "En primer lugar, es caro; en segundo lugar, es lento; y, por último, es feo. Gdzie głos opada?",
  "Opadająca melodia to sygnał końca.",
  ["Na ostatnim argumencie.", "Na pierwszym argumencie.", "Na każdym argumencie."],
);
b.tf(
  "es-b1-u5b-sound-pause",
  "sound",
  "Po sin embargo robisz krótką pauzę, tak jak przecinek w piśmie.",
  "Sin embargo… | lo voy a pensar.",
  true,
);
b.mc(
  "es-b1-u5b-sound-por-eso",
  "sound",
  "Jak wymawiasz Por eso no quiero pagar?",
  "Por eso nie ma po sobie przecinka.",
  ["Jednym tchem, bez pauzy.", "Z długą pauzą po por eso.", "Jak pytanie."],
);
// CULTURA
b.mc(
  "es-b1-u5b-culture-president",
  "culture",
  "Co się dzieje, jeśli nikt nie chce być prezesem wspólnoty w Hiszpanii?",
  "Funkcja jest obowiązkowa; zwolnić może tylko sąd.",
  [
    "Ustala się kolejkę albo losuje.",
    "Prezesem zostaje najstarszy sąsiad.",
    "Wspólnota przestaje istnieć.",
  ],
);
b.mc(
  "es-b1-u5b-culture-series",
  "culture",
  "O czym opowiada serial Aquí no hay quien viva?",
  "Sąsiedzi kłócą się na każdym zebraniu.",
  ["O sąsiadach z jednej kamienicy.", "O szpitalu w Madrycie.", "O drużynie piłkarskiej."],
);
b.tf(
  "es-b1-u5b-read-listen",
  "culture",
  "Tekst Cómo ganar un debate: pierwsza rada to mówić głośniej niż inni.",
  "En primer lugar, escucha.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u5b-write-forum",
  "express",
  "Napisz wpis do grupy sąsiadów: czy wolno trzymać rowery na klatce schodowej?",
  "Sprawdź: por un lado / por otro, wyliczanie, lo bueno / lo malo, sin embargo albo en cambio, por eso i en resumen.",
  "Hola, vecinos. Sobre las bicis en el portal, yo lo veo así. Por un lado, es verdad que molestan: el portal es pequeño y doña Pilar casi no puede pasar. Por otro lado, muchos no tenemos sitio en casa. Lo bueno es que en el patio hay espacio libre. Lo malo es que no tiene techo. Sin embargo, un techo no es muy caro. Por eso propongo dos cosas: en primer lugar, sacar las bicis del portal; en segundo lugar, poner un techo en el patio. En resumen, todos contentos.",
  ["dwie strony", "wyliczanie", "lo bueno / lo malo", "wniosek i podsumowanie"],
  60,
  140,
  9,
);
b.write(
  "es-b1-u5b-write-letter",
  "express",
  "Napisz krótką wypowiedź na zebranie: jesteś za czy przeciw kamerom na klatce schodowej?",
  "Sprawdź: stanowisko (a favor / en contra), trzy argumenty po kolei, aunque, además, wniosek z así que.",
  "Estoy a favor de las cámaras, aunque entiendo a los vecinos que están en contra. En primer lugar, el mes pasado robaron dos bicis del portal. En segundo lugar, muchas personas mayores viven solas en el edificio. Además, las cámaras no son caras. Por último, solo graban la entrada, es decir, nadie va a ver quién entra en cada piso. Así que, en mi opinión, debemos votar a favor.",
  ["stanowisko", "trzy argumenty po kolei", "aunque i además", "wniosek"],
  50,
  130,
  9,
);
console.log("B1 5B", b.save(), "unit 5 total", renumber(5, B1));

planImages([
  {
    asset: "b1-u5-meeting.webp",
    prompt:
      "A residents' meeting in the entrance hall of an old European apartment building with a wooden staircase and no lift, an elderly woman with a walking stick sitting on a folding chair, a middle-aged man standing with his arms crossed, a young blonde woman explaining something with her hands, a man holding a clipboard and a pen, a few other neighbours in the background raising their hands to vote, warm afternoon light, photorealistic colour photograph, no text, no letters, no numbers, no readable papers, no logos",
  },
]);
