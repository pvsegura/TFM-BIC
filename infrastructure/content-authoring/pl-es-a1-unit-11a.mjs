// Polish for Spanish speakers — A1 unit 11A (Co panu dolega?) exercises, explained in Spanish.
//   node infrastructure/content-authoring/pl-es-a1-unit-11a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const k = kit(11, "pl-es-unit-11-health", 11100, COURSE);
// PERCIBIR
k.mc(
  "pl-es-u11a-listen-pain",
  "perceive",
  "Diálogo: ¿qué le duele a Javier?",
  "Boli mnie gardło i głowa.",
  ["La garganta y la cabeza.", "La espalda y las piernas.", "Un diente."],
);
k.mc(
  "pl-es-u11a-listen-since",
  "perceive",
  "Diálogo: ¿desde cuándo está enfermo?",
  "Od trzech dni, od soboty.",
  ["Desde hace tres días, desde el sábado.", "Desde ayer.", "Desde hace una semana."],
);
k.mc(
  "pl-es-u11a-listen-symptoms",
  "perceive",
  "Diálogo: ¿qué otros síntomas tiene?",
  "Mam też katar i kaszel, i bolą mnie mięśnie.",
  ["Mocos, tos y dolor muscular.", "Náuseas y mareo.", "Alergia y dolor de ojos."],
);
k.mc(
  "pl-es-u11a-listen-diagnosis",
  "perceive",
  "Diálogo: ¿qué le pasa según la médica?",
  "Nie, to grypa.",
  ["Tiene gripe.", "Tiene alergia.", "No tiene nada."],
);
k.tf(
  "pl-es-u11a-listen-work",
  "perceive",
  "Diálogo: Javier puede ir mañana a trabajar.",
  "Powinien pan zostać w domu do piątku.",
  false,
);
k.mc(
  "pl-es-u11a-listen-code",
  "perceive",
  "Diálogo: ¿cómo recibirá Javier el código de la receta?",
  "Kod dostanie pan SMS-em.",
  ["Por SMS.", "En papel, en la consulta.", "Por correo postal."],
);
// CONECTAR
k.match(
  "pl-es-u11a-match-body",
  "connect",
  "Une cada parte del cuerpo con su traducción.",
  "Plecy y usta solo existen en plural.",
  [
    ["plecy", "la espalda"],
    ["usta", "la boca"],
    ["kolano", "la rodilla"],
    ["szyja", "el cuello"],
    ["brzuch", "la barriga"],
    ["serce", "el corazón"],
  ],
);
k.match(
  "pl-es-u11a-match-doctor",
  "connect",
  "Une cada palabra con su traducción.",
  "Zwolnienie lekarskie = la baja (L4); przychodnia = el centro de salud.",
  [
    ["przychodnia", "el centro de salud"],
    ["zwolnienie lekarskie", "la baja médica"],
    ["recepta", "la receta"],
    ["syrop", "el jarabe"],
    ["pogotowie", "la ambulancia"],
  ],
);
k.mc(
  "pl-es-u11a-katar",
  "connect",
  "¿Qué significa «mam katar»?",
  "Katar es solo la nariz que gotea; el resfriado completo es przeziębienie.",
  ["Tengo mocos.", "Tengo un catarro con fiebre y tos.", "Tengo dolor de garganta."],
);
k.mc(
  "pl-es-u11a-niedobrze",
  "connect",
  "Después de comer, dices «Jest mi niedobrze». ¿Qué te pasa?",
  "Jest mi niedobrze = tengo náuseas (dativo, como jest mi zimno).",
  ["Tengo náuseas.", "No me gusta la comida.", "Tengo frío."],
);
// ESTRUCTURAR
k.gap(
  "pl-es-u11a-gap-boli",
  "structure",
  "Completa con boli o bolą.",
  "Concuerda con lo que duele: głowa → boli; nogi, plecy → bolą.",
  "___ mnie głowa, ___ mnie nogi i ___ mnie plecy.",
  [["boli"], ["bolą"], ["bolą"]],
);
k.mc(
  "pl-es-u11a-mnie",
  "structure",
  "¿Qué frase es correcta?",
  "La persona va en acusativo (mnie) y sin posesivo.",
  ["Boli mnie ząb.", "Boli mi mój ząb.", "Ja boli ząb."],
);
k.mc(
  "pl-es-u11a-pana",
  "structure",
  "El médico pregunta a un señor qué le duele. ¿Qué dice?",
  "A usted (hombre) → pana, en acusativo.",
  ["Co pana boli?", "Co panu boli?", "Co pan boli?"],
);
k.gap(
  "pl-es-u11a-gap-miec-byc",
  "structure",
  "Completa con mam o jestem.",
  "Sustantivo (gorączka) → mam + acusativo; adjetivo (chory) → jestem.",
  "___ gorączkę i ___ bardzo chory.",
  [["mam"], ["jestem"]],
);
k.mc(
  "pl-es-u11a-grype",
  "structure",
  "Completa: Lekarz mówi, że mam ___.",
  "Mieć + acusativo: grypa → grypę.",
  ["grypę", "grypa", "grypą"],
);
k.mc(
  "pl-es-u11a-chora",
  "structure",
  "Una mujer dice que está resfriada. ¿Qué dice?",
  "El adjetivo concuerda: przeziębiona (mujer).",
  ["Jestem przeziębiona.", "Jestem przeziębiony.", "Mam przeziębiona."],
);
k.gap(
  "pl-es-u11a-gap-od",
  "structure",
  "Completa con od + genitivo.",
  "Od + genitivo: od poniedziałku, od trzech dni.",
  "Mam kaszel od ___ (poniedziałek), a gorączkę od ___ (dwa) dni.",
  [["poniedziałku"], ["dwóch", "dwu"]],
);
k.mc(
  "pl-es-u11a-od-trzech",
  "structure",
  "¿Cómo se dice «me duele desde hace tres días»?",
  "Desde y desde hace → siempre od + genitivo: od trzech dni.",
  ["Boli mnie od trzech dni.", "Boli mnie od trzy dni.", "Boli mnie trzy dni temu."],
);
k.mc(
  "pl-es-u11a-powinna",
  "structure",
  "La médica a una paciente: «___ pani odpoczywać».",
  "A una mujer: powinna pani.",
  ["Powinna", "Powinien", "Powinnam"],
);
k.mc(
  "pl-es-u11a-powinienes",
  "structure",
  "Le dices a un amigo: «Deberías ir al médico».",
  "Ty (hombre) → powinieneś.",
  ["Powinieneś iść do lekarza.", "Powinnaś iść do lekarza.", "Powinien iść do lekarza."],
);
k.mc(
  "pl-es-u11a-na-kaszel",
  "structure",
  "En la farmacia: «¿Tiene algo para la tos?»",
  "«Para» un síntoma: na + acusativo.",
  ["Czy jest coś na kaszel?", "Czy jest coś dla kaszlu?", "Czy jest coś od kaszel?"],
);
k.order(
  "pl-es-u11a-order-pain",
  "structure",
  "Ordena: Me duelen los ojos desde ayer.",
  "Bolą + mnie + oczy + od wczoraj.",
  ["Bolą", "mnie", "oczy", "od wczoraj."],
);
k.order(
  "pl-es-u11a-order-dose",
  "structure",
  "Ordena: Tome el jarabe tres veces al día después de comer.",
  "Proszę brać + syrop + trzy razy dziennie + po jedzeniu.",
  ["Proszę brać", "syrop", "trzy razy dziennie", "po jedzeniu."],
);
// SONAR
k.mc(
  "pl-es-u11a-sound-apteka",
  "sound",
  "¿Dónde va el acento en apteka?",
  "Regla general: penúltima sílaba.",
  ["ap-TE-ka", "AP-te-ka", "ap-te-KA"],
);
k.mc(
  "pl-es-u11a-sound-klinika",
  "sound",
  "Según la norma, ¿dónde va el acento en klinika?",
  "Las palabras cultas en -ika / -yka: antepenúltima.",
  ["KLI-ni-ka", "kli-NI-ka", "kli-ni-KA"],
);
k.tf(
  "pl-es-u11a-sound-muzyka",
  "sound",
  "Muzyka sigue la regla general y se acentúa en la penúltima: mu-ZY-ka.",
  "La norma es MU-zy-ka (antepenúltima), aunque en la calle se oye también mu-ZY-ka.",
  false,
);
// CULTURA
k.mc(
  "pl-es-u11a-reading-pharmacy",
  "culture",
  "Lectura: ¿qué te piden en la farmacia para darte un medicamento con receta electrónica?",
  "W aptece podajesz kod i swój numer PESEL.",
  [
    "El código de cuatro cifras y el PESEL.",
    "El pasaporte y una foto.",
    "La receta en papel firmada.",
  ],
);
k.mc(
  "pl-es-u11a-reading-l4",
  "culture",
  "Lectura: ¿qué es la «L4»?",
  "Zwolnienie lekarskie, które wszyscy nazywają L4.",
  ["La baja médica.", "Una línea de tranvía.", "Un jarabe para la tos."],
);
k.mc(
  "pl-es-u11a-reading-999",
  "culture",
  "Lectura: ¿qué número es el de la ambulancia en Polonia, además del 112?",
  "999 to numer pogotowia ratunkowego.",
  ["999", "911", "061"],
);
k.mc(
  "pl-es-u11a-culture-sneeze",
  "culture",
  "Cultura: alguien estornuda en la oficina. ¿Qué le dices?",
  "Na zdrowie! se dice al estornudar y también al brindar.",
  ["Na zdrowie!", "Smacznego!", "Powodzenia!"],
);
// TRANSFORMAR
k.ta(
  "pl-es-u11a-translate-back",
  "transform",
  "Escribe en polaco: Me duele la espalda.",
  "Bolą mnie plecy (plecy es plural).",
  ["Bolą mnie plecy.", "Mnie bolą plecy."],
);
k.ta(
  "pl-es-u11a-translate-fever",
  "transform",
  "Escribe en polaco: Tengo fiebre y tos.",
  "Mam gorączkę i kaszel.",
  ["Mam gorączkę i kaszel."],
);
k.ta(
  "pl-es-u11a-translate-sick",
  "transform",
  "Escribe en polaco (eres una mujer): Estoy enferma desde el lunes.",
  "Jestem chora od poniedziałku.",
  ["Jestem chora od poniedziałku.", "Od poniedziałku jestem chora."],
);
k.ta(
  "pl-es-u11a-translate-should",
  "transform",
  "Escribe en polaco a un amigo: Deberías descansar.",
  "Powinieneś odpoczywać.",
  ["Powinieneś odpoczywać.", "Powinieneś odpocząć."],
);
k.ta(
  "pl-es-u11a-translate-appointment",
  "transform",
  "Escribe en polaco (eres un hombre): Me gustaría pedir cita con el médico.",
  "Chciałbym umówić się na wizytę do lekarza.",
  [
    "Chciałbym umówić się na wizytę do lekarza.",
    "Chciałbym się umówić na wizytę do lekarza.",
    "Chciałbym umówić się do lekarza.",
  ],
);
// EXPRESAR
k.write(
  "pl-es-u11a-write-boss",
  "express",
  "Estás enfermo/a. Escribe en polaco un mensaje a tu jefe o jefa: qué te pasa, desde cuándo, qué ha dicho el médico (o qué tienes que hacer) y cuándo vuelves.",
  "Revisa: boli / bolą mnie…, mam…, jestem…, od…, muszę…, powinienem / powinnam…, jestem na L4, wracam w…",
  "Dzień dobry, pani Anno! Niestety dzisiaj nie przyjdę do pracy. Jestem chory: mam gorączkę i bardzo boli mnie gardło od wczoraj. Lekarz mówi, że to grypa i że muszę zostać w domu do piątku. Jestem na L4. Wracam w poniedziałek. Pozdrawiam, Javier.",
  ["qué te pasa", "desde cuándo", "consejo del médico", "cuándo vuelves"],
  25,
  90,
  6,
);
k.write(
  "pl-es-u11a-write-dialogue",
  "express",
  "Escribe en polaco un diálogo corto en el médico (6–8 réplicas): el paciente dice qué le duele y desde cuándo, describe sus síntomas y la médica da consejos y la dosis.",
  "Co pani / panu dolega?, boli mnie…, od…, mam…, musi pan…, powinna pani…, … razy dziennie, zdrowia!",
  "—Dzień dobry, co pani dolega? —Boli mnie brzuch i jest mi niedobrze. —Od kiedy? —Od wczoraj wieczorem. —Ma pani gorączkę? —Nie, ale jestem bardzo zmęczona. —Powinna pani dużo pić i mało jeść. Proszę brać te tabletki dwa razy dziennie przed jedzeniem. —Dziękuję, pani doktor. —Zdrowia życzę!",
  ["síntomas", "desde cuándo", "consejos", "dosis"],
  30,
  100,
  8,
);
console.log("11A", k.save(), "unit 11 total", renumber(11, COURSE));

planImages([
  {
    asset: "a1-pl-u11-doctor.webp",
    prompt:
      "a friendly female doctor in a white coat with a stethoscope listens in her clinic office to a young man patient who touches his forehead and looks ill and tired, a cup of tea on the desk, a window with winter trees outside, no text, no letters, no numbers, no signs, no posters, no logos",
  },
]);
