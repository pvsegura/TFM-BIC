// Spanish for Polish speakers — A2 unit 6A (¿Cuánto tiempo lleva…? job interview) exercises.
//   node infrastructure/content-authoring/a2-unit-6a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u6-interview.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(6, "es-a2-unit-6-job-interview", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u6a-listen-valencia",
  "perceive",
  "Dialog: od jak dawna Piotr mieszka w Walencji?",
  "Vivo en Valencia desde hace un año.",
  ["Od roku.", "Od trzech lat.", "Od miesiąca."],
);
b.mc(
  "es-a2-u6a-listen-spanish",
  "perceive",
  "Dialog: od jak dawna Piotr uczy się hiszpańskiego?",
  "Llevo tres años estudiando español.",
  ["Od trzech lat.", "Od roku.", "Od czterech lat."],
);
b.mc(
  "es-a2-u6a-listen-hotel",
  "perceive",
  "Dialog: gdzie i jak długo Piotr pracował w hotelu?",
  "Trabajé cuatro años en un hotel de Cracovia, de 2019 a 2023.",
  ["Cztery lata w Krakowie.", "Dwa lata w Walencji.", "Rok w Warszawie."],
);
b.tf(
  "es-a2-u6a-listen-first",
  "perceive",
  "Dialog: w hotelu w Krakowie Piotr był od razu recepcjonistą.",
  "Primero fui camarero y después recepcionista.",
  false,
);
b.mc(
  "es-a2-u6a-listen-now",
  "perceive",
  "Dialog: gdzie Piotr pracuje teraz?",
  "Ahora estoy trabajando en una cafetería, por las mañanas.",
  ["Tymczasowo w kawiarni, rano.", "W hotelu na nocnej zmianie.", "Nigdzie nie pracuje."],
);
b.mc(
  "es-a2-u6a-listen-languages",
  "perceive",
  "Dialog: jakim językiem Piotr mówi płynnie, oprócz polskiego?",
  "Inglés con fluidez; español bastante bien y un poco de alemán.",
  ["Angielskim.", "Niemieckim.", "Francuskim."],
);
b.tf(
  "es-a2-u6a-listen-weekends",
  "perceive",
  "Dialog: Piotr może pracować w weekendy i w nocy.",
  "Sí, puedo. Tengo un horario flexible.",
  true,
);
// CONECTAR
b.match(
  "es-a2-u6a-match-job",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "El puesto = stanowisko; el sueldo = pensja.",
  [
    ["el puesto", "stanowisko"],
    ["el sueldo", "pensja"],
    ["la oferta de empleo", "oferta pracy"],
    ["la carta de presentación", "list motywacyjny"],
    ["el periodo de prueba", "okres próbny"],
  ],
);
b.match(
  "es-a2-u6a-match-skills",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Umiejętności i cechy w CV.",
  [
    ["con fluidez", "płynnie"],
    ["la lengua materna", "język ojczysty"],
    ["trabajar en equipo", "pracować w zespole"],
    ["a media jornada", "na pół etatu"],
  ],
);
b.mc(
  "es-a2-u6a-mc-sueldo",
  "connect",
  "Z jakim polskim słowem łączy się sueldo?",
  "Z „żołdem”: oba pochodzą od łacińskiego solidus, monety dla żołnierzy.",
  ["Z żołdem.", "Z solą.", "Ze słońcem."],
);
b.mc(
  "es-a2-u6a-mc-indefinido",
  "connect",
  "Co oznacza contrato indefinido?",
  "Indefinido = bez daty końca: umowa na czas nieokreślony.",
  ["Umowę na czas nieokreślony.", "Umowę bez wynagrodzenia.", "Umowę na jeden dzień."],
);
b.ta(
  "es-a2-u6a-ta-word-interview",
  "connect",
  "Napisz po hiszpańsku: rozmowa o pracę.",
  "La entrevista de trabajo.",
  ["la entrevista de trabajo", "entrevista de trabajo"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u6a-gap-desde",
  "structure",
  "Uzupełnij desde albo desde hace.",
  "Desde hace + okres; desde + punkt w czasie.",
  "Vivo en Valencia ___ ___ un año y trabajo en la cafetería ___ septiembre.",
  [["desde"], ["hace"], ["desde"]],
);
b.mc(
  "es-a2-u6a-mc-desde-hace",
  "structure",
  "„Mieszkam tu od dwóch lat.” Co wybierasz?",
  "Okres trwający do dziś → teraźniejszy + desde hace.",
  ["Vivo aquí desde hace dos años.", "Vivo aquí desde dos años.", "Viví aquí desde hace dos años."],
);
b.gap(
  "es-a2-u6a-gap-llevar",
  "structure",
  "Uzupełnij llevar + gerundio.",
  "Llevo / llevas / lleva + okres + gerundio.",
  "Yo ___ tres años ___ (estudiar) español y mi hermana ___ seis meses ___ (trabajar) en Madrid.",
  [["llevo"], ["estudiando"], ["lleva"], ["trabajando"]],
);
b.mc(
  "es-a2-u6a-mc-question",
  "structure",
  "Jak zapytasz kolegę: „Od jak dawna tu pracujesz?”",
  "¿Cuánto tiempo llevas + gerundio?",
  [
    "¿Cuánto tiempo llevas trabajando aquí?",
    "¿Cuánto tiempo llevas trabajar aquí?",
    "¿Desde hace cuándo trabajas aquí?",
  ],
);
b.gap(
  "es-a2-u6a-gap-hace-que",
  "structure",
  "Uzupełnij hace… que.",
  "Hace + okres + que + teraźniejszy.",
  "___ dos años ___ estudio polaco.",
  [["Hace"], ["que"]],
);
b.mc(
  "es-a2-u6a-mc-finished",
  "structure",
  "Piotr już nie pracuje w Krakowie. Które zdanie pasuje?",
  "Okres zakończony → indefinido: trabajé.",
  [
    "Trabajé cuatro años en Cracovia.",
    "Llevo cuatro años trabajando en Cracovia.",
    "Trabajo en Cracovia desde hace cuatro años.",
  ],
);
b.mc(
  "es-a2-u6a-mc-estar-gerund",
  "structure",
  "Teraz, przejściowo, pracujesz w kawiarni. Co mówisz?",
  "Sytuacja tymczasowa → estar + gerundio.",
  [
    "Ahora estoy trabajando en una cafetería.",
    "Ahora estoy trabajo en una cafetería.",
    "Ahora llevo trabajar en una cafetería.",
  ],
);
b.gap(
  "es-a2-u6a-gap-saber-poder",
  "structure",
  "Uzupełnij sé albo puedo.",
  "Umiejętność → sé; możliwość, czas → puedo.",
  "___ usar tres programas de reservas y ___ empezar a trabajar el lunes.",
  [["Sé"], ["puedo"]],
);
b.order(
  "es-a2-u6a-order-llevo",
  "structure",
  "Ułóż: Uczę się hiszpańskiego od trzech lat.",
  "Llevo + tres años + estudiando + español.",
  ["Llevo", "tres años", "estudiando", "español."],
);
b.order(
  "es-a2-u6a-order-desde",
  "structure",
  "Ułóż: Mieszkam w Walencji od roku.",
  "Vivo en Valencia + desde hace un año.",
  ["Vivo", "en Valencia", "desde hace", "un año."],
);
// SONAR
b.mc(
  "es-a2-u6a-sound-curriculum",
  "sound",
  "Gdzie pada akcent w currículum?",
  "Na drugą sylabę: cu-RRÍ-cu-lum.",
  ["Na RRÍ.", "Na CU.", "Na LUM."],
);
b.tf(
  "es-a2-u6a-sound-master",
  "sound",
  "Máster ma tildę, bo kończy się na r, a akcent pada na przedostatnią sylabę.",
  "Tak: słowa na spółgłoskę (oprócz n, s) z akcentem na przedostatniej mają tildę.",
  true,
);
b.mc(
  "es-a2-u6a-sound-marketing",
  "sound",
  "Jak zwykle brzmi marketing po hiszpańsku?",
  "[MÁR-ke-tin]: g na końcu zwykle znika.",
  ["[MÁR-ke-tin]", "[mar-KE-ting]", "[MAR-ki-ting] po angielsku"],
);
// CULTURA
b.mc(
  "es-a2-u6a-culture-pagas",
  "culture",
  "Kultura: co oznacza catorce pagas?",
  "Roczną pensję dzieloną na 14 wypłat: 12 miesięcznych i 2 dodatkowe.",
  ["Pensję w 14 wypłatach rocznie.", "14 dni urlopu.", "14 godzin pracy w tygodniu."],
);
b.tf(
  "es-a2-u6a-culture-usted",
  "culture",
  "Kultura: na rozmowie o pracę w Hiszpanii zwykle zaczyna się od usted.",
  "Tak, chyba że rozmówca sam przejdzie na tú.",
  true,
);
b.mc(
  "es-a2-u6a-reading-experience",
  "culture",
  "Lectura: ile lat doświadczenia wymaga oferta?",
  "Experiencia mínima de dos años en recepción de hotel.",
  ["Co najmniej dwóch lat.", "Pięciu lat.", "Żadnego."],
);
b.mc(
  "es-a2-u6a-reading-contract",
  "culture",
  "Lectura: jaką umowę oferuje hotel?",
  "Contrato indefinido a jornada completa, después de un periodo de prueba de seis meses.",
  ["Na czas nieokreślony, na pełen etat.", "Na pół etatu, na trzy miesiące.", "Umowę na lato."],
);
b.tf(
  "es-a2-u6a-reading-weekends",
  "culture",
  "Lectura: praca nie obejmuje weekendów.",
  "Turnos rotativos de mañana, tarde y noche, también fines de semana.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u6a-translate-live",
  "transform",
  "Napisz po hiszpańsku: Mieszkam w Madrycie od dwóch lat.",
  "Vivo en Madrid desde hace dos años.",
  [
    "Vivo en Madrid desde hace dos años.",
    "Hace dos años que vivo en Madrid.",
    "Llevo dos años viviendo en Madrid.",
    "Llevo dos años en Madrid.",
  ],
);
b.ta(
  "es-a2-u6a-translate-learn",
  "transform",
  "Napisz po hiszpańsku (llevar): Uczę się hiszpańskiego od roku.",
  "Llevo un año estudiando español.",
  ["Llevo un año estudiando español.", "Llevo un año aprendiendo español."],
);
b.ta(
  "es-a2-u6a-translate-worked",
  "transform",
  "Napisz po hiszpańsku: Pracowałam pięć lat w banku.",
  "Trabajé cinco años en un banco.",
  [
    "Trabajé cinco años en un banco.",
    "Trabajé en un banco cinco años.",
    "Trabajé durante cinco años en un banco.",
  ],
);
b.ta(
  "es-a2-u6a-translate-fluent",
  "transform",
  "Napisz po hiszpańsku: Mówię płynnie po angielsku.",
  "Hablo inglés con fluidez.",
  ["Hablo inglés con fluidez.", "Hablo inglés con mucha fluidez."],
);
b.ta(
  "es-a2-u6a-translate-can",
  "transform",
  "Napisz po hiszpańsku: Umiem prowadzić samochód i mogę pracować w soboty.",
  "Sé conducir y puedo trabajar los sábados.",
  ["Sé conducir y puedo trabajar los sábados."],
);
// EXPRESAR
b.write(
  "es-a2-u6a-write-letter",
  "express",
  "Napisz krótki list motywacyjny do oferty z czytanki: kim jesteś, jakie masz doświadczenie (zakończone i trwające), jakie języki i umiejętności.",
  "Sprawdź: Estimados señores: Me llamo…, vivo en… desde hace…, trabajé… de… a…, llevo… trabajando…, hablo… con fluidez, sé usar…, puedo…",
  "Estimados señores: Me llamo Anna Kowalczyk y vivo en Valencia desde hace dos años. Trabajé tres años en la recepción de un hotel en Gdańsk, de 2020 a 2023. Ahora llevo un año trabajando en una agencia de viajes. Hablo polaco, inglés con fluidez y alemán. Sé usar programas de reservas y puedo trabajar los fines de semana. Un saludo, Anna Kowalczyk.",
  ["desde hace", "indefinido dla zakończonego", "llevar + gerundio", "sé / puedo"],
  45,
  130,
  10,
);
b.write(
  "es-a2-u6a-write-answers",
  "express",
  "Odpowiedz pisemnie na trzy pytania z rozmowy: Hábleme de usted. ¿Cuánto tiempo lleva estudiando español? ¿Por qué quiere este puesto?",
  "Soy de…, vivo en… desde…; llevo… estudiando…; quiero este puesto porque…",
  "Soy de Lublin y vivo en Barcelona desde enero. Llevo dos años estudiando español y practico mucho con mis compañeros de piso. Quiero este puesto porque me gusta trabajar con gente y tengo experiencia en turismo.",
  ["trzy odpowiedzi", "desde / llevar", "porque"],
  30,
  100,
  8,
);
console.log("6A", b.save(), "unit 6 total", renumber(6, A2));

planImages([
  {
    asset: "a2-u6-interview.png",
    prompt:
      "A job interview in a bright, elegant hotel office: a friendly middle-aged woman from human resources sits at a desk with a printed CV in front of her, talking to a smart young male candidate in a shirt, both smiling, plants and a window, photorealistic colour photograph, natural light, no text, no letters, no numbers, no signs, no labels, no logos, blank paper",
  },
]);
