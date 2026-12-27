// Polish for Spanish speakers — C1 unit 5A (W sklepie z elektroniką: conditions without gdyby — jak + future,
// imperative / niech + a, wystarczy, że, o ile, w razie / w przypadku + gen., bo inaczej, w przeciwnym razie,
// the -ąc form with the same subject, bez + gen.) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-5a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u5-shop-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const a = kit(5, "pl-es-c1-unit-5-installments", 0, PL);
// PERCIBIR
a.mc("pl-es-c1-u5a-listen-need", "perceive", "Diálogo: ¿qué busca Lucía?", "Do pracy.", [
  "Un portátil para trabajar que dure unos años.",
  "Un móvil barato.",
  "Una impresora.",
]);
a.mc("pl-es-c1-u5a-listen-gift", "perceive", "Diálogo: ¿qué le regalan si compra hoy?", "Gratis.", [
  "El ratón.",
  "La garantía ampliada.",
  "Una funda.",
]);
a.mc(
  "pl-es-c1-u5a-listen-installments",
  "perceive",
  "Diálogo: ¿qué condiciones tienen los plazos?",
  "Raty zero procent.",
  [
    "Sin intereses en veinte meses, si se paga a tiempo.",
    "Un diez por ciento de interés.",
    "Solo para ciudadanos polacos.",
  ],
);
a.tf(
  "pl-es-c1-u5a-listen-warranty",
  "perceive",
  "Diálogo: Lucía contrata la garantía ampliada.",
  "Gwarancji nie biorę.",
  false,
);
a.mc(
  "pl-es-c1-u5a-listen-return",
  "perceive",
  "Diálogo: ¿qué necesita para devolver el portátil en la tienda?",
  "Paragon.",
  ["El tique y el embalaje original.", "Solo el DNI.", "Nada, se puede devolver siempre."],
);
a.mc(
  "pl-es-c1-u5a-listen-blik",
  "perceive",
  "Diálogo: ¿qué ventaja tiene pagar la primera cuota con BLIK?",
  "Płacąc…",
  ["Un cinco por ciento de descuento en accesorios.", "Un mes gratis.", "Envío a domicilio."],
);
// CONECTAR
a.match(
  "pl-es-c1-u5a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["odsetki", "intereses"],
    ["awaria", "avería"],
    ["paragon", "tique de compra"],
    ["opłata", "cargo"],
  ],
);
a.mc(
  "pl-es-c1-u5a-reklamacja",
  "connect",
  "Tu portátil nuevo no enciende. ¿Qué presentas?",
  "Producto defectuoso.",
  ["reklamację", "skargę", "fakturę"],
);
a.mc("pl-es-c1-u5a-odsetki", "connect", "Elige la frase correcta.", "Solo plural.", [
  "Odsetki rosną.",
  "Odsetka rośnie.",
  "Odsetki rośnie.",
]);
a.tf(
  "pl-es-c1-u5a-za-darmo",
  "connect",
  "Gratis y za darmo significan lo mismo.",
  "Sinónimos.",
  true,
);
// ESTRUCTURAR
a.mc(
  "pl-es-c1-u5a-jak-future",
  "structure",
  "«Si vienes mañana, te lo enseño.» ¿Qué eliges?",
  "Jak + futuro.",
  [
    "Jak przyjdziesz jutro, pokażę ci.",
    "Jak przychodzisz jutro, pokażę ci.",
    "Jak przyszedłbyś jutro, pokażę ci.",
  ],
);
a.mc(
  "pl-es-c1-u5a-imperative",
  "structure",
  "¿Qué significa Kup dwa, a trzeci dostaniesz gratis?",
  "Imperativo condicional.",
  [
    "Si compras dos, el tercero es gratis.",
    "Tienes que comprar dos.",
    "Compraste dos y te regalaron el tercero.",
  ],
);
a.mc(
  "pl-es-c1-u5a-wystarczy",
  "structure",
  "«Basta con que firmes aquí.» ¿Qué eliges?",
  "Wystarczy, że…",
  [
    "Wystarczy, że podpiszesz tutaj.",
    "Wystarczy, że podpisałbyś tutaj.",
    "Wystarczy podpiszesz tutaj.",
  ],
);
a.mc("pl-es-c1-u5a-w-razie", "structure", "Elige la frase correcta.", "W razie + genitivo.", [
  "W razie pytań proszę dzwonić.",
  "W razie pytanie proszę dzwonić.",
  "W razie pytaniami proszę dzwonić.",
]);
a.mc(
  "pl-es-c1-u5a-w-przypadku",
  "structure",
  "«En caso de problemas, contacte con nosotros.» ¿Qué eliges?",
  "Registro formal.",
  [
    "W przypadku problemów prosimy o kontakt.",
    "W przypadku problemy prosimy o kontakt.",
    "W przypadku z problemami prosimy o kontakt.",
  ],
);
a.mc(
  "pl-es-c1-u5a-bo-inaczej",
  "structure",
  "«Date prisa, que si no, llegaremos tarde.» ¿Qué eliges?",
  "Advertencia.",
  [
    "Pospiesz się, bo inaczej się spóźnimy.",
    "Pospiesz się, o ile się spóźnimy.",
    "Pospiesz się, wystarczy, że się spóźnimy.",
  ],
);
a.mc("pl-es-c1-u5a-participle", "structure", "¿Qué frase es correcta?", "Mismo sujeto.", [
  "Płacąc kartą, dostaje pani punkty.",
  "Płacąc kartą, bank daje pani punkty.",
  "Płacąc kartą, punkty są dla pani.",
]);
a.tf(
  "pl-es-c1-u5a-jak-meanings",
  "structure",
  "Jak przyjdziesz puede significar «cuando vengas» o «si vienes».",
  "Contexto.",
  true,
);
a.match(
  "pl-es-c1-u5a-match-meaning",
  "structure",
  "Une cada conector con su significado.",
  "Conectores.",
  [
    ["o ile", "siempre que"],
    ["w przeciwnym razie", "de lo contrario"],
    ["wystarczy, że", "basta con que"],
    ["chyba że", "a no ser que"],
  ],
);
a.gap(
  "pl-es-c1-u5a-gap-genitive",
  "structure",
  "Completa en genitivo: awaria, pożar, problemy.",
  "W razie / w przypadku + genitivo.",
  "W razie ___ proszę dzwonić do serwisu. W razie ___ nie korzystać z windy. W przypadku ___ prosimy o kontakt.",
  [["awarii"], ["pożaru"], ["problemów"]],
);
a.gap(
  "pl-es-c1-u5a-gap-future",
  "structure",
  "Completa con el futuro perfectivo: kupić, zapłacić.",
  "Jak + futuro.",
  "Jak ___ pani dziś, dostanie pani rabat. Jak ___ pani gotówką, będzie taniej.",
  [["kupi"], ["zapłaci"]],
);
a.order(
  "pl-es-c1-u5a-order-paragon",
  "structure",
  "Ordena: No tires el tique, que si no, no conseguirás nada.",
  "Bo inaczej.",
  ["Nie wyrzucaj paragonu,", "bo inaczej", "nic nie", "załatwisz."],
);
// TRANSFORMAR
a.ta(
  "pl-es-c1-u5a-jesli-to-imperative",
  "transform",
  "Reescribe con imperativo + a: Jeśli zamówisz dziś, dostawa będzie jutro.",
  "Imperativo condicional.",
  ["Zamów dziś, a dostawa będzie jutro.", "Zamów dziś, a dostawa będzie jutro!"],
);
a.ta(
  "pl-es-c1-u5a-jesli-to-participle",
  "transform",
  "Reescribe con la forma en -ąc: Jeśli płacisz kartą, zbierasz punkty.",
  "Mismo sujeto.",
  ["Płacąc kartą, zbierasz punkty."],
);
a.ta(
  "pl-es-c1-u5a-to-w-razie",
  "transform",
  "Reescribe con w razie: Jeśli będą pytania, proszę pisać.",
  "W razie + genitivo.",
  ["W razie pytań proszę pisać."],
);
a.ta(
  "pl-es-c1-u5a-fix-jak",
  "transform",
  "Corrige el error: Jak pani kupuje jutro, dostanie pani zniżkę.",
  "Futuro perfectivo.",
  ["Jak pani kupi jutro, dostanie pani zniżkę."],
);
a.ta(
  "pl-es-c1-u5a-translate-bez",
  "transform",
  "Di en polaco (mujer): Sin tu ayuda no lo habría conseguido.",
  "Bez + genitivo.",
  ["Bez twojej pomocy nie dałabym rady.", "Bez twojej pomocy nie udałoby mi się."],
);
a.ta(
  "pl-es-c1-u5a-translate-o-ile",
  "transform",
  "Di en polaco: Lo compro, siempre que no haya cargos adicionales.",
  "O ile.",
  [
    "Kupię, o ile nie ma dodatkowych opłat.",
    "Kupię, o ile nie będzie dodatkowych opłat.",
    "Biorę, o ile nie ma dodatkowych opłat.",
  ],
);
// SONAR
a.mc("pl-es-c1-u5a-sound-placac", "sound", "¿Cómo suena płacąc?", "-ąc = «onts».", [
  "[PWA-tsonts]",
  "[PLA-kak]",
  "[PWA-tsak]",
]);
a.mc("pl-es-c1-u5a-sound-inaczej", "sound", "¿Dónde va el acento en inaczej?", "Penúltima.", [
  "i-NA-czej",
  "I-na-czej",
  "i-na-CZEJ",
]);
a.tf(
  "pl-es-c1-u5a-sound-intonation",
  "sound",
  "En una frase condicional, la voz sube al final de la condición y baja en el resultado.",
  "↗ | ↘.",
  true,
);
// CULTURA
a.mc(
  "pl-es-c1-u5a-culture-online",
  "culture",
  "Texto: ¿cuántos días tienes para desistir de una compra por internet?",
  "UE.",
  ["Catorce días.", "Treinta días.", "Tres días."],
);
a.tf(
  "pl-es-c1-u5a-culture-store",
  "culture",
  "Texto: en una tienda física, la ley obliga siempre a aceptar la devolución de un producto sin defecto.",
  "Dobra wola sklepu.",
  false,
);
a.mc("pl-es-c1-u5a-culture-blik", "culture", "¿Qué es el BLIK?", "Sześciocyfrowy kod.", [
  "Un sistema de pago con un código de seis cifras de la aplicación del banco.",
  "Una tarjeta de crédito polaca.",
  "Una tienda de electrónica.",
]);
// EXPRESAR
a.write(
  "pl-es-c1-u5a-write-offer",
  "express",
  "Escribe en polaco el texto de un anuncio de una tienda (bicicletas, muebles, lo que quieras). Usa el imperativo condicional, w razie / w przypadku, wystarczy, że y la forma en -ąc.",
  "Comprueba: imperativo + a (oferta, no orden), genitivo tras w razie / w przypadku, futuro tras jak / jeśli, mismo sujeto con -ąc.",
  "Wiosenna promocja w sklepie Rowerownia! Kup rower do końca marca, a kask dostaniesz gratis. Wystarczy, że pokażesz ten plakat przy kasie. Płacąc BLIK-iem, zyskujesz dodatkowe pięć procent zniżki. Jak zamówisz przez internet, dostawa będzie bezpłatna. W razie pytań zadzwoń do nas, a w przypadku awarii nasz serwis naprawi rower w dwa dni.",
  ["cuatro construcciones", "rección", "estilo publicitario"],
  40,
  110,
  9,
);
a.write(
  "pl-es-c1-u5a-write-advice",
  "express",
  "Un amigo quiere comprar un móvil muy caro a plazos. Escríbele en polaco un consejo con condiciones y advertencias: o ile, w przeciwnym razie / bo inaczej, chyba że y bez + genitivo.",
  "Comprueba: o ile, bo inaczej / w przeciwnym razie, chyba że, bez + genitivo, tono coloquial y claro.",
  "Słuchaj, raty to dobry pomysł, o ile naprawdę są zero procent. Sprawdź umowę, bo inaczej zapłacisz dużo więcej. Spłacaj wszystko w terminie, w przeciwnym razie bank naliczy odsetki. Ja bym poczekał do wyprzedaży, chyba że stary telefon już zupełnie nie działa. Bez nowego modelu też jakoś przeżyjesz!",
  ["cuatro conectores", "coherencia", "registro coloquial"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "c1-u5-shop-pl.webp",
    prompt:
      "An electronics store in Warsaw: a young dark-haired Spanish woman holds a new laptop box while her blonde Polish friend reads the small print on a price tag, a young male shop assistant in a store uniform shows them a payment terminal, shelves of laptops and phones in the background, bright store lighting, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 5A", a.save(), "unit 5 total", renumber(5, PL));
