// Spanish for Polish speakers — C1 final exam (own DELE-style model, not the official exam), unit 12B.
//   node infrastructure/content-authoring/c1-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const x = kit(12, "es-c1-unit-12-exam", 2000, C1);
const P1 = "Egzamin C1 · Część 1 (czytanie). ";
const P2 = "Egzamin C1 · Część 2 (słuchanie). ";
const P3 = "Egzamin C1 · Część 3 (gramatyka). ";
const P4 = "Egzamin C1 · Część 4 (pisanie). ";
const mc = (id, part, prompt, hint, options) =>
  x.mc(`es-exam-c1-${id}`, "review", part + prompt, hint, options);
const tf = (id, part, prompt, hint, value) =>
  x.tf(`es-exam-c1-${id}`, "review", part + prompt, hint, value);
const gap = (id, prompt, hint, text, answers) =>
  x.gap(`es-exam-c1-${id}`, "review", P3 + prompt, hint, text, answers);

// CZĘŚĆ 1 — CZYTANIE (12)
mc(
  "r1-doctor",
  P1,
  "Tekst 1: dlaczego farmaceuta zapytał, czy autor jest lekarzem?",
  "Mi letra es tan mala…",
  ["Bo jego pismo było nieczytelne.", "Bo znał się na lekach.", "Bo nosił biały fartuch."],
);
mc("r1-slow", P1, "Tekst 1: jaką zaletę ma według autora powolność ręki?", "De ahí que obligue…", [
  "Zmusza do wybierania tego, co ważne.",
  "Pozwala zanotować każde słowo.",
  "Uspokaja przed snem.",
]);
tf(
  "r1-goose",
  P1,
  "Tekst 1: autor chce, żebyśmy zrezygnowali z klawiatury.",
  "Una cosa es… y otra…",
  false,
);
mc("r1-thesis", P1, "Tekst 1: o co autor prosi na końcu?", "Algo más modesto.", [
  "Żeby dzieci nadal uczyły się pisać ręcznie.",
  "Żeby gazety przyjmowały teksty na serwetkach.",
  "Żeby zakazać telefonów w szkole.",
]);
mc("r2-start", P1, "Tekst 2: na jak długo Julián miał początkowo zostać?", "Cubrir una baja.", [
  "Na trzy tygodnie.",
  "Na dwa lata.",
  "Na dwadzieścia siedem lat.",
]);
mc("r2-violin", P1, "Tekst 2: co zrobiła właścicielka skrzypiec?", "Al día siguiente.", [
  "Wróciła i zagrała dla Juliána.",
  "Zapłaciła mu nagrodę.",
  "Podarowała mu skrzypce.",
]);
tf("r2-dress", P1, "Tekst 2: ktoś odebrał już suknię ślubną.", "Sigue en su percha.", false);
mc("r2-train", P1, "Tekst 2: co znaczy ostatnia odpowiedź Juliána?", "A propósito.", [
  "Celowo zostaje w pracy dłużej.",
  "Często się spóźnia przez roztargnienie.",
  "Chce zmienić pracę.",
]);
mc(
  "r3-minor",
  P1,
  "Tekst 3: czego potrzebuje siedemnastolatek, żeby się zapisać?",
  "Menor de edad.",
  [
    "Podpisanej zgody rodzica lub opiekuna.",
    "Prawa jazdy.",
    "Niczego, wystarczy mieć szesnaście lat.",
  ],
);
mc("r3-surcharge", P1, "Tekst 3: kiedy nie płaci się dopłaty za spóźnienie?", "Avería.", [
  "Gdy rower się zepsuł i od razu to zgłoszono.",
  "Gdy spóźnienie nie przekracza godziny.",
  "Gdy pada deszcz.",
]);
mc(
  "r3-theft",
  P1,
  "Tekst 3: co grozi komuś, kto nie zgłosi kradzieży w ciągu doby?",
  "De no hacerlo…",
  ["Odpowiada za wartość roweru.", "Płaci dwa euro.", "Traci kartę na miesiąc."],
);
tf("r3-lend", P1, "Tekst 3: wolno pożyczyć swoją kartę znajomemu.", "Ceder a terceros.", false);
// CZĘŚĆ 2 — SŁUCHANIE (8)
mc("l1-irony", P2, "Nagranie 1: co Dani naprawdę myśli o mieszkaniu?", "Menuda…", [
  "Jest rozczarowany.",
  "Jest zachwycony.",
  "Jest mu obojętne.",
]);
mc("l1-reproach", P2, "Nagranie 1: co Marta mu wyrzuca?", "Haberlo…", [
  "Że nie obejrzał mieszkania przed podpisaniem umowy.",
  "Że za dużo zapłacił.",
  "Że jej nie zaprosił.",
]);
mc("l1-neighbour", P2, "Nagranie 1: jaki jest problem z sąsiadem?", "Instrument.", [
  "Gra na perkusji.",
  "Ma głośnego psa.",
  "Nie płaci czynszu.",
]);
mc("l2-where", P2, "Nagranie 2: gdzie znaleziono obraz?", "Comedor.", [
  "W szkolnej stołówce.",
  "W piwnicy muzeum.",
  "W domu woźnego.",
]);
tf("l2-certain", P2, "Nagranie 2: potwierdzono już, że obraz jest oryginałem.", "En otoño.", false);
mc("l3-idea", P2, "Nagranie 3: co odróżnia pani Soto?", "Una cosa es…", [
  "Obecność w biurze od prawdziwej pracy.",
  "Piątek od soboty.",
  "Dobrych klientów od złych.",
]);
mc("l3-concede", P2, "Nagranie 3: co pani Soto przyznaje?", "Reconozco…", [
  "Że nie każda instytucja może tak pracować.",
  "Że firma straciła klientów.",
  "Że pracownicy się nudzą.",
]);
mc("l3-friday", P2, "Nagranie 3: co pani Soto robi w piątki?", "Me temo.", [
  "Odpisuje na maile.",
  "Odpoczywa w górach.",
  "Pracuje w szpitalu.",
]);
// CZĘŚĆ 3 — GRAMATYKA I SŁOWNICTWO (16)
mc("g-story", P3, "Estaba ___ salir cuando sonó el teléfono.", "O mały włos.", [
  "a punto de",
  "al punto de",
  "en punto a",
]);
mc("g-reproach", P3, "—No me ha llegado tu mensaje. —¡Pues ___ el correo!", "Wyrzut.", [
  "haber mirado",
  "habiendo mirado",
  "haya mirado",
]);
mc("g-si-bien", P3, "___ el plan es arriesgado, merece la pena.", "Zastrzeżenie + indicativo.", [
  "Si bien",
  "Así",
  "De ahí que",
]);
mc("g-noun", P3, "Jak brzmi w stylu nominalnym: los precios suben?", "Rzeczownik od czasownika.", [
  "la subida de los precios",
  "el subimiento de los precios",
  "la sube de los precios",
]);
mc(
  "g-de-inf",
  P3,
  "___ conocido las condiciones, no habría firmado.",
  "Warunek nierealny bez si.",
  ["De haber", "De tener", "Al haber"],
);
mc(
  "g-preposition",
  P3,
  "Se enamoró ___ un músico y soñaba ___ él.",
  "Dwa czasowniki, dwa przyimki.",
  ["de … con", "en … de", "con … en"],
);
mc(
  "g-rumour",
  P3,
  "Informacja niepotwierdzona w prasie: El alcalde ___ su dimisión anoche.",
  "Podobno.",
  ["habría presentado", "presente", "hubiera de presentar"],
);
mc(
  "g-irony",
  P3,
  "Me riñe por llegar un minuto tarde. ¡Ni que ___ una hora!",
  "Ironiczne porównanie.",
  ["hubiera tardado", "he tardado", "tardaré"],
);
mc("g-absolute", P3, "___ las obras, se reabrió la plaza.", "Zgodność z rzeczownikiem.", [
  "Terminadas",
  "Terminado",
  "Terminando a",
]);
mc("g-por-haber", P3, "Lo multaron ___ en doble fila.", "Przyczyna kary.", [
  "por haber aparcado",
  "para haber aparcado",
  "por haya aparcado",
]);
mc("g-cual", P3, "Tengo cinco primos, dos de ___ viven en Chile.", "Część grupy.", [
  "los cuales",
  "cuyos",
  "que",
]);
mc("g-quien", P3, "Quien ___ alguna duda, que levante la mano.", "Nie wiadomo, kto to będzie.", [
  "tenga",
  "tiene",
  "tendrá",
]);
gap(
  "g-gap-argument",
  "Uzupełnij: ser (właściwy tryb), lejos, dicha.",
  "Skutek, odparcie, nawiązanie.",
  "El barrio está mal comunicado, de ahí que ___ más barato. ___ de mejorar, el transporte ha empeorado. ___ situación preocupa a todos.",
  [["sea"], ["Lejos"], ["Dicha"]],
);
gap(
  "g-gap-thing",
  "Uzupełnij: poder, querer (właściwy tryb).",
  "Rozdzielasz dwie sprawy.",
  "Una cosa es que no ___ venir porque trabaja y otra que no ___ vernos.",
  [["pueda"], ["quiera"]],
);
gap(
  "g-gap-change",
  "Uzupełnij czasem przeszłym: volverse, hacerse.",
  "Charakter i zawód, trzecia osoba.",
  "Con los años, mi tío ___ ___ muy desconfiado. Su hija ___ ___ abogada.",
  [["se"], ["volvió"], ["se"], ["hizo"]],
);
mc("g-register", P3, "Które zdanie pasuje do reklamacji?", "Ton i słownictwo.", [
  "Solicito la devolución del importe cobrado indebidamente.",
  "A ver si me devolvéis la pasta de una vez.",
  "Total, que me habéis clavado catorce euros.",
]);
// CZĘŚĆ 4 — PISANIE (2)
x.write(
  "es-exam-c1-w1-claim",
  "review",
  `${P4}Zadanie 1: naliczono ci 14 euro dopłaty za rower miejski, choć się zepsuł i od razu zadzwoniłeś. Napisz formalną reklamację (120–180 słów).`,
  "Lista kontrolna (6 pkt): nagłówek i cel, fakty z datą i godziną, powołanie się na regulamin, dowód, konkretne żądanie z terminem, formalne zakończenie.",
  "Estimados señores: me dirijo a ustedes para reclamar la devolución de catorce euros, cobrados indebidamente en mi cuenta de usuario el pasado 12 de mayo. Ese día, a las 18:10, recogí una bicicleta en la estación del puente. Transcurridos veinte minutos, se rompió la cadena, por lo que llamé de inmediato al teléfono de atención al usuario. La persona que me atendió me indicó que llevara la bicicleta a pie hasta la estación más próxima, la cual se encontraba a tres kilómetros. De ahí que la entregara con retraso. Según el artículo segundo de sus condiciones, el recargo no se aplica cuando el retraso se debe a una avería comunicada en el momento en que se produce. Adjunto el registro de la llamada y una fotografía de la cadena. Por todo ello, solicito que me reintegren dicho importe en el plazo de quince días. De no recibir respuesta, presentaré una reclamación ante la oficina de consumo. Atentamente, Marek Wójcik",
  ["cel", "fakty", "regulamin", "dowód", "żądanie i termin", "zakończenie"],
  110,
  200,
  12,
);
x.write(
  "es-exam-c1-w2-essay",
  "review",
  `${P4}Zadanie 2: napisz esej w odpowiedzi na tekst 1: czy szkoła powinna nadal uczyć pisania ręcznego? (180–250 słów).`,
  "Lista kontrolna (6 pkt): scena i teza, argument z przykładem, przyznanie racji i odparcie, spójność (dicho, ello, el cual), co najmniej cztery struktury C1, zakończenie bez powtórzeń.",
  "Conservo una receta de mi abuela escrita en el dorso de una factura. La tinta está medio borrada y la palabra «canela» se inclina como si tuviera prisa. De haberla recibido por correo electrónico, ya la habría perdido. No defiendo la escritura a mano por ternura, sin embargo, sino porque enseña a pensar despacio. // Cuando un niño escribe con lápiz, no puede borrar sin dejar huella. Ello lo obliga a preparar la frase antes de soltarla. Mi sobrino, el cual teclea más rápido que yo, tarda diez minutos en escribir a mano una felicitación; en esos diez minutos, no obstante, decide qué quiere decir. Dicha lentitud no es un defecto del método, sino su mayor virtud. // Reconozco que las horas de clase son limitadas y que nadie firmará contratos con pluma. Ahora bien, una cosa es que el teclado sea imprescindible y otra que baste. También usamos calculadora, y no por ello hemos dejado de enseñar a sumar. Lejos de competir, ambas herramientas se completan. // Quizá dentro de cincuenta años nadie necesite un lápiz. Aun así, me gustaría que alguien encontrara en un cajón una hoja torcida, reconociera la letra y supiera, sin leer el nombre, quién la había escrito. Ninguna tipografía sabe hacer eso.",
  [
    "scena i teza",
    "argument z przykładem",
    "przyznanie racji",
    "spójność",
    "struktury C1",
    "zakończenie",
  ],
  170,
  270,
  14,
);
console.log("C1 exam", x.save(), "unit 12 total", renumber(12, C1));
