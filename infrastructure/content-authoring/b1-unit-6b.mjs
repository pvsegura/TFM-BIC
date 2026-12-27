// Spanish for Polish speakers — B1 unit 6B (¿Dónde estará?: future of probability, a lo mejor / quizás / puede que, deber de) exercises.
//   node infrastructure/content-authoring/b1-unit-6b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u6-station.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(6, "es-b1-unit-6-guesses", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u6b-listen-problem",
  "perceive",
  "Dialog: jaki mają problem przyjaciele?",
  "Son las nueve y veinticinco y Javier no ha llegado.",
  ["Javier się spóźnia, a pociąg zaraz odjeżdża.", "Pociąg jest odwołany.", "Zgubili bilety."],
);
b.mc(
  "es-b1-u6b-listen-piotr",
  "perceive",
  "Dialog: co przypuszcza Piotr na początku?",
  "Estará en el metro.",
  ["Że Javier jest w metrze.", "Że Javier zaspał.", "Że Javier jest chory."],
);
b.mc(
  "es-b1-u6b-listen-ola",
  "perceive",
  "Dialog: dlaczego Javier może nie odbierać według Oli?",
  "A lo mejor se ha quedado sin batería.",
  ["Bo mógł rozładować mu się telefon.", "Bo jest obrażony.", "Bo jest w kinie."],
);
b.tf(
  "es-b1-u6b-listen-cafe",
  "perceive",
  "Dialog: Marta znajduje Javiera w kawiarni.",
  "En la cafetería no está.",
  false,
);
b.mc(
  "es-b1-u6b-listen-where",
  "perceive",
  "Dialog: gdzie naprawdę jest Javier?",
  "Yo… en Chamartín.",
  ["Na innym dworcu.", "W domu w łóżku.", "Już w Walencji."],
);
b.mc(
  "es-b1-u6b-listen-end",
  "perceive",
  "Dialog: co odpowiada Marta na pomysł, że są dwa pociągi?",
  "Y en el otro irás tú solo.",
  ["Że Javier pojedzie tym drugim sam.", "Że wszyscy pojadą na Chamartín.", "Że wracają do domu."],
);
// CONECTAR
b.match(
  "es-b1-u6b-match-certainty",
  "connect",
  "Połącz zdanie z jego znaczeniem.",
  "Od pewności do wątpliwości.",
  [
    ["Seguro que está en casa.", "Na pewno jest w domu."],
    ["Debe de estar en casa.", "Musi być w domu."],
    ["Estará en casa.", "Pewnie jest w domu."],
    ["A lo mejor está en casa.", "Może jest w domu."],
  ],
);
b.match("es-b1-u6b-match-station", "connect", "Połącz słowa z tłumaczeniem.", "Na dworcu.", [
  ["el andén", "peron"],
  ["la vía", "tor"],
  ["la estación", "dworzec"],
  ["el billete", "bilet"],
]);
b.mc(
  "es-b1-u6b-battery",
  "connect",
  "„Rozładował mi się telefon.” Co wybierasz?",
  "Zostać bez czegoś: quedarse sin.",
  ["Me he quedado sin batería.", "Me he quedado con batería.", "He perdido la batería del todo."],
);
b.mc(
  "es-b1-u6b-overslept",
  "connect",
  "„Zaspałem.” Co wybierasz?",
  "Zasnąć wtedy, kiedy nie trzeba.",
  ["Me he quedado dormido.", "He dormido mucho tiempo.", "Me he ido a dormir."],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u6b-gap-future",
  "structure",
  "Zamień fakt na przypuszczenie (futuro): estar, ser, tener, haber.",
  "Futuro = „pewnie” o teraźniejszości.",
  "¿Dónde ___ Javier? ___ las diez. El vecino ___ unos cuarenta años. ___ dos trenes a Valencia.",
  [["estará"], ["Serán", "serán"], ["tendrá"], ["Habrá", "habrá"]],
);
b.mc(
  "es-b1-u6b-time",
  "structure",
  "Nie masz zegarka: „Pewnie jest koło dziesiątej.” Co wybierasz?",
  "Ser w futuro: przypuszczenie.",
  ["Serán las diez.", "Estarán las diez.", "Son las diez seguramente que."],
);
b.gap(
  "es-b1-u6b-gap-past-guess",
  "structure",
  "Uzupełnij habrá + imiesłów: dormirse (él), perder (ellos), salir (el tren).",
  "Przypuszczenie o tym, co już się stało.",
  "Se ___ dormido. ___ perdido el tren. El tren ya ___ salido.",
  [["habrá"], ["Habrán", "habrán"], ["habrá"]],
);
b.mc(
  "es-b1-u6b-past-guess",
  "structure",
  "„Pewnie zapomniał.” Co wybierasz?",
  "Haber w futuro + imiesłów.",
  ["Se le habrá olvidado.", "Se le olvidará.", "Se le olvidaba."],
);
b.gap(
  "es-b1-u6b-gap-mood",
  "structure",
  "Uzupełnij estar: indicativo czy subjuntivo?",
  "A lo mejor, puede que, seguro que.",
  "A lo mejor ___ en la cafetería. Puede que ___ en la cafetería. Seguro que ___ en la cafetería.",
  [["está"], ["esté"], ["está"]],
);
b.mc("es-b1-u6b-a-lo-mejor", "structure", "Co jest poprawne?", "A lo mejor zawsze z indicativo.", [
  "A lo mejor llega tarde.",
  "A lo mejor llegue tarde.",
  "A lo mejor llegar tarde.",
]);
b.mc(
  "es-b1-u6b-puede-que",
  "structure",
  "„Możliwe, że pada.” Co wybierasz?",
  "Puede que + subjuntivo.",
  ["Puede que llueva.", "Puede que llueve.", "Puede llover que."],
);
b.tf(
  "es-b1-u6b-quizas",
  "structure",
  "Po quizás możesz użyć indicativo albo subjuntivo.",
  "Subjuntivo dodaje więcej wątpliwości.",
  true,
);
b.mc(
  "es-b1-u6b-deber-de",
  "structure",
  "Zgadujesz: „Musi być zmęczony, pracował całą noc.” Co wybierasz?",
  "Przypuszczenie: deber de.",
  ["Debe de estar cansado.", "Debe estar a las nueve.", "Tiene que estar a las nueve."],
);
b.match(
  "es-b1-u6b-match-deber",
  "structure",
  "Obowiązek czy przypuszczenie?",
  "Deber czy deber de?",
  [
    ["Debes llegar a las nueve.", "obowiązek: masz przyjść"],
    ["Debe de tener hambre.", "przypuszczenie: pewnie jest głodny"],
    ["Debéis comprar los billetes.", "obowiązek: musicie kupić"],
    ["Deben de ser las diez.", "przypuszczenie: pewnie dziesiąta"],
  ],
);
b.order("es-b1-u6b-order-y-si", "structure", "Ułóż: A może pomylił dzień?", "¿Y si…? = a może…?", [
  "¿Y si",
  "ha",
  "confundido",
  "el día?",
]);
b.mc(
  "es-b1-u6b-where-question",
  "structure",
  "„Gdzie on może być?” Co wybierasz?",
  "Pytanie-przypuszczenie: futuro.",
  ["¿Dónde estará?", "¿Dónde estaba?", "¿Dónde esté?"],
);
// TRANSFORMAR
b.ta(
  "es-b1-u6b-to-guess",
  "transform",
  "Zamień na przypuszczenie z futuro: Está en el trabajo.",
  "Estar → estará.",
  ["Estará en el trabajo."],
);
b.ta(
  "es-b1-u6b-to-past-guess",
  "transform",
  "Zamień na przypuszczenie: Ha perdido el autobús.",
  "Ha → habrá.",
  ["Habrá perdido el autobús."],
);
b.ta(
  "es-b1-u6b-translate-age",
  "transform",
  "Napisz po hiszpańsku: Ma chyba ze trzydzieści lat. (tener + unos)",
  "Tener w futuro + unos.",
  ["Tendrá unos treinta años."],
);
b.ta(
  "es-b1-u6b-translate-maybe",
  "transform",
  "Napisz po hiszpańsku z a lo mejor: Może jest chory.",
  "A lo mejor + indicativo.",
  ["A lo mejor está enfermo.", "A lo mejor está enferma."],
);
b.ta(
  "es-b1-u6b-translate-possible",
  "transform",
  "Napisz po hiszpańsku z puede que: Możliwe, że nie przyjdzie. (venir)",
  "Puede que + subjuntivo.",
  ["Puede que no venga."],
);
b.ta(
  "es-b1-u6b-translate-sure",
  "transform",
  "Napisz po hiszpańsku: Na pewno jest głodny.",
  "Seguro que + indicativo.",
  ["Seguro que tiene hambre.", "Seguro que está hambriento."],
);
// SONAR
b.mc(
  "es-b1-u6b-sound-estara",
  "sound",
  "Gdzie pada akcent w estará?",
  "Futuro: akcent na końcu, z kreską.",
  ["es-ta-RÁ", "es-TA-ra", "ES-ta-ra"],
);
b.mc(
  "es-b1-u6b-sound-pair",
  "sound",
  "Słyszysz: tendrá. Co to znaczy?",
  "Akcent na końcu: futuro.",
  ["Pewnie ma.", "Miał.", "Miałby."],
);
b.tf(
  "es-b1-u6b-sound-same",
  "sound",
  "Estaba i estará mają akcent na tej samej sylabie.",
  "es-TA-ba, es-ta-RÁ.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u6b-culture-stations",
  "culture",
  "Dlaczego w Madrycie warto sprawdzić dworzec na bilecie?",
  "Atocha i Chamartín.",
  [
    "Bo pociągi dużych prędkości odjeżdżają z dwóch głównych dworców.",
    "Bo bilety są ważne tylko na jednym peronie.",
    "Bo dworce zmieniają nazwy co roku.",
  ],
);
b.mc(
  "es-b1-u6b-culture-llegando",
  "culture",
  "Przyjaciel pisze: Estoy llegando. Co to często znaczy w praktyce?",
  "Już dochodzę… albo wciąż jestem w domu.",
  ["Że jeszcze trochę mu zajmie.", "Że już stoi przy drzwiach.", "Że nie przyjdzie."],
);
b.tf(
  "es-b1-u6b-read-pilot",
  "culture",
  "Tekst El misterio del vecino del quinto: sąsiad okazuje się piekarzem.",
  "Soy piloto.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u6b-write-mystery",
  "express",
  "Twoja koleżanka nie przyszła dziś na zajęcia i nie odpisuje. Napisz wiadomość do grupy z przypuszczeniami.",
  "Sprawdź: futuro przypuszczenia, habrá + imiesłów, a lo mejor, puede que + subjuntivo i seguro que.",
  "¿Alguien sabe algo de Kasia? Hoy no ha venido a clase y no contesta. Estará enferma, porque ayer tosía mucho. O se habrá quedado dormida: anoche estuvo estudiando hasta las tres. A lo mejor se ha quedado sin batería, como siempre. Puede que tenga una cita con el médico. Seguro que no es nada grave, pero si alguien vive cerca, ¿podría pasar por su casa?",
  ["futuro przypuszczenia", "habrá + imiesłów", "a lo mejor i puede que", "seguro que"],
  45,
  120,
  9,
);
b.write(
  "es-b1-u6b-write-photo",
  "express",
  "Opisz zdjęcie nieznajomej osoby w pociągu: zgadnij, kim jest, ile ma lat, dokąd jedzie i co robiła wcześniej.",
  "Sprawdź: tendrá, será, irá, habrá + imiesłów, debe de i jedno zdanie z quizás.",
  "La mujer de la foto tendrá unos sesenta años. Lleva un traje elegante y un maletín, así que será abogada o profesora. Irá a Barcelona, porque en su billete pone «Sants». Debe de estar muy cansada: tiene los ojos casi cerrados. Habrá trabajado toda la noche. Quizás va a ver a su hija o a sus nietos. O a lo mejor solo quiere dormir tres horas sin teléfono.",
  ["tendrá / será / irá", "habrá + imiesłów", "debe de", "quizás"],
  45,
  120,
  9,
);
console.log("B1 6B", b.save(), "unit 6 total", renumber(6, B1));

planImages([
  {
    asset: "b1-u6-station.webp",
    prompt:
      "Three young friends with weekend backpacks standing in a large modern Spanish railway station, one young woman holding a phone to her ear with a worried face, another young woman looking around, a young man checking his wristwatch, a high-speed train in the background, morning light through a big glass roof, photorealistic colour photograph, no text, no letters, no numbers, no readable signs or screens, no logos",
  },
]);
