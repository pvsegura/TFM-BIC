// Spanish for Polish speakers — B1 unit 2A (¡Que te vaya bien! wishes, present subjunctive) exercises.
//   node infrastructure/content-authoring/b1-unit-2a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u2-wishes.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(2, "es-b1-unit-2-wishes", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u2a-listen-gift",
  "perceive",
  "Dialog: co przyjaciele dają Sofíi?",
  "Son deseos. Queremos que abras uno cada domingo en Cracovia.",
  [
    "Pudełko z życzeniami, po jednym na każdą niedzielę.",
    "Płaszcz na zimę.",
    "Bilet na samolot w marcu.",
  ],
);
b.mc(
  "es-b1-u2a-listen-ola",
  "perceive",
  "Dialog: czego życzy Ola?",
  "Ojalá encuentres pronto un abrigo de verdad.",
  [
    "Żeby Sofía znalazła ciepły płaszcz.",
    "Żeby Sofía pojechała na plażę.",
    "Żeby Sofía nauczyła się polskiego.",
  ],
);
b.mc(
  "es-b1-u2a-listen-javier",
  "perceive",
  "Dialog: czego Javier nie napisał, choć naprawdę tego chce?",
  "La verdad, yo quiero que vuelvas pronto.",
  ["Żeby Sofía szybko wróciła.", "Żeby Sofía miała szczęście.", "Żeby Sofía znalazła przyjaciół."],
);
b.tf(
  "es-b1-u2a-listen-march",
  "perceive",
  "Dialog: Sofía nie ma zamiaru przyjechać na Fallas.",
  "Yo también espero venir en marzo. ¡Ya he mirado los vuelos!",
  false,
);
b.mc(
  "es-b1-u2a-listen-aunt",
  "perceive",
  "Dialog: kto czeka na Sofíę w Krakowie w niedzielę?",
  "Mi tía vive en Cracovia y quiere que comas con ella el domingo.",
  ["Ciocia Oli.", "Siostra Marty.", "Nowy szef."],
);
// CONECTAR
b.match(
  "es-b1-u2a-match-situations",
  "connect",
  "Połącz sytuację z życzeniem.",
  "Każda okazja ma swoje que + czasownik.",
  [
    ["Kolega jest chory.", "¡Que te mejores!"],
    ["Koleżanka idzie spać.", "¡Que descanses!"],
    ["Ktoś siada do obiadu.", "¡Que aproveche!"],
    ["Przyjaciółka ma urodziny.", "¡Que cumplas muchos más!"],
    ["Brat rusza w podróż.", "¡Que tengas buen viaje!"],
  ],
);
b.match(
  "es-b1-u2a-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "To słownictwo pożegnania.",
  [
    ["la despedida", "pożegnanie"],
    ["el brindis", "toast"],
    ["el deseo", "życzenie"],
    ["echar de menos", "tęsknić"],
    ["agradecer", "podziękować"],
  ],
);
b.mc(
  "es-b1-u2a-exam-wish",
  "connect",
  "Koleżanka ma jutro egzamin. Co jej powiesz?",
  "Salir bien znaczy tu „udać się, pójść dobrze”.",
  ["¡Que te salga bien!", "¡Que aproveche!", "¡Que te mejores!"],
);
b.gap(
  "es-b1-u2a-gap-vocab",
  "connect",
  "Uzupełnij: brindis, menos, olvides, agradezco.",
  "Toast, tęsknota, pamięć i wdzięczność.",
  "Quiero hacer un ___ por los novios. Echo de ___ a mi familia. ¡Que no te ___ de escribirme! Te ___ mucho tu ayuda.",
  [["brindis"], ["menos"], ["olvides"], ["agradezco"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u2a-gap-regular",
  "structure",
  "Uzupełnij subjuntivo: hablar (tú), comer (nosotros), vivir (ellos), trabajar (él).",
  "-ar dostaje e, a -er i -ir dostają a.",
  "Quiero que ___ con ella. Mi abuela quiere que ___ más. Espero que ___ cerca de aquí. Ojalá Dani no ___ el sábado.",
  [["hables"], ["comamos"], ["vivan"], ["trabaje"]],
);
b.gap(
  "es-b1-u2a-gap-yo-stem",
  "structure",
  "Uzupełnij subjuntivo: tener (tú), hacer (nosotros), venir (vosotros), salir (él).",
  "Weź formę yo (tengo, hago…) i zamień -o na końcówkę z a.",
  "¡Que ___ suerte! El profesor quiere que ___ los deberes. Espero que ___ a la fiesta. Ojalá todo ___ bien.",
  [["tengas"], ["hagamos"], ["vengáis"], ["salga"]],
);
b.gap(
  "es-b1-u2a-gap-irregular",
  "structure",
  "Uzupełnij subjuntivo: ser (tú), estar (vosotros), ir (3. osoba), haber (3. osoba).",
  "To czasowniki, których rdzeń nie wynika z formy yo.",
  "Quiero que ___ feliz. Espero que ___ todos bien. ¡Que te ___ bien en el trabajo! Ojalá ___ entradas para el concierto.",
  [["seas"], ["estéis"], ["vaya"], ["haya"]],
);
b.match(
  "es-b1-u2a-match-infinitive",
  "structure",
  "Połącz formę subjuntivo z bezokolicznikiem.",
  "Niektóre formy zupełnie nie przypominają bezokolicznika.",
  [
    ["sepas", "saber"],
    ["vayamos", "ir"],
    ["seáis", "ser"],
    ["dé", "dar"],
    ["haya", "haber"],
  ],
);
b.mc(
  "es-b1-u2a-same-person",
  "structure",
  "„Mam nadzieję, że zdam egzamin.” (o sobie) Co wybierasz?",
  "Osoba się nie zmienia, więc que nie jest potrzebne.",
  ["Espero aprobar el examen.", "Espero que apruebo el examen.", "Espero que apruebes el examen."],
);
b.mc(
  "es-b1-u2a-other-person",
  "structure",
  "„Chcę, żebyś przyszła na moją imprezę.” Co wybierasz?",
  "Dwie różne osoby: que + subjuntivo, bez para.",
  [
    "Quiero que vengas a mi fiesta.",
    "Quiero que vienes a mi fiesta.",
    "Quiero para que vengas a mi fiesta.",
  ],
);
b.mc(
  "es-b1-u2a-fact-or-wish",
  "structure",
  "Które zdanie podaje fakt, a nie pragnienie?",
  "Fakt stoi w indicativo.",
  ["Sofía vuelve en marzo.", "Ojalá Sofía vuelva en marzo.", "Quiero que Sofía vuelva en marzo."],
);
b.mc(
  "es-b1-u2a-ojala",
  "structure",
  "„Oby jutro było słońce!” Co wybierasz?",
  "Po ojalá zawsze subjuntivo: hago → haga.",
  ["¡Ojalá haga sol mañana!", "¡Ojalá hace sol mañana!", "¡Ojalá hacer sol mañana!"],
);
b.gap(
  "es-b1-u2a-gap-choose",
  "structure",
  "Uzupełnij bezokolicznikiem albo subjuntivo: volver (yo), volver (tú), ser (yo), ser (mis hijos).",
  "Sprawdź, czy w obu częściach zdania chodzi o tę samą osobę.",
  "Espero ___ pronto a casa. Espero que tú ___ pronto a casa. De pequeño quería ___ astronauta. Quiero que mis hijos ___ felices.",
  [["volver"], ["vuelvas"], ["ser"], ["sean"]],
);
b.gap(
  "es-b1-u2a-gap-stem-change",
  "structure",
  "Uzupełnij subjuntivo: encontrar (tú), encontrar (nosotros), volver (ellos), volver (vosotros).",
  "W nosotros i vosotros samogłoska się nie zmienia.",
  "Ojalá ___ trabajo. Ojalá ___ mesa en el restaurante. Espero que ___ pronto. Quiero que ___ antes de las diez.",
  [["encuentres"], ["encontremos"], ["vuelvan"], ["volváis"]],
);
b.order(
  "es-b1-u2a-order-aunt",
  "structure",
  "Ułóż: Moja ciocia chce, żebyś zjadła z nią obiad.",
  "Osoba, querer, que i subjuntivo.",
  ["Mi tía", "quiere", "que", "comas", "con ella."],
);
b.mc(
  "es-b1-u2a-usted",
  "structure",
  "Żegnasz się z sąsiadką (usted): „Miłego dnia!” Co wybierasz?",
  "Usted ma formę trzeciej osoby: tenga.",
  ["¡Que tenga un buen día!", "¡Que tengas un buen día!", "¡Que tiene un buen día!"],
);
// TRANSFORMAR
b.ta(
  "es-b1-u2a-split-person",
  "transform",
  "Zmień osobę w drugiej części na tú: Espero llegar a tiempo.",
  "Nowa osoba wymaga que i subjuntivo; pamiętaj o gu.",
  ["Espero que llegues a tiempo.", "Espero que tú llegues a tiempo."],
);
b.ta(
  "es-b1-u2a-to-wish-work",
  "transform",
  "Zamień na życzenie z ¡Que…! (tú): encontrar un buen trabajo.",
  "Encuentras → samogłoska e.",
  ["¡Que encuentres un buen trabajo!", "Que encuentres un buen trabajo."],
);
b.ta(
  "es-b1-u2a-to-want",
  "transform",
  "Połącz w jedno zdanie, zacznij od Quiero que: Ven conmigo.",
  "Imperativo ven zamienia się w subjuntivo.",
  ["Quiero que vengas conmigo."],
);
b.ta(
  "es-b1-u2a-translate-happy",
  "transform",
  "Napisz po hiszpańsku: Mam nadzieję, że jesteście szczęśliwi. (vosotros, ser)",
  "Esperar que + subjuntivo czasownika ser.",
  ["Espero que seáis felices."],
);
b.ta(
  "es-b1-u2a-translate-rain",
  "transform",
  "Napisz po hiszpańsku: Oby nie padało! (llover → llueva)",
  "No stoi między ojalá a czasownikiem.",
  ["¡Ojalá no llueva!", "Ojalá no llueva.", "¡Ojalá que no llueva!"],
);
b.ta(
  "es-b1-u2a-translate-live",
  "transform",
  "Napisz po hiszpańsku: Chcę mieszkać w Hiszpanii.",
  "Ta sama osoba w obu częściach.",
  ["Quiero vivir en España."],
);
b.ta(
  "es-b1-u2a-translate-know",
  "transform",
  "Napisz po hiszpańsku: Chcę, żebyś to wiedział.",
  "Saber w subjuntivo; zaimek lo przed czasownikiem.",
  ["Quiero que lo sepas."],
);
// SONAR
b.gap(
  "es-b1-u2a-sound-spelling",
  "sound",
  "Uzupełnij subjuntivo i uważaj na pisownię: llegar (tú), buscar (él), empezar (la película), sacar (tú).",
  "Dźwięk ma zostać ten sam: gu, qu, c.",
  "Espero que ___ bien a casa. Quiero que Pablo ___ las llaves. Ojalá ___ pronto la película. ¡Que ___ buena nota!",
  [["llegues"], ["busque"], ["empiece"], ["saques"]],
);
b.mc(
  "es-b1-u2a-sound-why-u",
  "sound",
  "Po co jest u w llegue?",
  "Przed e samo g brzmiałoby jak polskie ch.",
  [
    "Żeby g dalej brzmiało jak w llegar.",
    "Żeby wymówić je jako osobną sylabę.",
    "Żeby pokazać akcent.",
  ],
);
b.tf(
  "es-b1-u2a-sound-empiece",
  "sound",
  "W empieza i empiece litery z i c oznaczają ten sam dźwięk.",
  "Zmienia się tylko zapis, bo przed e pisze się c.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u2a-culture-grapes",
  "culture",
  "Co Hiszpanie jedzą o północy w sylwestra?",
  "Jedno na każde uderzenie zegara.",
  ["Dwanaście winogron.", "Dwanaście oliwek.", "Kawałek turrónu."],
);
b.mc(
  "es-b1-u2a-read-aunt",
  "culture",
  "Tekst El primer domingo: co ciocia Oli dała Sofíi na drogę?",
  "Me puso un tarro de sopa en la mochila.",
  ["Słoik zupy.", "Ciepły płaszcz.", "Słownik polski."],
);
b.tf(
  "es-b1-u2a-read-colleagues",
  "culture",
  "Tekst El primer domingo: koledzy z pracy chcą, żeby Sofía codziennie uczyła się jednego polskiego słowa.",
  "Quieren que aprenda una palabra polaca al día.",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u2a-write-card",
  "express",
  "Przyjaciel wyjeżdża na rok do Argentyny. Napisz mu kartkę pożegnalną z życzeniami.",
  "Sprawdź: co najmniej trzy razy ¡Que + subjuntivo!, raz ojalá, raz quiero que albo espero que i raz espero + bezokolicznik.",
  "Querido Tomás: ¡qué rápido ha llegado el día! Te deseo lo mejor en Buenos Aires. Que tengas mucha suerte, que conozcas a gente interesante y que aprendas a bailar tango de verdad. Ojalá encuentres un piso con terraza. Quiero que me escribas todas las semanas y que me mandes fotos. Espero ir a verte en primavera. Te voy a echar mucho de menos. ¡Que te vaya muy bien! Un abrazo fuerte, Kasia.",
  ["trzy życzenia z que", "ojalá", "quiero que albo espero que", "espero + bezokolicznik"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u2a-write-toast",
  "express",
  "Napisz krótki toast na ślub albo urodziny bliskiej osoby.",
  "Sprawdź: zwrot do gości, jedno wspomnienie w czasach przeszłych, życzenia w subjuntivo, zakończenie ¡Por…!",
  "¡Un momento, por favor! Conocí a Laura hace diez años, el primer día de universidad. Ella había perdido la mochila y yo había perdido el autobús. Desde entonces hemos reído mucho juntas. Laura, Pablo: os deseo una vida larga y divertida. Que seáis muy felices, que viajéis mucho y que siempre tengáis tiempo para los amigos. ¡Por los novios!",
  ["zwrot do gości", "wspomnienie", "życzenia w subjuntivo", "zakończenie toastu"],
  40,
  110,
  8,
);
console.log("B1 2A", b.save(), "unit 2 total", renumber(2, B1));

planImages([
  {
    asset: "b1-u2-wishes.webp",
    prompt:
      "Farewell party in a cosy living room, a young woman moved to tears and smiling as she opens a cardboard box full of small folded blank paper notes, her young friends, men and women, standing around her raising glasses, a suitcase standing next to the sofa, string lights, warm evening light, photorealistic colour photograph, no text, no letters, no numbers, no writing on the notes, no banners, no logos",
  },
]);
