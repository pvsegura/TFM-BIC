// Polish for Spanish speakers — B1 unit 9B (Jak się to załatwia?: impersonal się, potrzebny / potrzeba, 3rd person plural without subject) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-9b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u9-office.webp arrives (a missing image fails content:validate and every deploy).
// Facts checked 2026-12-16 (gov.pl, urzędy wojewódzkie): EU citizens staying > 3 months register in person with the
// wojewoda and get a zaświadczenie o zarejestrowaniu pobytu, needed for PESEL; zameldowanie is separate (gmina).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(9, "pl-es-b1-unit-9-papers", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u9b-listen-why",
  "perceive",
  "Diálogo: ¿para qué va Lucía al urząd wojewódzki?",
  "Chciałabym złożyć wniosek o zarejestrowanie pobytu obywatelki Unii.",
  [
    "Para registrar su residencia como ciudadana de la UE.",
    "Para renovar el pasaporte.",
    "Para denunciar un robo.",
  ],
);
b.mc(
  "pl-es-b1-u9b-listen-cita",
  "perceive",
  "Diálogo: ¿cómo se pide la cita?",
  "Przez internet, na stronie urzędu wojewódzkiego.",
  [
    "Por internet, en la web de la delegación.",
    "Por teléfono, en el ayuntamiento.",
    "En persona, en el banco.",
  ],
);
b.mc(
  "pl-es-b1-u9b-listen-form",
  "perceive",
  "Diálogo: ¿cómo se rellena la solicitud?",
  "Wniosek wypełnia się po polsku, drukowanymi literami.",
  ["En polaco y en mayúsculas.", "En inglés y a ordenador.", "En español y a lápiz."],
);
b.tf(
  "pl-es-b1-u9b-listen-pen",
  "perceive",
  "Diálogo: según Tomek, el bolígrafo de la oficina siempre funciona.",
  "Bo urzędowy nigdy nie pisze.",
  false,
);
b.mc(
  "pl-es-b1-u9b-listen-signatures",
  "perceive",
  "Diálogo: ¿qué le sorprende a Lucía en la ventanilla?",
  "Tyle podpisów?",
  ["Tener que firmar tantas veces.", "Que la funcionaria hable español.", "Que no haya cola."],
);
b.mc(
  "pl-es-b1-u9b-listen-next",
  "perceive",
  "Diálogo: ¿qué tiene que hacer Lucía después?",
  "Teraz z tym zaświadczeniem idzie się do urzędu miasta po PESEL.",
  [
    "Ir al ayuntamiento a por el PESEL.",
    "Volver dentro de un mes.",
    "Mandarlo por correo a Madrid.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u9b-match-office",
  "connect",
  "Une cada palabra con su traducción.",
  "En la oficina.",
  [
    ["wniosek", "solicitud"],
    ["zaświadczenie", "certificado"],
    ["pieczątka", "sello"],
    ["numerek", "número de turno"],
  ],
);
b.match(
  "pl-es-b1-u9b-match-places",
  "connect",
  "Une cada trámite con el lugar donde se hace.",
  "Dos oficinas distintas.",
  [
    ["rejestracja pobytu obywatela UE", "urząd wojewódzki"],
    ["zameldowanie", "urząd miasta albo gminy"],
    ["przelew opłaty", "bank"],
    ["wizyta przez internet", "strona urzędu"],
  ],
);
b.mc(
  "pl-es-b1-u9b-od-reki",
  "connect",
  "¿Qué significa Zaświadczenie wydaje się od ręki?",
  "Od ręki = en el momento.",
  [
    "El certificado se entrega en el momento.",
    "El certificado se firma a mano.",
    "El certificado se manda por correo.",
  ],
);
b.mc(
  "pl-es-b1-u9b-zalatwic",
  "connect",
  "«Tengo que hacer un trámite en el ayuntamiento.» ¿Qué eliges?",
  "Załatwić sprawę.",
  [
    "Muszę załatwić sprawę w urzędzie miasta.",
    "Muszę zrobić rzecz w urzędzie miasta.",
    "Muszę kupić sprawę w urzędzie miasta.",
  ],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u9b-gap-sie",
  "structure",
  "Completa con la forma impersonal: płacić, składać, umawiać.",
  "3.ª persona del singular + się.",
  "Gdzie się ___ opłatę? Wniosek ___ się osobiście. Wizytę ___ się przez internet.",
  [["płaci"], ["składa"], ["umawia"]],
);
b.mc(
  "pl-es-b1-u9b-singular",
  "structure",
  "«Aquí se venden billetes.» ¿Qué eliges?",
  "Się impersonal: verbo en singular, objeto en acusativo.",
  ["Tu się sprzedaje bilety.", "Tu się sprzedają bilety.", "Tu sprzedaje się biletów."],
);
b.mc(
  "pl-es-b1-u9b-two-forms",
  "structure",
  "«Se rellenan dos formularios.» ¿Qué eliges?",
  "Wypełnia się + acusativo.",
  [
    "Wypełnia się dwa formularze.",
    "Wypełniają się dwa formularze.",
    "Wypełnia się dwóch formularzy.",
  ],
);
b.gap(
  "pl-es-b1-u9b-gap-potrzebny",
  "structure",
  "Completa con potrzebny / potrzebna / potrzebne.",
  "Concuerda con el sustantivo.",
  "___ jest paszport. ___ jest umowa. ___ są dwa zdjęcia.",
  [["Potrzebny"], ["Potrzebna"], ["Potrzebne"]],
);
b.mc(
  "pl-es-b1-u9b-potrzeba",
  "structure",
  "«Se necesitan dos fotos» con potrzeba. ¿Qué eliges?",
  "Potrzeba + genitivo.",
  ["Potrzeba dwóch zdjęć.", "Potrzeba dwa zdjęcia.", "Potrzeba są dwa zdjęcia."],
);
b.match(
  "pl-es-b1-u9b-match-signs",
  "structure",
  "Une cada letrero con su traducción.",
  "Prohibiciones e impersonales.",
  [
    ["Nie wolno palić.", "Se prohíbe fumar."],
    ["Prosimy o ciszę.", "Se ruega silencio."],
    ["Zatrudnimy kelnera.", "Se busca camarero."],
    ["Pokoje do wynajęcia.", "Se alquilan habitaciones."],
  ],
);
b.mc(
  "pl-es-b1-u9b-mowia",
  "structure",
  "«Dicen que se tarda mucho» (la gente en general). ¿Qué eliges?",
  "3.ª persona del plural sin oni.",
  [
    "Mówią, że długo się czeka.",
    "Oni mówią, że długo się czeka.",
    "Mówi się, że długo czekają się.",
  ],
);
b.mc(
  "pl-es-b1-u9b-dzwonili",
  "structure",
  "«Te han llamado del banco.» ¿Qué eliges?",
  "Dzwonili + z banku.",
  [
    "Dzwonili do ciebie z banku.",
    "Dzwoniło się do ciebie z banku.",
    "Oni dzwonił do ciebie z banku.",
  ],
);
b.tf(
  "pl-es-b1-u9b-agreement",
  "structure",
  "Como en español (se necesitan), el verbo con się impersonal pasa al plural si el objeto está en plural.",
  "No: wypełnia się formularze.",
  false,
);
b.tf(
  "pl-es-b1-u9b-sprzedaja-sie",
  "structure",
  "Bilety sprzedają się dobrze significa que los billetes se venden bien.",
  "Aquí el sujeto son los billetes.",
  true,
);
b.order(
  "pl-es-b1-u9b-order-question",
  "structure",
  "Ordena: ¿Dónde se presenta la solicitud?",
  "Gdzie się + verbo.",
  ["Gdzie", "się", "składa", "wniosek?"],
);
b.order(
  "pl-es-b1-u9b-order-pesel",
  "structure",
  "Ordena: Con este certificado se va al ayuntamiento.",
  "Idzie się…",
  ["Z tym zaświadczeniem", "idzie się", "do", "urzędu miasta."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u9b-to-sie",
  "transform",
  "Hazlo impersonal con się: Ludzie płacą opłatę w banku.",
  "Płaci się…",
  ["Opłatę płaci się w banku.", "Płaci się opłatę w banku.", "W banku płaci się opłatę."],
);
b.ta(
  "pl-es-b1-u9b-ask-how",
  "transform",
  "Pregunta con się: ¿Cómo se rellena este formulario?",
  "Jak się wypełnia…?",
  ["Jak się wypełnia ten formularz?"],
);
b.ta(
  "pl-es-b1-u9b-to-potrzeba",
  "transform",
  "Di lo mismo con potrzeba: Potrzebne są trzy kserokopie.",
  "Potrzeba + genitivo: trzech kserokopii.",
  ["Potrzeba trzech kserokopii."],
);
b.ta(
  "pl-es-b1-u9b-to-mowia",
  "transform",
  "Di que es lo que dice la gente, empezando por Mówią, że: Na termin czeka się miesiąc.",
  "Mówią, że…",
  ["Mówią, że na termin czeka się miesiąc."],
);
b.ta(
  "pl-es-b1-u9b-translate-apply",
  "transform",
  "Dilo en polaco en la ventanilla: Querría presentar una solicitud.",
  "Chciałbym / Chciałabym złożyć…",
  ["Chciałbym złożyć wniosek.", "Chciałabym złożyć wniosek."],
);
b.ta(
  "pl-es-b1-u9b-translate-sign",
  "transform",
  "Pregunta en polaco: ¿Dónde tengo que firmar?",
  "Gdzie mam…?",
  ["Gdzie mam podpisać?"],
);
// SONAR
b.mc(
  "pl-es-b1-u9b-sound-urzad",
  "sound",
  "¿Cómo suena el final de urząd?",
  "La d final se ensordece.",
  ["[-ont]", "[-ond]", "[-ad]"],
);
b.mc("pl-es-b1-u9b-sound-podpis", "sound", "¿Cómo suena podpis?", "D delante de p sorda: t.", [
  "[POT-pis]",
  "[POD-pis]",
  "[po-PIS]",
]);
b.tf(
  "pl-es-b1-u9b-sound-wojewodzki",
  "sound",
  "En wojewódzki, la ó suena u y dz delante de k suena ts: [vo-ye-VUTS-ki].",
  "Ensordecimiento.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u9b-culture-three-months",
  "culture",
  "¿Cuándo tiene que registrar su residencia un ciudadano de la UE en Polonia?",
  "Ante el wojewoda.",
  ["Si se queda más de tres meses.", "El primer día.", "Nunca, no hay obligación."],
);
b.mc(
  "pl-es-b1-u9b-culture-pesel",
  "culture",
  "¿Para qué sirve el PESEL?",
  "Número de identificación personal.",
  ["Se pide para casi todo: médico, banco, trabajo.", "Solo para votar.", "Solo para conducir."],
);
b.tf(
  "pl-es-b1-u9b-read-separate",
  "culture",
  "Texto Jak się rejestruje pobyt…: el registro ante el wojewoda y el zameldowanie son el mismo trámite.",
  "Dwie osobne procedury.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u9b-write-guide",
  "express",
  "Una amiga española llega a tu ciudad polaca. Explícale paso a paso cómo hacerse socia de la biblioteca o de un gimnasio.",
  "Comprueba: się impersonal en singular con acusativo, potrzebny / potrzeba, nie wolno, mówią, że…",
  "Zapisanie się do biblioteki jest bardzo łatwe. Idzie się do biblioteki w swojej dzielnicy z paszportem albo dowodem. Nie trzeba umawiać wizyty. Na miejscu wypełnia się krótki formularz i podaje się adres. Kartę dostaje się od ręki i jest za darmo. Z kartą wypożycza się książki i filmy na miesiąc. Potrzebny jest tylko dokument ze zdjęciem. Mówią, że w soboty jest dużo ludzi, więc lepiej iść w tygodniu.",
  ["się + singular", "potrzebny", "nie trzeba / nie wolno", "mówią, że"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u9b-write-spain",
  "express",
  "Un amigo polaco se muda a España. Explícale en polaco cómo se hace allí algún trámite que conozcas.",
  "Comprueba: się impersonal, potrzebne są / potrzeba + genitivo, 3.ª persona del plural sin sujeto.",
  "W Hiszpanii najpierw załatwia się NIE i rejestrację pobytu. Wizytę umawia się przez internet, na stronie policji, ale mówią, że terminów jest mało. Potrzebny jest formularz EX-18, paszport albo dowód i umowa o pracę. Opłatę płaci się w banku. Do urzędu zawsze bierze się kserokopie wszystkiego. Potem idzie się do urzędu miasta i robi się empadronamiento, czyli coś jak nasze zameldowanie. Hiszpanie mówią, że w urzędach trzeba mieć cierpliwość.",
  ["się impersonal", "potrzebny jest", "mówią, że", "kolejność kroków"],
  50,
  120,
  9,
);
console.log("B1 9B", b.save(), "unit 9 total", renumber(9, PL));
