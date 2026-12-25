// Polish for Spanish speakers — B1 unit 8B (Składam reklamację: żądać + genitive, dopóki nie, jak tylko, po + verbal noun, dates) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-8b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u8-sofa.webp arrives (a missing image fails content:validate and every deploy).
// Facts checked 2026-12-16: 14 days for the seller to answer a consumer complaint, silence = accepted (UOKiK).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(8, "pl-es-b1-unit-8-complaint", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u8b-listen-problem",
  "perceive",
  "Diálogo: ¿qué le pasa al sofá?",
  "Przyszła tydzień za późno, a do tego ma tu ogromną plamę.",
  ["Llegó tarde y con una mancha.", "Es demasiado pequeño.", "Es de otro color."],
);
b.mc(
  "pl-es-b1-u8b-listen-reklama",
  "perceive",
  "Diálogo: ¿qué confunde siempre Lucía?",
  "Reklamację? Nie reklamę?",
  ["Reklama y reklamacja.", "Kanapa y fotel.", "Sklep y zamówienie."],
);
b.mc(
  "pl-es-b1-u8b-listen-wants",
  "perceive",
  "Diálogo: ¿qué exige Lucía?",
  "Żądam wymiany kanapy na nową bez dodatkowych kosztów.",
  [
    "Un sofá nuevo sin coste adicional.",
    "La devolución del dinero.",
    "Un descuento para la próxima compra.",
  ],
);
b.tf(
  "pl-es-b1-u8b-listen-nie",
  "perceive",
  "Diálogo: Tomek corrige a Lucía porque olvidó el nie de dopóki nie.",
  "Dopóki jej NIE odbiorą. Po polsku z „nie”.",
  true,
);
b.mc(
  "pl-es-b1-u8b-listen-days",
  "perceive",
  "Diálogo: ¿cuántos días tiene la tienda para contestar?",
  "Mają czternaście dni.",
  ["Catorce.", "Siete.", "Treinta."],
);
b.mc(
  "pl-es-b1-u8b-listen-armchair",
  "perceive",
  "Diálogo: ¿con qué condición le deja Tomek el sillón?",
  "Żebyś nic na nim nie jadła.",
  ["Que no coma nada encima.", "Que se lo devuelva el viernes.", "Que pague el transporte."],
);
// CONECTAR
b.match(
  "pl-es-b1-u8b-match-words",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la reclamación.",
  [
    ["zamówienie", "pedido"],
    ["uszkodzenie", "daño"],
    ["zwrot pieniędzy", "devolución del dinero"],
    ["załącznik", "archivo adjunto"],
  ],
);
b.match(
  "pl-es-b1-u8b-match-formulas",
  "connect",
  "Une cada fórmula con su traducción.",
  "Fórmulas de la reclamación.",
  [
    ["niniejszym", "por la presente"],
    ["w przeciwnym razie", "de lo contrario"],
    ["w związku z powyższym", "por todo lo anterior"],
    ["odstąpić od umowy", "desistir del contrato"],
  ],
);
b.mc("pl-es-b1-u8b-false-friend", "connect", "¿Qué significa reklama?", "Falso amigo.", [
  "Publicidad.",
  "Reclamación.",
  "Recibo.",
]);
b.mc(
  "pl-es-b1-u8b-rzecznik",
  "connect",
  "¿Quién es el miejski rzecznik konsumentów?",
  "Rzecznik = defensor.",
  ["El defensor municipal del consumidor.", "El dueño de la tienda.", "Un abogado de pago."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u8b-gap-genitive",
  "structure",
  "Completa en genitivo: zwrot pieniędzy, wymiana kanapy, naprawa telefonu.",
  "Żądać / domagać się + genitivo.",
  "Żądam ___ pieniędzy. Domagam się ___ kanapy. Żądam ___ telefonu.",
  [["zwrotu"], ["wymiany"], ["naprawy"]],
);
b.mc(
  "pl-es-b1-u8b-zadam",
  "structure",
  "«Exijo la devolución del dinero.» ¿Qué eliges?",
  "Żądam + genitivo.",
  ["Żądam zwrotu pieniędzy.", "Żądam zwrot pieniędzy.", "Żądam zwrotem pieniędzy."],
);
b.mc(
  "pl-es-b1-u8b-dopoki",
  "structure",
  "«No pagaré hasta que me cambien el sofá.» ¿Qué eliges?",
  "Dopóki nie + futuro perfectivo; tras la negación, genitivo.",
  [
    "Nie zapłacę, dopóki nie wymienią kanapy.",
    "Nie zapłacę, dopóki wymienią kanapę.",
    "Nie zapłacę, dopóki nie wymieniliby kanapy.",
  ],
);
b.gap(
  "pl-es-b1-u8b-gap-dopoki",
  "structure",
  "Completa con dopóki nie: No uso el sofá hasta que lo recojan.",
  "Dopóki nie + odbiorą.",
  "Nie korzystam z kanapy, ___ ___ jej odbiorą.",
  [["dopóki"], ["nie"]],
);
b.mc(
  "pl-es-b1-u8b-jak-tylko",
  "structure",
  "«En cuanto reciba la respuesta, les escribiré.» ¿Qué eliges?",
  "Jak tylko + futuro perfectivo.",
  [
    "Jak tylko otrzymam odpowiedź, napiszę do Państwa.",
    "Jak tylko otrzymywałabym odpowiedź, napiszę do Państwa.",
    "Jak tylko otrzymać odpowiedź, napiszę do Państwa.",
  ],
);
b.gap(
  "pl-es-b1-u8b-gap-po",
  "structure",
  "Completa con po + locativo del sustantivo verbal (otrzymanie, sprawdzenie).",
  "Po otrzymaniu, po sprawdzeniu.",
  "Po ___ odpowiedzi zadzwonię. Po ___ zdjęć sklep odpowie.",
  [["otrzymaniu"], ["sprawdzeniu"]],
);
b.match(
  "pl-es-b1-u8b-match-dates",
  "structure",
  "Une cada fecha con su lectura.",
  "Ordinal en genitivo + mes en genitivo.",
  [
    ["2 grudnia", "drugiego grudnia"],
    ["9 grudnia", "dziewiątego grudnia"],
    ["16 grudnia", "szesnastego grudnia"],
    ["1 marca", "pierwszego marca"],
  ],
);
b.mc(
  "pl-es-b1-u8b-facts-tense",
  "structure",
  "Cuentas los hechos de la reclamación. ¿Qué frase es la mejor?",
  "Pasado perfectivo con fechas.",
  [
    "Drugiego grudnia kupiłam kanapę, a przyszła szesnastego.",
    "Drugiego grudnia kupuję kanapę, a przychodzi szesnastego.",
    "Dwa grudzień kupiłam kanapę, a przyszła szesnaście.",
  ],
);
b.tf(
  "pl-es-b1-u8b-negation-genitive",
  "structure",
  "En Nie wymienią kanapy, kanapy está en genitivo porque el verbo está negado.",
  "Wymienią kanapę → nie wymienią kanapy.",
  true,
);
b.order(
  "pl-es-b1-u8b-order-structure",
  "structure",
  "Ordena las partes de la reclamación.",
  "Motivo, hechos, exigencia, plazo.",
  [
    "Niniejszym składam reklamację…",
    "Drugiego grudnia kupiłam…",
    "Żądam wymiany…",
    "W przeciwnym razie…",
  ],
);
b.order(
  "pl-es-b1-u8b-order-until",
  "structure",
  "Ordena: No voy a usar el sofá hasta que lo recojan.",
  "Dopóki nie + futuro.",
  ["Nie będę korzystać z kanapy,", "dopóki", "jej nie", "odbiorą."],
);
b.mc(
  "pl-es-b1-u8b-aby",
  "structure",
  "«Pido que la tienda recoja el sofá.» (formal) ¿Qué eliges?",
  "Proszę, aby + pasado.",
  [
    "Proszę, aby sklep odebrał kanapę.",
    "Proszę, że sklep odbierze kanapę.",
    "Proszę, aby sklep odbierze kanapę.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u8b-to-zadam",
  "transform",
  "Hazlo oficial, empezando por Żądam: Chcę, żeby oddali mi pieniądze.",
  "Żądam zwrotu…",
  ["Żądam zwrotu pieniędzy."],
);
b.ta(
  "pl-es-b1-u8b-join-dopoki",
  "transform",
  "Une con dopóki nie: Nie zapłacę. Naprawią telefon.",
  "Dopóki nie naprawią telefonu.",
  ["Nie zapłacę, dopóki nie naprawią telefonu."],
);
b.ta(
  "pl-es-b1-u8b-join-jak-tylko",
  "transform",
  "Une con jak tylko: Dostanę pieniądze. Napiszę do Państwa.",
  "Jak tylko + futuro.",
  ["Jak tylko dostanę pieniądze, napiszę do Państwa."],
);
b.ta(
  "pl-es-b1-u8b-translate-attach",
  "transform",
  "Escribe en polaco: Adjunto la factura.",
  "W załączniku przesyłam…",
  ["W załączniku przesyłam fakturę."],
);
b.ta(
  "pl-es-b1-u8b-translate-date",
  "transform",
  "Escribe en polaco, con la fecha en letras: El 5 de marzo compré un teléfono.",
  "Piątego marca…",
  ["Piątego marca kupiłem telefon.", "Piątego marca kupiłam telefon."],
);
b.ta(
  "pl-es-b1-u8b-translate-otherwise",
  "transform",
  "Escribe en polaco: De lo contrario, acudiré al defensor del consumidor.",
  "W przeciwnym razie zwrócę się do…",
  ["W przeciwnym razie zwrócę się do rzecznika konsumentów."],
);
// SONAR
b.mc(
  "pl-es-b1-u8b-sound-astap",
  "sound",
  "¿Cómo suena la ą en odstąpić?",
  "Ą delante de p: «om».",
  ["[om]", "[an]", "[a]"],
);
b.mc("pl-es-b1-u8b-sound-zadam", "sound", "¿Cómo suena la ą en żądam?", "Ą delante de d: «on».", [
  "[on]",
  "[om]",
  "[a]",
]);
b.tf(
  "pl-es-b1-u8b-sound-cja",
  "sound",
  "En reklamacja el acento cae en la penúltima sílaba: re-kla-MA-cja.",
  "-cja cuenta como una sola sílaba.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u8b-culture-14",
  "culture",
  "En Polonia, ¿qué pasa si el vendedor no responde a tu reclamación en 14 días?",
  "Silencio = aceptación.",
  ["Se considera aceptada.", "Se considera rechazada.", "Tienes que volver a enviarla."],
);
b.mc(
  "pl-es-b1-u8b-culture-online",
  "culture",
  "Compras por internet en la UE. ¿Cuánto tiempo tienes normalmente para desistir sin explicaciones?",
  "Odstąpienie od umowy.",
  ["14 días desde que recibes el producto.", "3 días desde el pedido.", "30 días desde el pago."],
);
b.tf(
  "pl-es-b1-u8b-read-money",
  "culture",
  "Texto Reklamacja: zamówienie 48213: Lucía exige la devolución de 2700 złotych.",
  "Żądam wymiany kanapy na nową.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u8b-write-flight",
  "express",
  "La aerolínea ha perdido tu maleta y una semana después sigue sin aparecer. Escribe una reclamación.",
  "Comprueba: niniejszym składam reklamację, fechas en genitivo, żądam + genitivo, dopóki nie / jak tylko, załącznik, w przeciwnym razie.",
  "Szanowni Państwo, niniejszym składam reklamację. Trzeciego marca leciałem z Madrytu do Krakowa lotem LO432 i mój bagaż nie doleciał. Tego samego dnia wypełniłem formularz na lotnisku, ale po tygodniu nadal nie mam żadnej informacji. W załączniku przesyłam formularz oraz rachunki za ubrania, które musiałem kupić. Żądam zwrotu tych kosztów i dostarczenia walizki do domu, jak tylko ją Państwo znajdą. Proszę o odpowiedź w ustawowym terminie. W przeciwnym razie zwrócę się do rzecznika konsumentów. Z poważaniem, Javier Ruiz",
  [
    "niniejszym składam reklamację",
    "fechas en genitivo",
    "żądam + genitivo",
    "jak tylko / dopóki nie",
  ],
  60,
  130,
  9,
);
b.write(
  "pl-es-b1-u8b-write-hotel",
  "express",
  "La habitación del hotel era muy distinta de la de las fotos. Escribe una reclamación breve al volver.",
  "Comprueba: hechos con fechas, w załączniku, żądam + genitivo, fórmula final.",
  "Szanowna Pani, składam reklamację dotyczącą mojego pobytu w Państwa hotelu od dziesiątego do trzynastego sierpnia, rezerwacja numer 7720. Na stronie internetowej pokój miał widok na morze i balkon, a dostałam pokój bez okna, bardzo głośny. Poprosiłam w recepcji o zmianę, ale usłyszałam, że nie ma wolnych pokoi. W załączniku przesyłam zdjęcia. Żądam zwrotu różnicy w cenie. Czekam na odpowiedź. Z poważaniem, Marta Gómez",
  ["składam reklamację", "fechas", "żądam + genitivo", "Z poważaniem"],
  50,
  120,
  9,
);
console.log("B1 8B", b.save(), "unit 8 total", renumber(8, PL));
