// Spanish for Polish speakers — C2 unit 8B (Bingo de falacias: naming fallacies, no por + infinitive, que + subjunctive
// + no significa que, dar por hecho que, manipulation hidden in grammar) exercises.
//   node infrastructure/content-authoring/c2-unit-8b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u8-bracelet.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(8, "es-c2-unit-8-fallacies", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u8b-listen-knee",
  "perceive",
  "Dialog: co najpewniej pomogło na kolano Vicente?",
  "El martes…",
  ["Wizyta u fizjoterapeuty", "Magnesy w bransoletce", "Nowe buty"],
);
b.mc(
  "es-c2-u8b-listen-millions",
  "perceive",
  "Dialog: co, według Oli, oznaczają dwa miliony klientów?",
  "Se vende bien.",
  [
    "Że bransoletka dobrze się sprzedaje",
    "Że bransoletka działa",
    "Że Vicente kłamie co do liczby",
  ],
);
b.mc(
  "es-c2-u8b-listen-letters",
  "perceive",
  "Dialog: jak Vicente odpowiada na argument Oli?",
  "Tú eres de letras.",
  ["Podważa jej kompetencje", "Podaje wyniki badań", "Przyznaje jej rację"],
);
b.mc(
  "es-c2-u8b-listen-carlos",
  "perceive",
  "Dialog: co naprawdę powiedział Carlos?",
  "Noventa euros.",
  ["Że to dużo pieniędzy", "Że zdrowie żony go nie obchodzi", "Że magnesy są szkodliwe"],
);
b.mc(
  "es-c2-u8b-listen-six",
  "perceive",
  "Dialog: co wychodzi na jaw na końcu?",
  "He comprado seis.",
  [
    "Vicente kupił sześć bransoletek.",
    "Vicente jest producentem.",
    "Rosa też nosi taką bransoletkę.",
  ],
);
b.tf(
  "es-c2-u8b-listen-rosa",
  "perceive",
  "Dialog: Rosa wyśmiewa Vicente i każe mu wyjść.",
  "¿Dónde se devuelve?",
  false,
);
// CONECTAR
b.match("es-c2-u8b-match-names", "connect", "Połącz nazwę z opisem.", "Karta do bingo.", [
  ["hombre de paja", "obalanie tezy, której nikt nie głosił"],
  ["falso dilema", "udawanie, że są tylko dwa wyjścia"],
  ["pendiente resbaladiza", "jeden krok i nieunikniona katastrofa"],
  ["ataque personal", "uderzenie w mówiącego"],
]);
b.mc(
  "es-c2-u8b-tergiversar",
  "connect",
  "Has tergiversado mis palabras. Co zrobiłeś?",
  "Nic miłego.",
  ["Przekręciłeś je", "Przetłumaczyłeś je", "Zapisałeś je"],
);
b.mc("es-c2-u8b-cuento", "connect", "Eso no viene a cuento. Co to znaczy?", "Nie na temat.", [
  "To nie ma związku ze sprawą.",
  "To nie jest prawdziwa historia.",
  "Tego nie da się policzyć.",
]);
b.mc("es-c2-u8b-colar", "connect", "Se la han colado otra vez. Co się stało?", "Potocznie.", [
  "Znowu dał się nabrać.",
  "Znowu stał w kolejce.",
  "Znowu się przeziębił.",
]);
// ESTRUCTURAR
b.mc("es-c2-u8b-nopor", "structure", "No por ___ más tienes más amigos.", "Po przyimku.", [
  "hablar",
  "hablas",
  "hables",
]);
b.mc(
  "es-c2-u8b-que-subj",
  "structure",
  "Que ___ famoso no significa que sepa de medicina.",
  "Zdanie jako podmiot.",
  ["sea", "es", "será"],
);
b.mc(
  "es-c2-u8b-darporhecho",
  "structure",
  "Dais por hecho ___ pagaremos nosotros.",
  "Bez przyimka.",
  ["que", "de que", "a que"],
);
b.mc("es-c2-u8b-proverb", "structure", "No por mucho madrugar ___.", "Przysłowie.", [
  "amanece más temprano",
  "se duerme mejor",
  "llega antes el tren",
]);
b.mc(
  "es-c2-u8b-loaded",
  "structure",
  "Które pytanie zawiera ukryte założenie?",
  "Kto powiedział, że…",
  ["¿Por qué ya no me quieres?", "¿Me quieres?", "¿A quién quieres?"],
);
b.mc("es-c2-u8b-agent", "structure", "Które zdanie ukrywa sprawcę?", "Kto to zrobił?", [
  "Se han perdido los documentos.",
  "He perdido los documentos.",
  "El director perdió los documentos.",
]);
b.mc(
  "es-c2-u8b-percent",
  "structure",
  "„Limpia un 40 % más”. Jakie pytanie zadasz?",
  "Brakuje punktu odniesienia.",
  ["¿Más que qué?", "¿Más o menos?", "¿Cuánto más pagas?"],
);
b.mc(
  "es-c2-u8b-slope",
  "structure",
  "„Si hoy llegas tarde, mañana dejarás el trabajo y acabarás en la calle”. Co to?",
  "Krok za krokiem.",
  ["pendiente resbaladiza", "hombre de paja", "ataque personal"],
);
b.match("es-c2-u8b-match-example", "structure", "Połącz zdanie z chwytem.", "Bingo!", [
  ["¿Y me lo dice quien suspendió matemáticas?", "ataque personal"],
  ["O sea, que quieres que pasemos hambre.", "hombre de paja"],
  ["O vienes, o no eres mi amigo.", "falso dilema"],
  ["Cantó el gallo y salió el sol: el gallo lo sacó.", "causa falsa"],
]);
b.gap(
  "es-c2-u8b-gap-calm",
  "structure",
  "Uzupełnij odpowiedzi: según, no he dicho, opciones.",
  "Trzy spokojne zdania.",
  "¿___ quién? ___ eso. Hay más ___.",
  [["Según"], ["No he dicho"], ["opciones"]],
);
b.gap(
  "es-c2-u8b-gap-subj",
  "structure",
  "Wstaw subjuntivo: ser, funcionar.",
  "Podmiot i zaprzeczenie.",
  "Que ___ natural no significa que ___.",
  [["sea"], ["funcione"]],
);
b.tf(
  "es-c2-u8b-conclusion",
  "structure",
  "Jeśli argument jest błędny, wniosek na pewno jest fałszywy.",
  "¿Tienes otro?",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u8b-to-nopor",
  "transform",
  "Zapisz z No por + bezokolicznik: Gritas, pero eso no te da la razón.",
  "Tener razón.",
  [
    "No por gritar tienes razón.",
    "No por gritar tienes la razón.",
    "No por gritar tienes más razón.",
  ],
);
b.ta(
  "es-c2-u8b-to-que",
  "transform",
  "Zacznij od Que i użyj no significa que: Es nuevo, pero puede no ser mejor.",
  "Dwa razy sea.",
  ["Que sea nuevo no significa que sea mejor."],
);
b.ta(
  "es-c2-u8b-to-assume",
  "transform",
  "Ujawnij założenie, z Das por hecho que (ja, querer): «¿Cuándo tendrás hijos?»",
  "Kto powiedział, że chcę?",
  ["Das por hecho que quiero tener hijos.", "Das por hecho que quiero hijos."],
);
b.ta(
  "es-c2-u8b-to-agent",
  "transform",
  "Ujawnij sprawcę (el banco): Se han cometido errores.",
  "Pretérito perfecto.",
  ["El banco ha cometido errores."],
);
b.ta(
  "es-c2-u8b-to-straw",
  "transform",
  "Odpowiedz na chochoła, z No he dicho que + subjuntivo (la pulsera, ser inútil).",
  "Prostujesz.",
  ["No he dicho que la pulsera sea inútil.", "No he dicho que sea inútil."],
);
b.ta("es-c2-u8b-fix-deque", "transform", "Popraw: Doy por hecho de que vendréis.", "Dequeísmo.", [
  "Doy por hecho que vendréis.",
]);
// SONAR
b.mc(
  "es-c2-u8b-sound-who",
  "sound",
  "Jak powiedzieć ¿Según quién?, żeby nie zaatakować?",
  "Ciekawość.",
  ["Krótko i z lekkim wzniesieniem", "Sylaba po sylabie, z naciskiem", "Głośno i kilka razy"],
);
b.mc(
  "es-c2-u8b-sound-osea",
  "sound",
  "Co często zapowiada przeciągłe O sea, que…?",
  "Uwaga na słomę.",
  ["Przekręcenie twoich słów", "Szczere przeprosiny", "Koniec rozmowy"],
);
b.tf(
  "es-c2-u8b-sound-hinge",
  "sound",
  "W No por repetirlo es más cierto naturalna mała pauza wypada po repetirlo.",
  "Zawias.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u8b-culture-stairs",
  "culture",
  "Ogłoszenie: dlaczego M. G. nie ma już kłopotu ze schodami?",
  "Vivo en un bajo.",
  ["Mieszka na parterze.", "Bransoletka ją wyleczyła.", "Zamontowano windę."],
);
b.mc(
  "es-c2-u8b-culture-73",
  "culture",
  "Ogłoszenie: czego naprawdę dotyczy 73 %?",
  "Letra pequeña.",
  ["Urody opakowania", "Ulgi w bólu", "Zadowolenia lekarzy"],
);
b.tf(
  "es-c2-u8b-culture-authority",
  "culture",
  "Powołanie się na specjalistę zawsze jest błędem logicznym.",
  "Pytaj o ogniwa.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u8b-write-ad",
  "express",
  "Napisz przesadną reklamę bezużytecznego przedmiotu z co najmniej pięcioma chwytami, a potem dopisek drobnym drukiem, który wszystko wyjaśnia.",
  "Sprawdź: pytanie z założeniem, bezimienni eksperci, procent bez odniesienia, pośpiech, fałszywa alternatywa.",
  "¿Todavía bebes agua normal? Los expertos llevan años advirtiéndolo. Piedra Aqualux: métela en el vaso y notarás hasta un 90 % más de vaso. Mi vecino la probó en marzo y en abril le subieron el sueldo. Las familias que se quieren ya tienen tres. O cuidas de los tuyos, o sigues como hasta ahora. Solo hoy, solo tú, solo cuarenta euros. // Letra pequeña: es una piedra. Los expertos advertían de otra cosa. El vaso parece más lleno porque lo está: hay una piedra dentro. Al vecino le subieron el sueldo, como a toda su empresa. No tragar.",
  ["różnorodność chwytów", "humor", "drobny druk"],
  60,
  170,
  12,
);
b.write(
  "es-c2-u8b-write-kind",
  "express",
  "Bliska osoba kupiła drogi produkt-cud. Napisz do niej wiadomość: bez etykiet i bez wstydu, z jednym no por + bezokolicznik, jednym que + subjuntivo + no significa que i furtką do wyjścia.",
  "Sprawdź: ciepły ton, jedno pytanie, konkretna pomoc.",
  "Tío, me alegro muchísimo de que ya no te duela la rodilla. He estado leyendo sobre la pulsera. Que te encontraras mejor esa semana no significa que fuera por ella: también fuiste al fisio, y ese hombre tiene unas manos de oro. No por ser cara va a hacer más que él. ¿Tú qué notas cuando te la quitas? Si quieres, el sábado miramos juntos cómo se devuelven las otras cinco. A mí también me la colaron una vez con unas zapatillas que adelgazaban. Las tengo aún. Son comodísimas. Un abrazo, Pablo",
  ["ton", "gramatyka", "furtka"],
  55,
  150,
  11,
);
planImages([
  {
    asset: "c2-u8-bracelet.webp",
    prompt:
      "Sunday family lunch in a Valencian dining room: a cheerful middle-aged man proudly holds up his wrist with a shiny magnetic bracelet like a salesman, his sister-in-law raises one eyebrow while serving rice, a couple in their early twenties hide handmade bingo cards under their napkins trying not to laugh, five identical small boxes peek out of a bag by his chair, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 8B", b.save(), "unit 8 total", renumber(8, C2));
