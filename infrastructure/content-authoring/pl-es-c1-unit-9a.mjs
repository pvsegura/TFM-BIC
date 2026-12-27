// Polish for Spanish speakers — C1 unit 9A (Wzywa się Panią do…: reading an official letter — wzywa się + acc. +
// do + verbal noun, w terminie, pod rygorem + gen., przysługiwać / podlegać / ulec + dative) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-9a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u9-letter-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(9, "pl-es-c1-unit-9-notice", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u9a-listen-problem",
  "perceive",
  "Diálogo: ¿qué falta en la solicitud de Lucía?",
  "Strona czwarta.",
  ["Su firma", "Una foto", "El pago de una tasa"],
);
b.mc(
  "pl-es-c1-u9a-listen-fear",
  "perceive",
  "Diálogo: ¿qué palabra le hace pensar en un juzgado?",
  "Primera frase de la carta.",
  ["wzywa się", "wniosek", "długopis"],
);
b.mc(
  "pl-es-c1-u9a-listen-deadline",
  "perceive",
  "Diálogo: ¿desde cuándo se cuentan los siete días?",
  "Data na piśmie się nie liczy.",
  [
    "Desde el día en que recibió la carta.",
    "Desde la fecha escrita en la carta.",
    "Desde el día de la solicitud.",
  ],
);
b.mc(
  "pl-es-c1-u9a-listen-rygor",
  "perceive",
  "Diálogo: ¿cómo explica Tomek pod rygorem?",
  "Bo inaczej…",
  ["Si no, no tramitarán el asunto.", "Si no, habrá una multa.", "Si no, irá a la cárcel."],
);
b.mc(
  "pl-es-c1-u9a-listen-where",
  "perceive",
  "Diálogo: según Ewa, ¿dónde suele decirse lo importante?",
  "Na samym końcu.",
  ["Al final del todo.", "En la primera línea.", "En el sobre."],
);
b.tf(
  "pl-es-c1-u9a-listen-file",
  "perceive",
  "Diálogo: Lucía decide ir a consultar su expediente.",
  "Le basta con un bolígrafo.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c1-u9a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["wezwanie", "requerimiento"],
    ["wnioskodawca", "solicitante"],
    ["akta", "expediente"],
    ["teczka", "carpeta"],
  ],
);
b.mc("pl-es-c1-u9a-brak", "connect", "«Por falta de tiempo» ¿Qué eliges?", "Brak + genitivo.", [
  "z powodu braku czasu",
  "z powodu brak czas",
  "z powodu braku czasem",
]);
b.mc(
  "pl-es-c1-u9a-paragraf",
  "connect",
  "En una carta lees § 3. ¿Cómo se llama ese signo en polaco y qué indica?",
  "No es un párrafo de texto.",
  ["paragraf: un apartado de una norma", "akapit: un párrafo de texto", "strona: una página"],
);
b.tf(
  "pl-es-c1-u9a-awizo",
  "connect",
  "El awizo es el aviso que deja el cartero cuando no estás en casa.",
  "Correos.",
  true,
);
// ESTRUCTURAR
b.mc("pl-es-c1-u9a-wzywa", "structure", "¿Qué frase es correcta?", "Acusativo + do + genitivo.", [
  "Wzywa się Pana do zapłaty.",
  "Wzywa się Pan do zapłaty.",
  "Wzywa się Panu do zapłatę.",
]);
b.mc(
  "pl-es-c1-u9a-noun",
  "structure",
  "Wzywa się Panią do… (presentar los documentos)",
  "Tras do, un sustantivo.",
  ["…złożenia dokumentów.", "…złożyć dokumenty.", "…złożeniem dokumentów."],
);
b.mc(
  "pl-es-c1-u9a-przysluguje",
  "structure",
  "«Tengo derecho a un descuento.» ¿Qué eliges?",
  "La persona, en dativo.",
  ["Przysługuje mi zniżka.", "Przysługuję zniżkę.", "Przysługuje mnie zniżkę."],
);
b.mc(
  "pl-es-c1-u9a-podlega",
  "structure",
  "Bilet nie podlega zwrotowi. ¿Qué significa?",
  "Sujeto a…",
  [
    "No te devolverán el dinero del billete.",
    "El billete no está validado.",
    "Hay que devolver el billete.",
  ],
);
b.mc(
  "pl-es-c1-u9a-ulec",
  "structure",
  "«El precio ha cambiado.» ¿Qué eliges en un comunicado?",
  "Ulec + dativo.",
  ["Cena uległa zmianie.", "Cena uległa zmianą.", "Cenie uległa zmiana."],
);
b.mc(
  "pl-es-c1-u9a-plain",
  "structure",
  "Uprasza się o niepalenie. ¿Cómo lo dirías normalmente?",
  "Mismo mensaje, otro registro.",
  ["Prosimy nie palić.", "Wolno tu palić.", "Chyba nikt tu nie pali."],
);
b.mc("pl-es-c1-u9a-rygor-case", "structure", "¿Qué frase es correcta?", "Pod rygorem + genitivo.", [
  "pod rygorem odrzucenia wniosku",
  "pod rygorem odrzuceniem wniosku",
  "pod rygorem odrzucić wniosek",
]);
b.match(
  "pl-es-c1-u9a-match-dative",
  "structure",
  "Une el comienzo con el final.",
  "Tres verbos con dativo y uno con do.",
  [
    ["Emerytom przysługuje", "zniżka."],
    ["Usługa podlega", "opłacie."],
    ["Pociąg uległ", "awarii."],
    ["Wzywa się świadków do", "stawienia się w sądzie."],
  ],
);
b.gap(
  "pl-es-c1-u9a-gap-dative",
  "structure",
  "Completa en dativo: zmiana, opłata, zwrot.",
  "Podlegać y ulec.",
  "Termin egzaminu uległ ___. Parkowanie podlega ___. Zużyty towar nie podlega ___.",
  [["zmianie"], ["opłacie"], ["zwrotowi"]],
);
b.gap(
  "pl-es-c1-u9a-gap-letter",
  "structure",
  "Completa la carta con: terminie, rygorem, doręczenia.",
  "Las tres piezas del plazo.",
  "Dokument należy złożyć w ___ 14 dni od dnia ___ pisma, pod ___ odrzucenia wniosku.",
  [["terminie"], ["doręczenia"], ["rygorem"]],
);
b.tf(
  "pl-es-c1-u9a-subject",
  "structure",
  "En Przysługuje Pani prawo do odwołania, el sujeto es prawo.",
  "El derecho corresponde a la persona.",
  true,
);
b.order(
  "pl-es-c1-u9a-order-notice",
  "structure",
  "Ordena: Se la requiere para que subsane el defecto en el plazo de siete días.",
  "A quién, para qué, hasta cuándo.",
  ["Wzywa się", "Panią", "do usunięcia braku", "w terminie siedmiu dni."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u9a-to-official",
  "transform",
  "Pasa a estilo oficial con wzywa się (a una mujer): Proszę złożyć podpis.",
  "Złożyć → złożenie.",
  ["Wzywa się Panią do złożenia podpisu."],
);
b.ta(
  "pl-es-c1-u9a-to-plain",
  "transform",
  "Pasa a polaco normal con brakuje: Stwierdzono brak zdjęcia.",
  "Brakuje + genitivo.",
  ["Brakuje zdjęcia."],
);
b.ta(
  "pl-es-c1-u9a-to-ulec",
  "transform",
  "Pasa a estilo oficial con ulec: Adres się zmienił.",
  "Pasado masculino + dativo.",
  ["Adres uległ zmianie."],
);
b.ta(
  "pl-es-c1-u9a-to-przysluguje",
  "transform",
  "Reformula con przysługiwać: Dzieci mają prawo do zniżki. (sujeto: zniżka)",
  "Dzieci → dativo.",
  ["Dzieciom przysługuje zniżka.", "Zniżka przysługuje dzieciom."],
);
b.ta(
  "pl-es-c1-u9a-fix-case",
  "transform",
  "Corrige el error: Pana przysługuje prawo do odwołania.",
  "Dativo de Pan.",
  ["Panu przysługuje prawo do odwołania.", "Przysługuje Panu prawo do odwołania."],
);
b.ta(
  "pl-es-c1-u9a-translate-missing",
  "transform",
  "Pregunta en polaco en la oficina: ¿Qué documento falta?",
  "Brakuje + genitivo: który → którego.",
  ["Którego dokumentu brakuje?", "Jakiego dokumentu brakuje?"],
);
// SONAR
b.mc("pl-es-c1-u9a-sound-stress", "sound", "¿Dónde va el acento en rozpoznania?", "Penúltima.", [
  "roz-po-ZNA-nia",
  "roz-PO-zna-nia",
  "roz-po-zna-NIA",
]);
b.mc("pl-es-c1-u9a-sound-w-term", "sound", "¿Cómo suena la w en w terminie?", "Ante t.", [
  "Como f.",
  "Como v sonora.",
  "Como u.",
]);
b.tf(
  "pl-es-c1-u9a-sound-wz",
  "sound",
  "En wzywa, la w y la z se pronuncian juntas y sonoras.",
  "Sin vocal de apoyo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u9a-culture-note",
  "culture",
  "Texto: ¿qué hay escrito a mano en el reverso?",
  "Pokój 12.",
  [
    "Un mensaje amable que lo explica todo en dos frases.",
    "Una segunda advertencia.",
    "El número de cuenta para pagar.",
  ],
);
b.mc(
  "pl-es-c1-u9a-culture-cost",
  "culture",
  "Texto: ¿cuánto cuesta ir a firmar?",
  "Nie podlega opłacie.",
  ["Nada", "Una tasa pequeña", "Depende del horario"],
);
b.tf(
  "pl-es-c1-u9a-culture-plain",
  "culture",
  "Prosty język es el nombre polaco del «lenguaje claro» que promueven los expertos para las cartas oficiales.",
  "Cartas que se entienden.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u9a-write-fridge",
  "express",
  "Escribe en polaco una carta oficial en broma a alguien de tu casa. Usa wzywa się do, w terminie, pod rygorem, przysługuje y ulec zmianie.",
  "Comprueba: Pana / Panią en acusativo, sustantivo verbal tras do, dativo con przysługuje y ulec, tono serio hasta el final.",
  "Szanowny Panie Tomku! W dniu wczorajszym w kuchni stwierdzono obecność siedmiu brudnych kubków. Wobec powyższego wzywa się Pana do umycia naczyń w terminie dwóch godzin od chwili przeczytania niniejszego pisma, pod rygorem utraty prawa do sernika. Jednocześnie informuje się, że hasło do Wi-Fi uległo zmianie. Przysługuje Panu prawo do odwołania u babci. Z poważaniem, Współlokatorzy",
  ["cinco fórmulas", "casos", "estilo oficial"],
  40,
  110,
  9,
);
b.write(
  "pl-es-c1-u9a-write-friend",
  "express",
  "Una amiga ha recibido una carta como la de Lucía y está asustada. Explícale en polaco sencillo qué le piden, hasta cuándo tiene tiempo y qué debe hacer.",
  "Comprueba: ninguna fórmula oficial sin explicar, plazo contado desde la recepción, instrucciones en orden, tono tranquilizador.",
  "Cześć, Marta! Nie martw się, to nic strasznego. Urząd pisze tylko, że we wniosku brakuje twojego podpisu. Masz siedem dni od dnia, w którym odebrałaś list, więc zachowaj kopertę i zapisz datę. Idź do pokoju numer dwanaście, weź ze sobą dowód i podpisz się na czwartej stronie. „Pod rygorem” znaczy tylko, że jeśli tego nie zrobisz, nie zajmą się twoją sprawą. Jeżeli nie zdążysz, napisz do nich przed końcem terminu. Trzymam kciuki!",
  ["claridad", "plazo correcto", "tono"],
  45,
  120,
  9,
);
planImages([
  {
    asset: "c1-u9-letter-pl.webp",
    prompt:
      "A Warsaw office kitchen on a grey November morning: a young dark-haired Spanish woman holds an opened official envelope and a two-page letter (text not readable) with a horrified comic expression, a calm woman in her forties points to the last line with a finger, a man in his thirties offers her a pen with a grin, mugs on the table, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 9A", b.save(), "unit 9 total", renumber(9, PL));
