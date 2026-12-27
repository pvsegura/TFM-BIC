// Spanish for Polish speakers — B1 final exam (own DELE-style model, not the official exam), unit 12B.
//   node infrastructure/content-authoring/b1-exam.mjs
// No imperfect subjunctive anywhere (B2).
import { kit, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const x = kit(12, "es-b1-unit-12-exam", 2000, B1);
const P1 = "Egzamin B1 · Część 1 (czytanie). ";
const P2 = "Egzamin B1 · Część 2 (słuchanie). ";
const P3 = "Egzamin B1 · Część 3 (gramatyka). ";
const P4 = "Egzamin B1 · Część 4 (pisanie). ";

// CZĘŚĆ 1 — CZYTANIE (12)
x.mc(
  "es-exam-b1-r1-worry",
  "review",
  `${P1}Tekst 1: co najbardziej martwi Rosę?`,
  "Lo que más me preocupa no es el ruido, sino…",
  [
    "Że sąsiedzi wyprowadzają się przez wysokie czynsze.",
    "Hałas turystów w nocy.",
    "Że jej córka straci pracę.",
  ],
);
x.tf(
  "es-exam-b1-r1-against",
  "review",
  `${P1}Tekst 1: Rosa jest przeciwko turystyce.`,
  "No estoy en contra del turismo.",
  false,
);
x.mc(
  "es-exam-b1-r1-street",
  "review",
  `${P1}Tekst 1: co zmieniło się na ulicy Rosy?`,
  "Ya no quede ni una panadería.",
  [
    "Nie ma już piekarni, są sklepy z pamiątkami.",
    "Zamknięto ulicę dla samochodów.",
    "Otworzono nowy hotel.",
  ],
);
x.mc(
  "es-exam-b1-r1-asks",
  "review",
  `${P1}Tekst 1: o co Rosa prosi ratusz?`,
  "Pido al ayuntamiento que…",
  [
    "Żeby ograniczył nowe mieszkania turystyczne i pomógł tradycyjnym sklepom.",
    "Żeby zamknął stare miasto dla turystów.",
    "Żeby obniżył czynsze o połowę.",
  ],
);
x.mc(
  "es-exam-b1-r2-before",
  "review",
  `${P1}Tekst 2: czym zajmował się Javier trzy lata temu?`,
  "Director de una sucursal bancaria.",
  ["Był dyrektorem oddziału banku.", "Był stolarzem.", "Był nauczycielem w Bilbao."],
);
x.mc(
  "es-exam-b1-r2-first",
  "review",
  `${P1}Tekst 2: jak Javier poczuł się na początku emerytury?`,
  "Al principio me asusté.",
  [
    "Przestraszył się, bo nie wiedział, co robić.",
    "Był szczęśliwy i od razu otworzył warsztat.",
    "Wyjechał w długą podróż.",
  ],
);
x.tf(
  "es-exam-b1-r2-father",
  "review",
  `${P1}Tekst 2: stolarki nauczył Javiera ojciec, kiedy był dzieckiem.`,
  "Algo que su padre le enseñó de niño.",
  true,
);
x.mc(
  "es-exam-b1-r2-now",
  "review",
  `${P1}Tekst 2: co zmieniło się w życiu Javiera?`,
  "Ha dejado de tomar pastillas para dormir.",
  [
    "Zarabia mniej, ale przestał brać tabletki na sen.",
    "Zarabia więcej niż w banku.",
    "Wrócił do pracy w banku na pół etatu.",
  ],
);
x.mc(
  "es-exam-b1-r3-price",
  "review",
  `${P1}Tekst 3: co jest wliczone w 480 euro?`,
  "Gastos de agua e internet incluidos.",
  ["Woda i internet.", "Prąd i gaz.", "Wszystkie opłaty."],
);
x.mc(
  "es-exam-b1-r3-person",
  "review",
  `${P1}Tekst 3: kogo szukają współlokatorzy?`,
  "Alguien que trabaje o estudie, que sea ordenado…",
  [
    "Osoby, która pracuje lub studiuje, jest porządna i nie pali w domu.",
    "Studenta muzyki z doświadczeniem.",
    "Osoby, która mówi po katalońsku.",
  ],
);
x.tf(
  "es-exam-b1-r3-pets",
  "review",
  `${P1}Tekst 3: można zamieszkać z kotem, jeśli jest spokojny.`,
  "No se admiten mascotas.",
  false,
);
x.mc(
  "es-exam-b1-r3-minimum",
  "review",
  `${P1}Tekst 3: jaki jest minimalny okres najmu?`,
  "La estancia mínima…",
  ["Sześć miesięcy.", "Jeden miesiąc.", "Rok."],
);
// CZĘŚĆ 2 — SŁUCHANIE (8)
x.mc(
  "es-exam-b1-l1-luis",
  "review",
  `${P2}Nagranie 1: dlaczego Luis nie przyjdzie na kolację w sobotę?`,
  "Me dijo que no podía venir…",
  ["Bo musi pracować.", "Bo jest chory.", "Bo wyjeżdża."],
);
x.mc(
  "es-exam-b1-l1-wants",
  "review",
  `${P2}Nagranie 1: czego Elena chce od Marty?`,
  "Quiero que me digas…",
  [
    "Żeby powiedziała, który dzień woli.",
    "Żeby zarezerwowała restaurację.",
    "Żeby zadzwoniła do Luisa.",
  ],
);
x.tf(
  "es-exam-b1-l1-ana",
  "review",
  `${P2}Nagranie 1: Ana wie o niespodziance.`,
  "Me pidió que no se lo contemos a Ana.",
  false,
);
x.mc(
  "es-exam-b1-l2-bridge",
  "review",
  `${P2}Nagranie 2: co stanie się ze starym mostem od poniedziałku?`,
  "Será cerrado al tráfico.",
  [
    "Zostanie zamknięty dla ruchu na około trzy miesiące.",
    "Będzie otwarty tylko dla autobusów.",
    "Zostanie zburzony.",
  ],
);
x.mc(
  "es-exam-b1-l2-percent",
  "review",
  `${P2}Nagranie 2: ilu mieszkańców głosowało za mostem tylko dla pieszych i rowerów?`,
  "El sesenta por ciento…",
  ["60%.", "16%.", "70%."],
);
x.mc(
  "es-exam-b1-l3-time",
  "review",
  `${P2}Nagranie 3: od kiedy Kasia mieszka w Maladze?`,
  "Desde hace dos años vivo aquí.",
  ["Od dwóch lat.", "Od czterech lat.", "Od roku."],
);
x.mc(
  "es-exam-b1-l3-why",
  "review",
  `${P2}Nagranie 3: dlaczego Kasia chce tej pracy?`,
  "Acabo de terminar un curso…",
  [
    "Bo właśnie skończyła kurs turystyki zrównoważonej i chce pracować z małymi grupami.",
    "Bo chce znowu pracować w dużym hotelu.",
    "Bo chce wrócić do Walencji.",
  ],
);
x.mc(
  "es-exam-b1-l3-answer",
  "review",
  `${P2}Nagranie 3: kiedy Kasia dostanie odpowiedź?`,
  "En cuanto tengamos una respuesta…",
  ["Prawdopodobnie w przyszłym tygodniu.", "Jutro rano.", "Za miesiąc."],
);
// CZĘŚĆ 3 — GRAMATYKA I SŁOWNICTWO (16)
x.mc(
  "es-exam-b1-g-alegro",
  "review",
  `${P3}Wybierz: Me alegro de que ___ aquí.`,
  "Emocja + que + subjuntivo.",
  ["estés", "estás", "estar"],
);
x.mc(
  "es-exam-b1-g-no-creo",
  "review",
  `${P3}„Nie sądzę, żeby to była prawda.” Co wybierasz?`,
  "No creo que + subjuntivo.",
  ["No creo que sea verdad.", "No creo que es verdad.", "No creo ser verdad."],
);
x.mc(
  "es-exam-b1-g-creo",
  "review",
  `${P3}Wybierz: Creo que ___ razón.`,
  "Twierdzenie: indicativo.",
  ["tienes", "tengas", "tener"],
);
x.mc(
  "es-exam-b1-g-harias",
  "review",
  `${P3}„Co byś zrobił na moim miejscu?” Co wybierasz?`,
  "Condicional.",
  ["¿Qué harías tú en mi lugar?", "¿Qué hacías tú en mi lugar?", "¿Qué hagas tú en mi lugar?"],
);
x.mc(
  "es-exam-b1-g-estara",
  "review",
  `${P3}„Gdzie może być Pedro? Pewnie w pracy.” Co wybierasz?`,
  "Futuro de probabilidad.",
  [
    "¿Dónde estará Pedro? Estará en el trabajo.",
    "¿Dónde está Pedro? Estuvo en el trabajo.",
    "¿Dónde estaría Pedro? Esté en el trabajo.",
  ],
);
x.mc(
  "es-exam-b1-g-reported",
  "review",
  `${P3}Luis powiedział wczoraj: „Estoy cansado”. Jak to przekazujesz?`,
  "Mowa zależna w przeszłości.",
  ["Luis dijo que estaba cansado.", "Luis dijo que esté cansado.", "Luis dijo si estaba cansado."],
);
x.mc(
  "es-exam-b1-g-asked",
  "review",
  `${P3}Ana zapytała: „¿Vienes mañana?”. Jak to przekazujesz?`,
  "Pytanie tak / nie: si.",
  [
    "Ana me preguntó si venía al día siguiente.",
    "Ana me preguntó que vaya mañana.",
    "Ana me preguntó qué venía mañana.",
  ],
);
x.mc(
  "es-exam-b1-g-pidio",
  "review",
  `${P3}„Poprosiła mnie, żebym jej pomógł.” (prośba aktualna) Co wybierasz?`,
  "Me pide / me ha pedido que + presente de subjuntivo.",
  ["Me ha pedido que la ayude.", "Me ha pedido que la ayudo.", "Me ha pedido ayudarla que."],
);
x.mc(
  "es-exam-b1-g-para-que",
  "review",
  `${P3}Wybierz: Te lo explico para que lo ___.`,
  "Para que + subjuntivo.",
  ["entiendas", "entiendes", "entender"],
);
x.mc(
  "es-exam-b1-g-cuando",
  "review",
  `${P3}„Zadzwonię, jak tylko przyjadę.” Co wybierasz?`,
  "Przyszłość: en cuanto + subjuntivo.",
  ["Te llamaré en cuanto llegue.", "Te llamaré en cuanto llego.", "Te llamaré en cuanto llegaré."],
);
x.mc(
  "es-exam-b1-g-relative",
  "review",
  `${P3}„Szukam mieszkania, które ma taras.” (nie wiesz, czy istnieje) Co wybierasz?`,
  "Relativa + subjuntivo.",
  [
    "Busco un piso que tenga terraza.",
    "Busco un piso que tiene terraza.",
    "Busco un piso quien tenga terraza.",
  ],
);
x.mc("es-exam-b1-g-se", "review", `${P3}„Tutaj nie wolno palić.” Co wybierasz?`, "Se impersonal.", [
  "Aquí no se puede fumar.",
  "Aquí no puede fumar se.",
  "Aquí no se pueden fumar.",
]);
x.gap(
  "es-exam-b1-g-periphrasis",
  "review",
  `${P3}Uzupełnij (yo): dejar de w indefinido, volver a i seguir w presente.`,
  "Peryfrazy z jednostki 10.",
  "Hace un año ___ de fumar, pero ahora ___ a fumar. ___ viviendo en Gdańsk.",
  [["dejé"], ["vuelvo"], ["Sigo"]],
);
x.mc(
  "es-exam-b1-g-hace-que",
  "review",
  `${P3}„Mieszkam w Hiszpanii od trzech lat.” Co wybierasz?`,
  "Hace + czas + que + presente.",
  [
    "Hace tres años que vivo en España.",
    "Hace tres años vivo que en España.",
    "Desde tres años vivo en España.",
  ],
);
x.mc(
  "es-exam-b1-g-passive",
  "review",
  `${P3}„Most został zbudowany w 1920 roku.” Co wybierasz?`,
  "Ser + participio, zgodność.",
  [
    "El puente fue construido en 1920.",
    "El puente fue construida en 1920.",
    "El puente estuvo construido en 1920.",
  ],
);
x.mc(
  "es-exam-b1-g-lo-que",
  "review",
  `${P3}„To, co mnie martwi, to cena.” Co wybierasz?`,
  "Lo que…",
  [
    "Lo que me preocupa es el precio.",
    "El que me preocupa es el precio.",
    "Que me preocupa es el precio.",
  ],
);
// CZĘŚĆ 4 — PISANIE (2)
x.write(
  "es-exam-b1-w1-room",
  "review",
  `${P4}Zadanie 1: odpowiedz na ogłoszenie z tekstu 3 (80–120 słów). Przedstaw się, opisz, jakim jesteś współlokatorem, zadaj dwa pytania i zaproponuj termin, kiedy możesz obejrzeć mieszkanie.`,
  "Lista kontrolna (6 pkt): powitanie, kim jesteś i co robisz, jakim jesteś współlokatorem, dwa pytania, propozycja terminu, pożegnanie.",
  "¡Hola! Me llamo Marta Nowak, soy polaca y tengo veintiocho años. Desde hace dos años vivo en Barcelona y trabajo como traductora en una agencia, aunque muchos días trabajo desde casa. Soy ordenada, tranquila y no fumo. Me encanta cocinar, así que si os apetece, puedo preparar pierogi para todos de vez en cuando. Tengo dos preguntas: ¿la habitación tiene armario y escritorio? ¿Cómo os organizáis para la limpieza de la cocina y el baño? Podría ir a ver el piso el jueves por la tarde, a partir de las seis, o el sábado por la mañana. Espero vuestra respuesta. ¡Un saludo! Marta",
  ["powitanie", "kim jesteś", "jakim jesteś współlokatorem", "dwa pytania", "termin", "pożegnanie"],
  80,
  130,
  9,
);
x.write(
  "es-exam-b1-w2-letter",
  "review",
  `${P4}Zadanie 2: napisz list do redakcji w odpowiedzi na list Rosy z tekstu 1 (100–150 słów). Zgódź się albo nie zgódź, podaj argumenty ze spójnikami i zaproponuj rozwiązanie.`,
  "Lista kontrolna (6 pkt): odniesienie do listu Rosy, opinia (creo que / no creo que + subjuntivo), dwa argumenty, spójniki (por un lado…, sin embargo…), propozycja (propongo que + subjuntivo), zakończenie.",
  "He leído con interés la carta de Rosa M. y estoy de acuerdo con ella en parte. Por un lado, es verdad que los apartamentos turísticos han cambiado el centro de muchas ciudades: los alquileres son cada vez más caros y los vecinos se marchan. Lo que me preocupa a mí también es que desaparezcan las tiendas de siempre. Por otro lado, no creo que la solución sea cerrar la puerta a los turistas. Gracias a ellos, muchos jóvenes tienen trabajo, como la hija de Rosa. Sin embargo, el ayuntamiento debería controlar mejor cuántos apartamentos se abren en cada barrio. Propongo que se limiten las nuevas licencias en el casco antiguo y que se ayude a los comercios tradicionales a pagar el alquiler. Así, los turistas y los vecinos podrán convivir. Atentamente, Piotr K.",
  [
    "odniesienie do listu",
    "opinia z subjuntivo",
    "dwa argumenty",
    "spójniki",
    "propongo que",
    "zakończenie",
  ],
  100,
  160,
  11,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, B1));
