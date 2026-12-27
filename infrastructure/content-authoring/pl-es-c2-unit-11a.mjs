// Polish for Spanish speakers — C2 unit 11A (Tata mówi, że to nic: oral mediation from Spanish, chodzi mu o to, że /
// żeby, coś w rodzaju + genitive, dosłownie, w skrócie, tense kept in reported speech) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-11a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u11-doctor-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(11, "pl-es-c2-unit-11-mediation", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u11a-listen-pain",
  "perceive",
  "Diálogo: ¿dónde y desde cuándo le duele?",
  "Od wczoraj…",
  [
    "En el lado derecho, desde anoche",
    "En el pecho, desde hace una semana",
    "En el brazo, desde hoy",
  ],
);
b.mc(
  "pl-es-c2-u11a-listen-stop",
  "perceive",
  "Diálogo: ¿por qué frena el médico a Lucía?",
  "Dużo dłużej.",
  ["Porque ha resumido demasiado", "Porque habla muy alto", "Porque usa palabras españolas"],
);
b.mc(
  "pl-es-c2-u11a-listen-arm",
  "perceive",
  "Diálogo: ¿por qué menciona Lucía el brazo roto?",
  "Tyle że…",
  [
    "Para mostrar que su padre minimiza el dolor",
    "Para pedir otra cita",
    "Porque se lo rompió ayer",
  ],
);
b.mc(
  "pl-es-c2-u11a-listen-meds",
  "perceive",
  "Diálogo: ¿toma el padre alguna medicina?",
  "To znaczy…",
  ["Sí, para la tensión", "No, ninguna", "Sí, para dormir"],
);
b.mc(
  "pl-es-c2-u11a-listen-secret",
  "perceive",
  "Diálogo: ¿qué quiere el padre al final?",
  "Mama.",
  ["Que su mujer no lo sepa", "Que venga su mujer", "Volver a España"],
);
b.tf(
  "pl-es-c2-u11a-listen-bigos",
  "perceive",
  "Diálogo: el médico le permite terminarse el bigos.",
  "Bardzo dokładnie.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u11a-match-words",
  "connect",
  "Une la expresión con su función.",
  "Caja de herramientas.",
  [
    ["dosłownie", "anunciar una cita exacta"],
    ["w skrócie", "condensar"],
    ["coś w rodzaju", "aproximar una palabra"],
    ["to znaczy", "corregir o aclarar"],
  ],
);
b.mc("pl-es-c2-u11a-pain", "connect", "Es un dolor como de aguja. ¿Qué verbo eliges?", "Igła.", [
  "kłuje",
  "piecze",
  "uciska",
]);
b.mc(
  "pl-es-c2-u11a-uprzedzic",
  "connect",
  "Uprzedź go, że żel jest zimny. ¿Cuándo se lo dices?",
  "Prefijo de tiempo.",
  ["Antes de ponérselo", "Después", "Solo si se queja"],
);
b.mc("pl-es-c2-u11a-cisnienie", "connect", "¿Qué trata un lek na ciśnienie?", "Przyciskać.", [
  "La tensión arterial",
  "La ansiedad",
  "La digestión",
]);
// ESTRUCTURAR
b.mc("pl-es-c2-u11a-boli", "structure", "Mówi, że boli ___ głowa.", "Una mujer; acusativo.", [
  "ją",
  "jej",
  "nią",
]);
b.mc("pl-es-c2-u11a-dolega", "structure", "Co ___ dolega?", "Dativo.", ["pani", "panią", "pan"]);
b.mc(
  "pl-es-c2-u11a-tense",
  "structure",
  "«Me duele», dijo ayer. → Wczoraj powiedział, że go ___.",
  "Respeta sus palabras.",
  ["boli", "bolałoby", "zaboli"],
);
b.mc("pl-es-c2-u11a-zeby", "structure", "Prosi, żeby pan ___ wolniej.", "Tras żeby.", [
  "mówił",
  "mówi",
  "mówić",
]);
b.mc("pl-es-c2-u11a-chodzi-ze", "structure", "Chodzi mu o to, ___ jest zmęczony.", "Un hecho.", [
  "że",
  "żeby",
  "czy",
]);
b.mc(
  "pl-es-c2-u11a-chodzi-zeby",
  "structure",
  "Chodzi jej o to, ___ nikt nie palił.",
  "Un propósito.",
  ["żeby", "że", "czy"],
);
b.mc("pl-es-c2-u11a-rodzaju", "structure", "To coś w rodzaju ___.", "Genitivo.", [
  "zupy",
  "zupa",
  "zupę",
]);
b.mc(
  "pl-es-c2-u11a-tortilla",
  "structure",
  "¿Cómo explicas «sobremesa»?",
  "Nie ma jednego słowa.",
  [
    "To coś w rodzaju długiej rozmowy przy stole po jedzeniu.",
    "To taki obrus na stół.",
    "Tego się nie da powiedzieć.",
  ],
);
b.match(
  "pl-es-c2-u11a-match-move",
  "structure",
  "Une lo que oyes con tu movimiento.",
  "Intención.",
  [
    ["Soy alérgico a la penicilina.", "repetir fielmente"],
    ["Qué calor, qué cola, qué sillas…", "resumir la queja"],
    ["A buenas horas, mangas verdes.", "explicar el refrán"],
    ["Ese gorro es… valiente.", "suavizar"],
  ],
);
b.gap(
  "pl-es-c2-u11a-gap-tools",
  "structure",
  "Completa: skrócie, dosłownie, siebie.",
  "Tres herramientas.",
  "W ___: jest zdrowy. ___ powiedział „jak koń”. A to już mówię od ___: niech odpocznie.",
  [["skrócie"], ["Dosłownie"], ["siebie"]],
);
b.gap(
  "pl-es-c2-u11a-gap-cases",
  "structure",
  "Completa con él en el caso correcto: go, mu.",
  "Dos verbos, dos casos.",
  "Boli ___ żołądek i jest ___ niedobrze.",
  [["go"], ["mu"]],
);
b.tf(
  "pl-es-c2-u11a-doctor-summary",
  "structure",
  "Ante un médico, quien media debe decidir qué síntomas son importantes y callar los demás.",
  "Resume él.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u11a-to-fact",
  "transform",
  "Transmite en polaco con Mówi, że (tu padre): «Me duele la cabeza».",
  "Acusativo.",
  ["Mówi, że boli go głowa.", "Mówi, że go boli głowa.", "Mówi, że głowa go boli."],
);
b.ta(
  "pl-es-c2-u11a-to-question",
  "transform",
  "Transmite con Pyta, czy (poważne): «¿Es grave?»",
  "Con to.",
  ["Pyta, czy to poważne.", "Pyta, czy to jest poważne."],
);
b.ta(
  "pl-es-c2-u11a-to-request",
  "transform",
  "Transmite con Prosi, żeby (pan, mówić, wolniej): «¡Que hable más despacio!»",
  "Forma en -ł.",
  ["Prosi, żeby pan mówił wolniej."],
);
b.ta(
  "pl-es-c2-u11a-to-intention",
  "transform",
  "Aclara con Chodzi mu o to, żeby (nikt, nie wiedzieć): «Y de esto, ni una palabra a nadie».",
  "Doble negación.",
  ["Chodzi mu o to, żeby nikt nie wiedział."],
);
b.ta(
  "pl-es-c2-u11a-to-tense",
  "transform",
  "Transmite con Powiedziała, że (mieć, gorączka): «Tengo fiebre», dijo.",
  "Sin atrasar el tiempo.",
  ["Powiedziała, że ma gorączkę."],
);
b.ta("pl-es-c2-u11a-fix-case", "transform", "Corrige: Mówi, że boli jej ręka.", "Pronombre.", [
  "Mówi, że boli ją ręka.",
]);
// SONAR
b.mc(
  "pl-es-c2-u11a-sound-frame",
  "sound",
  "¿Cómo se dice mówi, że al mediar?",
  "El marco, no el cuadro.",
  ["Rápido y bajo", "Con toda la fuerza", "Separando cada letra"],
);
b.mc(
  "pl-es-c2-u11a-sound-czy",
  "sound",
  "¿Cómo termina Pyta, czy może jeść bigos?",
  "Pregunta indirecta.",
  ["Cayendo", "Subiendo mucho", "En suspenso"],
);
b.tf(
  "pl-es-c2-u11a-sound-numbers",
  "sound",
  "Los números y los nombres de medicinas se dicen despacio y separados.",
  "Datos delicados.",
  true,
);
// CULTURA
b.mc("pl-es-c2-u11a-culture-lesson", "culture", "Lectura: ¿qué descubre Lucía?", "Ściszałam.", [
  "Que siempre ha suavizado a su padre",
  "Que no sabe polaco",
  "Que su padre finge",
]);
b.mc(
  "pl-es-c2-u11a-culture-sworn",
  "culture",
  "¿Quién traduce documentos oficiales en Polonia?",
  "Przysięga.",
  ["El tłumacz przysięgły", "Cualquier vecino", "El médico de familia"],
);
b.tf(
  "pl-es-c2-u11a-culture-original",
  "culture",
  "Lectura: Lucía tradujo exactamente a la recepcionista lo que le susurró su padre.",
  "W oryginale.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u11a-write-relay",
  "express",
  "Tu tía dice al casero polaco: «El piso, monísimo, no digo que no, pero la calefacción no funciona desde el lunes y estoy helada. O la arregla hoy o me voy. Ah, y tengo asma, así que nada de alfombras». Transmítelo en polaco: que arregle la calefacción y nadie se ofenda.",
  "Comprueba: asma y plazo fieles, tono amable, se sabe quién habla.",
  "Ciocia mówi, że mieszkanie jest śliczne. Jest jednak problem: od poniedziałku nie działa ogrzewanie i bardzo marznie. Prosi, żeby naprawił je pan jeszcze dzisiaj. Jeśli to niemożliwe, będzie musiała się wyprowadzić, i mówię to dosłownie, bo ona nie żartuje. Druga ważna sprawa: ciocia ma astmę, dlatego w pokoju nie może być dywanów. A to już mówię od siebie: jak będzie ciepło, to upiecze panu ciasto.",
  ["fidelidad", "tono", "voces"],
  40,
  115,
  10,
);
b.write(
  "pl-es-c2-u11a-write-custom",
  "express",
  "Kuba va a comer con una familia española y no entiende nada: comen a las tres, todos hablan a la vez y nadie se levanta de la mesa. Explícaselo en polaco. Usa chodzi im o to, żeby…, coś w rodzaju y un consejo.",
  "Comprueba: costumbre, sentido, consejo, humor.",
  "Kuba, tłumaczę ci z góry, zanim wejdziesz. O trzeciej to jest obiad, nie kolacja, więc zjedz coś w południe. Że wszyscy mówią naraz? Nie kłócą się. To coś w rodzaju chóru: czekanie na ciszę nie ma sensu, po prostu wejdź w połowie zdania. Po deserze nikt nie wstanie. Chodzi im o to, żeby posiedzieć razem, a nie żeby jeszcze jeść, choć jeść też będziecie. Jak powiesz „muszę już iść”, licz godzinę. I najważniejsze: jeśli mama zapyta, czy chcesz jeszcze, to nie jest pytanie.",
  ["explicación", "ejemplos", "tono"],
  45,
  130,
  11,
);
planImages([
  {
    asset: "c2-u11-doctor-pl.webp",
    prompt:
      "Doctor's consulting room in Warsaw in winter: a kind doctor in his fifties looks over his glasses at a cheerful Spanish man of about sixty who waves his hand as if it were nothing while holding his right side, between them a young dark-haired woman gestures with two fingers a tiny distance, sceptical and worried, snow outside the window, warm lightly comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 11A", b.save(), "unit 11 total", renumber(11, PL));
