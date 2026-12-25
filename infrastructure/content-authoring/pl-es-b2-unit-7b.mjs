// Polish for Spanish speakers — B2 unit 7B (Uprzejmie proszę o…: formal writing; impersonal -no / -to forms, formal
// connectors ponadto, jednakże, z uwagi na, w związku z powyższym, w celu; proszę o + accusative; pismo layout)
// exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-7b.mjs
// No image block until b2-u7-letter-pl.webp (prompt in b2-unit-7b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(7, "pl-es-b2-unit-7-formal", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u7b-listen-problem",
  "perceive",
  "Diálogo: ¿de qué se queja Lucía?",
  "Pub na dole…",
  [
    "De la música alta de la terraza del pub hasta las dos.",
    "Del olor de la cocina de un restaurante.",
    "De los vecinos del tercero.",
  ],
);
b.mc(
  "pl-es-b2-u7b-listen-draft",
  "perceive",
  "Diálogo: ¿qué opina Kasia del primer borrador?",
  "Wygląda jak SMS.",
  ["Que parece un SMS.", "Que es perfecto.", "Que es demasiado largo."],
);
b.mc(
  "pl-es-b2-u7b-listen-impersonal",
  "perceive",
  "Diálogo: ¿cómo transforma Kasia «zauważyłam, że…»?",
  "Bezosobowo.",
  ["Stwierdzono, że…", "Zauważona, że…", "Przeze mnie zauważono, że…"],
);
b.mc(
  "pl-es-b2-u7b-listen-request",
  "perceive",
  "Diálogo: ¿qué pide Lucía al final?",
  "Uprzejmie proszę o…",
  ["Que se realice una inspección.", "Que cierren el pub para siempre.", "Una indemnización."],
);
b.tf(
  "pl-es-b2-u7b-listen-too-much",
  "perceive",
  "Diálogo: Kasia cree que Lucía usa demasiados conectores formales en una frase.",
  "Za dużo?",
  true,
);
b.tf(
  "pl-es-b2-u7b-listen-post",
  "perceive",
  "Diálogo: Lucía va a enviar el escrito por SMS.",
  "ePUAP.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u7b-match-verbs",
  "connect",
  "Une cada verbo coloquial con su equivalente oficial.",
  "Estilo oficial.",
  [
    ["zrobić (kontrolę)", "przeprowadzić"],
    ["wysłać", "przesłać"],
    ["mówić", "informować"],
    ["zmienić się", "ulec zmianie"],
  ],
);
b.mc("pl-es-b2-u7b-dotyczy", "connect", "¿Qué significa Dotyczy: en un escrito?", "Encabezado.", [
  "Asunto:",
  "Destinatario:",
  "Firma:",
]);
b.mc("pl-es-b2-u7b-upo", "connect", "¿Qué es el UPO de ePUAP?", "Poświadczenie.", [
  "El justificante oficial de recepción.",
  "El número de tu documento de identidad.",
  "La respuesta del ayuntamiento.",
]);
b.tf(
  "pl-es-b2-u7b-profil",
  "connect",
  "El Profil Zaufany sirve para identificarse y firmar en la administración electrónica.",
  "Zaufany.",
  true,
);
// ESTRUCTURAR
b.match(
  "pl-es-b2-u7b-match-no-to",
  "structure",
  "Une cada forma en -no / -to con su sentido.",
  "Impersonal.",
  [
    ["stwierdzono", "se constató"],
    ["zgłoszono", "se notificó"],
    ["przeprowadzono", "se realizó"],
    ["zauważono", "se observó"],
  ],
);
b.mc(
  "pl-es-b2-u7b-jednakze",
  "structure",
  "«Me dirigí al propietario; no obstante, la situación no ha cambiado.» ¿Qué eliges?",
  "Contraste.",
  [
    "Zwracałam się do właściciela; jednakże sytuacja nie uległa zmianie.",
    "Zwracałam się do właściciela; ponadto sytuacja nie uległa zmianie.",
    "Zwracałam się do właściciela; tym samym sytuacja nie uległa zmianie.",
  ],
);
b.mc(
  "pl-es-b2-u7b-ponadto",
  "structure",
  "Quieres añadir información. ¿Qué conector eliges?",
  "Asimismo.",
  ["Ponadto", "Jednakże", "Niemniej jednak"],
);
b.mc(
  "pl-es-b2-u7b-z-uwagi",
  "structure",
  "Formal: «Dado que la situación afecta a todo el edificio…»",
  "Causa.",
  [
    "Z uwagi na to, że sytuacja dotyczy całego budynku…",
    "Więc sytuacja dotyczy całego budynku…",
    "Ponadto sytuacja dotyczy całego budynku…",
  ],
);
b.gap(
  "pl-es-b2-u7b-gap-prosze",
  "structure",
  "Completa con el sustantivo verbal en acusativo: przeprowadzić, poinformować, zwrócić.",
  "Proszę o + acusativo.",
  "Uprzejmie proszę o ___ kontroli. Proszę o ___ mnie o decyzji. Zwracam się z prośbą o ___ pieniędzy.",
  [["przeprowadzenie"], ["poinformowanie"], ["zwrot"]],
);
b.gap(
  "pl-es-b2-u7b-gap-no-to",
  "structure",
  "Completa con la forma en -no / -to: stwierdzić, zgłosić, przeprowadzić.",
  "Impersonal.",
  "___, że hałas trwa do drugiej. Problem ___ już w lipcu. W zeszłym roku ___ kontrolę.",
  [["Stwierdzono"], ["zgłoszono"], ["przeprowadzono"]],
);
b.mc(
  "pl-es-b2-u7b-w-celu",
  "structure",
  "«Me dirigí al propietario a fin de solucionar el problema.» ¿Qué eliges?",
  "W celu + genitivo.",
  [
    "Zwróciłam się do właściciela w celu rozwiązania problemu.",
    "Zwróciłam się do właściciela w celu rozwiązać problem.",
    "Zwróciłam się do właściciela w cel rozwiązanie problemu.",
  ],
);
b.mc(
  "pl-es-b2-u7b-closing",
  "structure",
  "¿Con qué fórmula terminas un escrito a la administración?",
  "Fórmula final.",
  ["Z poważaniem", "Buziaki!", "Nara, trzymaj się!"],
);
b.tf(
  "pl-es-b2-u7b-o-infinitive",
  "structure",
  "Uprzejmie proszę o przeprowadzić kontrolę es una frase correcta.",
  "O + sustantivo.",
  false,
);
b.tf(
  "pl-es-b2-u7b-invariable",
  "structure",
  "La forma en -no / -to (stwierdzono) no cambia con el género ni con el número.",
  "Invariable.",
  true,
);
b.order(
  "pl-es-b2-u7b-order-prosze",
  "structure",
  "Ordena: Ruego que se realice una inspección del nivel de ruido.",
  "Proszę o + acusativo.",
  ["Uprzejmie proszę", "o przeprowadzenie", "kontroli", "poziomu hałasu."],
);
b.order(
  "pl-es-b2-u7b-order-niniejszym",
  "structure",
  "Ordena: Por la presente me dirijo a ustedes en relación con el ruido del local.",
  "Niniejszym.",
  ["Niniejszym", "zwracam się do Państwa", "w sprawie", "hałasu z lokalu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u7b-to-formal-1",
  "transform",
  "Transforma al estilo oficial (forma en -no / -to): Zauważyliśmy, że drzwi są otwarte w nocy.",
  "Zauważono…",
  ["Zauważono, że drzwi są otwarte w nocy.", "Stwierdzono, że drzwi są otwarte w nocy."],
);
b.ta(
  "pl-es-b2-u7b-to-formal-2",
  "transform",
  "Transforma al estilo oficial: Rozmawiałam z właścicielem, ale nic się nie zmieniło.",
  "Jednakże, ulec zmianie.",
  [
    "Zwracałam się do właściciela; jednakże sytuacja nie uległa zmianie.",
    "Rozmawiałam z właścicielem; jednakże sytuacja nie uległa zmianie.",
    "Zwracałam się do właściciela lokalu, jednakże sytuacja nie uległa zmianie.",
    "Rozmawiałam z właścicielem, jednakże sytuacja nie uległa zmianie.",
  ],
);
b.ta(
  "pl-es-b2-u7b-to-formal-3",
  "transform",
  "Transforma al estilo oficial: Możecie sprawdzić, do której otwarty jest pub?",
  "Uprzejmie proszę o…",
  [
    "Uprzejmie proszę o sprawdzenie godzin otwarcia lokalu.",
    "Uprzejmie proszę o sprawdzenie godzin otwarcia pubu.",
    "Proszę o sprawdzenie godzin otwarcia lokalu.",
  ],
);
b.ta(
  "pl-es-b2-u7b-to-colloquial",
  "transform",
  "Transforma al registro coloquial: Ponadto te same uciążliwości zgłosili sąsiedzi.",
  "I jeszcze…",
  [
    "I jeszcze sąsiedzi też się skarżą.",
    "Sąsiedzi też się skarżą.",
    "I sąsiadom też to przeszkadza.",
  ],
);
b.ta(
  "pl-es-b2-u7b-translate-wait",
  "transform",
  "Dilo en polaco formal: Quedo a la espera de su respuesta.",
  "Oczekiwać na.",
  ["Oczekuję na odpowiedź.", "Oczekuję na Państwa odpowiedź.", "Czekam na odpowiedź."],
);
b.ta(
  "pl-es-b2-u7b-fix-error",
  "transform",
  "Corrige el error: Stwierdzono przeze mnie, że muzyka gra do drugiej.",
  "Sin agente, o primera persona.",
  [
    "Stwierdzono, że muzyka gra do drugiej.",
    "Stwierdziłam, że muzyka gra do drugiej.",
    "Stwierdziłem, że muzyka gra do drugiej.",
  ],
);
// SONAR
b.mc(
  "pl-es-b2-u7b-sound-stwierdzono",
  "sound",
  "¿Dónde va el acento en stwierdzono?",
  "Penúltima sílaba.",
  ["stwier-DZO-no", "STWIER-dzo-no", "stwier-dzo-NO"],
);
b.mc(
  "pl-es-b2-u7b-sound-przeprowadzenie",
  "sound",
  "¿Dónde va el acento en przeprowadzenie?",
  "Penúltima sílaba.",
  ["prze-pro-wa-DZE-nie", "PRZE-pro-wa-dze-nie", "prze-PRO-wa-dze-nie"],
);
b.tf(
  "pl-es-b2-u7b-sound-ponadto",
  "sound",
  "Ponadto se dice [po-NAD-to], con el acento en NAD.",
  "Penúltima.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u7b-culture-where",
  "culture",
  "¿Cómo se puede presentar un escrito a la administración polaca?",
  "Kancelaria, ePUAP.",
  [
    "En la oficina o por internet a través de ePUAP.",
    "Solo en persona, haciendo cola.",
    "Solo por teléfono.",
  ],
);
b.mc(
  "pl-es-b2-u7b-culture-reading",
  "culture",
  "Texto: ¿qué adjunta Lucía al escrito?",
  "Załączniki.",
  ["Una lista de firmas de los vecinos.", "Fotos del pub.", "Una grabación del ruido."],
);
b.tf(
  "pl-es-b2-u7b-culture-straz",
  "culture",
  "Para el ruido puntual por la noche se puede llamar a la Straż Miejska o a la policía.",
  "Straż Miejska.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u7b-write-pismo",
  "express",
  "Escribe en polaco un escrito breve al ayuntamiento sobre un problema de tu barrio (farola rota, basura, ruido).",
  "Comprueba: lugar y fecha, Dotyczy:, niniejszym, una forma en -no / -to, dos conectores formales, uprzejmie proszę o + acusativo, Z poważaniem.",
  "Warszawa, 5 września 2026 r. Dotyczy: niedziałającej latarni przy ul. Odyńca 12. Niniejszym zwracam się z prośbą o naprawę latarni, która od 3 września nie świeci. Z uwagi na to, że ulica jest bardzo ciemna, kilku mieszkańców się przewróciło. Problem zgłoszono telefonicznie dwa tygodnie temu. Jednakże latarnia nie została naprawiona. W związku z powyższym uprzejmie proszę o jak najszybsze przeprowadzenie naprawy. Z poważaniem, Anna Kowalska",
  ["Dotyczy: / niniejszym", "forma en -no / -to", "jednakże / z uwagi na", "uprzejmie proszę o"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u7b-write-client",
  "express",
  "Escribe en polaco un correo formal a un cliente en nombre de la empresa: te disculpas por un retraso y propones una solución.",
  "Comprueba: Szanowna Pani / Szanowny Panie, w nawiązaniu do, sustantivos verbales, jednakże, w związku z powyższym, w celu, Z poważaniem.",
  "Szanowna Pani, w nawiązaniu do zamówienia na tłumaczenie umowy uprzejmie informuję, że z powodu problemu technicznego termin realizacji przesunie się o dwa dni. Jednakże osiemdziesiąt procent tekstu zostało już sprawdzone. W związku z powyższym proponujemy przesłanie dziś pierwszej części w celu umożliwienia Pani zespołowi rozpoczęcia pracy. Pozostajemy do dyspozycji w razie pytań. Z poważaniem, Kasia Nowak",
  ["w nawiązaniu do", "sustantivos verbales", "jednakże / w związku z powyższym", "w celu"],
  40,
  110,
  9,
);
console.log("B2 7B", b.save(), "unit 7 total", renumber(7, PL));
