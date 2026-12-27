// Polish for Spanish speakers — C1 unit 8B (No pięknie!: irony — też mi + nom., wielki / wielka mi + nom., dla
// odmiany, raczyć + inf., nie grzeszyć + instr., praise by negation niezły / niczego sobie) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-8b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u8-platform-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(8, "pl-es-c1-unit-8-train", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u8b-listen-where",
  "perceive",
  "Diálogo: ¿adónde va Kasia y a quién visita?",
  "Primera vez desde agosto.",
  ["A Berlín, a ver a Kuba.", "A Cracovia, a ver a su abuela.", "A Berlín, por trabajo."],
);
b.mc(
  "pl-es-c1-u8b-listen-literal",
  "perceive",
  "Diálogo: Lucía pregunta por los kilómetros. ¿Por qué?",
  "On żartuje.",
  [
    "Porque se toma en serio la broma de Tomek.",
    "Porque quiere ir a pie con Kasia.",
    "Porque el revisor se lo ha preguntado.",
  ],
);
b.mc(
  "pl-es-c1-u8b-listen-weather",
  "perceive",
  "Diálogo: ¿qué tiempo hace en realidad?",
  "Pogoda jest cudowna…",
  ["Llueve y hace frío.", "Hace sol y calor.", "Nieva."],
);
b.mc(
  "pl-es-c1-u8b-listen-jars",
  "perceive",
  "Diálogo: ¿por qué pesa tanto la maleta?",
  "Od babci.",
  ["Lleva doce tarros de comida.", "Lleva libros para Kuba.", "Lleva herramientas de Tomek."],
);
b.tf(
  "pl-es-c1-u8b-listen-food",
  "perceive",
  "Diálogo: Kasia cree de verdad que en Berlín no hay comida.",
  "Jak wiadomo…",
  false,
);
b.mc(
  "pl-es-c1-u8b-listen-ours",
  "perceive",
  "Diálogo: ¿por qué dice Tomek que Lucía «ya es nuestra»?",
  "Punktualnością to on nie grzeszy.",
  [
    "Porque ha hecho una ironía a la polaca.",
    "Porque ha pagado el billete.",
    "Porque se va a vivir con ellos.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u8b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["opóźnienie", "retraso"],
    ["peron", "andén"],
    ["słoik", "tarro"],
    ["żartowniś", "bromista"],
  ],
);
b.mc(
  "pl-es-c1-u8b-poznac",
  "connect",
  "«La reconocí por la risa.» ¿Qué eliges?",
  "Po + locativo.",
  ["Poznałem ją po śmiechu.", "Poznałem ją przez śmiech.", "Poznałem ją po śmiech."],
);
b.mc(
  "pl-es-c1-u8b-mina",
  "connect",
  "Dlaczego masz taką kwaśną minę? ¿Qué te preguntan?",
  "La cara que pones.",
  [
    "Por qué pones cara de vinagre.",
    "Por qué tienes la comida ácida.",
    "Por qué trabajas en una mina.",
  ],
);
b.tf(
  "pl-es-c1-u8b-jakleci",
  "connect",
  "Si preguntas Jak leci? y te responden Stara bieda, debes llamar a un médico.",
  "Respuesta irónica habitual.",
  false,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u8b-tez-mi",
  "structure",
  "«¡Menudo especialista!» (no sabe nada) ¿Qué eliges?",
  "Mi + nominativo.",
  ["Też mi specjalista!", "Też mnie specjalista!", "Też mi specjalistę!"],
);
b.mc("pl-es-c1-u8b-wielka", "structure", "¿Qué forma es correcta?", "Concordancia de género.", [
  "Wielka mi filozofia!",
  "Wielki mi filozofia!",
  "Wielkie mi filozofia!",
]);
b.mc(
  "pl-es-c1-u8b-wielki-meaning",
  "structure",
  "—Spóźniłam się dwie minuty! —Wielki mi problem! ¿Qué piensa la otra persona?",
  "Quita importancia.",
  ["Que no es para tanto.", "Que es gravísimo.", "Que ella también llega tarde."],
);
b.mc("pl-es-c1-u8b-grzeszyc", "structure", "«No peca de paciente.» ¿Qué eliges?", "Instrumental.", [
  "Nie grzeszy cierpliwością.",
  "Nie grzeszy cierpliwości.",
  "Nie grzeszy z cierpliwości.",
]);
b.mc(
  "pl-es-c1-u8b-grzeszyc-meaning",
  "structure",
  "Nasz szef nie grzeszy skromnością. ¿Cómo es el jefe?",
  "Lee al revés.",
  ["Un creído", "Muy modesto", "Muy trabajador"],
);
b.mc(
  "pl-es-c1-u8b-raczyl",
  "structure",
  "Po tygodniu raczył odpisać. ¿Qué siente quien lo dice?",
  "Dignarse.",
  ["Molestia por la espera.", "Agradecimiento sincero.", "Indiferencia total."],
);
b.mc(
  "pl-es-c1-u8b-praise",
  "structure",
  "Un amigo polaco prueba tu paella y dice, serio: «No, niezła». ¿Qué significa?",
  "Negar un defecto.",
  ["Que le gusta mucho.", "Que le parece mala.", "Que le falta sal."],
);
b.match(
  "pl-es-c1-u8b-match-meaning",
  "structure",
  "Une cada frase irónica con su significado real.",
  "Al revés.",
  [
    ["No pięknie!", "Qué desastre."],
    ["Też mi pomoc!", "No has ayudado nada."],
    ["Znowu pada, dla odmiany.", "No para de llover."],
    ["Wielka mi sprawa!", "No tiene importancia."],
  ],
);
b.gap(
  "pl-es-c1-u8b-gap-instr",
  "structure",
  "Completa en instrumental: skromność, uroda, inteligencja.",
  "Tres críticas negando una virtud.",
  "Aktor nie grzeszy ___. Ten budynek nie grzeszy ___. Bohater filmu nie grzeszy ___.",
  [["skromnością"], ["urodą"], ["inteligencją"]],
);
b.gap(
  "pl-es-c1-u8b-gap-wielki",
  "structure",
  "Completa con wielki en la forma correcta.",
  "Problem, sprawa, rzeczy.",
  "___ mi problem! ___ mi sprawa! ___ mi rzeczy!",
  [["Wielki"], ["Wielka"], ["Wielkie"]],
);
b.tf(
  "pl-es-c1-u8b-mi-dative",
  "structure",
  "En Też mi ekspres!, el mi no indica posesión: solo añade la actitud de quien habla.",
  "Dativo expresivo.",
  true,
);
b.order(
  "pl-es-c1-u8b-order-deigned",
  "structure",
  "Ordena: ¡El tren por fin se ha dignado llegar!",
  "Raczyć + infinitivo.",
  ["Pociąg", "w końcu", "raczył", "przyjechać!"],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u8b-to-tezmi",
  "transform",
  "Desprecia con też mi: hotel",
  "Sin verbo y con exclamación.",
  ["Też mi hotel!"],
);
b.ta(
  "pl-es-c1-u8b-to-grzeszy",
  "transform",
  "Critica con nie grzeszyć: Marek jest niepunktualny.",
  "Punktualność en instrumental.",
  ["Marek nie grzeszy punktualnością."],
);
b.ta(
  "pl-es-c1-u8b-to-raczyl",
  "transform",
  "Hazlo irónico con raczyć: Ewa zadzwoniła.",
  "Pasado femenino + infinitivo.",
  ["Ewa raczyła zadzwonić."],
);
b.ta(
  "pl-es-c1-u8b-fix-case",
  "transform",
  "Corrige el error: Też mi przyjaciółkę!",
  "Nominativo.",
  ["Też mi przyjaciółka!"],
);
b.ta(
  "pl-es-c1-u8b-translate-late",
  "transform",
  "Di en polaco: El autobús llega tarde, para variar. (usa spóźniać się)",
  "Dla + genitivo.",
  [
    "Autobus się spóźnia, dla odmiany.",
    "Autobus spóźnia się, dla odmiany.",
    "Autobus się spóźnia dla odmiany.",
  ],
);
b.ta(
  "pl-es-c1-u8b-translate-serious",
  "transform",
  "Pregunta en polaco a un amigo: ¿Lo dices en serio?",
  "Decir + serio.",
  [
    "Mówisz serio?",
    "Mówisz poważnie?",
    "Czy mówisz serio?",
    "Czy mówisz poważnie?",
    "Mówisz to serio?",
  ],
);
// SONAR
b.mc(
  "pl-es-c1-u8b-sound-tone",
  "sound",
  "¿Cómo suena el sarcasmo polaco típico?",
  "Cara de póquer.",
  ["Lento, plano y hacia abajo.", "Agudo, rápido y con risa.", "Gritando la última palabra."],
);
b.mc(
  "pl-es-c1-u8b-sound-mi",
  "sound",
  "¿Qué pasa con mi en Wielki mi problem!?",
  "Palabra átona.",
  [
    "Se pega a la anterior y no lleva fuerza.",
    "Es la palabra más fuerte.",
    "Va separada por dos pausas.",
  ],
);
b.tf(
  "pl-es-c1-u8b-sound-raczyl",
  "sound",
  "En raczył, la ł final suena como la l española.",
  "Suena como una u breve.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c1-u8b-culture-heating",
  "culture",
  "Texto: ¿cómo funciona la calefacción del tren?",
  "Siedzę w kurtce.",
  ["Mal: Kasia no se quita el abrigo.", "Perfectamente.", "Demasiado fuerte."],
);
b.mc(
  "pl-es-c1-u8b-culture-pity",
  "culture",
  "Texto: ¿por qué todo el compartimento mira a Kasia con pena?",
  "No sonrió.",
  [
    "Porque se han creído que nadie la espera.",
    "Porque ha perdido la maleta.",
    "Porque está llorando.",
  ],
);
b.tf(
  "pl-es-c1-u8b-culture-kuba",
  "culture",
  "Texto: al final, Kuba está esperando en el andén con un paraguas.",
  "La última foto.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u8b-write-messages",
  "express",
  "Escribe en polaco cuatro mensajes irónicos a un amigo mientras esperas algo que no llega. Usa też mi o wielki mi, dla odmiany, raczyć y nie grzeszyć. Acaba con una frase sincera.",
  "Comprueba: nominativo tras mi, instrumental tras grzeszyć, infinitivo tras raczyć, cada ironía se entiende por el contexto.",
  "Dziewiąta: Kurier miał być o ósmej. No pięknie! Jedenasta: Nadal go nie ma, dla odmiany. Też mi ekspresowa przesyłka! Trzynasta: Raczył zadzwonić. Jest pod moim domem, tylko w innym mieście. Ta firma nie grzeszy organizacją. Osiemnasta: Przyszła sąsiadka z paczką i z ciastem. Paczka jest pusta, ale ciasto niczego sobie. Naprawdę mam najlepszą sąsiadkę na świecie.",
  ["cuatro señales de ironía", "casos", "coherencia"],
  40,
  100,
  9,
);
b.write(
  "pl-es-c1-u8b-write-advice",
  "express",
  "Una amiga española se muda a Polonia. Explícale en polaco cómo reconocer la ironía polaca y qué hacer cuando no sabe si le hablan en serio. Pon dos ejemplos.",
  "Comprueba: dos ejemplos con su significado real, consejo con lepiej o warto, mówisz serio?, tono amable.",
  "Kochana Marto! Polacy często żartują z poważną miną, więc na początku trudno to poznać. Jeśli leje, a ktoś mówi „cudowna pogoda”, to nie jest szalony. Kiedy usłyszysz „no pięknie”, coś się właśnie zepsuło. Nie obrażaj się, jeśli koledzy z ciebie żartują: to znaczy, że cię lubią. Kiedy nie masz pewności, warto zapytać: „Mówisz serio?”. A z szefem lepiej na razie nie żartuj w mailach. Uściski, Lucía",
  ["dos ejemplos", "consejo", "tono"],
  45,
  110,
  9,
);
planImages([
  {
    asset: "c1-u8-platform-pl.webp",
    prompt:
      "A rainy October afternoon on a platform of a big Warsaw railway station: a young blonde woman sits on a huge heavy suitcase next to a bag full of glass jars of home-made preserves, a man in his thirties stands beside her with a completely serious face, a young dark-haired Spanish woman in a scarf tries not to laugh, empty rails behind them, dry comic mood, photorealistic colour photograph, no text, no letters, no numbers, no logos",
  },
]);
console.log("C1 8B", b.save(), "unit 8 total", renumber(8, PL));
