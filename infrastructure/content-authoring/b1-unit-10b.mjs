// Spanish for Polish speakers — B1 unit 10B (Empezar de nuevo: dejar de, volver a, empezar a, ponerse a,
// seguir + gerund, seguir sin, ya no / todavía; life changes) exercises.
//   node infrastructure/content-authoring/b1-unit-10b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u10-painter.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(10, "es-b1-unit-10-changes", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u10b-listen-paint",
  "perceive",
  "Dialog: co Antonio zaczął robić wiosną?",
  "Empecé a… en primavera.",
  ["Malować.", "Grać na gitarze.", "Biegać."],
);
b.mc(
  "es-b1-u10b-listen-smoke",
  "perceive",
  "Dialog: z jakim nałogiem skończył Antonio?",
  "Dejé de…",
  ["Z paleniem.", "Z kawą.", "Ze słodyczami."],
);
b.tf(
  "es-b1-u10b-listen-pharmacy",
  "perceive",
  "Dialog: Antonio nadal pracuje w aptece.",
  "No, ya no. Me jubilé el año pasado.",
  false,
);
b.mc(
  "es-b1-u10b-listen-coffee",
  "perceive",
  "Dialog: co Antonio robi dalej każdego ranka?",
  "Sigo yendo todas las mañanas…",
  ["Chodzi na kawę z kolegami z pracy.", "Chodzi na basen.", "Pracuje w aptece."],
);
b.mc(
  "es-b1-u10b-listen-university",
  "perceive",
  "Dialog: czego Antonio uczy się na uniwersytecie?",
  "En la universidad de mayores.",
  ["Historii sztuki.", "Angielskiego.", "Informatyki."],
);
b.mc("es-b1-u10b-listen-guitar", "perceive", "Dialog: co z gitarą?", "Sigo sin tocarla.", [
  "Nadal na niej nie gra.",
  "Znowu zaczął grać.",
  "Sprzedał ją.",
]);
// CONECTAR
b.match(
  "es-b1-u10b-match-changes",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Zmiany w życiu.",
  [
    ["jubilarse", "przejść na emeryturę"],
    ["mudarse", "przeprowadzić się"],
    ["apuntarse a un curso", "zapisać się na kurs"],
    ["empezar de cero", "zacząć od zera"],
  ],
);
b.mc(
  "es-b1-u10b-aficion",
  "connect",
  "Co znaczy Mi afición es la fotografía?",
  "Afición = hobby.",
  ["Moje hobby to fotografia.", "Boję się fotografii.", "Pracuję jako fotograf."],
);
b.mc("es-b1-u10b-jubilado", "connect", "Kim jest jubilado?", "Jubilarse.", [
  "Emerytem.",
  "Jubilerem.",
  "Jubilatem obchodzącym urodziny.",
]);
b.mc(
  "es-b1-u10b-cambiar-de",
  "connect",
  "„Zmieniłam mieszkanie.” Co wybierasz?",
  "Cambiar de + rzeczownik bez rodzajnika.",
  ["Cambié de piso.", "Cambié el piso.", "Me cambié piso."],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u10b-gap-prep",
  "structure",
  "Uzupełnij przyimkiem albo zostaw formę: dejar ___, volver ___, empezar ___.",
  "Każda peryfraza ma swój przyimek.",
  "Dejé ___ fumar. He vuelto ___ estudiar. Empecé ___ pintar.",
  [["de"], ["a"], ["a"]],
);
b.mc(
  "es-b1-u10b-dejar",
  "structure",
  "„Przestałam jeść mięso.” Co wybierasz?",
  "Dejar de + bezokolicznik.",
  ["Dejé de comer carne.", "Dejé comer carne.", "Dejé a comer carne."],
);
b.mc(
  "es-b1-u10b-volver",
  "structure",
  "„Znowu zadzwonił do mnie.” Co wybierasz?",
  "Volver a + bezokolicznik.",
  ["Volvió a llamarme.", "Volvió llamarme.", "Volvió de llamarme."],
);
b.mc(
  "es-b1-u10b-seguir",
  "structure",
  "„Nadal mieszkam z rodzicami.” Co wybierasz?",
  "Seguir + gerundio.",
  ["Sigo viviendo con mis padres.", "Sigo vivir con mis padres.", "Sigo a vivir con mis padres."],
);
b.gap(
  "es-b1-u10b-gap-seguir",
  "structure",
  "Uzupełnij formą seguir i gerundio: (yo) trabajar, (ellos) vivir.",
  "Seguir odmienia się jak pedir.",
  "___ ___ en la farmacia. Mis padres ___ ___ en Cuenca.",
  [["Sigo"], ["trabajando"], ["siguen"], ["viviendo"]],
);
b.mc(
  "es-b1-u10b-seguir-sin",
  "structure",
  "„Nadal nie wiem, co robić.” Co brzmi najnaturalniej?",
  "Seguir sin + bezokolicznik.",
  [
    "Sigo sin saber qué hacer.",
    "Sigo no sabiendo qué hacer nunca.",
    "Sigo sin sabiendo qué hacer.",
  ],
);
b.mc("es-b1-u10b-ya-no", "structure", "„Już nie palę.” Co wybierasz?", "Ya no + czasownik.", [
  "Ya no fumo.",
  "Todavía no fumo.",
  "No ya fumo.",
]);
b.mc(
  "es-b1-u10b-ponerse",
  "structure",
  "„Kiedy to usłyszała, zaczęła płakać.” Co brzmi najlepiej?",
  "Nagły początek: ponerse a.",
  [
    "Cuando lo oyó, se puso a llorar.",
    "Cuando lo oyó, se puso llorando.",
    "Cuando lo oyó, puso a llorar.",
  ],
);
b.tf(
  "es-b1-u10b-otra-vez",
  "structure",
  "W zdaniu He vuelto a estudiar trzeba dodać otra vez, żeby znaczyło „znowu”.",
  "Volver a już znaczy „znowu”.",
  false,
);
b.tf(
  "es-b1-u10b-todavia",
  "structure",
  "Todavía vivo aquí i Sigo viviendo aquí znaczą prawie to samo.",
  "Todavía = nadal.",
  true,
);
b.order(
  "es-b1-u10b-order-sigo",
  "structure",
  "Ułóż: Nadal chodzę na kawę z kolegami.",
  "Seguir + gerundio.",
  ["Sigo", "yendo", "a tomar café", "con mis compañeros."],
);
b.order(
  "es-b1-u10b-order-dejar",
  "structure",
  "Ułóż: Mój ojciec przestał palić po czterdziestu latach.",
  "Dejar de + bezokolicznik.",
  ["Mi padre", "dejó de fumar", "después de", "cuarenta años."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u10b-to-volver",
  "transform",
  "Powiedz z volver a: Estudio otra vez.",
  "He vuelto a… / Vuelvo a…",
  ["He vuelto a estudiar.", "Vuelvo a estudiar.", "Volví a estudiar."],
);
b.ta(
  "es-b1-u10b-to-seguir",
  "transform",
  "Powiedz z seguir: Todavía trabajo en el mismo hotel.",
  "Seguir + gerundio.",
  ["Sigo trabajando en el mismo hotel."],
);
b.ta(
  "es-b1-u10b-to-seguir-sin",
  "transform",
  "Powiedz z seguir sin: Todavía no tengo coche.",
  "Sigo sin…",
  ["Sigo sin tener coche."],
);
b.ta(
  "es-b1-u10b-to-ya-no",
  "transform",
  "Odpowiedz przecząco z ya no: ¿Todavía vives en Cracovia?",
  "No, ya no…",
  ["No, ya no vivo en Cracovia.", "No, ya no vivo allí.", "No, ya no."],
);
b.ta(
  "es-b1-u10b-translate-stop",
  "transform",
  "Powiedz po hiszpańsku: Przestałam oglądać telewizję.",
  "Dejar de + ver.",
  [
    "He dejado de ver la televisión.",
    "He dejado de ver la tele.",
    "Dejé de ver la televisión.",
    "Dejé de ver la tele.",
  ],
);
b.ta(
  "es-b1-u10b-translate-start",
  "transform",
  "Powiedz po hiszpańsku: Moja babcia zaczęła się uczyć angielskiego.",
  "Empezar a + aprender.",
  ["Mi abuela empezó a aprender inglés.", "Mi abuela ha empezado a aprender inglés."],
);
// SONAR
b.mc("es-b1-u10b-sound-gu", "sound", "Jak brzmi seguimos?", "U po g przed i jest nieme.", [
  "[se-GI-mos]",
  "[se-gu-I-mos]",
  "[se-CHI-mos]",
]);
b.mc(
  "es-b1-u10b-sound-dieresis",
  "sound",
  "W którym słowie u po g wymawiasz?",
  "Dwie kropki nad u.",
  ["vergüenza", "guitarra", "siguen"],
);
b.tf(
  "es-b1-u10b-sound-sigo",
  "sound",
  "W sigo piszesz g bez u, bo po g stoi o.",
  "G przed a, o, u.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u10b-culture-mayores",
  "culture",
  "Czego zwykle NIE wymagają hiszpańskie uniwersytety dla seniorów?",
  "Basta con tener cierta edad.",
  ["Dyplomu ukończenia szkoły.", "Odpowiedniego wieku.", "Zapisu na zajęcia."],
);
b.mc(
  "es-b1-u10b-culture-a-los",
  "culture",
  "Co znaczy Se jubiló a los sesenta y cinco?",
  "A + wiek.",
  [
    "Przeszedł na emeryturę w wieku 65 lat.",
    "Przeszedł na emeryturę 65 lat temu.",
    "Pracował 65 lat.",
  ],
);
b.tf(
  "es-b1-u10b-read-carmen",
  "culture",
  "Tekst La universidad de los mayores: Carmen przestała się uczyć jako nastolatka, żeby pracować.",
  "Dejé de estudiar a los catorce años.",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u10b-write-changes",
  "express",
  "Opisz, jak zmieniło się twoje życie w ostatnich pięciu latach: co rzuciłeś(-aś), co zacząłeś(-aś), co robisz nadal.",
  "Sprawdź: dejar de, empezar a, volver a, seguir + gerundio, seguir sin, ya no.",
  "En los últimos cinco años mi vida ha cambiado mucho. Me mudé de Łódź a Valencia y cambié de trabajo. Dejé de comer carne hace dos años y empecé a correr por la playa. También he vuelto a tocar el piano, que dejé a los quince años. Sigo trabajando en informática, pero ya no trabajo en una oficina: ahora trabajo desde casa. Lo único malo es que sigo sin entender bien a mis vecinos cuando hablan valenciano.",
  ["dejar de", "empezar a / volver a", "seguir + gerundio", "ya no / sigo sin"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u10b-write-person",
  "express",
  "Opisz osobę z rodziny albo znajomą, która zaczęła życie od nowa.",
  "Sprawdź: peryfrazy w czasie przeszłym, a los + wiek, todavía / ya no.",
  "Mi tía Basia trabajó treinta años en un banco en Varsovia. A los cincuenta y cinco años dejó de trabajar y se mudó al campo. Allí empezó a cultivar verduras y se puso a escribir un libro de recetas. Ha vuelto a estudiar inglés porque quiere viajar sola por Europa. Ya no lleva traje, sino botas de goma, pero sigue levantándose a las seis, como cuando trabajaba. Dice que nunca ha sido tan feliz.",
  ["dejar de / empezar a", "ponerse a", "volver a", "seguir + gerundio"],
  50,
  120,
  9,
);
console.log("B1 10B", b.save(), "unit 10 total", renumber(10, B1));

planImages([
  {
    asset: "b1-u10-painter.webp",
    prompt:
      "A cheerful retired Spanish man in his mid sixties painting a landscape on an easel on the sunny terrace of a stone house in a small town in Cuenca, holding a brush, his adult son around thirty and a young woman with long brown hair arriving with a weekend bag and laughing, guitar leaning against the wall, warm afternoon light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
