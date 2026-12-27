// Spanish for Polish speakers — C2 unit 6B (Le acompaño en el sentimiento: condolences, high courtesy formulas,
// icy politeness, answering tactlessness, silence) exercises.
//   node infrastructure/content-authoring/c2-unit-6b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u6-clock.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(6, "es-c2-unit-6-courtesy", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u6b-listen-advice",
  "perceive",
  "Dialog: co Carlos radzi Oli?",
  "A Amparo la conoces.",
  ["Krótkie słowa, uścisk i cisza", "Uroczystą przemowę", "Nie podchodzić do rodziny"],
);
b.mc(
  "es-c2-u6b-listen-surprise",
  "perceive",
  "Dialog: co Amparo sugeruje słowami o niespodziance?",
  "Verte a ti.",
  ["Że Vicente rzadko się pojawia", "Że cieszy się z wizyty", "Że śmierć ją zaskoczyła"],
);
b.mc(
  "es-c2-u6b-listen-usted",
  "perceive",
  "Dialog: dlaczego Amparo przechodzi na usted?",
  "Po pytaniu o mieszkanie.",
  ["Żeby postawić mur", "Z szacunku dla wieku", "Bo go nie poznała"],
);
b.mc(
  "es-c2-u6b-listen-rain",
  "perceive",
  "Dialog: po co Carlos chce sprawdzić, czy pada?",
  "En un sótano.",
  ["Żeby wyprowadzić Vicentego", "Bo zapomniał parasola", "Żeby zapalić"],
);
b.mc(
  "es-c2-u6b-listen-question",
  "perceive",
  "Dialog: co w pytaniu Oli jest taktowne?",
  "Si le apetece.",
  ["Zostawia Amparo wybór", "Zmienia temat na pogodę", "Pociesza ją na siłę"],
);
b.tf(
  "es-c2-u6b-listen-stairs",
  "perceive",
  "Dialog: według Amparo Eusebio zachowałby wobec Vicentego pełną cierpliwość.",
  "Por las escaleras.",
  false,
);
// CONECTAR
b.match("es-c2-u6b-match-words", "connect", "Połącz wyrażenie z sytuacją.", "Maniery i ich brak.", [
  ["dar el pésame", "po czyjejś śmierci"],
  ["meter la pata", "gdy powiesz coś niezręcznego"],
  ["guardar silencio", "gdy nic nie mówisz"],
  ["hacer un desplante", "gdy kogoś demonstracyjnie ignorujesz"],
]);
b.mc(
  "es-c2-u6b-educado",
  "connect",
  "Es un señor muy educado. Jaki jest?",
  "Fałszywy przyjaciel.",
  ["Uprzejmy", "Po studiach", "Oczytany"],
);
b.mc(
  "es-c2-u6b-vela",
  "connect",
  "Kiedy powiesz A ti nadie te ha dado vela en este entierro?",
  "Nie tylko przy trumnie.",
  ["Gdy ktoś wtrąca się w cudzą rozmowę", "Gdy zgasło światło", "Gdy ktoś spóźnił się na mszę"],
);
b.mc(
  "es-c2-u6b-allegados",
  "connect",
  "Los allegados del difunto. O kim mowa?",
  "Nie tylko rodzina.",
  ["O bliskich zmarłego", "O pracownikach zakładu", "O spóźnionych gościach"],
);
// ESTRUCTURAR
b.mc("es-c2-u6b-lode", "structure", "Acabo de enterarme. ___ tu padre.", "Omija trudne słowo.", [
  "Siento mucho lo de",
  "Lo siento que",
  "Siento mucho que",
]);
b.mc(
  "es-c2-u6b-subj",
  "structure",
  "Siento muchísimo que no ___ despedirte de él.",
  "Uczucie + que, przeszłość.",
  ["hayas podido", "has podido", "pudiste"],
);
b.mc("es-c2-u6b-bondad", "structure", "Tenga la bondad ___ un momento.", "Zechce pan.", [
  "de esperar",
  "a esperar",
  "que espere",
]);
b.mc(
  "es-c2-u6b-sirvase",
  "structure",
  "Gdzie najprędzej przeczytasz Sírvase rellenar el formulario?",
  "Rejestr.",
  ["W piśmie z urzędu", "Na czacie znajomych", "Na karteczce od mamy"],
);
b.mc(
  "es-c2-u6b-excess",
  "structure",
  "Brat do brata: ¿Serías tan amable de devolverme el coche? Co słychać?",
  "Zasada nadwyżki.",
  ["Złość pod grzecznością", "Wyjątkową czułość", "Obojętność"],
);
b.mc(
  "es-c2-u6b-shield",
  "structure",
  "Perdona que te diga, pero… Czego się spodziewasz?",
  "Tarcza.",
  ["Krytyki", "Przeprosin", "Komplementu"],
);
b.mc(
  "es-c2-u6b-return",
  "structure",
  "—¿Y tú cuánto ganas? Która odpowiedź oddaje niezręczność pytającemu?",
  "Bez agresji.",
  ["¿Por qué me lo preguntas?", "Dos mil euros al mes.", "¡Cállate de una vez!"],
);
b.mc(
  "es-c2-u6b-usted-dira",
  "structure",
  "Klient siada naprzeciw adwokatki. Usted dirá. Co to znaczy?",
  "Otwarcie rozmowy.",
  ["Słucham pana", "Pan to mówi", "Jak pan uważa, nie moja sprawa"],
);
b.match("es-c2-u6b-match-replies", "structure", "Dopasuj odpowiedź.", "Formuły wysokie.", [
  ["—¿Puedo sentarme?", "—No faltaba más."],
  ["—¿Le traigo un café?", "—No se moleste, gracias."],
  ["—Venía a hacerle una consulta.", "—Usted dirá."],
  ["—Ha muerto mi abuela.", "—Lo siento muchísimo."],
]);
b.gap(
  "es-c2-u6b-gap-pesame",
  "structure",
  "Uzupełnij kondolencje.",
  "Formuły stałe.",
  "Le acompaño en el ___. Reciba mi más ___ pésame y un abrazo para todos los ___.",
  [["sentimiento"], ["sentido"], ["allegados"]],
);
b.gap(
  "es-c2-u6b-gap-shields",
  "structure",
  "Uzupełnij tarcze.",
  "Cios jest tuż za rogiem.",
  "Con todo el ___, tu sopa sabe a jabón. No te lo tomes a ___, pero prefiero el pan.",
  [["respeto"], ["mal"]],
);
b.tf(
  "es-c2-u6b-more-better",
  "structure",
  "Im więcej formuł grzecznościowych wobec przyjaciela, tym cieplejszy ton.",
  "Nadwyżka ochładza.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u6b-to-lode",
  "transform",
  "Złagodź z lo de: Siento mucho que tu tía haya muerto.",
  "Bez trudnego słowa.",
  ["Siento mucho lo de tu tía."],
);
b.ta(
  "es-c2-u6b-to-high",
  "transform",
  "Podnieś rejestr, z Tenga la bondad de: Firme aquí.",
  "Bezokolicznik.",
  ["Tenga la bondad de firmar aquí."],
);
b.ta(
  "es-c2-u6b-to-ice",
  "transform",
  "Zmroź kolegę, z ¿Serías tan amable de…?: Baja la música.",
  "Pytanie bez uśmiechu.",
  ["¿Serías tan amable de bajar la música?"],
);
b.ta(
  "es-c2-u6b-to-usted",
  "transform",
  "Przejdź na usted: Te acompaño en el sentimiento.",
  "Zmienia się jedno słowo.",
  [
    "Le acompaño en el sentimiento.",
    "La acompaño en el sentimiento.",
    "Lo acompaño en el sentimiento.",
  ],
);
b.ta(
  "es-c2-u6b-to-boundary",
  "transform",
  "Postaw granicę łagodnie, z Prefiero no: No quiero hablar de mi divorcio.",
  "Bezokolicznik po no.",
  ["Prefiero no hablar de mi divorcio."],
);
b.ta(
  "es-c2-u6b-to-culto",
  "transform",
  "Popraw (chodzi o oczytanie): Mi abuela era muy educada, leía a Cervantes.",
  "Jedno słowo.",
  ["Mi abuela era muy culta, leía a Cervantes."],
);
// SONAR
b.mc(
  "es-c2-u6b-sound-condolence",
  "sound",
  "Jak powiesz Lo siento mucho w tanatorio?",
  "Obecność.",
  ["Cicho, z opadającym końcem", "Głośno i raźnie", "Z tonem pytającym"],
);
b.mc(
  "es-c2-u6b-sound-ice",
  "sound",
  "Po czym poznasz lodowate Perdone usted, caballero?",
  "Zimne tyka.",
  ["Każde słowo osobno, bez emocji", "Słowa zlewają się w śmiechu", "Głos drży ze wzruszenia"],
);
b.tf(
  "es-c2-u6b-sound-silence",
  "sound",
  "Dwie sekundy ciszy po nietakcie mogą być mocniejsze niż odpowiedź.",
  "Potem zmiana tematu.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u6b-culture-clock",
  "culture",
  "Eusebio: co zrobił zamiast kondolencji?",
  "Tres horas.",
  ["Naprawił zatrzymany zegar", "Zrobił kawę dla gości", "Policzył kafelki"],
);
b.mc(
  "es-c2-u6b-culture-silence",
  "culture",
  "Eusebio: co znaczy ostatnie zdanie opowieści?",
  "Donde yo estaba.",
  [
    "Trafił do niej tam, gdzie słowa nie sięgały.",
    "Nie wiedział, co powiedzieć.",
    "Wszyscy inni kłamali.",
  ],
);
b.tf(
  "es-c2-u6b-culture-black",
  "culture",
  "Bez czarnego stroju nie wypada dziś wejść do hiszpańskiego tanatorio.",
  "Stonowany wystarczy.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u6b-write-card",
  "express",
  "Napisz list kondolencyjny do dawnej nauczycielki, która straciła męża. Jedno konkretne wspomnienie, żadnych rad i żadnych złotych myśli.",
  "Sprawdź: usted, wspomnienie, oferta bez nacisku, brak pocieszania na siłę.",
  "Querida profesora Vidal: Acabo de enterarme de lo de su marido y le escribo para acompañarla en el sentimiento. Lo vi solo una vez, el día de los exámenes: nos esperaba a todos en la puerta con una caja de naranjas y nos daba una a cada uno, sin preguntar la nota. A mí me temblaban las manos y me la peló. No se me ha olvidado nunca. No hace falta que me conteste. Si algún día le apetece pasear o no hablar con nadie en compañía, vivo cerca. Un abrazo muy fuerte, Ola",
  ["rejestr", "konkret", "takt"],
  50,
  150,
  9,
);
b.write(
  "es-c2-u6b-write-ice",
  "express",
  "Dwoje dawnych przyjaciół kłóci się o miejsce parkingowe, używając wyłącznie najuprzejmiejszych formuł. Napisz dialog: ani jednego brzydkiego słowa, a temperatura spada z każdą linijką.",
  "Sprawdź: usted, co najmniej cztery wysokie formuły, żadnych obelg, puenta.",
  "—Buenas tardes, caballero. ¿Tendría usted la bondad de mover su vehículo? —No faltaba más. En cuanto usted tenga la amabilidad de demostrarme que la calle es suya. // —Con todo el respeto, llevo aquí veinte minutos esperando. —Admiro su paciencia. Siga usted cultivándola. // —No quisiera molestarlo, pero su perro está sentado en mi capó. —Es muy educado: solo se sienta donde lo invitan. // —Permítame felicitarlo por su sentido del humor. —Gracias. Recuerdos a su madre, que me hizo la merienda durante ocho años. —Se los daré. Pregunta siempre por ti.",
  ["formuły", "ironia", "puenta"],
  50,
  150,
  11,
);
planImages([
  {
    asset: "c2-u6-clock.webp",
    prompt:
      "Quiet scene in an old Spanish kitchen: a thin elderly watchmaker in a dark suit repairs a wall clock on the table with tiny tools, a woman in her fifties in black sits beside him in silence looking at her hands, soft grey window light, coffee cups left by visitors, respectful tender mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 6B", b.save(), "unit 6 total", renumber(6, C2));
