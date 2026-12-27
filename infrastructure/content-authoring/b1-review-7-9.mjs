// Cumulative review of B1 units 7–9 (Spanish for Polish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/b1-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const r = kit(9, "es-b1-unit-9-papers", 1000, B1);
const R = "Powtórka 7–9. ";
// Unit 7: reported speech in the present and in the past
r.gap(
  "es-b1-r79-present",
  "review",
  `${R}Przekaż słowa Piotra: „Estoy cansado.” „¿Vienes?” „Llámame.”`,
  "Dice que + indicativo; pregunta si; dice que + subjuntivo przy prośbie.",
  "Dice que ___ cansado. Pregunta ___ vienes. Dice que lo ___.",
  [["está"], ["si"], ["llames"]],
);
r.mc(
  "es-b1-r79-past-shift",
  "review",
  `${R}Wczoraj Marta powiedziała: „Vivo en Sevilla”. Jak to opowiadasz dziś?`,
  "Presente → imperfecto.",
  [
    "Me dijo que vivía en Sevilla.",
    "Me dijo que vive en Sevilla mañana.",
    "Me dijo que viviría en Sevilla ayer.",
  ],
);
r.gap(
  "es-b1-r79-past-forms",
  "review",
  `${R}Opowiedz: „He perdido el tren.” „Te llamaré.” „¿Dónde estás?”`,
  "Pluscuamperfecto, condicional, imperfecto.",
  "Dijo que ___ perdido el tren, que me ___ y me preguntó dónde ___.",
  [["había"], ["llamaría"], ["estaba"]],
);
r.match(
  "es-b1-r79-time-words",
  "review",
  `${R}Połącz słowa z rozmowy z ich wersją w opowiadaniu.`,
  "Patrzysz z innego dnia.",
  [
    ["mañana", "al día siguiente"],
    ["ayer", "el día anterior"],
    ["hoy", "aquel día"],
    ["aquí", "allí"],
  ],
);
r.ta(
  "es-b1-r79-report",
  "review",
  `${R}Opowiedz, zaczynając od Me preguntó: „¿Tienes tiempo mañana?”`,
  "Si + imperfecto; mañana → al día siguiente.",
  ["Me preguntó si tenía tiempo al día siguiente."],
);
r.tf(
  "es-b1-r79-pl-tense",
  "review",
  `${R}Polskie „Powiedział, że pracuje w banku” po hiszpańsku to zwykle „Dijo que trabajaba en un banco”.`,
  "Hiszpański przesuwa czas w tył.",
  true,
);
// Unit 8: formal e-mails, purpose and time clauses, complaints
r.mc(
  "es-b1-r79-greeting",
  "review",
  `${R}Który początek e-maila do nieznanej firmy jest poprawny?`,
  "Dwukropek po powitaniu.",
  ["Estimados señores:", "Querida empresa,", "¡Hola, señores!"],
);
r.gap(
  "es-b1-r79-para",
  "review",
  `${R}Uzupełnij: para + bezokolicznik czy para que + subjuntivo? (pedir, poder)`,
  "Ta sama osoba / inna osoba.",
  "Les escribo para ___ información. Les envío las fotos para que ___ comprobar el daño.",
  [["pedir"], ["puedan"]],
);
r.mc(
  "es-b1-r79-antes",
  "review",
  `${R}„Zanim podpiszę, chcę przeczytać umowę.” Co wybierasz?`,
  "Ta sama osoba: antes de + bezokolicznik.",
  [
    "Antes de firmar, quiero leer el contrato.",
    "Antes de que firme, quiero leer el contrato.",
    "Antes de que firmaré, quiero leer el contrato.",
  ],
);
r.gap(
  "es-b1-r79-hasta",
  "review",
  `${R}Uzupełnij (przyszłość): devolver, recibir.`,
  "Hasta que / en cuanto + subjuntivo.",
  "No pago hasta que me ___ el dinero. En cuanto ___ su respuesta, les escribo.",
  [["devuelvan"], ["reciba"]],
);
r.mc(
  "es-b1-r79-solicito",
  "review",
  `${R}„Wnoszę o wymianę towaru.” Co wybierasz?`,
  "Solicito que + subjuntivo.",
  [
    "Solicito que me cambien el producto.",
    "Solicito que me cambian el producto.",
    "Solicito que me cambiarán el producto.",
  ],
);
r.ta(
  "es-b1-r79-formal",
  "review",
  `${R}Zamień na formalne, zaczynając od ¿Podría: ¿Me mandas la factura?`,
  "Podría + enviarme.",
  ["¿Podría enviarme la factura?", "¿Podría mandarme la factura?"],
);
// Unit 9: relative clauses, impersonal se
r.gap(
  "es-b1-r79-relative",
  "review",
  `${R}Uzupełnij: tener (szukasz) i tener (znasz).`,
  "Szukane: subjuntivo; znane: indicativo.",
  "Busco un piso que ___ ascensor. He visto un piso que ___ ascensor.",
  [["tenga"], ["tiene"]],
);
r.mc(
  "es-b1-r79-nadie",
  "review",
  `${R}„Nie znam nikogo, kto mówi po polsku.” Co wybierasz?`,
  "No conozco a nadie que + subjuntivo.",
  [
    "No conozco a nadie que hable polaco.",
    "No conozco a nadie que habla polaco.",
    "No conozco a alguien que hable polaco.",
  ],
);
r.mc(
  "es-b1-r79-con-quien",
  "review",
  `${R}„Chłopak, z którym pracuję.” Co wybierasz?`,
  "Przyimek przed zaimkiem.",
  ["El chico con quien trabajo.", "El chico que trabajo con él.", "El chico que con trabajo."],
);
r.gap(
  "es-b1-r79-se",
  "review",
  `${R}Uzupełnij formą z se: necesitar, alquilar, poder.`,
  "Zgoda z rzeczownikiem; bez rzeczownika: liczba pojedyncza.",
  "Se ___ tres fotos. Se ___ habitaciones. Aquí no se ___ aparcar.",
  [["necesitan"], ["alquilan"], ["puede"]],
);
r.ta(
  "es-b1-r79-como-se",
  "review",
  `${R}Zapytaj z se: Jak się prosi o wizytę?`,
  "¿Cómo se pide…?",
  ["¿Cómo se pide la cita?", "¿Cómo se pide cita?", "¿Cómo se pide una cita?"],
);
r.mc(
  "es-b1-r79-dicen",
  "review",
  `${R}„Mówią, że ta dzielnica jest bardzo spokojna.” Co wybierasz?`,
  "3. osoba liczby mnogiej bez podmiotu.",
  [
    "Dicen que este barrio es muy tranquilo.",
    "Ellos dicen que este barrio sea muy tranquilo.",
    "Se dicen que este barrio es muy tranquilo.",
  ],
);
// Mixed: vocabulary, culture, sounds
r.match(
  "es-b1-r79-vocab",
  "review",
  `${R}Połącz słowa z tłumaczeniem.`,
  "Słownictwo jednostek 7–9.",
  [
    ["el presupuesto", "wycena"],
    ["la reclamación", "reklamacja"],
    ["la fianza", "kaucja"],
    ["el trámite", "sprawa urzędowa"],
  ],
);
r.mc(
  "es-b1-r79-sound",
  "review",
  `${R}Które słowo znaczy „zadzwoniłby / zadzwoni” w opowiadaniu?`,
  "Akcent na í.",
  ["llamaría", "llamará", "llamaba"],
);
r.tf(
  "es-b1-r79-hojas",
  "review",
  `${R}W Hiszpanii sklepy i restauracje muszą mieć formularze reklamacyjne (hojas de reclamaciones).`,
  "Klient może o nie poprosić.",
  true,
);
r.order(
  "es-b1-r79-order",
  "review",
  `${R}Ułóż: Powiedziała mi, że zadzwoni następnego dnia.`,
  "Condicional + al día siguiente.",
  ["Me dijo", "que me llamaría", "al día", "siguiente."],
);
r.write(
  "es-b1-r79-write-complaint",
  "review",
  `${R}Wynająłeś(-aś) mieszkanie, ale właściciel nie oddaje kaucji. Napisz do niego formalny e-mail i opowiedz w nim, co ci obiecał przy podpisywaniu umowy.`,
  "Sprawdź: formuły formalne, me dijo que + przesunięcie czasu, solicito que + subjuntivo, en cuanto / hasta que.",
  "Estimado señor García: Le escribo en relación con la fianza del piso de la calle Luna, que dejé el 30 de junio. Cuando firmamos el contrato, usted me dijo que me devolvería la fianza en dos semanas si el piso estaba en buen estado. Le entregué las llaves con el piso limpio y le envié fotos de todas las habitaciones. Ha pasado un mes y todavía no he recibido el dinero. Solicito que me devuelva los 900 euros de la fianza. En cuanto reciba la transferencia, le enviaré la confirmación. Quedo a la espera de su respuesta. Atentamente, Ewa Nowak",
  ["Estimado…:", "me dijo que + condicional", "solicito que + subjuntivo", "en cuanto"],
  60,
  130,
  10,
);
r.write(
  "es-b1-r79-write-ad",
  "review",
  `${R}Napisz ogłoszenie: szukasz pokoju w Hiszpanii. Wyjaśnij też, czego się zwykle potrzebuje, żeby wynająć pokój.`,
  "Sprawdź: busco una habitación que + subjuntivo, se necesita / se necesitan, donde / con quien.",
  "Busco una habitación en un piso compartido que esté cerca del centro y que no cueste más de 500 euros. Me gustaría vivir con personas con quienes pueda hablar español, porque estoy aprendiendo. Trabajo en una empresa de informática y soy tranquila. Sé que normalmente se necesitan un contrato de trabajo y un mes de fianza, y lo tengo todo preparado. Si conoces a alguien que alquile una habitación, escríbeme.",
  ["que + subjuntivo", "con quienes / donde", "se necesitan", "conoces a alguien que"],
  50,
  120,
  10,
);
console.log("B1 review 7-9 saved", r.save(), "unit 9 total", renumber(9, B1));
