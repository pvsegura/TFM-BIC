// Polish for Spanish speakers — B2 unit 2A (Kazała mi…: reported requests; prosić kogoś / kazać, radzić komuś, zależy mi na tym,
// żeby; imperative → żeby + past with aspect; powiedzieć, że / żeby) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-2a.mjs
// Draft until pl B2 has at least four lessons (shipped-content.test.ts). No image block until b2-u2-phone.png
// (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "draft" };
const b = kit(2, "pl-es-b2-unit-2-requests", 0, PL);
// PERCIBIR
b.mc("pl-es-b2-u2a-listen-news", "perceive", "Diálogo: ¿qué noticia tiene Lucía?", "Dostałam ją!", [
  "Le han dado el trabajo en Varsovia.",
  "No le han dado el trabajo.",
  "Tiene una segunda entrevista.",
]);
b.mc(
  "pl-es-b2-u2a-listen-contract",
  "perceive",
  "Diálogo: ¿qué le mandó y qué le pidió la directora?",
  "Kazała mi… i poprosiła, żebym…",
  [
    "Devolver el contrato firmado antes del miércoles y empezar el 1 de marzo.",
    "Ir mañana a Varsovia.",
    "Bajar sus expectativas de sueldo.",
  ],
);
b.mc(
  "pl-es-b2-u2a-listen-flat",
  "perceive",
  "Diálogo: ¿qué le aconsejó sobre el piso?",
  "Radziła mi…",
  [
    "Buscar en Mokotów y no firmar nada antes de verlo.",
    "Vivir en un hotel.",
    "Alquilar por internet.",
  ],
);
b.mc(
  "pl-es-b2-u2a-listen-mother",
  "perceive",
  "Diálogo: ¿cómo reaccionó la madre de Lucía?",
  "Najpierw… Potem…",
  [
    "Se sintió orgullosa, pero le pidió que no se fuera tan lejos.",
    "Se enfadó y no quiso hablar.",
    "Quiso irse a vivir a Varsovia.",
  ],
);
b.mc(
  "pl-es-b2-u2a-listen-nowicka",
  "perceive",
  "Diálogo: ¿qué le importa a la señora Nowicka?",
  "Zależy jej na tym, żebym…",
  [
    "Que Lucía se quede hasta finales de febrero y forme a la persona nueva.",
    "Que Lucía se vaya enseguida.",
    "Que Lucía trabaje desde Varsovia.",
  ],
);
b.tf(
  "pl-es-b2-u2a-listen-bike",
  "perceive",
  "Diálogo: Kasia le pide a Lucía su bici.",
  "Zostaw mi swój rower.",
  true,
);
// CONECTAR
b.match(
  "pl-es-b2-u2a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["podpisać umowę", "firmar el contrato"],
    ["przyuczyć kogoś", "formar a alguien"],
    ["okres wypowiedzenia", "el preaviso"],
    ["do końca lutego", "hasta finales de febrero"],
  ],
);
b.mc(
  "pl-es-b2-u2a-gratulacje",
  "connect",
  "Tu amiga ha aprobado el examen de conducir. ¿Qué le dices?",
  "Un logro.",
  ["Gratulacje!", "Smacznego!", "Na zdrowie!"],
);
b.mc(
  "pl-es-b2-u2a-przyjela",
  "connect",
  "¿Qué significa Jak to przyjęła?",
  "Przyjąć coś dobrze / źle.",
  ["¿Cómo se lo ha tomado?", "¿Qué ha aceptado?", "¿Cuándo ha llegado?"],
);
b.tf(
  "pl-es-b2-u2a-swiadectwo",
  "connect",
  "Świadectwo pracy es el certificado que te da la empresa cuando te vas.",
  "Świadectwo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u2a-kazac-case",
  "structure",
  "«Me mandó enviar el contrato.» ¿Qué eliges?",
  "Kazać + dativo.",
  ["Kazała mi wysłać umowę.", "Kazała mnie wysłać umowę.", "Kazała mną wysłać umowę."],
);
b.mc(
  "pl-es-b2-u2a-prosic-case",
  "structure",
  "«Me pidió que me quedara» (mujer). ¿Qué eliges?",
  "Prosić + acusativo.",
  ["Poprosiła mnie, żebym została.", "Poprosiła mi, żebym została.", "Poprosiła mnie, że zostanę."],
);
b.match(
  "pl-es-b2-u2a-match-cases",
  "structure",
  "Une cada verbo con el caso de la persona.",
  "Mi o mnie.",
  [
    ["kazać", "mi (dativo)"],
    ["radzić", "ci (dativo)"],
    ["prosić", "mnie (acusativo)"],
    ["zależy", "jej (dativo)"],
  ],
);
b.gap(
  "pl-es-b2-u2a-gap-pronouns",
  "structure",
  "Completa con mi o mnie.",
  "Dativo o acusativo.",
  "Szef kazał ___ czekać. Kolega poprosił ___ o pomoc. Lekarz radził ___ więcej spać.",
  [["mi"], ["mnie"], ["mi"]],
);
b.mc("pl-es-b2-u2a-info-or-order", "structure", "¿Qué frase transmite una orden?", "Żeby.", [
  "Powiedziała, żebym zadzwoniła.",
  "Powiedziała, że zadzwoni.",
  "Powiedziała, że dzwoniłam.",
]);
b.mc(
  "pl-es-b2-u2a-negative-aspect",
  "structure",
  "«Nie podpisuj niczego!», me dijo. ¿Cómo lo transmites? (mujer)",
  "La prohibición sigue siendo imperfectiva.",
  [
    "Powiedziała, żebym nic nie podpisywała.",
    "Powiedziała, żebym nic nie podpisała.",
    "Powiedziała, że nic nie podpisuję.",
  ],
);
b.gap(
  "pl-es-b2-u2a-gap-imperative",
  "structure",
  "Transmite las órdenes con żeby (yo, mujer): Zadzwoń!, Nie wyjeżdżaj!, Przyjdź wcześniej!",
  "Żebym + pasado; aspecto del imperativo.",
  "Powiedziała, żebym ___. Mama prosiła, żebym nie ___. Szef kazał, żebym ___ wcześniej.",
  [["zadzwoniła"], ["wyjeżdżała"], ["przyszła"]],
);
b.mc(
  "pl-es-b2-u2a-zalezy",
  "structure",
  "«Me importa mucho que vengas» (a un hombre). ¿Qué eliges?",
  "Zależy mi na tym, żeby…",
  [
    "Zależy mi na tym, żebyś przyszedł.",
    "Zależę na tym, żebyś przyszedł.",
    "Zależy mnie na tym, że przyjdziesz.",
  ],
);
b.tf(
  "pl-es-b2-u2a-zeby-tense",
  "structure",
  "Como en español, el polaco cambia żeby según el tiempo del verbo principal: prosi, żeby / prosiła, żeby by.",
  "Żeby + pasado sirve para todo.",
  false,
);
b.tf(
  "pl-es-b2-u2a-kazac-inf",
  "structure",
  "Kazać puede ir con infinitivo: Kazała mi czekać.",
  "Kazać + infinitivo.",
  true,
);
b.order(
  "pl-es-b2-u2a-order-radzila",
  "structure",
  "Ordena: Me aconsejó que buscara piso en Mokotów.",
  "Radzić + dativo.",
  ["Radziła mi,", "żebym szukała", "mieszkania", "na Mokotowie."],
);
b.order(
  "pl-es-b2-u2a-order-mama",
  "structure",
  "Ordena: Mi madre me pidió que no me fuera tan lejos.",
  "Prosić + acusativo.",
  ["Mama poprosiła mnie,", "żebym nie wyjeżdżała", "tak daleko."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u2a-to-reported",
  "transform",
  "Transmite (hombre que habla): «Wyślij raport przed piątkiem!», powiedział szef. → Szef powiedział, …",
  "Żebym + pasado.",
  ["Szef powiedział, żebym wysłał raport przed piątkiem."],
);
b.ta(
  "pl-es-b2-u2a-to-kazac",
  "transform",
  "Dilo con kazać + infinitivo: Szef powiedział, żebym czekał na telefon.",
  "Kazał mi…",
  ["Szef kazał mi czekać na telefon."],
);
b.ta(
  "pl-es-b2-u2a-translate-parents",
  "transform",
  "Dilo en polaco: Mis padres querían que estudiara medicina (mujer).",
  "Chcieli, żebym…",
  [
    "Rodzice chcieli, żebym studiowała medycynę.",
    "Moi rodzice chcieli, żebym studiowała medycynę.",
  ],
);
b.ta(
  "pl-es-b2-u2a-fix-case",
  "transform",
  "Corrige el error: Lekarz radził mnie, żebym więcej spał.",
  "Radzić + dativo.",
  ["Lekarz radził mi, żebym więcej spał."],
);
b.ta(
  "pl-es-b2-u2a-fix-aspect",
  "transform",
  "Corrige el aspecto: Mama prosiła, żebym nie wyjechała tak daleko.",
  "Prohibición: imperfectivo.",
  ["Mama prosiła, żebym nie wyjeżdżała tak daleko."],
);
b.ta(
  "pl-es-b2-u2a-translate-ask",
  "transform",
  "Dilo en polaco: Kasia me pidió la bici.",
  "Prosić o + acusativo.",
  ["Kasia poprosiła mnie o rower.", "Kasia prosiła mnie o rower."],
);
// SONAR
b.mc(
  "pl-es-b2-u2a-sound-ze",
  "sound",
  "¿Cuántas sílabas tiene że y cuántas żeby?",
  "Que / que + petición.",
  ["Una y dos.", "Dos y dos.", "Una y tres."],
);
b.mc("pl-es-b2-u2a-sound-zh", "sound", "¿A qué se parece el sonido de ż?", "Journal.", [
  "A la j francesa de «journal».",
  "A la j española de «jamón».",
  "A la z española de «zapato».",
]);
b.tf(
  "pl-es-b2-u2a-sound-group",
  "sound",
  "Kazała mi se pronuncia como un solo grupo: [ka-ZA-wa-mi].",
  "Un grupo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u2a-culture-certificate",
  "culture",
  "Texto: ¿para qué necesita la empresa nueva el świadectwo pracy de Lucía?",
  "Kadry…",
  ["Para calcularle las vacaciones.", "Para pagarle el viaje.", "Para darle un piso."],
);
b.mc(
  "pl-es-b2-u2a-culture-notice",
  "culture",
  "En Polonia, ¿cuánto preaviso tiene alguien que lleva dos años en la empresa con contrato indefinido?",
  "Entre seis meses y tres años.",
  ["Un mes.", "Dos semanas.", "Tres meses."],
);
b.tf(
  "pl-es-b2-u2a-culture-mordor",
  "culture",
  "«Mordor na Domaniewskiej» es el apodo de una zona de oficinas de Varsovia.",
  "Tolkien.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u2a-write-change",
  "express",
  "Cuenta en polaco un cambio importante de tu vida: qué te pidieron, qué te mandaron y qué te aconsejaron.",
  "Comprueba: poprosił mnie, żebym…, kazał mi + infinitivo, radził mi, żebym…, chcieli, żebym…, una frase con powiedział, że (información).",
  "Kiedy postanowiłam studiować w Polsce, wszyscy dawali mi rady. Mama poprosiła mnie, żebym dzwoniła w każdą niedzielę, a tata chciał, żebym studiowała coś praktycznego. Moja nauczycielka radziła mi, żebym zamieszkała z polskimi studentami. Babcia powiedziała, że w Polsce zimą jest bardzo zimno, i kazała mi kupić ciepłą kurtkę. Miała rację. W końcu studiowałam turystykę i dzwonię do mamy co niedzielę.",
  ["poprosił mnie, żebym", "kazał mi + infinitivo", "radził mi / chcieli, żebym", "powiedział, że"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u2a-write-message",
  "express",
  "Escribe un mensaje a un compañero que no fue a la reunión: cuéntale qué dijo la jefa y qué le pidió a cada uno.",
  "Comprueba: powiedziała, że + indicativo para la información, poprosiła / kazała, żeby + pasado para las peticiones, casos de los pronombres.",
  "Cześć, Tomek! Krótko o zebraniu. Szefowa powiedziała, że klient z Gdańska jest bardzo zadowolony i projekt będzie kontynuowany. Ciebie poprosiła, żebyś przygotował budżet przed piątkiem. Magdzie kazała zadzwonić do hotelu i zmienić daty, a mnie poprosiła, żebym zorganizowała kolację z klientem. Aha, i powiedziała, żebyśmy w poniedziałek się nie spóźniali, bo przyjeżdża dyrektor. Do jutra!",
  ["powiedziała, że", "poprosiła, żebyś", "kazała + infinitivo", "nie + imperfectivo"],
  50,
  110,
  9,
);
console.log("B2 2A", b.save(), "unit 2 total", renumber(2, PL));
