// Spanish for Polish speakers — A1 unit 11A (¿Qué le pasa?) exercises.
//   node infrastructure/content-authoring/a1-unit-11a.mjs
import fs from "node:fs";

import { kit, planImages, renumber } from "./ex-kit.mjs";

// Older unit-11 exercises: put them in their proper PUENTE phase.
const EX = "c:/Users/usuario/TFM-BIC/content/languages/es/levels/a1/exercises/";
for (const [id, phase] of [
  ["es-u11-garganta", "connect"],
  ["es-u11-resfriado", "connect"],
  ["es-u11-veces", "connect"],
  ["es-u11-que-le-pasa", "connect"],
  ["es-u11-emergencias", "culture"],
  ["es-u11-mi-espalda", "structure"],
]) {
  const file = `${EX}${id}.json`;
  fs.writeFileSync(
    file,
    fs.readFileSync(file, "utf8").replace(/"phase": "\w+"/, `"phase": "${phase}"`),
  );
}

const a = kit(11, "es-unit-11-health", 300);
// PERCIBIR
a.mc(
  "es-u11a-listen-pain",
  "perceive",
  "Dialog: co boli Olę na początku wizyty?",
  "Me duele mucho la garganta y también me duele la cabeza.",
  ["Gardło i głowa.", "Brzuch i plecy.", "Ząb i ucho."],
);
a.mc(
  "es-u11a-listen-since",
  "perceive",
  "Dialog: od kiedy Ola jest chora?",
  "Desde hace tres días, desde el lunes.",
  ["Od trzech dni, od poniedziałku.", "Od wczoraj.", "Od tygodnia."],
);
a.mc(
  "es-u11a-listen-fever",
  "perceive",
  "Dialog: jaką temperaturę ma Ola?",
  "Tengo treinta y ocho y medio.",
  ["38,5 stopnia.", "37 stopni.", "39,8 stopnia."],
);
a.mc(
  "es-u11a-listen-diagnosis",
  "perceive",
  "Dialog: co mówi lekarka o chorobie Oli?",
  "No es grave: es una gripe.",
  ["To grypa, nic poważnego.", "To alergia na pyłki.", "To zapalenie płuc."],
);
a.tf(
  "es-u11a-listen-work",
  "perceive",
  "Dialog: Ola może jutro iść do pracy.",
  "Mejor no. Debe quedarse en casa dos o tres días.",
  false,
);
a.mc(
  "es-u11a-listen-syrup",
  "perceive",
  "Dialog: jak często Ola ma brać syrop?",
  "Este jarabe para la tos tres veces al día, después de las comidas.",
  ["Trzy razy dziennie, po posiłkach.", "Co osiem godzin.", "Raz dziennie, rano."],
);
// CONECTAR
a.match(
  "es-u11a-match-body",
  "connect",
  "Połącz części ciała z tłumaczeniem.",
  "Oídos to uszy w środku (słuch), orejas — na zewnątrz.",
  [
    ["la espalda", "plecy"],
    ["la rodilla", "kolano"],
    ["el cuello", "szyja"],
    ["la muela", "ząb trzonowy"],
    ["los oídos", "uszy (w środku)"],
    ["el pecho", "klatka piersiowa"],
  ],
);
a.match(
  "es-u11a-match-doctor",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Receta = recepta; justificante = zaświadczenie; cita = umówiona wizyta.",
  [
    ["la receta", "recepta"],
    ["el justificante", "zaświadczenie"],
    ["la cita", "wizyta, termin"],
    ["el jarabe", "syrop"],
    ["las urgencias", "pogotowie, SOR"],
  ],
);
a.mc(
  "es-u11a-constipado",
  "connect",
  "Hiszpanka mówi: Estoy constipada. Co jej jest?",
  "Fałszywy przyjaciel: constipado znaczy przeziębiony.",
  ["Jest przeziębiona.", "Ma zaparcie.", "Jest w ciąży."],
);
a.mc(
  "es-u11a-embarazada",
  "connect",
  "Co znaczy estoy embarazada?",
  "Fałszywy przyjaciel: embarazada to kobieta, która spodziewa się dziecka.",
  ["Jestem w ciąży.", "Jestem zażenowana.", "Jestem zmęczona."],
);
// ESTRUCTURAR
a.gap(
  "es-u11a-gap-duele",
  "structure",
  "Uzupełnij duele albo duelen.",
  "Doler zgadza się z tym, co boli: jedna rzecz — duele, kilka — duelen.",
  "Me ___ la espalda, me ___ las piernas y me ___ el estómago.",
  [["duele"], ["duelen"], ["duele"]],
);
a.mc(
  "es-u11a-le-duele",
  "structure",
  "Lekarz pyta pacjenta (usted), czy boli go tutaj. Co mówi?",
  "Usted → le: ¿Le duele…?",
  ["¿Le duele aquí?", "¿Te duele aquí?", "¿Se duele aquí?"],
);
a.mc(
  "es-u11a-nos-duelen",
  "structure",
  "Uzupełnij: Después de la excursión a nosotros ___ los pies.",
  "A nosotros → nos; los pies (liczba mnoga) → duelen.",
  ["nos duelen", "nos duele", "nosotros dolemos"],
);
a.gap(
  "es-u11a-gap-tener-estar",
  "structure",
  "Uzupełnij formą tener albo estar (yo).",
  "Tener + rzeczownik (fiebre, tos); estar + przymiotnik (cansada, mareada).",
  "___ fiebre y tos, ___ muy cansada y un poco mareada.",
  [["tengo"], ["estoy"]],
);
a.mc(
  "es-u11a-estoy-enfermo",
  "structure",
  "Które zdanie jest poprawne?",
  "Stan, który mija: estar + przymiotnik.",
  ["Estoy enfermo desde ayer.", "Soy enfermo desde ayer.", "Tengo enfermo desde ayer."],
);
a.mc(
  "es-u11a-dolor-de",
  "structure",
  "Jak inaczej powiedzieć Me duele la cabeza?",
  "Tener dolor de + część ciała (bez rodzajnika).",
  ["Tengo dolor de cabeza.", "Estoy dolor de cabeza.", "Tengo la cabeza dolor."],
);
a.gap(
  "es-u11a-gap-desde",
  "structure",
  "Uzupełnij desde albo desde hace.",
  "Moment (el lunes, ayer) — desde; okres (tres días, una semana) — desde hace.",
  "Tengo tos ___ el sábado y me duele la garganta ___ dos días.",
  [["desde"], ["desde hace"]],
);
a.mc(
  "es-u11a-desde-hace",
  "structure",
  "Jak powiesz „Boli mnie ząb od tygodnia”?",
  "Okres czasu: desde hace una semana.",
  [
    "Me duele la muela desde hace una semana.",
    "Me duele la muela desde una semana.",
    "Me duele la muela hace desde una semana.",
  ],
);
a.mc(
  "es-u11a-tiene-que",
  "structure",
  "Uzupełnij: La médica dice: «Usted ___ descansar».",
  "Obowiązek: tener que + bezokolicznik (usted → tiene que).",
  ["tiene que", "tiene", "hay que a"],
);
a.mc(
  "es-u11a-debe",
  "structure",
  "Co znaczy Debe beber mucha agua?",
  "Deber + bezokolicznik = zalecenie, „powinien”.",
  ["Powinien pan pić dużo wody.", "Pije pan dużo wody.", "Nie wolno panu pić wody."],
);
a.mc(
  "es-u11a-mejores",
  "structure",
  "Kolega jest chory. Co mu piszesz?",
  "Stała formuła do osoby na ty: ¡Que te mejores!",
  ["¡Que te mejores!", "¡Que se mejore!", "¡Que mejoras!"],
);
a.order(
  "es-u11a-order-symptoms",
  "structure",
  "Ułóż: Od wczoraj bolą mnie oczy.",
  "Me duelen + los ojos + desde ayer.",
  ["Me", "duelen", "los ojos", "desde ayer."],
);
a.order(
  "es-u11a-order-advice",
  "structure",
  "Ułóż: Proszę brać jedną tabletkę co osiem godzin.",
  "Tome + una pastilla + cada ocho horas.",
  ["Tome", "una pastilla", "cada", "ocho horas."],
);
// SONAR
a.mc(
  "es-u11a-sound-medico",
  "sound",
  "Które słowo znaczy „lekarz”?",
  "Akcent na pierwszej sylabie: MÉ-di-co, z tildą.",
  ["médico", "medico", "medicó"],
);
a.mc(
  "es-u11a-sound-tome",
  "sound",
  "Lekarka mówi: „___ una pastilla.” (proszę wziąć)",
  "Tryb rozkazujący: TO-me, bez tildy; tomé to czas przeszły.",
  ["Tome", "Tomé", "Tomó"],
);
a.tf(
  "es-u11a-sound-esta",
  "sound",
  "W pytaniu ¿Está mejor? (Czy jest pani lepiej?) akcent pada na ostatnią sylabę.",
  "Es-TÁ: forma estar, z tildą na a.",
  true,
);
// CULTURA
a.mc(
  "es-u11a-reading-appointment",
  "culture",
  "Lectura: jak umówić się do lekarza rodzinnego w Hiszpanii?",
  "Puedes llamar por teléfono o usar la aplicación de tu comunidad autónoma.",
  ["Telefonicznie albo w aplikacji regionu.", "Tylko osobiście w szpitalu.", "Przez aptekę."],
);
a.mc(
  "es-u11a-reading-card",
  "culture",
  "Lectura: co powinien mieć turysta z UE, żeby iść do lekarza w publicznej służbie zdrowia?",
  "Lleva siempre tu tarjeta sanitaria europea.",
  ["Europejską kartę ubezpieczenia zdrowotnego.", "Paszport i receptę.", "Kartę miejską."],
);
a.mc(
  "es-u11a-reading-guardia",
  "culture",
  "Lectura: jest niedziela wieczorem i potrzebujesz lekarstwa. Czego szukasz?",
  "Por la noche y los domingos, busca la farmacia de guardia.",
  ["Apteki dyżurnej.", "Przychodni.", "Supermarketu."],
);
a.tf(
  "es-u11a-reading-antibiotics",
  "culture",
  "Lectura: w Hiszpanii antybiotyki można kupić bez recepty.",
  "Los antibióticos solo se venden con receta.",
  false,
);
// TRANSFORMAR
a.ta(
  "es-u11a-translate-back",
  "transform",
  "Napisz po hiszpańsku: Bolą mnie plecy.",
  "Me duele la espalda.",
  ["Me duele la espalda."],
);
a.ta(
  "es-u11a-translate-sick",
  "transform",
  "Napisz po hiszpańsku (jesteś kobietą): Jestem chora i zmęczona.",
  "Estoy enferma y cansada.",
  ["Estoy enferma y cansada."],
);
a.ta(
  "es-u11a-translate-since",
  "transform",
  "Napisz po hiszpańsku: Mam kaszel od trzech dni.",
  "Tengo tos desde hace tres días.",
  ["Tengo tos desde hace tres días."],
);
a.ta(
  "es-u11a-translate-rest",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Musisz odpoczywać.",
  "Tienes que descansar.",
  ["Tienes que descansar."],
);
a.ta(
  "es-u11a-translate-appointment",
  "transform",
  "Napisz po hiszpańsku (grzecznie, przez telefon): Chciałbym umówić się do lekarza.",
  "Quería pedir cita con el médico.",
  [
    "Quería pedir cita con el médico.",
    "Quería pedir una cita con el médico.",
    "Quería una cita con el médico.",
  ],
);
// EXPRESAR
a.write(
  "es-u11a-write-boss",
  "express",
  "Jesteś chory/chora. Napisz wiadomość do szefa albo szefowej: co ci jest, od kiedy, co powiedział lekarz i kiedy wrócisz do pracy.",
  "Sprawdź: me duele / me duelen, tengo…, estoy…, desde hace…, el médico dice que tengo que…",
  "Buenos días, Carmen: hoy no puedo ir a trabajar. Estoy enfermo: tengo fiebre y me duele mucho la garganta desde hace dos días. El médico dice que tengo gripe y que tengo que quedarme en casa tres días. Tengo un justificante. Vuelvo el jueves. Un saludo, Marek.",
  ["co ci jest", "od kiedy", "zalecenia lekarza", "kiedy wrócisz"],
  30,
  100,
  6,
);
a.write(
  "es-u11a-write-dialogue",
  "express",
  "Napisz krótki dialog u lekarza (6–8 kwestii): pacjent mówi, co go boli i od kiedy, opisuje objawy, a lekarz daje rady (tiene que…, debe…, tome…).",
  "¿Qué le pasa?, me duele…, desde hace…, ¿tiene fiebre?, tiene que…, tome… cada… horas, ¡que se mejore!",
  "—¿Qué le pasa? —Me duele el estómago y tengo náuseas. —¿Desde cuándo? —Desde ayer por la noche. —¿Tiene fiebre? —No, pero estoy muy cansado. —Tiene que comer poco y beber mucha agua. Tome esta pastilla cada ocho horas. —Gracias, doctor. —¡Que se mejore!",
  ["objawy", "od kiedy", "rady lekarza", "pożegnanie"],
  30,
  100,
  8,
);
console.log("11A", a.save(), "unit 11 total", renumber(11));

planImages([
  {
    asset: "a1-u11-doctor.webp",
    prompt:
      "a friendly female doctor in a white coat with a stethoscope sits at a desk in a bright clinic office and listens to a young woman patient who touches her throat and looks unwell, a tissue box on the desk, no text, no letters, no numbers, no signs, no posters, no logos",
  },
]);
