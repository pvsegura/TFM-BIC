// Spanish for Polish speakers — B2 unit 7A (¿Qué pasa, tía?: colloquial Spanish; currar, pasta, flipar, molar, ser un
// rollo, estar hecho polvo; muletillas o sea, en plan, es que, ¿sabes?, bueno, pues; tú / usted; fast speech) exercises.
//   node infrastructure/content-authoring/b2-unit-7a.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u7-canas.webp arrives
// (b2-u7-piwko.webp is the pl-es 7A photo, kept here so all B2 prompts live in plan.json).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(7, "es-b2-unit-7-colloquial", 0, B2);
// PERCIBIR
b.mc(
  "es-b2-u7a-listen-invite",
  "perceive",
  "Dialog: dlaczego Dani stawia piwo?",
  "Hoy he cobrado.",
  ["Bo dziś dostał wypłatę.", "Bo ma urodziny.", "Bo skończył staż."],
);
b.mc(
  "es-b2-u7a-listen-tired",
  "perceive",
  "Dialog: dlaczego Marta chce wypić tylko jedno piwo?",
  "Estoy hecha polvo.",
  ["Bo jest bardzo zmęczona po tygodniu pracy.", "Bo jutro pracuje.", "Bo nie lubi piwa."],
);
b.mc(
  "es-b2-u7a-listen-report",
  "perceive",
  "Dialog: co Andrés myślał o raporcie Daniego?",
  "Estaba flipando.",
  ["Był pod wielkim wrażeniem.", "Był zły.", "Jeszcze go nie przeczytał."],
);
b.mc(
  "es-b2-u7a-listen-formal",
  "perceive",
  "Dialog: co Dani mówi o hiszpańskim Marty?",
  "Muy formal.",
  ["Że mówi bardzo dobrze, ale zbyt formalnie.", "Że ma silny akcent.", "Że mówi za szybko."],
);
b.tf(
  "es-b2-u7a-listen-usted",
  "perceive",
  "Dialog: w biurze wszyscy mówią do pani od sprzątania na ty.",
  "Setenta años.",
  false,
);
b.tf("es-b2-u7a-listen-concert", "perceive", "Dialog: koncert jest za darmo.", "Es gratis.", true);
// CONECTAR
b.match(
  "es-b2-u7a-match-vocab",
  "connect",
  "Połącz słowo potoczne z neutralnym.",
  "Potoczne → neutralne.",
  [
    ["currar", "trabajar"],
    ["la pasta", "el dinero"],
    ["ser un rollo", "ser aburrido"],
    ["echar la bronca", "regañar"],
  ],
);
b.mc("es-b2-u7a-hecho-polvo", "connect", "Co znaczy Estoy hecho polvo?", "Proch.", [
  "Jestem padnięty.",
  "Jestem brudny.",
  "Jestem chory na alergię.",
]);
b.mc(
  "es-b2-u7a-apunto",
  "connect",
  "Kolega proponuje wyjście w sobotę i chcesz iść. Co mówisz?",
  "Zapisuję się.",
  ["¡Me apunto!", "¡Me apunta!", "¡Me apuntas!"],
);
b.tf(
  "es-b2-u7a-tia",
  "connect",
  "Między młodymi ludźmi tía może znaczyć „stara”, a nie tylko „ciocia”.",
  "Tío / tía.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u7a-es-que",
  "structure",
  "Spóźniłaś się i tłumaczysz się koledze. Co mówisz?",
  "Wymówka.",
  [
    "Perdona, es que había mucho tráfico.",
    "Perdona, o sea había mucho tráfico.",
    "Perdona, pues había mucho tráfico, ¿no?",
  ],
);
b.mc("es-b2-u7a-o-sea", "structure", "Które zdanie używa o sea do wyjaśnienia?", "Czyli.", [
  "No tengo coche, o sea, que voy en bus.",
  "O sea, ¡hola!",
  "Me gusta o sea el café.",
]);
b.match("es-b2-u7a-match-muletillas", "structure", "Połącz wypełniacz z funkcją.", "Muletillas.", [
  ["o sea", "wyjaśnienie"],
  ["es que", "wymówka, przyczyna"],
  ["¿sabes?", "szukanie zgody"],
  ["pues", "początek reakcji"],
]);
b.mc(
  "es-b2-u7a-molar",
  "structure",
  "„Podobają mi się twoje buty.” Co wybierasz?",
  "Molar jak gustar.",
  ["Me molan tus zapatillas.", "Me mola tus zapatillas.", "Molo tus zapatillas."],
);
b.gap(
  "es-b2-u7a-gap-hecho",
  "structure",
  "Uzupełnij formą hecho z uzgodnieniem: Marta, Dani, Ola i Marta.",
  "Hecho / hecha / hechas.",
  "Marta está ___ polvo. Dani está ___ polvo. Ola y Marta están ___ polvo.",
  [["hecha"], ["hecho"], ["hechas"]],
);
b.mc(
  "es-b2-u7a-usted",
  "structure",
  "Idziesz pierwszy raz do lekarza, starszego pana. Jak zaczynasz?",
  "Rejestr.",
  [
    "Buenos días, doctor. ¿Puedo hacerle una pregunta?",
    "¿Qué pasa, tío? ¿Te puedo preguntar algo?",
    "Oye, doctor, mola tu consulta.",
  ],
);
b.mc(
  "es-b2-u7a-tutear",
  "structure",
  "Jak powiesz komuś, że może mówić do ciebie na ty?",
  "Tutear.",
  ["Puedes tutearme.", "Puedes usted tú.", "Háblame de usted."],
);
b.gap(
  "es-b2-u7a-gap-colloquial",
  "structure",
  "Uzupełnij słowem potocznym: currar, pasta, flipar (pretérito indefinido, yo).",
  "Słownictwo z jednostki.",
  "Mañana no puedo salir, tengo que ___. No tengo ___ para el concierto. Cuando vi el precio, ___.",
  [["currar"], ["pasta"], ["flipé"]],
);
b.tf(
  "es-b2-u7a-registro",
  "structure",
  "¿Qué pasa, tía? to dobre powitanie w urzędzie.",
  "Rejestr.",
  false,
);
b.tf(
  "es-b2-u7a-latam",
  "structure",
  "W Ameryce Łacińskiej usted jest zwykle częstsze niż w Hiszpanii.",
  "Usted.",
  true,
);
b.order(
  "es-b2-u7a-order-polvo",
  "structure",
  "Ułóż: Dobra, ale tylko jedno, bo jestem padnięta.",
  "Que = bo.",
  ["Vale,", "pero solo una,", "que estoy", "hecha polvo."],
);
b.order(
  "es-b2-u7a-order-plan",
  "structure",
  "Ułóż: Słuchajcie, podoba wam się plan na jutro?",
  "Molar.",
  ["Oye,", "¿os mola", "el plan", "de mañana?"],
);
// TRANSFORMAR
b.ta(
  "es-b2-u7a-to-neutral-1",
  "transform",
  "Powiedz neutralnie: Esta semana he currado un montón.",
  "Trabajar, mucho.",
  ["Esta semana he trabajado mucho.", "Esta semana he trabajado muchísimo."],
);
b.ta(
  "es-b2-u7a-to-neutral-2",
  "transform",
  "Powiedz neutralnie: La reunión ha sido un rollo.",
  "Aburrido.",
  ["La reunión ha sido aburrida.", "La reunión ha sido muy aburrida."],
);
b.ta(
  "es-b2-u7a-to-colloquial",
  "transform",
  "Powiedz potocznie: No tengo dinero para el viaje.",
  "Pasta.",
  ["No tengo pasta para el viaje."],
);
b.ta(
  "es-b2-u7a-translate-cool",
  "transform",
  "Powiedz po hiszpańsku potocznie: Ten koncert będzie odlotowy!",
  "Una pasada.",
  ["¡Este concierto va a ser una pasada!", "¡El concierto va a ser una pasada!"],
);
b.ta(
  "es-b2-u7a-translate-scold",
  "transform",
  "Powiedz po hiszpańsku potocznie: Szef mnie zrugał.",
  "Echar la bronca.",
  [
    "El jefe me echó la bronca.",
    "El jefe me ha echado la bronca.",
    "Mi jefe me echó la bronca.",
    "Mi jefe me ha echado la bronca.",
  ],
);
b.ta(
  "es-b2-u7a-fix-error",
  "transform",
  "Popraw błąd (mówi kobieta): Estoy hecho polvo, me molan dormir.",
  "Uzgodnienie, molar + bezokolicznik.",
  ["Estoy hecha polvo, me mola dormir."],
);
// SONAR
b.mc("es-b2-u7a-sound-pa", "sound", "Jak w szybkiej mowie brzmi Voy para casa?", "Skrót.", [
  "[boj-pa-KA-sa]",
  "[boj-pa-ra-KA-sa], zawsze pełne",
  "[boj-KA-sa], bez para",
]);
b.mc(
  "es-b2-u7a-sound-ado",
  "sound",
  "Jak często brzmi cansado w mowie potocznej?",
  "Końcówka -ado.",
  ["[kan-SAO]", "[KAN-sa-do]", "[kan-sa-DO]"],
);
b.tf(
  "es-b2-u7a-sound-writing",
  "sound",
  "W formalnym piśmie można pisać pa' zamiast para.",
  "Pismo.",
  false,
);
// CULTURA
b.mc(
  "es-b2-u7a-culture-dictionary",
  "culture",
  "Tekst: co zrobił Dani dla Marty?",
  "Una servilleta.",
  ["Napisał jej słowniczek na serwetce.", "Kupił jej słownik.", "Wysłał jej listę słów mailem."],
);
b.mc(
  "es-b2-u7a-culture-hardest",
  "culture",
  "Tekst: co według Marty jest najtrudniejsze?",
  "No son las palabras…",
  ["Wiedzieć, kiedy używać słów potocznych.", "Zapamiętać nowe słowa.", "Wymowa."],
);
b.tf("es-b2-u7a-culture-cana", "culture", "Caña to małe piwo z beczki.", "Bar.", true);
// EXPRESAR
b.write(
  "es-b2-u7a-write-message",
  "express",
  "Napisz potoczną wiadomość do przyjaciela o swoim tygodniu i zaproponuj wyjście.",
  "Sprawdź: currar, estar hecho polvo, ser un rollo, flipar, molar, ¿quedamos?, me apunto, dwa wypełniacze (o sea, es que, ¿sabes?).",
  "¡Hola, tía! ¿Qué tal? Yo estoy hecha polvo. Esta semana he currado un montón, ¿sabes? La reunión del martes fue un rollo, pero el jefe me felicitó y flipé. O sea, que estoy contenta. ¿Quedamos el sábado? Hay un concierto en la playa y me mola un montón el grupo. Es gratis, así que no necesitas pasta. ¡Va a ser una pasada! Dime algo. Besos, Marta",
  [
    "estar hecho polvo / currar",
    "ser un rollo / flipar",
    "molar / una pasada",
    "o sea / es que / ¿sabes?",
  ],
  50,
  110,
  9,
);
b.write(
  "es-b2-u7a-write-two-versions",
  "express",
  "Opowiedz o tym samym problemie dwa razy: najpierw przyjacielowi (potocznie), potem szefowi (neutralnie).",
  "Sprawdź: w pierwszej wersji słowa potoczne i wypełniacze, w drugiej usted albo neutralne tú, pełne formy i brak potocznych słów.",
  "A un amigo: «Tío, es que estoy hecho polvo. El ordenador se ha roto otra vez y he currado hasta las diez. ¡Qué rollo!». Al jefe: «Buenos días, Andrés. Te escribo porque el ordenador ha vuelto a estropearse y ayer tuve que trabajar hasta las diez para terminar el informe. ¿Podríamos pedir uno nuevo? Gracias».",
  ["versión coloquial", "muletillas", "versión neutra", "sin coloquialismos"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "b2-u7-canas.webp",
    prompt:
      "Friday evening on a lively bar terrace in the Ruzafa neighbourhood of Valencia: a young dark-haired Spanish woman, a blonde friend and a young man in his early twenties with curly hair laughing and gesturing as he talks, small glasses of draught beer and little tapas plates on a metal table, string lights and colourful old building facades behind, photorealistic colour photograph, no text, no letters, no readable signs, no logos",
  },
  {
    asset: "b2-u7-piwko.webp",
    prompt:
      "Friday evening at a busy beer garden by the Vistula river in Warsaw: a young blonde Polish woman, a dark-haired Spanish woman and a young man in his early twenties with a cap laughing on deck chairs, glasses of beer and a paper tray of zapiekanka on a wooden table, sunset over the river and a bridge in the background, photorealistic colour photograph, no text, no letters, no readable signs, no logos",
  },
]);
console.log("B2 7A", b.save(), "unit 7 total", renumber(7, B2));
