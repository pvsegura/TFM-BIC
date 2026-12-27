// Spanish for Polish speakers — B1 unit 9B (¿Cómo se pide la cita?: impersonal and passive se, agreement, 3rd person plural without subject) exercises.
//   node infrastructure/content-authoring/b1-unit-9b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u9-office.webp arrives (a missing image fails content:validate and every deploy).
// Facts checked 2026-12-16 (sede.policia.gob.es): EU citizens staying > 3 months register with Extranjería,
// cita previa, form EX-18, fee 790 code 012; padrón is a separate trámite at the ayuntamiento.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(9, "es-b1-unit-9-papers", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u9b-listen-why",
  "perceive",
  "Dialog: po co Ola idzie do Extranjería?",
  "Vengo a pedir el certificado de registro de ciudadana de la Unión.",
  [
    "Po zaświadczenie o rejestracji jako obywatelka UE.",
    "Po nowy paszport.",
    "Żeby zgłosić kradzież.",
  ],
);
b.mc(
  "es-b1-u9b-listen-cita",
  "perceive",
  "Dialog: jak umawia się wizytę?",
  "Se pide por internet, en la página de la Policía.",
  ["Przez internet, na stronie policji.", "Telefonicznie w ratuszu.", "Osobiście w banku."],
);
b.mc(
  "es-b1-u9b-listen-needs",
  "perceive",
  "Dialog: czego NIE ma na liście Javiera?",
  "El formulario EX-18, el pasaporte o el DNI polaco, y el contrato de trabajo.",
  ["Świadectwa szkolnego.", "Formularza EX-18.", "Umowy o pracę."],
);
b.tf(
  "es-b1-u9b-listen-tax",
  "perceive",
  "Dialog: opłatę płaci się w okienku urzędu, gotówką.",
  "Se paga una tasa en el banco.",
  false,
);
b.mc(
  "es-b1-u9b-listen-photocopies",
  "perceive",
  "Dialog: jaką „niepisaną zasadę” zna Javier?",
  "En España, los papeles se llevan con fotocopia.",
  [
    "Papiery zawsze nosi się z kserokopią.",
    "Do urzędu przychodzi się godzinę wcześniej.",
    "Urzędnikowi mówi się na ty.",
  ],
);
b.mc(
  "es-b1-u9b-listen-end",
  "perceive",
  "Dialog: kiedy Ola dostaje zaświadczenie?",
  "El certificado se entrega en el momento.",
  ["Od razu.", "Za miesiąc.", "Jutro pocztą."],
);
// CONECTAR
b.match("es-b1-u9b-match-office", "connect", "Połącz słowa z tłumaczeniem.", "W urzędzie.", [
  ["pedir cita previa", "umówić wizytę"],
  ["rellenar", "wypełnić"],
  ["la tasa", "opłata urzędowa"],
  ["la ventanilla", "okienko"],
]);
b.match("es-b1-u9b-match-docs", "connect", "Połącz dokumenty z opisem.", "Dokumenty w Hiszpanii.", [
  ["el NIE", "numer cudzoziemca"],
  ["el DNI", "hiszpański dowód"],
  ["el padrón", "rejestr mieszkańców"],
  ["el justificante", "potwierdzenie wpłaty"],
]);
b.mc(
  "es-b1-u9b-tramite",
  "connect",
  "Co znaczy Tengo que hacer un trámite?",
  "Trámite: sprawa urzędowa.",
  ["Muszę załatwić sprawę w urzędzie.", "Muszę zrobić ćwiczenie.", "Muszę przejść przez ulicę."],
);
b.mc("es-b1-u9b-empadronarse", "connect", "Gdzie się empadronas?", "Padrón prowadzi gmina.", [
  "W ayuntamiento, urzędzie miasta.",
  "Na policji.",
  "W banku.",
]);
// ESTRUCTURAR
b.gap(
  "es-b1-u9b-gap-agreement",
  "structure",
  "Uzupełnij czasownikami necesitar, alquilar, vender.",
  "Czasownik zgadza się z rzeczownikiem.",
  "Se ___ dos fotos. Se ___ piso en el centro. Se ___ bicicletas usadas.",
  [["necesitan"], ["alquila"], ["venden"]],
);
b.mc(
  "es-b1-u9b-necesitan",
  "structure",
  "„Potrzebne są dwie kserokopie.” Co wybierasz?",
  "Liczba mnoga: se necesitan.",
  ["Se necesitan dos fotocopias.", "Se necesita dos fotocopias.", "Se necesitamos dos fotocopias."],
);
b.mc(
  "es-b1-u9b-como-se",
  "structure",
  "„Jak się płaci opłatę?” Co wybierasz?",
  "¿Cómo se + 3. osoba?",
  ["¿Cómo se paga la tasa?", "¿Cómo pagas tú la tasa?", "¿Cómo se pagan la tasa?"],
);
b.gap(
  "es-b1-u9b-gap-impersonal",
  "structure",
  "Uzupełnij czasownikami poder, tardar, vivir (bez rzeczownika: liczba pojedyncza).",
  "Se + 3. osoba liczby pojedynczej.",
  "Aquí no se ___ fumar. Se ___ una hora en llegar. En esta ciudad se ___ muy bien.",
  [["puede"], ["tarda"], ["vive"]],
);
b.match(
  "es-b1-u9b-match-signs",
  "structure",
  "Połącz tabliczkę z tłumaczeniem.",
  "Se w ogłoszeniach i tabliczkach.",
  [
    ["Se prohíbe fumar.", "Zakaz palenia."],
    ["Se ruega silencio.", "Prosimy o ciszę."],
    ["Se busca camarero.", "Zatrudnimy kelnera."],
    ["Se alquilan habitaciones.", "Pokoje do wynajęcia."],
  ],
);
b.mc(
  "es-b1-u9b-dicen",
  "structure",
  "„Mówią, że długo się czeka” (ludzie w ogóle). Co wybierasz?",
  "3. osoba liczby mnogiej bez podmiotu.",
  ["Dicen que se tarda mucho.", "Ellos dicen que se tarda mucho.", "Se dicen que tarda mucho."],
);
b.mc(
  "es-b1-u9b-han-llamado",
  "structure",
  "„Dzwonili do mnie z banku.” Co wybierasz?",
  "Me han llamado + del banco.",
  ["Me han llamado del banco.", "Se me ha llamado del banco.", "Ellos me ha llamado del banco."],
);
b.tf(
  "es-b1-u9b-se-alquila-pisos",
  "structure",
  "Ogłoszenie „Se alquila pisos” jest poprawne.",
  "Pisos → se alquilan.",
  false,
);
b.tf(
  "es-b1-u9b-se-busca-a",
  "structure",
  "W zdaniu Se busca a dos camareros czasownik zostaje w liczbie pojedynczej, bo przed osobami stoi a.",
  "Se busca a + osoby.",
  true,
);
b.order(
  "es-b1-u9b-order-question",
  "structure",
  "Ułóż: Co jest potrzebne do rejestracji?",
  "¿Qué se necesita…?",
  ["¿Qué", "se necesita", "para", "el registro?"],
);
b.order(
  "es-b1-u9b-order-entrega",
  "structure",
  "Ułóż: Dokumenty wydaje się w okienku numer trzy.",
  "Se entregan + rzeczownik w liczbie mnogiej.",
  ["Los documentos", "se entregan", "en la ventanilla", "número tres."],
);
b.mc(
  "es-b1-u9b-se-puede",
  "structure",
  "„Czy można wejść?” — pytasz przy drzwiach gabinetu. Co wybierasz?",
  "¿Se puede…? bez rzeczownika: liczba pojedyncza.",
  ["¿Se puede pasar?", "¿Se pueden pasar?", "¿Puede se pasar?"],
);
// TRANSFORMAR
b.ta(
  "es-b1-u9b-to-se",
  "transform",
  "Zamień na zdanie z se: La gente paga la tasa en el banco.",
  "Se paga…",
  ["La tasa se paga en el banco.", "Se paga la tasa en el banco."],
);
b.ta(
  "es-b1-u9b-to-se-plural",
  "transform",
  "Zamień na zdanie z se: La gente vende muchos pisos en este barrio.",
  "Pisos → se venden.",
  ["Se venden muchos pisos en este barrio.", "En este barrio se venden muchos pisos."],
);
b.ta(
  "es-b1-u9b-ask-how",
  "transform",
  "Zapytaj po hiszpańsku, używając se: Jak się wypełnia ten formularz?",
  "¿Cómo se rellena…?",
  ["¿Cómo se rellena este formulario?", "¿Cómo se rellena el formulario?"],
);
b.ta(
  "es-b1-u9b-sign",
  "transform",
  "Napisz tabliczkę po hiszpańsku: Prosimy o punktualność.",
  "Se ruega…",
  ["Se ruega puntualidad."],
);
b.ta(
  "es-b1-u9b-translate-come",
  "transform",
  "Powiedz w okienku po hiszpańsku: Przyszłam złożyć wniosek o zaświadczenie.",
  "Vengo a pedir…",
  ["Vengo a pedir el certificado.", "Vengo a pedir un certificado."],
);
b.ta(
  "es-b1-u9b-translate-sign",
  "transform",
  "Zapytaj po hiszpańsku: Gdzie mam podpisać?",
  "¿Dónde tengo que…?",
  ["¿Dónde tengo que firmar?", "¿Dónde firmo?"],
);
// SONAR
b.mc("es-b1-u9b-sound-j", "sound", "Jak brzmi j w justificante?", "Mocne, gardłowe ch.", [
  "Jak polskie ch.",
  "Jak polskie j.",
  "Jak polskie dż.",
]);
b.mc("es-b1-u9b-sound-g", "sound", "W którym słowie g brzmi jak polskie ch?", "G przed e oraz i.", [
  "gestión",
  "pago",
  "segundo",
]);
b.tf(
  "es-b1-u9b-sound-x",
  "sound",
  "W extranjería x przed spółgłoską brzmi zwykle jak s albo lekko ks.",
  "Es-tran-je-RÍ-a.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u9b-culture-three-months",
  "culture",
  "Kiedy obywatel UE musi się zarejestrować w Hiszpanii?",
  "Registro Central de Extranjeros.",
  [
    "Gdy zostaje dłużej niż trzy miesiące.",
    "Pierwszego dnia pobytu.",
    "Nigdy, nie ma takiego obowiązku.",
  ],
);
b.mc("es-b1-u9b-culture-padron", "culture", "Do czego służy empadronamiento?", "Ayuntamiento.", [
  "Żeby gmina wiedziała, kto w niej mieszka.",
  "Żeby dostać prawo jazdy.",
  "Żeby płacić niższe podatki.",
]);
b.tf(
  "es-b1-u9b-read-nie",
  "culture",
  "Tekst Cómo se registra…: NIE to numer, którego w Hiszpanii używa się prawie do wszystkiego.",
  "El NIE, el número que se usa en España para casi todo.",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u9b-write-guide",
  "express",
  "Nowa koleżanka z Polski przyjeżdża do twojego miasta. Wyjaśnij jej krok po kroku, jak się zapisać do biblioteki albo na siłownię.",
  "Sprawdź: se + czasownik zgodny w liczbie (se necesita / se necesitan), ¿cómo se…?, no se puede…, dicen que…",
  "Apuntarse a la biblioteca es muy fácil. Primero se va a la biblioteca del barrio con el NIE o el pasaporte. No se necesita cita. Allí se rellena un formulario corto y se necesitan una foto y un justificante de domicilio, por ejemplo el padrón. El carné se entrega en el momento y es gratis. Con él se pueden sacar libros y películas durante tres semanas. Dicen que en verano hay mucha gente, así que se recomienda ir por la mañana.",
  ["se + czasownik", "se necesitan / se pueden", "no se necesita", "dicen que"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u9b-write-poland",
  "express",
  "Hiszpański znajomy przeprowadza się do Polski. Wyjaśnij mu po hiszpańsku, jak się załatwia jakąś sprawę w Polsce.",
  "Sprawdź: se + czasownik, liczba mnoga przy rzeczownikach, ¿qué se necesita?, 3. osoba liczby mnogiej bez podmiotu.",
  "En Polonia, para abrir una cuenta en el banco se necesita el pasaporte o el DNI y, a veces, un número PESEL. La cita no siempre se pide: en muchos bancos se puede ir directamente. Se rellenan unos formularios y se firma el contrato. La tarjeta se recibe por correo una semana después. Dicen que la aplicación del banco se usa para todo, incluso para pagar con el móvil en las tiendas. Y no te preocupes: en los bancos grandes se habla inglés.",
  ["se + czasownik", "se rellenan / se necesita", "dicen que", "se habla"],
  50,
  120,
  9,
);
console.log("B1 9B", b.save(), "unit 9 total", renumber(9, B1));

planImages([
  {
    asset: "b1-u9-office.webp",
    prompt:
      "A young woman and a young man sitting at the counter of a Spanish public office, the woman handing a neat pile of documents and photocopies to a smiling middle-aged civil servant behind a glass window, the young man next to her looking proud, a queue number display and plastic chairs in the background, bright fluorescent light, photorealistic colour photograph, no text, no letters, no readable documents, no logos",
  },
]);
