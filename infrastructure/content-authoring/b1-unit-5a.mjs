// Spanish for Polish speakers — B1 unit 5A (No creo que sea verdad: opinions, indicative vs subjunctive) exercises.
//   node infrastructure/content-authoring/b1-unit-5a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u5-debate.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(5, "es-b1-unit-5-opinions", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u5a-listen-topic",
  "perceive",
  "Dialog: o czym dyskutują przyjaciele?",
  "Otra vez se habla de volver a la hora de Londres.",
  [
    "O tym, w jakiej strefie czasowej powinna być Hiszpania.",
    "O cenach biletów na metro.",
    "O nowym serialu.",
  ],
);
b.mc(
  "es-b1-u5a-listen-marta",
  "perceive",
  "Dialog: co uważa Marta?",
  "Creo que vivimos con la hora equivocada desde 1940.",
  [
    "Że od 1940 roku Hiszpania ma złą strefę czasową.",
    "Że wszystko jest w porządku.",
    "Że trzeba wcześniej chodzić spać.",
  ],
);
b.mc(
  "es-b1-u5a-listen-ola-doubt",
  "perceive",
  "Dialog: dlaczego Ola wątpi w historię o Niemczech?",
  "Ese año otros países también cambiaron la hora.",
  [
    "Bo w tym samym roku inne kraje też zmieniły czas.",
    "Bo Franco nie znał Niemiec.",
    "Bo zmiana była dopiero w 1980 roku.",
  ],
);
b.tf(
  "es-b1-u5a-listen-sleep",
  "perceive",
  "Dialog: Ola uważa, że Hiszpanie mało śpią przez strefę czasową.",
  "No es verdad que durmamos poco por culpa de la hora. Dormimos poco porque vemos series.",
  false,
);
b.mc(
  "es-b1-u5a-listen-piotr",
  "perceive",
  "Dialog: od czego Piotr uzależnia swoje zdanie?",
  "Si cambiar la hora significa que el bar cierra antes, no estoy de acuerdo.",
  ["Od tego, czy bar będzie wcześniej zamykany.", "Od pogody w zimie.", "Od zdania Oli."],
);
b.mc(
  "es-b1-u5a-listen-end",
  "perceive",
  "Dialog: jak kończy się dyskusja?",
  "¡Se nos ha escapado el último metro!",
  ["Uciekło im ostatnie metro.", "Javier przyznaje rację Oli.", "Bar zamyka się przed czasem."],
);
// CONECTAR
b.match(
  "es-b1-u5a-match-agree",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "To słowa zgody i sprzeciwu.",
  [
    ["Tienes razón.", "Masz rację."],
    ["No estoy de acuerdo.", "Nie zgadzam się."],
    ["¡Qué va!", "Ależ skąd!"],
    ["Puede ser.", "Możliwe."],
    ["Depende.", "To zależy."],
  ],
);
b.match(
  "es-b1-u5a-match-react",
  "connect",
  "Połącz wypowiedź z najlepszą reakcją.",
  "Zgoda, częściowa zgoda czy sprzeciw?",
  [
    ["Los lunes son el peor día de la semana.", "Exacto, eso es."],
    ["Es mejor no cenar nunca.", "¡Qué va! Para nada."],
    ["El tren es más cómodo que el avión.", "Ya, pero es más lento."],
    ["¿Es mejor vivir en el centro o fuera?", "Depende de tu trabajo."],
  ],
);
b.mc(
  "es-b1-u5a-razon",
  "connect",
  "„Masz rację.” Co wybierasz?",
  "Rację się „ma”, tak jak po polsku.",
  ["Tienes razón.", "Eres razón.", "Estás razón."],
);
b.gap(
  "es-b1-u5a-gap-vocab",
  "connect",
  "Uzupełnij: acuerdo, opinas, razón, opinión.",
  "Zgoda, pytanie o zdanie, racja i własne zdanie.",
  "¿Y tú qué ___? En mi ___, es demasiado caro. Estoy de ___ contigo. En eso tienes ___.",
  [["opinas"], ["opinión"], ["acuerdo"], ["razón"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u5a-gap-creo",
  "structure",
  "Uzupełnij czasownik: indicativo czy subjuntivo? ser, tener (tú), venir (ella), haber.",
  "Twierdzenie czy przeczenie?",
  "Creo que ___ una buena idea. No creo que ___ razón. Me parece que ___ mañana. No pienso que ___ un problema.",
  [["es"], ["tengas"], ["viene"], ["haya"]],
);
b.mc(
  "es-b1-u5a-dont-think",
  "structure",
  "„Nie sądzę, żeby to była prawda.” Co wybierasz?",
  "Po no creo que stoi subjuntivo.",
  ["No creo que sea verdad.", "No creo que es verdad.", "No creo ser verdad."],
);
b.mc(
  "es-b1-u5a-think",
  "structure",
  "„Myślę, że masz rację.” Co wybierasz?",
  "Twierdzenie zostaje w indicativo.",
  ["Pienso que tienes razón.", "Pienso que tengas razón.", "Pienso tener razón."],
);
b.gap(
  "es-b1-u5a-gap-truth",
  "structure",
  "Uzupełnij czasownik cenar (nosotros): indicativo czy subjuntivo?",
  "Stwierdzenie faktu, jego zaprzeczenie i ocena.",
  "Es verdad que ___ muy tarde. No es verdad que ___ muy tarde. Es normal que ___ tarde en verano.",
  [["cenamos"], ["cenemos"], ["cenemos"]],
);
b.match(
  "es-b1-u5a-match-mood",
  "structure",
  "Połącz początek z trybem, którego wymaga.",
  "Stwierdzam, wątpię czy oceniam?",
  [
    ["Está claro que…", "indicativo: stwierdzam fakt"],
    ["No está claro que…", "subjuntivo: wątpię"],
    ["Me parece absurdo que…", "subjuntivo: oceniam"],
    ["Creo que…", "indicativo: wierzę w to"],
  ],
);
b.mc(
  "es-b1-u5a-absurd",
  "structure",
  "„Uważam za absurd, że zamykają tak wcześnie.” Co wybierasz?",
  "Ocena zawsze z subjuntivo.",
  [
    "Me parece absurdo que cierren tan pronto.",
    "Me parece absurdo que cierran tan pronto.",
    "Me parece absurdo que cerrar tan pronto.",
  ],
);
b.gap(
  "es-b1-u5a-gap-judgement",
  "structure",
  "Uzupełnij subjuntivo: no querer (él), haber, estar (vosotros).",
  "Po ocenie zawsze subjuntivo.",
  "Es una pena que no ___ venir. Es lógico que ___ tanta gente en agosto. Es normal que ___ cansados después del viaje.",
  [["quiera"], ["haya"], ["estéis"]],
);
b.mc(
  "es-b1-u5a-general",
  "structure",
  "„Zmienianie czasu dwa razy w roku to absurd.” (ogólnie) Co wybierasz?",
  "Bez konkretnej osoby: bezokolicznik.",
  [
    "Es absurdo cambiar la hora dos veces al año.",
    "Es absurdo que cambiar la hora dos veces al año.",
    "Es absurdo que cambia la hora dos veces al año.",
  ],
);
b.mc(
  "es-b1-u5a-question",
  "structure",
  "Pytasz koleżankę: „Myślisz, że on ma rację?” Co wybierasz?",
  "W pytaniu o opinię zwykle zostaje indicativo.",
  ["¿Crees que tiene razón?", "¿Crees que tener razón?", "¿Crees tiene que razón?"],
);
b.order(
  "es-b1-u5a-order-concede",
  "structure",
  "Ułóż: To prawda, że jest drogo, ale warto.",
  "Najpierw przyznajesz, potem pero.",
  ["Es verdad", "que es caro,", "pero", "merece la pena."],
);
b.gap(
  "es-b1-u5a-gap-prepositions",
  "structure",
  "Uzupełnij przyimkiem: con, en, de.",
  "Zgadzasz się z kimś, w czymś; coś zależy od czegoś.",
  "Estoy de acuerdo ___ Marta. Estamos de acuerdo ___ lo más importante. Todo depende ___ tiempo que haga.",
  [["con"], ["en"], ["del"]],
);
b.mc(
  "es-b1-u5a-depende",
  "structure",
  "„To zależy od ceny.” Co wybierasz?",
  "Depender de; de + el → del.",
  ["Depende del precio.", "Depende en el precio.", "Depende con el precio."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u5a-translate-partly",
  "transform",
  "Napisz po hiszpańsku: W tym masz rację, ale…",
  "Częściowa zgoda: en eso.",
  ["En eso tienes razón, pero…", "En eso tienes razón, pero...", "En eso tienes razón, pero"],
);
b.ta(
  "es-b1-u5a-to-negative",
  "transform",
  "Zaprzecz opinii: Creo que va a llover.",
  "No creo que + subjuntivo; ir → vaya.",
  ["No creo que vaya a llover."],
);
b.ta(
  "es-b1-u5a-to-judgement",
  "transform",
  "Zamień stwierdzenie na ocenę, zacznij od Es una pena que: Es verdad que no puedes venir.",
  "Ocena wymaga subjuntivo.",
  ["Es una pena que no puedas venir."],
);
b.ta(
  "es-b1-u5a-translate-agree",
  "transform",
  "Napisz po hiszpańsku: Zgadzam się z tobą.",
  "Estar de acuerdo con.",
  ["Estoy de acuerdo contigo."],
);
b.ta(
  "es-b1-u5a-translate-doubt",
  "transform",
  "Napisz po hiszpańsku: Nie sądzę, żeby był w domu. (estar)",
  "No creo que + estar w subjuntivo.",
  ["No creo que esté en casa.", "No pienso que esté en casa."],
);
b.ta(
  "es-b1-u5a-translate-normal",
  "transform",
  "Napisz po hiszpańsku: To normalne, że jesteś zmęczona.",
  "Es normal que + estar w subjuntivo.",
  ["Es normal que estés cansada."],
);
// SONAR
b.mc(
  "es-b1-u5a-sound-pero",
  "sound",
  "Es verdad que es caro, pero merece la pena. Gdzie głos idzie w górę?",
  "Sprzeciw zaczyna się wyraźnie.",
  ["Na pero.", "Na es verdad.", "Na caro."],
);
b.mc(
  "es-b1-u5a-sound-first",
  "sound",
  "Jak brzmi pierwsza część: Es verdad que vemos muchas series?",
  "To przyznanie racji, a nie sprzeciw.",
  ["Spokojnie, z opadającą melodią.", "Głośno i z podniesionym głosem.", "Jak pytanie."],
);
b.tf(
  "es-b1-u5a-sound-flat",
  "sound",
  "Płasko wypowiedziane pero sprawia, że sprzeciw brzmi bardziej przekonująco.",
  "Płaskie pero brzmi niepewnie.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u5a-culture-tertulia",
  "culture",
  "Co to jest tertulia w hiszpańskiej telewizji?",
  "Kilka osób przy stole komentuje wydarzenia.",
  ["Program dyskusyjny.", "Teleturniej.", "Serial obyczajowy."],
);
b.mc(
  "es-b1-u5a-culture-time",
  "culture",
  "Jaki czas ma Hiszpania od 1940 roku?",
  "Ten sam co Polska, chociaż leży dalej na zachód.",
  ["Środkowoeuropejski.", "Czas Londynu.", "Czas Lizbony."],
);
b.tf(
  "es-b1-u5a-read-sociologist",
  "culture",
  "Tekst ¿Hora de cambiar la hora?: socjolożka uważa, że po zmianie czasu Hiszpanie będą jeść kolację o siódmej.",
  "Es absurdo que pensemos que, si cambiamos la hora, vamos a cenar a las siete.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u5a-write-opinion",
  "express",
  "Napisz krótki komentarz na forum: czy praca z domu jest lepsza niż w biurze?",
  "Sprawdź: dwie opinie z indicativo, jedno zaprzeczenie z subjuntivo, jedna ocena z subjuntivo, częściowa zgoda z pero.",
  "En mi opinión, trabajar desde casa es más cómodo, pero no creo que sea mejor para todo el mundo. Creo que ahorramos tiempo y dinero, porque no hay que coger el metro. Es verdad que en casa hay más silencio, pero también es cierto que te sientes solo. Me parece una pena que algunas empresas no dejen elegir. Lo ideal, para mí, es trabajar dos o tres días en casa y el resto en la oficina.",
  [
    "dwie opinie z indicativo",
    "zaprzeczenie z subjuntivo",
    "ocena z subjuntivo",
    "częściowa zgoda",
  ],
  50,
  130,
  9,
);
b.write(
  "es-b1-u5a-write-debate",
  "express",
  "Napisz dialog dwóch osób, które mają różne zdanie o telefonach w szkole.",
  "Sprawdź: ¿tú qué opinas?, opinie i zaprzeczenia, częściowa zgoda, zakończenie z humorem.",
  "— ¿Tú qué opinas de los móviles en clase? — Creo que hay que prohibirlos. Los niños no prestan atención. — Ya, pero no creo que el problema sea el móvil. Es normal que se aburran si la clase es aburrida. — En eso tienes razón, pero me parece absurdo que miren TikTok en clase de matemáticas. — Bueno, cada uno tiene su opinión. — Exacto. ¿Me prestas tu móvil? El mío no tiene batería.",
  ["pytanie o zdanie", "opinie i zaprzeczenia", "częściowa zgoda", "zakończenie"],
  45,
  120,
  9,
);
console.log("B1 5A", b.save(), "unit 5 total", renumber(5, B1));

planImages([
  {
    asset: "b1-u5-debate.webp",
    prompt:
      "Four young friends arguing cheerfully around a table in a lively Spanish bar at night, one woman counting arguments on her fingers, a young man pointing at his wristwatch, another woman shrugging, a man laughing, glasses and small plates of tapas on the table, a television on the wall showing only a blurred image, warm light, photorealistic colour photograph, no text, no letters, no numbers, no readable screens, no logos",
  },
]);
