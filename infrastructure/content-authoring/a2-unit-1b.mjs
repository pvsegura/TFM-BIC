// Spanish for Polish speakers — A2 unit 1B (¿Ya has terminado?) exercises.
//   node infrastructure/content-authoring/a2-unit-1b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(1, "es-a2-unit-1-today", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u1b-listen-morning",
  "perceive",
  "Dialog: co Ola zrobiła dziś rano?",
  "Esta mañana he reservado la sala de reuniones y he terminado la presentación.",
  [
    "Zarezerwowała salę i skończyła prezentację.",
    "Zarezerwowała hotel i stolik.",
    "Wysłała fakturę i zadzwoniła do Gdańska.",
  ],
);
b.tf(
  "es-a2-u1b-listen-program",
  "perceive",
  "Dialog: klienci już odpowiedzieli na program.",
  "Ya he enviado el programa y ya han contestado: todo perfecto.",
  true,
);
b.mc(
  "es-a2-u1b-listen-hotel",
  "perceive",
  "Dialog: dlaczego Ola jeszcze nie zarezerwowała hotelu?",
  "He llamado dos veces, pero siempre comunica.",
  ["Telefon hotelu ciągle jest zajęty.", "Hotel jest pełny.", "Szef jeszcze nie zdecydował."],
);
b.mc(
  "es-a2-u1b-listen-dinner",
  "perceive",
  "Dialog: na którą Ola zarezerwowała kolację?",
  "Acabo de reservar mesa… para seis personas, a las nueve.",
  [
    "Na dziewiątą, dla sześciu osób.",
    "Na siódmą, dla czterech osób.",
    "Na drugą, dla sześciu osób.",
  ],
);
b.tf(
  "es-a2-u1b-listen-friday",
  "perceive",
  "Dialog: w piątek Ola wyszła z pracy o szóstej.",
  "Hoy he salido a las tres: es viernes y tienen jornada intensiva.",
  false,
);
b.mc(
  "es-a2-u1b-listen-bike",
  "perceive",
  "Dialog: co Marta kupiła dziś po południu?",
  "¡Y esta tarde me he comprado una bici!",
  ["Rower.", "Nowy telefon.", "Bilety na koncert."],
);
b.mc(
  "es-a2-u1b-listen-early",
  "perceive",
  "Dialog: dlaczego Ola nie chce jechać za wcześnie?",
  "Este mes me he levantado a las seis casi todos los días.",
  [
    "W tym miesiącu prawie codziennie wstawała o szóstej.",
    "Nie lubi jeździć na rowerze.",
    "Rano ma zebranie.",
  ],
);
// CONECTAR
b.match(
  "es-a2-u1b-match-office",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Enviar = wysłać; firmar = podpisać; el plazo = termin.",
  [
    ["enviar un correo", "wysłać maila"],
    ["firmar un contrato", "podpisać umowę"],
    ["imprimir un documento", "wydrukować dokument"],
    ["el plazo", "termin"],
    ["la reunión", "zebranie"],
  ],
);
b.match(
  "es-a2-u1b-match-time",
  "connect",
  "Połącz określenia czasu z tłumaczeniem.",
  "Wszystkie oznaczają okres, który jeszcze trwa.",
  [
    ["esta mañana", "dziś rano"],
    ["esta semana", "w tym tygodniu"],
    ["este año", "w tym roku"],
    ["últimamente", "ostatnio"],
  ],
);
b.mc(
  "es-a2-u1b-mc-comunica",
  "connect",
  "Dzwonisz, a w słuchawce słyszysz sygnał zajętości. Co mówisz?",
  "Comunica albo está ocupado: linia jest zajęta.",
  ["Comunica.", "Contesta.", "Firma."],
);
b.mc(
  "es-a2-u1b-mc-jornada",
  "connect",
  "Co to jest jornada intensiva?",
  "Dzień pracy bez długiej przerwy na obiad, kończący się wcześniej, około trzeciej.",
  ["Dzień pracy bez długiej przerwy, kończony wcześniej.", "Nocna zmiana.", "Dzień pełen zebrań."],
);
b.ta(
  "es-a2-u1b-ta-word-solve",
  "connect",
  "Napisz po hiszpańsku: rozwiązać problem.",
  "Resolver un problema.",
  ["resolver un problema", "resolver el problema"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u1b-gap-today",
  "structure",
  "Uzupełnij pretérito perfecto (czas, który jeszcze trwa).",
  "Hoy, esta mañana, esta semana → he + imiesłów.",
  "Hoy ___ (yo, salir) a las tres. Esta semana ___ (nosotros, trabajar) mucho. Esta mañana Luis ___ (tener) una reunión.",
  [["he salido"], ["hemos trabajado"], ["ha tenido"]],
);
b.mc(
  "es-a2-u1b-mc-hoy-ayer",
  "structure",
  "W którym zdaniu Hiszpan użyje pretérito perfecto?",
  "Hoy, esta semana, este año → pretérito perfecto; ayer, el año pasado → inny czas przeszły (jednostka 2).",
  ["Hoy … a las seis.", "Ayer … a las seis.", "El verano pasado … a Polonia."],
);
b.gap(
  "es-a2-u1b-gap-ya",
  "structure",
  "Uzupełnij ya albo todavía.",
  "Ya = już; todavía no = jeszcze nie.",
  "—¿___ has enviado el correo? —Sí, ___ he enviado el correo. —¿Y el hotel? —___ no.",
  [["Ya"], ["ya"], ["Todavía", "Aún"]],
);
b.mc(
  "es-a2-u1b-mc-ya-no",
  "structure",
  "Chcesz powiedzieć: „Jeszcze nie skończyłem raportu”. Co wybierasz?",
  "Todavía no (aún no) = jeszcze nie. Ya no = już nie.",
  [
    "Todavía no he terminado el informe.",
    "Ya no he terminado el informe.",
    "No todavía he terminado el informe.",
  ],
);
b.gap(
  "es-a2-u1b-gap-acabar",
  "structure",
  "Uzupełnij acabar de w czasie teraźniejszym.",
  "Acabo, acabas, acaba, acabamos, acabáis, acaban + de.",
  "Yo ___ llegar. Marta ___ comprarse una bici. Los clientes ___ contestar.",
  [["acabo de"], ["acaba de"], ["acaban de"]],
);
b.mc(
  "es-a2-u1b-mc-acabar",
  "structure",
  "Które zdanie znaczy „Pociąg właśnie odjechał”?",
  "Acabar de + bezokolicznik w czasie teraźniejszym = przed chwilą.",
  ["El tren acaba de salir.", "El tren acabó de salir.", "El tren acaba salir."],
);
b.gap(
  "es-a2-u1b-gap-reflexive",
  "structure",
  "Uzupełnij czasowniki zwrotne w pretérito perfecto.",
  "Zaimek przed haber: me he…, te has…, se ha…",
  "Hoy ___ (yo, levantarse) a las seis. ¿___ (tú, ducharse) ya? Marta ___ (comprarse) una bici.",
  [["me he levantado"], ["Te has duchado"], ["se ha comprado"]],
);
b.match(
  "es-a2-u1b-match-participles",
  "structure",
  "Połącz bezokolicznik z imiesłowem.",
  "Kolejne imiesłowy nieregularne: resuelto, devuelto, descubierto, impreso.",
  [
    ["resolver", "resuelto"],
    ["devolver", "devuelto"],
    ["descubrir", "descubierto"],
    ["imprimir", "impreso"],
  ],
);
b.order(
  "es-a2-u1b-order-reflexive",
  "structure",
  "Ułóż: Dziś wstałam o siódmej.",
  "Hoy + me he levantado + a las siete.",
  ["Hoy", "me", "he levantado", "a las siete."],
);
b.order(
  "es-a2-u1b-order-yet",
  "structure",
  "Ułóż: Jeszcze nie podpisaliśmy umowy.",
  "Todavía no + hemos firmado + el contrato.",
  ["Todavía no", "hemos firmado", "el contrato."],
);
// SONAR
b.tf(
  "es-a2-u1b-sound-yeismo",
  "sound",
  "W większości Hiszpanii y w ya i ll w llamar brzmią tak samo.",
  "To yeísmo: ya i llamar zaczynają się tym samym dźwiękiem.",
  true,
);
b.mc(
  "es-a2-u1b-sound-todavia",
  "sound",
  "Ile sylab ma todavía i gdzie jest akcent?",
  "To-da-ví-a: cztery sylaby, akcent na í.",
  ["Cztery, akcent na í.", "Trzy, akcent na da.", "Trzy, akcent na to."],
);
b.mc(
  "es-a2-u1b-sound-argentina",
  "sound",
  "Jak ya brzmi w Argentynie?",
  "W Argentynie i Urugwaju y i ll brzmią jak [sz]: ya [sza].",
  ["[sza]", "[ja]", "[la]"],
);
// CULTURA
b.mc(
  "es-a2-u1b-culture-dinner",
  "culture",
  "Kultura: o której zwykle je się kolację w Hiszpanii?",
  "Między dziewiątą a dziesiątą wieczorem, w weekend nawet później.",
  ["Między 21:00 a 22:00.", "Około 18:00.", "Około 16:00."],
);
b.tf(
  "es-a2-u1b-culture-tutear",
  "culture",
  "Kultura: w wielu hiszpańskich biurach mówi się do szefa na ty.",
  "Tak, tutear jest częste także w mailach: Hola, Luis.",
  true,
);
b.mc(
  "es-a2-u1b-culture-puente",
  "culture",
  "Kultura: co to jest puente?",
  "Długi weekend: święto we wtorek albo czwartek i wolny dzień pomiędzy.",
  ["Długi weekend między świętem a weekendem.", "Most nad rzeką w Walencji.", "Przerwa na kawę."],
);
b.tf(
  "es-a2-u1b-reading-invoices",
  "culture",
  "Lectura: Ola w tym tygodniu rozwiązała problem z fakturami.",
  "También he resuelto el problema con las facturas de octubre.",
  true,
);
b.mc(
  "es-a2-u1b-reading-meeting",
  "culture",
  "Lectura: na kiedy Ola zarezerwowała salę?",
  "He reservado la sala de reuniones para el lunes a las diez.",
  ["Na poniedziałek na dziesiątą.", "Na piątek na trzecią.", "Na wtorek na dziewiątą."],
);
// TRANSFORMAR
b.ta(
  "es-a2-u1b-translate-sent",
  "transform",
  "Napisz po hiszpańsku (do koleżanki): Wysłałaś już maila?",
  "¿Ya has enviado el correo?",
  [
    "¿Ya has enviado el correo?",
    "¿Has enviado ya el correo?",
    "¿Ya has enviado el email?",
    "¿Has enviado ya el email?",
  ],
);
b.ta(
  "es-a2-u1b-translate-not-yet",
  "transform",
  "Napisz po hiszpańsku: Jeszcze nie skończyłem raportu.",
  "Todavía no he terminado el informe.",
  [
    "Todavía no he terminado el informe.",
    "Aún no he terminado el informe.",
    "No he terminado el informe todavía.",
    "Todavía no he acabado el informe.",
  ],
);
b.ta(
  "es-a2-u1b-translate-just",
  "transform",
  "Napisz po hiszpańsku: Właśnie przyszłam do domu.",
  "Acabo de llegar a casa.",
  ["Acabo de llegar a casa."],
);
b.ta(
  "es-a2-u1b-translate-week",
  "transform",
  "Napisz po hiszpańsku: W tym tygodniu dużo pracowaliśmy.",
  "Esta semana hemos trabajado mucho.",
  ["Esta semana hemos trabajado mucho.", "Hemos trabajado mucho esta semana."],
);
b.ta(
  "es-a2-u1b-translate-got-up",
  "transform",
  "Napisz po hiszpańsku: Dziś wstałem o szóstej.",
  "Hoy me he levantado a las seis.",
  ["Hoy me he levantado a las seis.", "Me he levantado a las seis hoy."],
);
// EXPRESAR
b.write(
  "es-a2-u1b-write-email",
  "express",
  "Napisz mail do szefa lub koleżanki z podsumowaniem tygodnia: co już zrobiłeś, czego jeszcze nie i co zrobiłeś przed chwilą.",
  "Sprawdź: esta semana he…, esta mañana he…, ya he…, todavía no he…, acabo de…",
  "Hola, Carmen: Esta semana he preparado el presupuesto y he hablado con los proveedores. Esta mañana he firmado el contrato con la empresa de Sevilla. Todavía no he imprimido los documentos para la reunión, pero acabo de reservar la sala. ¡Buen fin de semana! Piotr",
  ["co najmniej trzy rzeczy zrobione", "todavía no", "acabo de", "określenia czasu z este / esta"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u1b-write-day",
  "express",
  "Opisz swój dzisiejszy dzień od rana: o której wstałeś, co robiłeś rano i po południu, czego jeszcze nie zrobiłeś.",
  "Hoy me he levantado…, esta mañana he…, esta tarde…, todavía no he…",
  "Hoy me he levantado a las siete y me he duchado. Esta mañana he trabajado en casa y he tenido dos reuniones. He comido con mi hermana y esta tarde he ido al supermercado. Todavía no he hecho la cena y no he llamado a mi madre.",
  ["czasownik zwrotny (me he…)", "esta mañana / esta tarde", "todavía no"],
  30,
  100,
  8,
);
console.log("1B", b.save(), "unit 1 total", renumber(1, A2));

planImages([
  {
    asset: "a2-u1-office.png",
    prompt:
      "a young woman sitting at an office desk with a laptop shows a checklist on a sheet of paper to her middle-aged male boss who stands next to her holding a cup of coffee, sunny modern office with plants and a big window, friendly mood, no text, no letters, no numbers, no signs, no labels, no logos, blank paper",
  },
]);
