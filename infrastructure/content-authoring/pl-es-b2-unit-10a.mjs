// Polish for Spanish speakers — B2 unit 10A (Byłabym wdzięczna…: polite conditional, byłbym wdzięczny, gdyby,
// pod warunkiem że, negotiating a contract, false friends) exercises. -wszy and complaints are 10B.
//   node infrastructure/content-authoring/pl-es-b2-unit-10a.mjs
// No image block until b2-u10-deal-pl.webp (prompt in b2-unit-10a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(10, "pl-es-b2-unit-10-negotiating", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u10a-listen-job",
  "perceive",
  "Diálogo: ¿qué tiene que traducir Kasia?",
  "Katalog, stron.",
  [
    "Un catálogo de doscientas páginas.",
    "Una carta de motivación.",
    "Unas instrucciones de dos páginas.",
  ],
);
b.mc(
  "pl-es-b2-u10a-listen-date",
  "perceive",
  "Diálogo: ¿qué propone Kasia en vez del día quince?",
  "Termin.",
  ["Entregarlo todo el veintidós.", "Entregarlo todo el treinta.", "No traducir nada."],
);
b.mc("pl-es-b2-u10a-listen-deal", "perceive", "Diálogo: ¿en qué quedan al final?", "Połowa.", [
  "La mitad el quince, si el cliente revisa el glosario.",
  "Todo el quince por el mismo precio.",
  "Todo en febrero.",
]);
b.mc(
  "pl-es-b2-u10a-listen-price",
  "perceive",
  "Diálogo: ¿cuánto sube Kasia la tarifa?",
  "Procent.",
  ["Un diez por ciento.", "Un cinco por ciento.", "La mitad."],
);
b.tf(
  "pl-es-b2-u10a-listen-free",
  "perceive",
  "Diálogo: a cambio Kasia incluye una revisión gratuita.",
  "W zamian.",
  true,
);
b.tf(
  "pl-es-b2-u10a-listen-send",
  "perceive",
  "Diálogo: Kasia mandará el contrato dentro de una semana.",
  "Po południu.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u10a-match-words",
  "connect",
  "Une cada palabra con su traducción.",
  "Negocjacje.",
  [
    ["termin", "el plazo"],
    ["stawka", "la tarifa"],
    ["podpis", "la firma"],
    ["porozumienie", "el acuerdo"],
  ],
);
b.mc(
  "pl-es-b2-u10a-friend-firm",
  "connect",
  "«Trabajo en una empresa de traducción.» ¿Qué dices?",
  "Fałszywy przyjaciel.",
  [
    "Pracuję w firmie tłumaczeniowej.",
    "Pracuję w podpisie tłumaczeniowym.",
    "Pracuję w empresie tłumaczeniowej.",
  ],
);
b.mc(
  "pl-es-b2-u10a-friend-pretensje",
  "connect",
  "¿Qué significa «mam do ciebie pretensje»?",
  "Fałszywy przyjaciel.",
  ["Tengo algo que reprocharte.", "Tengo pretensiones contigo.", "Te pretendo."],
);
b.tf(
  "pl-es-b2-u10a-obawiam",
  "connect",
  "«Obawiam się, że…» sirve para negarse con educación.",
  "Grzecznie.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u10a-possible",
  "structure",
  "___ możliwość przyjść w piątek?",
  "Czy + condicional.",
  ["Czy byłaby", "Czy będzie by", "Czy byliby"],
);
b.mc(
  "pl-es-b2-u10a-gdyby-man",
  "structure",
  "Byłbym wdzięczny, gdyby Pan ___ umowę.",
  "Forma en -ł.",
  ["przesłał", "przesłać", "prześle"],
);
b.mc("pl-es-b2-u10a-gdyby-woman", "structure", "Byłabym wdzięczna, gdyby Pani ___.", "Femenino.", [
  "odpisała",
  "odpisał",
  "odpisać",
]);
b.mc(
  "pl-es-b2-u10a-condition",
  "structure",
  "Zgadzam się, ___ zapłacą Państwo z góry.",
  "Warunek.",
  ["pod warunkiem że", "pod warunek że", "za warunkiem że"],
);
b.mc(
  "pl-es-b2-u10a-cond-form",
  "structure",
  "«¿Podría repetirlo? (a una señora)» ¿Qué eliges?",
  "Czy + mogłaby.",
  ["Czy mogłaby Pani powtórzyć?", "Czy mógłby Pani powtórzyć?", "Czy mogłaby Pani powtórzyła?"],
);
b.gap(
  "pl-es-b2-u10a-gap-conditional",
  "structure",
  "Completa: byłbym, gdyby, żeby.",
  "Partícula by.",
  "Chciałbym, ___ było gotowe. ___ wdzięczny, ___ Pan odpisał.",
  [["żeby"], ["Byłbym", "byłbym"], ["gdyby"]],
);
b.gap(
  "pl-es-b2-u10a-gap-phrases",
  "structure",
  "Completa: zamian, warunkiem, niestety.",
  "Fórmulas.",
  "W ___ dołączam korektę. Pod ___ że sprawdzą Państwo słowniczek. ___ nie mogę.",
  [["zamian"], ["warunkiem"], ["Niestety", "niestety"]],
);
b.tf(
  "pl-es-b2-u10a-pan",
  "structure",
  "Con un cliente desconocido se usa Pan / Pani + 3.ª persona.",
  "Forma grzecznościowa.",
  true,
);
b.tf(
  "pl-es-b2-u10a-infinitive",
  "structure",
  "Tras «gdyby Pan» va el infinitivo.",
  "Forma en -ł.",
  false,
);
b.match("pl-es-b2-u10a-match-halves", "structure", "Une el principio con el final.", "Sentido.", [
  ["Czy byłaby możliwość", "przełożyć spotkanie?"],
  ["Byłabym wdzięczna,", "gdyby Pan szybko odpisał."],
  ["Zgadzam się, pod warunkiem", "że podpiszą Państwo umowę."],
  ["Niestety", "nie mogę obniżyć ceny."],
]);
b.order(
  "pl-es-b2-u10a-order-possible",
  "structure",
  "Ordena: ¿Sería posible entregarlo el viernes?",
  "Czy byłaby.",
  ["Czy byłaby", "możliwość", "oddać to", "w piątek?"],
);
b.order(
  "pl-es-b2-u10a-order-thanks",
  "structure",
  "Ordena: Le agradecería que confirmara el plazo (a un señor).",
  "Byłbym.",
  ["Byłbym wdzięczny,", "gdyby Pan", "potwierdził", "termin."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u10a-soften-1",
  "transform",
  "Haz más cortés con «chciałbym» (habla un hombre): Chcę inny termin.",
  "Chciałbym.",
  ["Chciałbym inny termin."],
);
b.ta(
  "pl-es-b2-u10a-soften-2",
  "transform",
  "Transforma con «byłbym wdzięczny, gdyby Pan»: Proszę przesłać ofertę.",
  "Forma en -ł.",
  [
    "Byłbym wdzięczny, gdyby Pan przesłał ofertę.",
    "Byłbym wdzięczny, gdyby Pan przesłał mi ofertę.",
  ],
);
b.ta(
  "pl-es-b2-u10a-soften-3",
  "transform",
  "Transforma con «czy mogłaby Pani»: Proszę powtórzyć kwotę.",
  "Mogłaby.",
  ["Czy mogłaby Pani powtórzyć kwotę?"],
);
b.ta(
  "pl-es-b2-u10a-condition-ta",
  "transform",
  "Une con «pod warunkiem że»: Zgadzam się. Zapłacą Państwo z góry.",
  "Warunek.",
  [
    "Zgadzam się pod warunkiem, że zapłacą Państwo z góry.",
    "Zgadzam się, pod warunkiem że zapłacą Państwo z góry.",
  ],
);
b.ta(
  "pl-es-b2-u10a-fix-gdyby",
  "transform",
  "Corrige el error: Byłbym wdzięczny, gdyby Pan przesłać umowę.",
  "Forma en -ł.",
  ["Byłbym wdzięczny, gdyby Pan przesłał umowę."],
);
b.ta(
  "pl-es-b2-u10a-fix-friend",
  "transform",
  "Corrige: Pracuję w podpisie tłumaczeniowym. (es la empresa)",
  "Firma.",
  ["Pracuję w firmie tłumaczeniowej."],
);
// SONAR
b.mc("pl-es-b2-u10a-sound-bylbym", "sound", "¿Dónde va el acento en «byłbym»?", "Primera sílaba.", [
  "BY-łbym",
  "by-ŁBYM",
  "by-łBYM",
]);
b.mc("pl-es-b2-u10a-sound-niestety", "sound", "¿Dónde va el acento en «niestety»?", "Penúltima.", [
  "nie-STE-ty",
  "NIE-ste-ty",
  "nie-ste-TY",
]);
b.tf(
  "pl-es-b2-u10a-sound-rise",
  "sound",
  "En una petición, la voz sube suavemente al final.",
  "Intonacja.",
  true,
);
// CULTURA
b.mc("pl-es-b2-u10a-culture-ty", "culture", "¿Quién suele proponer «przejść na ty»?", "Ranga.", [
  "La persona de mayor rango o edad.",
  "La más joven siempre.",
  "Nadie, está prohibido.",
]);
b.mc(
  "pl-es-b2-u10a-culture-confirm",
  "culture",
  "¿Qué se recomienda después de acordar de palabra?",
  "Mail.",
  ["Confirmarlo por correo.", "Olvidarlo.", "Llamar al jefe del cliente."],
);
b.tf(
  "pl-es-b2-u10a-culture-refusal",
  "culture",
  "Una negativa suele empezar con «niestety» o «obawiam się, że».",
  "Grzecznie.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u10a-write-offer",
  "express",
  "Escribe un correo en polaco a un cliente: propones otro plazo y una tarifa mayor, pones una condición y ofreces algo a cambio.",
  "Comprueba: Szanowny Panie, czy byłaby możliwość, pod warunkiem że, w zamian, Z poważaniem.",
  "Szanowny Panie, chciałabym zaproponować nowy termin oddania tłumaczenia. Czy byłaby możliwość przełożyć go na dwudziestego drugiego? Pierwszą część możemy wysłać piętnastego, pod warunkiem że otrzymamy wcześniej słowniczek. Stawka wzrośnie o dziesięć procent, a w zamian dodamy jedną darmową korektę. Z poważaniem, Kasia Nowak",
  ["czy byłaby możliwość", "pod warunkiem że", "w zamian", "Z poważaniem"],
  40,
  110,
  9,
);
b.write(
  "pl-es-b2-u10a-write-reply",
  "express",
  "Contesta como cliente: rechazas con cortesía parte de la propuesta y pides algo.",
  "Comprueba: niestety, byłbym wdzięczny, gdyby, fórmula final.",
  "Szanowna Pani, dziękuję za propozycję. Niestety nie możemy zaakceptować terminu dwudziestego drugiego. Byłbym wdzięczny, gdyby Pani przesłała pierwszą część piętnastego, a resztę osiemnastego. Na nową cenę się zgadzamy. Z poważaniem, Jan Wiśniewski",
  ["niestety", "byłbym wdzięczny", "zgoda", "formuła końcowa"],
  30,
  100,
  9,
);
console.log("B2 10A", b.save(), "unit 10 total", renumber(10, PL));
