// Spanish for Polish speakers — B2 unit 2A (Me pidió que fuera: reported requests; correlación de tiempos,
// decir que + indicativo / subjuntivo) exercises.
//   node infrastructure/content-authoring/b2-unit-2a.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u2-phone.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(2, "es-b2-unit-2-requests", 0, B2);
// PERCIBIR
b.mc("es-b2-u2a-listen-news", "perceive", "Dialog: jaką wiadomość ma Ola?", "¡Me lo han dado!", [
  "Dostała pracę w Walencji.",
  "Nie dostała pracy.",
  "Musi iść na drugą rozmowę.",
]);
b.mc(
  "es-b2-u2a-listen-contract",
  "perceive",
  "Dialog: o co poprosiła dyrektorka?",
  "Me pidió que le enviara…",
  [
    "Żeby Ola wysłała podpisaną umowę przed środą i zaczęła 1 marca.",
    "Żeby Ola przyjechała jutro.",
    "Żeby Ola obniżyła wymagania finansowe.",
  ],
);
b.mc(
  "es-b2-u2a-listen-flat",
  "perceive",
  "Dialog: co poradziła dyrektorka w sprawie mieszkania?",
  "Me recomendó que buscara…",
  [
    "Żeby szukała na Ruzafie i nic nie podpisywała bez obejrzenia.",
    "Żeby zamieszkała w hotelu.",
    "Żeby wynajęła mieszkanie przez internet.",
  ],
);
b.mc(
  "es-b2-u2a-listen-mother",
  "perceive",
  "Dialog: jak zareagowała mama Oli?",
  "Primero… Luego…",
  [
    "Była dumna, ale poprosiła, żeby Ola nie wyjeżdżała tak daleko.",
    "Była zła i nie chciała rozmawiać.",
    "Od razu chciała przyjechać do Walencji.",
  ],
);
b.mc(
  "es-b2-u2a-listen-moreno",
  "perceive",
  "Dialog: o co poprosiła pani Moreno?",
  "Hasta finales de febrero…",
  [
    "Żeby Ola została do końca lutego i przyuczyła nową osobę.",
    "Żeby Ola odeszła od razu.",
    "Żeby Ola pracowała zdalnie z Walencji.",
  ],
);
b.tf(
  "es-b2-u2a-listen-sofa",
  "perceive",
  "Dialog: Ola zgadza się zostawić Marcie kanapę.",
  "El sofá es tuyo.",
  true,
);
// CONECTAR
b.match(
  "es-b2-u2a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["firmar un contrato", "podpisać umowę"],
    ["formar a alguien", "przyuczyć kogoś"],
    ["a finales de", "pod koniec"],
    ["el preaviso", "okres wypowiedzenia"],
  ],
);
b.mc(
  "es-b2-u2a-enhorabuena",
  "connect",
  "Przyjaciółka zdała egzamin na prawo jazdy. Co mówisz?",
  "Sukces.",
  ["¡Enhorabuena!", "¡Buen provecho!", "¡Que aproveche!"],
);
b.mc(
  "es-b2-u2a-tomarse",
  "connect",
  "Co znaczy ¿Cómo se lo ha tomado?",
  "Tomarse algo bien / mal.",
  ["Jak to przyjął?", "Co wypił?", "Ile to zajęło?"],
);
b.tf(
  "es-b2-u2a-formar",
  "connect",
  "Formar a la persona nueva znaczy „przeszkolić nową osobę”.",
  "La formación.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u2a-pidio",
  "structure",
  "„Poprosiła, żebym zaczęła w marcu.” Co wybierasz?",
  "Pasado + que + imperfecto de subjuntivo.",
  [
    "Me pidió que empezara en marzo.",
    "Me pidió que empiezo en marzo.",
    "Me pidió que empezaría en marzo.",
  ],
);
b.mc(
  "es-b2-u2a-present-request",
  "structure",
  "„Proszę cię, żebyś mi pomógł.” Co wybierasz?",
  "Te pido + presente de subjuntivo.",
  ["Te pido que me ayudes.", "Te pido que me ayudaras.", "Te pido que me ayudas."],
);
b.match(
  "es-b2-u2a-match-correlation",
  "structure",
  "Połącz teraźniejszość z przeszłością.",
  "Presente → imperfecto de subjuntivo.",
  [
    ["Me pide que vaya.", "Me pidió que fuera."],
    ["Quiere que firme.", "Quería que firmara."],
    ["Es necesario que vengas.", "Era necesario que vinieras."],
    ["Me dice que no salga.", "Me dijo que no saliera."],
  ],
);
b.gap(
  "es-b2-u2a-gap-forms",
  "structure",
  "Uzupełnij imperfecto de subjuntivo: quedarse (yo), buscar (yo), no firmar (yo).",
  "Po pidió / recomendó / dijo + polecenie.",
  "Me pidió que me ___ hasta febrero. Me recomendó que ___ piso cerca. Me dijo que no ___ nada sin verlo.",
  [["quedara"], ["buscara"], ["firmara"]],
);
b.mc(
  "es-b2-u2a-info",
  "structure",
  "Które zdanie przekazuje informację, a nie polecenie?",
  "Decir que + indicativo.",
  ["Me dijo que llegaba tarde.", "Me dijo que llegara pronto.", "Me dijo que no llegara tarde."],
);
b.mc(
  "es-b2-u2a-order",
  "structure",
  "„Powiedziała mi, żebym był spokojny.” Co wybierasz?",
  "Polecenie: subjuntivo.",
  [
    "Me dijo que estuviera tranquilo.",
    "Me dijo que estaba tranquilo.",
    "Me dijo que estaré tranquilo.",
  ],
);
b.gap(
  "es-b2-u2a-gap-decir",
  "structure",
  "Uzupełnij: ser (informacja, imperfecto), alquilar (polecenie, nosotros), empezar (informacja, ella).",
  "Że = indicativo, żeby = subjuntivo.",
  "Nos dijeron que el piso ___ caro y que no lo ___. Ola me dijo que ___ en marzo.",
  [["era"], ["alquiláramos"], ["empezaba"]],
);
b.mc(
  "es-b2-u2a-conditional-main",
  "structure",
  "„Wolałbym, żebyś została.” Co wybierasz?",
  "Condicional + que + imperfecto de subjuntivo.",
  ["Preferiría que te quedaras.", "Preferiría que te quedes.", "Preferiría que te quedarías."],
);
b.tf(
  "es-b2-u2a-era-necesario",
  "structure",
  "Era necesario que vinieras to poprawne zdanie.",
  "Era + que + imperfecto de subjuntivo.",
  true,
);
b.tf(
  "es-b2-u2a-quiso-indicative",
  "structure",
  "Po quería que może stać indicativo: Quería que me quedaba.",
  "Chcieć czegoś od kogoś = subjuntivo.",
  false,
);
b.order(
  "es-b2-u2a-order-recomendo",
  "structure",
  "Ułóż: Poradziła mi, żebym szukała mieszkania na Ruzafie.",
  "Me recomendó que…",
  ["Me recomendó", "que buscara", "piso", "en Ruzafa."],
);
b.order(
  "es-b2-u2a-order-madre",
  "structure",
  "Ułóż: Mama poprosiła, żebym nie wyjeżdżała tak daleko.",
  "No + subjuntivo.",
  ["Mi madre", "me pidió", "que no me fuera", "tan lejos."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u2a-to-past",
  "transform",
  "Przenieś do przeszłości: Mi jefe me pide que haga el informe. → Ayer mi jefe…",
  "Me pidió que…",
  [
    "Ayer mi jefe me pidió que hiciera el informe.",
    "Ayer mi jefe me pidió que hiciese el informe.",
  ],
);
b.ta(
  "es-b2-u2a-report-imperative",
  "transform",
  "Przekaż polecenie z wczoraj: „¡Llámame mañana!”, me dijo Marta. → Marta me dijo que…",
  "Dijo que + imperfecto de subjuntivo.",
  [
    "Marta me dijo que la llamara al día siguiente.",
    "Marta me dijo que la llamase al día siguiente.",
  ],
);
b.ta(
  "es-b2-u2a-report-negative",
  "transform",
  "Przekaż: „No firmes nada sin ver el piso”, me dijo la directora. → La directora me dijo que…",
  "No + imperfecto de subjuntivo.",
  [
    "La directora me dijo que no firmara nada sin ver el piso.",
    "La directora me dijo que no firmase nada sin ver el piso.",
  ],
);
b.ta(
  "es-b2-u2a-translate-wanted",
  "transform",
  "Powiedz po hiszpańsku: Rodzice chcieli, żebym studiował medycynę.",
  "Querían que…",
  ["Mis padres querían que estudiara medicina.", "Mis padres querían que estudiase medicina."],
);
b.ta(
  "es-b2-u2a-fix-error",
  "transform",
  "Popraw błąd: Me recomendaron que alquilo un piso pequeño.",
  "Recomendar que + subjuntivo.",
  [
    "Me recomendaron que alquilara un piso pequeño.",
    "Me recomendaron que alquilase un piso pequeño.",
  ],
);
b.ta(
  "es-b2-u2a-fix-present",
  "transform",
  "Popraw błąd Marty: Solo te pido que me dejaras el sofá.",
  "Te pido + presente de subjuntivo.",
  ["Solo te pido que me dejes el sofá."],
);
// SONAR
b.mc("es-b2-u2a-sound-pidio", "sound", "Która forma ma akcent na ostatniej sylabie?", "Tylda.", [
  "pidió",
  "pidiera",
  "pidieron",
]);
b.mc("es-b2-u2a-sound-pidiera", "sound", "Jak wymawiasz pidiera?", "Ie to jedna sylaba.", [
  "[pi-DIE-ra]",
  "[pi-di-E-ra]",
  "[PI-die-ra]",
]);
b.tf(
  "es-b2-u2a-sound-dijera",
  "sound",
  "W dijera j brzmi jak polskie ch, a akcent pada na -je-.",
  "di-CHE-ra.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u2a-culture-padron",
  "culture",
  "Tekst: po co Ola musi się zameldować (empadronarse)?",
  "Sin el padrón…",
  [
    "Bez meldunku nie zapisze się do publicznego ośrodka zdrowia.",
    "Bez meldunku nie podpisze umowy o pracę.",
    "Bez meldunku nie kupi biletu na pociąg.",
  ],
);
b.mc(
  "es-b2-u2a-culture-father",
  "culture",
  "Tekst: o co poprosił Olę tata?",
  "Que no le contara a mi madre…",
  [
    "Żeby nie mówiła mamie, ile kosztuje wynajem w Walencji.",
    "Żeby wróciła do Polski.",
    "Żeby kupiła mieszkanie.",
  ],
);
b.tf(
  "es-b2-u2a-culture-preaviso",
  "culture",
  "Według tekstu Ola ma w umowie dwa miesiące wypowiedzenia.",
  "Quince días.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u2a-write-change",
  "express",
  "Opowiedz o ważnej zmianie w twoim życiu: o co cię proszono, co ci radzono i co ci kazano.",
  "Sprawdź: me pidió / me recomendó / quería que + imperfecto de subjuntivo; jedno decir que + indicativo (informacja) i jedno decir que + subjuntivo (polecenie).",
  "Cuando decidí estudiar en España, todos me dieron consejos. Mi madre me pidió que la llamara cada domingo y mi padre quería que estudiara algo útil, como Economía. Mi profesora de español me recomendó que viviera con estudiantes españoles para practicar. Mi abuela me dijo que en España hacía mucho calor y me dijo que me llevara crema solar. Al final, estudié Turismo y llamo a mi madre cada domingo.",
  [
    "pidió / quería / recomendó que",
    "imperfecto de subjuntivo",
    "decir que + indicativo",
    "decir que + subjuntivo",
  ],
  50,
  110,
  9,
);
b.write(
  "es-b2-u2a-write-message",
  "express",
  "Napisz wiadomość do kolegi, który nie był na zebraniu: przekaż, co powiedział szef i o co poprosił każdego z was.",
  "Sprawdź: dijo que + indicativo dla informacji, pidió / dijo que + imperfecto de subjuntivo dla próśb, zmiana zaimków.",
  "¡Hola, Javier! Te cuento lo de la reunión. El jefe dijo que el cliente de Sevilla estaba muy contento y que el proyecto continuaba. A ti te pidió que prepararas el presupuesto antes del viernes. A Carmen le dijo que llamara al hotel para cambiar las fechas, y a mí me pidió que organizara la cena con el cliente. Ah, y nos dijo que no llegáramos tarde el lunes, porque viene el director. ¡Hasta mañana!",
  [
    "dijo que + indicativo",
    "pidió que + subjuntivo",
    "dijo que + subjuntivo",
    "zaimki: a ti te, a mí me",
  ],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u2-phone.webp",
    prompt:
      "Friday evening in a cosy Madrid flat, a young blonde woman sits cross-legged on a sofa with a laptop showing a blank document and a printed contract with a pen beside her, talking excitedly on the phone with a big smile and gesturing with her free hand; a mug of tea on the coffee table, warm lamp light, a city window at dusk, photorealistic colour photograph, no text, no letters, no readable documents or screens, no logos",
  },
]);
console.log("B2 2A", b.save(), "unit 2 total", renumber(2, B2));
