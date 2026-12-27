// Spanish for Polish speakers — C2 final exam (own model, not an official exam), unit 12B.
//   node infrastructure/content-authoring/c2-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const x = kit(12, "es-c2-unit-12-exam", 2000, C2);
const P1 = "Egzamin C2 · Część 1 (czytanie). ";
const P2 = "Egzamin C2 · Część 2 (słuchanie). ";
const P3 = "Egzamin C2 · Część 3 (gramatyka i styl). ";
const P4 = "Egzamin C2 · Część 4 (pisanie). ";
const mc = (id, part, prompt, hint, options) =>
  x.mc(`es-exam-c2-${id}`, "review", part + prompt, hint, options);
const tf = (id, part, prompt, hint, value) =>
  x.tf(`es-exam-c2-${id}`, "review", part + prompt, hint, value);
const gap = (id, prompt, hint, text, answers) =>
  x.gap(`es-exam-c2-${id}`, "review", P3 + prompt, hint, text, answers);

// CZĘŚĆ 1 — CZYTANIE (12)
mc("r1-voice", P1, "Tekst 1: czyje są słowa „¡Un gimnasio!”?", "Bez cudzysłowu.", [
  "To myśl Remedios, wpleciona w narrację.",
  "To opinia autora artykułu.",
  "To okrzyk don Julia.",
]);
mc("r1-narrator", P1, "Tekst 1: co wie narrator?", "Nueve meses después…", [
  "Zna myśli obojga i przyszłość.",
  "Tylko to, co widać z ulicy.",
  "Tyle samo co Remedios.",
]);
mc(
  "r1-flowers",
  P1,
  "Tekst 1: co naprawdę wnosi odpowiedź „Al menos huelen”?",
  "No olían a nada.",
  [
    "Daje do zrozumienia, że prezent jest skromny.",
    "Chwali piękny zapach.",
    "Prosi o inne kwiaty.",
  ],
);
tf(
  "r1-later",
  P1,
  "Tekst 1: Remedios nigdy więcej nie wejdzie do tego budynku.",
  "Una pesa de cuatro kilos.",
  false,
);
mc("r2-uno", P1, "Tekst 2: kim jest „uno” z pierwszego zdania?", "Maska felietonisty.", [
  "To sam autor, ukryty za uogólnieniem.",
  "To jego hydraulik.",
  "To konkretny znajomy.",
]);
mc("r2-punctual", P1, "Tekst 2: jaki zarzut stawia autor punktualnym?", "Mirando una puerta.", [
  "Czekając, mają czas oceniać innych.",
  "Zawsze przychodzą spoceni.",
  "Nie noszą zegarka.",
]);
mc("r2-turn", P1, "Tekst 2: na czym polega zwrot w ostatnim akapicie?", "Ahora bien…", [
  "Autor staje się ofiarą własnej teorii.",
  "Autor zmienia zawód.",
  "Hydraulik okazuje się punktualny.",
]);
tf(
  "r2-ending",
  P1,
  "Tekst 2: autor kończy wprost sformułowaną nauką moralną.",
  "Le ofrecí un café.",
  false,
);
mc("r3-loans", P1, "Tekst 3: jak zmieniła się liczba wypożyczeń?", "Porównaj 640 i 320.", [
  "Podwoiła się.",
  "Spadła o połowę.",
  "Wzrosła o połowę.",
]);
mc("r3-delays", P1, "Tekst 3: o ile wzrósł odsetek spóźnionych zwrotów?", "Odejmij.", [
  "O pięć punktów procentowych.",
  "O pięć procent.",
  "O piętnaście punktów procentowych.",
]);
mc("r3-fallacy", P1, "Tekst 3: jaki błąd popełnia członek zarządu?", "Luego…", [
  "Bierze następstwo w czasie za przyczynę.",
  "Atakuje koordynatorkę osobiście.",
  "Powołuje się na fałszywego eksperta.",
]);
tf(
  "r3-service",
  P1,
  "Tekst 3: wypożyczalnia jest zawieszona do następnego zebrania.",
  "Sin perjuicio de…",
  false,
);
// CZĘŚĆ 2 — SŁUCHANIE (8)
mc("l1-flight", P2, "Nagranie 1: o której ostatecznie odlatuje Flor?", "Poprawia się: digo…", [
  "O drugiej.",
  "O ósmej.",
  "W piątek o północy.",
]);
mc("l1-key", P2, "Nagranie 1: gdzie będzie czekał klucz?", "Ola ma swoje powody.", [
  "W piekarni.",
  "U Amparo.",
  "Pod wycieraczką.",
]);
mc("l1-unfinished", P2, "Nagranie 1: jak rozumieć urwane zdanie o walizce?", "Como + subjuntivo.", [
  "Jako groźbę: dopiero się wścieknie.",
  "Jako prośbę o pożyczkę.",
  "Jako radość z podróży.",
]);
mc("l2-concede", P2, "Nagranie 2: co przyznaje opozycja?", "Y lo admitimos.", [
  "Że hałas przeszkadza.",
  "Że zakaz jest konieczny.",
  "Że na plaży nie ma śmieci.",
]);
mc("l2-norm", P2, "Nagranie 2: jaki jest jej ostatni argument?", "Tampoco se oye.", [
  "Zakaz, którego nikt nie pilnuje, nic nie da.",
  "Strażnicy są zbyt głośni.",
  "Głośniki są za drogie.",
]);
mc("l3-hint", P2, "Nagranie 3: czego chce sąsiadka na początku?", "Hasta los domingos.", [
  "Żeby dziewczyna nie grała tak wcześnie.",
  "Żeby dziewczyna dała koncert.",
  "Żeby nauczyć się grać na trąbce.",
]);
tf(
  "l3-denial",
  P2,
  "Nagranie 3: skoro sąsiadka „nic nie powiedziała”, sąsiad źle ją zrozumiał.",
  "Aluzję zawsze można odwołać.",
  false,
);
mc("l3-change", P2, "Nagranie 3: dlaczego sąsiadka zmienia zdanie?", "Era suya.", [
  "Bo trąbka należała do zmarłego ojca sąsiada.",
  "Bo i tak wstaje o siódmej.",
  "Bo sąsiad się obraził.",
]);
// CZĘŚĆ 3 — GRAMATYKA I STYL (16)
mc("g-free", P3, "Które zdanie jest mową pozornie zależną?", "Ella + aquí, mañana.", [
  "Miró el reloj. ¿Qué hacía ella aquí? Mañana se iba.",
  "Pensó: «Mañana me voy».",
  "Pensó que se iría al día siguiente.",
]);
mc("g-puro", P3, "De puro ___, la obra resulta divertida.", "Przymiotnik w rodzaju żeńskim.", [
  "mala",
  "mal",
  "maldad",
]);
mc(
  "g-future-past",
  P3,
  "Aquel día conoció a Luis, con quien se ___ diez años más tarde.",
  "Zapowiedź.",
  ["casaría", "casara", "case"],
);
mc("g-ra", P3, "„El pueblo que lo viera nacer”. Co znaczy viera?", "Styl podniosły.", [
  "había visto",
  "vería",
  "ha de ver",
]);
mc("g-voseo", P3, "Buenos Aires: Vos ___ razón, che.", "Akcent na końcu.", [
  "tenés",
  "tienes",
  "tenéis",
]);
mc("g-hasta", P3, "Meksyk: „La doctora llega hasta las cuatro”. Kiedy ją zastaniesz?", "Dopiero.", [
  "Od czwartej.",
  "Do czwartej.",
  "Cały dzień.",
]);
gap(
  "g-gap-que",
  "Uzupełnij: que, de que, en que.",
  "Podstaw eso i zobacz, co zostaje.",
  "Opino ___ es tarde. Me di cuenta ___ faltabas. Confío ___ vuelvas.",
  [["que"], ["de que"], ["en que"]],
);
mc(
  "g-haber",
  P3,
  "En la plaza ___ cientos de personas.",
  "Staranna norma, bez zgody z liczbą mnogą.",
  ["había", "habían", "hubieron"],
);
mc(
  "g-condolence",
  P3,
  "Co napiszesz koledze z pracy po śmierci jego matki?",
  "Pisemnie i z umiarem.",
  ["Recibe mi más sentido pésame.", "Al menos ya no sufre.", "Tienes que ser fuerte."],
);
mc("g-acaso", P3, "¿___ no hemos esperado bastante?", "Pytanie, które samo odpowiada.", [
  "Acaso",
  "Quizás",
  "Ojalá",
]);
gap(
  "g-gap-hypothesis",
  "Uzupełnij: ser, bastar (właściwy tryb), así.",
  "Trzy kroki hipotezy.",
  "Supongamos que ___ verdad. Aun suponiendo que el dinero ___, falta tiempo. De ser ___, conviene esperar.",
  [["sea"], ["baste", "bastara"], ["así"]],
);
x.ta(
  "es-exam-c2-g-nopor",
  "review",
  `${P3}Zapisz z No por + bezokolicznik: Gritas, pero no tienes más razón.`,
  "Głośniej nie znaczy słuszniej.",
  ["No por gritar tienes más razón."],
);
mc("g-tanto", P3, "No es tanto un informe ___ una confesión.", "Dwa człony.", [
  "como",
  "que",
  "sino",
]);
mc("g-register", P3, "Które zdanie pasuje do protokołu policyjnego?", "Skala czasowników.", [
  "Sobre las 23:00 horas se personó una patrulla.",
  "A las once o así vino la poli.",
  "Érase una vez una patrulla muy valiente.",
]);
x.ta(
  "es-exam-c2-g-tiempo",
  "review",
  `${P3}Przetłumacz z dar tiempo: Nie zdążyłem zjeść śniadania. (desayunar)`,
  "Czas jest podmiotem, ja celownikiem.",
  ["No me dio tiempo a desayunar.", "No me dio tiempo de desayunar."],
);
mc("g-medida", P3, "Abriremos las cartas a medida que ___.", "Jeszcze nie przyszły.", [
  "lleguen",
  "llegan",
  "llegarán",
]);
// CZĘŚĆ 4 — PISANIE (2)
x.write(
  "es-exam-c2-w1-report",
  "review",
  `${P4}Zadanie 1: przerób protokół (tekst 3) na jasny raport na jedną stronę (150–220 słów).`,
  "Lista kontrolna (6 pkt): rekomendacja na początku, dane z czasownikami liczb, punkty procentowe, uczciwa ocena argumentu o sklepach, zalecenia z terminem, żadnej urzędowej waty.",
  "Informe sobre la Biblioteca de Objetos. // Se recomienda mantener el servicio sin fianza y enviar un aviso automático el día anterior a cada devolución. // Datos. Los préstamos se duplicaron: de 320 a 640. Uno de cada cuatro fue un taladro. El gasto ascendió a 4800 euros, es decir, 7,50 euros por préstamo; una cuarta parte se destinó a reparaciones. Los retrasos pasaron del 10 % al 15 %: cinco puntos más. // Análisis. El servicio crece y, con él, los olvidos. Se ha sugerido que la biblioteca provocó el cierre de dos ferreterías. Los hechos no lo confirman: una cerró por jubilación y la otra se mudó a un local mayor. En cuanto a la fianza de veinte euros, quizá redujera los retrasos, pero alejaría a quienes no pueden adelantar esa cantidad, que son precisamente quienes más necesitan pedir prestado un taladro. // Recomendaciones. Primera: enviar el aviso a partir del 1 de marzo. Segunda: comprar otro taladro antes del verano. Tercera: revisar los datos en septiembre. Si los retrasos siguen por encima del 10 %, convendría volver a estudiar la fianza, con exención para las rentas bajas.",
  [
    "rekomendacja na początku",
    "dane",
    "punkty procentowe",
    "ocena argumentu",
    "zalecenia z terminem",
    "zwięzłość",
  ],
  140,
  250,
  14,
);
x.write(
  "es-exam-c2-w2-column",
  "review",
  `${P4}Zadanie 2: odpowiedz na felieton (tekst 2) własnym felietonem w obronie punktualnych (190–270 słów).`,
  "Lista kontrolna (6 pkt): scena na początku, myśl większa niż anegdota, uwaga na marginesie, zwrot przeciw sobie, własny obraz bez kliszy, zamknięcie bez morału.",
  "Uno aprende a esperar en la puerta de los cines, con dos entradas en la mano y cara de haber sido olvidado. Soy puntual. Lo confieso como quien confiesa una alergia. Llego diez minutos antes para no llegar tarde y, como el otro llega diez después, he pasado, calculo, un año de mi vida delante de escaparates. Sé muchísimo de zapatos. // Se dice que el puntual juzga. Es cierto: ¿en qué iba a entretenerse, si no? Pero quien espera también ve cosas. Vi a un camarero ensayar una declaración de amor delante de una cafetera. Vi a dos desconocidos compartir un paraguas hasta la esquina y despedirse como si se mudaran de país. La ciudad, dicho sea de paso, actúa mejor para el que está quieto. // Ahora bien, el jueves, por una vez, me retrasé yo. Siete minutos. Corrí, sudé, preparé tres excusas y, para colmo, las ensayé en voz alta. Cuando llegué, mi hermana miraba un escaparate con una paz que no le conocía. «¿Ya?», me dijo. «Qué lástima. Estaba a punto de entender los zapatos». // A este paso, quedaremos cada uno a una hora distinta, para que a ninguno le falte su rato de espera. Yo, por si acaso, llegaré antes.",
  ["scena", "myśl", "uwaga na marginesie", "zwrot", "własny obraz", "zamknięcie"],
  170,
  300,
  16,
);
console.log("C2 exam", x.save(), "unit 12 total", renumber(12, C2));
