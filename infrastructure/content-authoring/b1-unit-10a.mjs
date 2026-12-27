// Spanish for Polish speakers — B1 unit 10A (¿Cuánto tiempo hace que…?: hace… que, desde / desde hace, hace = "ago",
// llevar + gerund, acabar de; job interview) exercises.
//   node infrastructure/content-authoring/b1-unit-10a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u10-interview.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(10, "es-b1-unit-10-interview", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u10a-listen-madrid",
  "perceive",
  "Dialog: od kiedy Ola mieszka w Madrycie?",
  "Hace dos años que vivo en Madrid.",
  ["Od dwóch lat.", "Od dwóch miesięcy.", "Od liceum."],
);
b.mc(
  "es-b1-u10a-listen-course",
  "perceive",
  "Dialog: co Ola właśnie skończyła?",
  "Acabo de terminar…",
  ["Kurs hiszpańskiego dla turystyki.", "Studia w Krakowie.", "Pracę w hotelu."],
);
b.mc(
  "es-b1-u10a-listen-tourism",
  "perceive",
  "Dialog: od jak dawna Ola pracuje w turystyce?",
  "Llevo… trabajando en turismo.",
  ["Od trzech lat.", "Od roku.", "Od dwudziestu lat."],
);
b.tf(
  "es-b1-u10a-listen-why",
  "perceive",
  "Dialog: Ola chce zmienić pracę, bo za mało zarabia.",
  "Quiero usar mis idiomas.",
  false,
);
b.mc(
  "es-b1-u10a-listen-defect",
  "perceive",
  "Dialog: jaką prawdziwą wadę podaje w końcu Ola?",
  "Cuando estoy nerviosa…",
  ["Mówi za dużo, kiedy się denerwuje.", "Jest perfekcjonistką.", "Często się spóźnia."],
);
b.mc(
  "es-b1-u10a-listen-warsaw",
  "perceive",
  "Dialog: co się stało tydzień temu w agencji?",
  "Hace una semana nos llamó un grupo…",
  [
    "Zadzwoniła grupa z Warszawy i nikt jej nie rozumiał.",
    "Odeszła pracownica z Polski.",
    "Agencja otworzyła biuro w Krakowie.",
  ],
);
// CONECTAR
b.match("es-b1-u10a-match-job", "connect", "Połącz słowa z tłumaczeniem.", "Rozmowa o pracę.", [
  ["el puesto", "stanowisko"],
  ["la carta de presentación", "list motywacyjny"],
  ["el sueldo", "pensja"],
  ["la vacante", "wolne miejsce pracy"],
]);
b.match(
  "es-b1-u10a-match-qualities",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Mocne i słabe strony.",
  [
    ["trabajar en equipo", "pracować w zespole"],
    ["tener don de gentes", "mieć dar do ludzi"],
    ["ponerse nervioso", "denerwować się"],
    ["el defecto", "wada"],
  ],
);
b.mc(
  "es-b1-u10a-indefinido",
  "connect",
  "Co to jest contrato indefinido?",
  "Indefinido: bez określonego końca.",
  ["Umowa na czas nieokreślony.", "Umowa na okres próbny.", "Umowa bez pensji."],
);
b.mc(
  "es-b1-u10a-jornada",
  "connect",
  "Ogłoszenie: „Media jornada, incorporación inmediata”. Co oferują?",
  "Media = pół; inmediata = od razu.",
  ["Pół etatu, praca od zaraz.", "Pełny etat od przyszłego miesiąca.", "Pracę w porze obiadowej."],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u10a-gap-three",
  "structure",
  "Powiedz trzy razy „od roku pracuję tutaj”.",
  "Hace… que / desde hace / llevar + gerundio.",
  "___ un año que trabajo aquí. Trabajo aquí desde ___ un año. ___ un año trabajando aquí.",
  [["Hace"], ["hace"], ["Llevo"]],
);
b.mc(
  "es-b1-u10a-desde-date",
  "structure",
  "„Mieszkam tu od 2023 roku.” Co wybierasz?",
  "Data → desde.",
  ["Vivo aquí desde 2023.", "Vivo aquí desde hace 2023.", "Vivo aquí hace 2023."],
);
b.mc(
  "es-b1-u10a-desde-hace",
  "structure",
  "„Uczę się hiszpańskiego od trzech lat.” Co wybierasz?",
  "Okres czasu → desde hace.",
  [
    "Estudio español desde hace tres años.",
    "Estudio español desde tres años.",
    "Estudio español por tres años.",
  ],
);
b.mc(
  "es-b1-u10a-hace-ago",
  "structure",
  "„Przyjechałam do Hiszpanii dwa lata temu.” Co wybierasz?",
  "Temu → hace + czas przeszły.",
  [
    "Llegué a España hace dos años.",
    "Llego a España desde hace dos años.",
    "Llegué a España dos años hace.",
  ],
);
b.gap(
  "es-b1-u10a-gap-desde",
  "structure",
  "Uzupełnij: desde, desde hace albo hace.",
  "Data / okres trwający / temu.",
  "Trabajo en la agencia ___ marzo. Conozco a Javier ___ cinco años. Terminé la carrera ___ un año.",
  [["desde"], ["desde hace"], ["hace"]],
);
b.mc(
  "es-b1-u10a-llevar-form",
  "structure",
  "„Od godziny czekamy.” Co wybierasz?",
  "Llevar w osobie podmiotu + gerundio.",
  ["Llevamos una hora esperando.", "Llevamos una hora esperar.", "Lleva una hora esperamos."],
);
b.gap(
  "es-b1-u10a-gap-llevar",
  "structure",
  "Uzupełnij formą llevar i gerundio: (ella) vivir, (nosotros) estudiar.",
  "Llevar + czas + -ando / -iendo.",
  "Ana ___ diez años ___ en Sevilla. ___ seis meses ___ polaco.",
  [["lleva"], ["viviendo"], ["Llevamos"], ["estudiando"]],
);
b.mc(
  "es-b1-u10a-question",
  "structure",
  "Jak zapytasz: „Od jak dawna tu pracujesz?”",
  "¿Cuánto tiempo hace que…?",
  [
    "¿Cuánto tiempo hace que trabajas aquí?",
    "¿Cuánto tiempo trabajaste aquí desde?",
    "¿Desde cuánto hace trabajas aquí?",
  ],
);
b.mc(
  "es-b1-u10a-acabar",
  "structure",
  "„Właśnie przyjechaliśmy.” Co wybierasz?",
  "Acabar de + bezokolicznik.",
  ["Acabamos de llegar.", "Acabamos llegar.", "Acabamos de llegado."],
);
b.tf(
  "es-b1-u10a-acabo-a",
  "structure",
  "Acabo a las cinco znaczy „właśnie skończyłem o piątej”.",
  "Bez de: zwykłe „kończyć”.",
  false,
);
b.tf(
  "es-b1-u10a-presente",
  "structure",
  "W zdaniu „Mieszkam tu od dwóch lat” po hiszpańsku naturalny jest presente: vivo.",
  "Sytuacja trwa.",
  true,
);
b.order(
  "es-b1-u10a-order-hace",
  "structure",
  "Ułóż: Od trzech lat mieszkam w Madrycie.",
  "Hace + czas + que + presente.",
  ["Hace", "tres años", "que vivo", "en Madrid."],
);
b.order(
  "es-b1-u10a-order-llevo",
  "structure",
  "Ułóż: Od pięciu lat prowadzę rozmowy kwalifikacyjne.",
  "Llevo + czas + gerundio.",
  ["Llevo", "cinco años", "haciendo", "entrevistas."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u10a-to-llevar",
  "transform",
  "Powiedz to samo z llevar: Hace dos años que estudio español.",
  "Llevo… + gerundio.",
  ["Llevo dos años estudiando español."],
);
b.ta(
  "es-b1-u10a-to-desde-hace",
  "transform",
  "Powiedz to samo z desde hace: Hace un año que trabajo en un hotel.",
  "Presente + desde hace…",
  ["Trabajo en un hotel desde hace un año."],
);
b.ta(
  "es-b1-u10a-to-acabar",
  "transform",
  "Powiedz z acabar de: Właśnie przeczytałam twój e-mail.",
  "Acabo de + bezokolicznik.",
  ["Acabo de leer tu correo.", "Acabo de leer tu email.", "Acabo de leer tu e-mail."],
);
b.ta(
  "es-b1-u10a-ask-long",
  "transform",
  "Zapytaj z llevar (forma usted): Od jak dawna pracuje pan na tym stanowisku?",
  "¿Cuánto tiempo lleva usted…?",
  [
    "¿Cuánto tiempo lleva usted trabajando en este puesto?",
    "¿Cuánto tiempo lleva trabajando en este puesto?",
  ],
);
b.ta(
  "es-b1-u10a-translate-ago",
  "transform",
  "Powiedz po hiszpańsku: Skończyłam studia rok temu.",
  "Hace + czas przeszły.",
  [
    "Terminé la carrera hace un año.",
    "Terminé los estudios hace un año.",
    "Hace un año terminé la carrera.",
  ],
);
b.ta(
  "es-b1-u10a-translate-start",
  "transform",
  "Zapytaj kandydata (usted) po hiszpańsku: Kiedy może pan zacząć?",
  "¿Cuándo puede…?",
  ["¿Cuándo puede empezar?", "¿Cuándo puede usted empezar?"],
);
// SONAR
b.mc("es-b1-u10a-sound-sinalefa", "sound", "Co to jest sinalefa?", "Llevo_un año.", [
  "Łączenie samogłosek z dwóch słów w jedną sylabę.",
  "Akcent na ostatniej sylabie.",
  "Pauza między słowami.",
]);
b.mc(
  "es-b1-u10a-sound-join",
  "sound",
  "Jak płynnie przeczytasz acabo de entrar?",
  "De + entrar łączą się.",
  ["[a-ka-bo-den-TRAR]", "[a-ka-bo / de / en-trar]", "[a-KA-bo-de-en-trar] z pauzą"],
);
b.tf(
  "es-b1-u10a-sound-hace",
  "sound",
  "W Hiszpanii c w hace brzmi jak angielskie th.",
  "Ce, ci w centrum i na północy Hiszpanii.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u10a-culture-pagas",
  "culture",
  "Co znaczy w hiszpańskiej umowie „14 pagas”?",
  "Dwie dodatkowe wypłaty.",
  ["Pensja dzielona na 14 wypłat w roku.", "14 dni urlopu.", "14 miesięcy okresu próbnego."],
);
b.mc(
  "es-b1-u10a-culture-usted",
  "culture",
  "Jak najbezpieczniej zacząć rozmowę o pracę w Hiszpanii?",
  "Rozmówca może zaproponować tú.",
  [
    "Od usted i poczekać, aż rozmówca zaproponuje tú.",
    "Od razu na tú, bo to Hiszpania.",
    "W ogóle nie zwracać się do rozmówcy.",
  ],
);
b.tf(
  "es-b1-u10a-read-perfeccionista",
  "culture",
  "Tekst Diez años en diez minutos: Andrés lubi kandydatów, którzy mówią, że są perfekcjonistami.",
  "Lo dicen todos.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u10a-write-intro",
  "express",
  "Przygotuj odpowiedź na pierwsze pytanie rozmowy o pracę: Cuénteme un poco sobre usted.",
  "Sprawdź: hace… que + presente, desde / desde hace, llevo… + gerundio, hace = temu, acabo de.",
  "Me llamo Marta Kowalska y soy de Gdańsk. Hace tres años que vivo en Valencia. Estudié Económicas y terminé la carrera hace cinco años. Llevo cuatro años trabajando en atención al cliente: primero en un banco en Polonia y, desde 2023, en una empresa de logística. Hablo polaco, español e inglés, y acabo de empezar un curso de alemán. Soy organizada y me gusta trabajar en equipo. Quiero este puesto porque busco un trabajo internacional.",
  ["hace… que", "desde / desde hace", "llevo + gerundio", "acabo de"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u10a-write-friend",
  "express",
  "Napisz do hiszpańskiego znajomego, którego nie widziałeś(-aś) od dawna, co się zmieniło w twoim życiu.",
  "Sprawdź: ¡Cuánto tiempo!, hace… que no…, llevo… + gerundio, acabo de, desde.",
  "¡Hola, Pablo! ¡Cuánto tiempo! Hace casi dos años que no hablamos. Te cuento: desde marzo vivo en Poznań, porque encontré trabajo en una empresa española. Llevo ocho meses trabajando allí y estoy muy contenta. Además, acabo de mudarme a un piso nuevo con balcón. Desde hace unas semanas también voy a clases de baile, ¡imagínate! ¿Y tú? ¿Sigues en Bilbao? Escríbeme pronto.",
  ["¡Cuánto tiempo!", "hace… que", "llevo + gerundio", "acabo de"],
  50,
  120,
  9,
);
console.log("B1 10A", b.save(), "unit 10 total", renumber(10, B1));

planImages([
  {
    asset: "b1-u10-interview.webp",
    prompt:
      "A job interview in a bright modern Spanish travel agency office: a young woman with long brown hair in a smart blazer, slightly nervous but smiling, sitting across a desk from a friendly woman in her fifties with reading glasses who holds a printed CV, travel posters out of focus on the wall, laptop on the desk, warm daylight, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
