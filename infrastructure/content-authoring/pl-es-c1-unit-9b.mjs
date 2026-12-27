// Polish for Spanish speakers — C1 unit 9B (Wnoszę o anulowanie…: written appeals — causes with przez, dzięki, z
// powodu, wskutek, z braku; odwołać się od… do…, wnosić o + verbal noun, powołać się na) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-9b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u9-coat-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(9, "pl-es-c1-unit-9-ticket", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u9b-listen-card",
  "perceive",
  "Diálogo: ¿dónde está la tarjeta de Lucía?",
  "Zielony płaszcz.",
  ["En el abrigo que le prestó a Kasia.", "En el tranvía.", "En casa de Asia."],
);
b.mc(
  "pl-es-c1-u9b-listen-paper",
  "perceive",
  "Diálogo: ¿qué papel le han dado a Lucía?",
  "Asia la corrige.",
  ["Un requerimiento de pago", "Una multa de la policía", "Un abono nuevo"],
);
b.mc(
  "pl-es-c1-u9b-listen-condition",
  "perceive",
  "Diálogo: ¿cuándo puede recurrir, según Asia?",
  "W chwili kontroli.",
  [
    "Si el abono era válido en ese momento.",
    "Si compra otro abono hoy.",
    "Si el revisor fue antipático.",
  ],
);
b.mc(
  "pl-es-c1-u9b-listen-advice",
  "perceive",
  "Diálogo: ¿qué aconseja Tomek no mencionar?",
  "Lepiej nie wspominaj.",
  ["Berlín", "El error", "El abono"],
);
b.tf(
  "pl-es-c1-u9b-listen-kasia",
  "perceive",
  "Diálogo: Kasia ha encontrado la tarjeta en el bolsillo.",
  "Llama por teléfono.",
  true,
);
b.mc(
  "pl-es-c1-u9b-listen-tone",
  "perceive",
  "Diálogo: «Dzięki niej uczysz się prawa administracyjnego.» ¿Cómo lo dice Asia?",
  "Unidad 8.",
  ["Con ironía", "Con enfado de verdad", "Con miedo"],
);
// CONECTAR
b.match(
  "pl-es-c1-u9b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["pomyłka", "equivocación"],
    ["przewoźnik", "empresa de transporte"],
    ["odwołanie", "recurso"],
    ["karta miejska", "tarjeta de transporte"],
  ],
);
b.mc(
  "pl-es-c1-u9b-wazny",
  "connect",
  "Czy ten bilet jest jeszcze ważny? ¿Qué pregunta?",
  "Dos sentidos.",
  ["Si el billete sigue siendo válido.", "Si el billete es importante.", "Si el billete es caro."],
);
b.mc("pl-es-c1-u9b-odwolac", "connect", "Odwołali koncert. ¿Qué ha pasado?", "Sin się.", [
  "Lo han cancelado.",
  "Lo han recurrido.",
  "Lo han repetido.",
]);
b.tf(
  "pl-es-c1-u9b-mandat",
  "connect",
  "En la lengua de la calle, muchos llaman mandat al papel que da el revisor.",
  "El nombre oficial es otro.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u9b-dzieki",
  "structure",
  "«Gracias a mi hermana encontré trabajo.» ¿Qué eliges?",
  "Dativo.",
  [
    "Dzięki siostrze znalazłem pracę.",
    "Przez siostrę znalazłem pracę.",
    "Dzięki siostry znalazłem pracę.",
  ],
);
b.mc(
  "pl-es-c1-u9b-przez",
  "structure",
  "«Por culpa del atasco perdí el avión.» ¿Qué eliges en una charla?",
  "Culpa.",
  [
    "Przez korek spóźniłem się na samolot.",
    "Dzięki korkowi spóźniłem się na samolot.",
    "Z braku korka spóźniłem się na samolot.",
  ],
);
b.mc(
  "pl-es-c1-u9b-sign",
  "structure",
  "¿Qué cartel es correcto y neutro?",
  "Z powodu + genitivo.",
  ["Nieczynne z powodu choroby.", "Nieczynne z powodu chorobą.", "Nieczynne dzięki chorobie."],
);
b.mc("pl-es-c1-u9b-wskutek", "structure", "¿Dónde encaja mejor wskutek?", "Registro.", [
  "En un informe sobre un accidente",
  "En un mensaje a tu madre",
  "En una canción infantil",
]);
b.mc("pl-es-c1-u9b-wnosze", "structure", "¿Qué frase es correcta?", "O + sustantivo.", [
  "Wnoszę o zwrot kosztów.",
  "Wnoszę zwrócić koszty.",
  "Wnoszę o zwrócić koszty.",
]);
b.mc(
  "pl-es-c1-u9b-odwolac-sie",
  "structure",
  "«Recurrimos la decisión ante el director.»",
  "Od qué, do quién.",
  [
    "Odwołujemy się od decyzji do dyrektora.",
    "Odwołujemy decyzję do dyrektora.",
    "Odwołujemy się do decyzji od dyrektora.",
  ],
);
b.mc("pl-es-c1-u9b-gdyz", "structure", "¿Qué frase usa bien gdyż?", "Nunca abre la frase.", [
  "Nie zapłacę, gdyż miałem ważny bilet.",
  "Gdyż miałem ważny bilet, nie zapłacę.",
  "Nie zapłacę gdyż z powodu ważny bilet.",
]);
b.match(
  "pl-es-c1-u9b-match-cause",
  "structure",
  "Une cada expresión con lo que indica.",
  "Causa y tono.",
  [
    ["przez", "culpa"],
    ["dzięki", "agradecimiento"],
    ["z braku", "carencia"],
    ["wskutek", "consecuencia, estilo formal"],
  ],
);
b.gap(
  "pl-es-c1-u9b-gap-cases",
  "structure",
  "Completa en el caso correcto: awaria, ty, czas.",
  "Genitivo, dativo, genitivo.",
  "Metro nie jeździ z powodu ___. Udało się dzięki ___. Nie poszliśmy z braku ___.",
  [["awarii"], ["tobie"], ["czasu"]],
);
b.gap(
  "pl-es-c1-u9b-gap-letter",
  "structure",
  "Completa el recurso con las preposiciones: od, o, na.",
  "Tres verbos, tres preposiciones.",
  "Odwołuję się ___ decyzji z dnia 3 maja i wnoszę ___ jej zmianę. Powołuję się ___ paragraf piąty regulaminu.",
  [["od"], ["o"], ["na"]],
);
b.tf(
  "pl-es-c1-u9b-emotion",
  "structure",
  "En płakać z radości, la z introduce la emoción que causa el llanto.",
  "Z + genitivo.",
  true,
);
b.order(
  "pl-es-c1-u9b-order-request",
  "structure",
  "Ordena: Solicito la anulación del cargo, puesto que mi billete era válido.",
  "Petición y motivo.",
  ["Wnoszę", "o anulowanie opłaty,", "gdyż mój bilet", "był ważny."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u9b-to-dzieki",
  "transform",
  "Reformula con dzięki: Pomogłeś mi i zdałam egzamin. (usa twoja pomoc)",
  "Dativo.",
  ["Dzięki twojej pomocy zdałam egzamin.", "Zdałam egzamin dzięki twojej pomocy."],
);
b.ta(
  "pl-es-c1-u9b-to-powodu",
  "transform",
  "Reformula con z powodu: Mecz odwołano, bo padał deszcz.",
  "Deszcz → genitivo.",
  [
    "Mecz odwołano z powodu deszczu.",
    "Z powodu deszczu odwołano mecz.",
    "Z powodu deszczu mecz odwołano.",
  ],
);
b.ta(
  "pl-es-c1-u9b-to-wnosze",
  "transform",
  "Pasa a estilo formal con wnosić o: Chcę, żebyście zwrócili pieniądze.",
  "Zwrócić → zwrot.",
  ["Wnoszę o zwrot pieniędzy.", "Wnoszę o zwrócenie pieniędzy."],
);
b.ta(
  "pl-es-c1-u9b-fix-przez",
  "transform",
  "Corrige la causa: Przez babcię umiem gotować. (es un elogio)",
  "Babcia en dativo.",
  ["Dzięki babci umiem gotować."],
);
b.ta(
  "pl-es-c1-u9b-translate-fault",
  "transform",
  "Di en polaco a un amigo: ¡Es culpa tuya! (usa przez)",
  "To + przez + acusativo.",
  ["To przez ciebie!", "To wszystko przez ciebie!"],
);
b.ta(
  "pl-es-c1-u9b-translate-appeal",
  "transform",
  "Di en polaco, en primera persona: Recurro la decisión.",
  "Con się y od.",
  ["Odwołuję się od decyzji.", "Odwołuję się od tej decyzji."],
);
// SONAR
b.mc("pl-es-c1-u9b-sound-powodu", "sound", "¿Cómo suena z powodu?", "Z ante p.", [
  "[spo-VO-du]",
  "[ze-po-VO-du]",
  "[zeta-po-VO-du]",
]);
b.mc("pl-es-c1-u9b-sound-braku", "sound", "¿Y la z de z braku?", "Ante b.", [
  "Sonora, pegada a la b",
  "Sorda, como s",
  "No se pronuncia",
]);
b.tf("pl-es-c1-u9b-sound-wskutek", "sound", "La w de wskutek suena como f.", "Ante s.", true);
// CULTURA
b.mc(
  "pl-es-c1-u9b-culture-result",
  "culture",
  "Texto: ¿qué responde la empresa?",
  "Zostało anulowane…",
  [
    "Anula el requerimiento y cobra solo una tasa de gestión.",
    "Rechaza el recurso.",
    "Pide que Lucía vaya a Berlín.",
  ],
);
b.mc(
  "pl-es-c1-u9b-culture-proverb",
  "culture",
  "¿Qué quiere decir Nieznajomość prawa szkodzi?",
  "Dicho jurídico.",
  [
    "Que no conocer la ley no te libra de cumplirla.",
    "Que estudiar Derecho es malo para la salud.",
    "Que los abogados son caros.",
  ],
);
b.tf(
  "pl-es-c1-u9b-culture-sms",
  "culture",
  "Si recibes un SMS con un enlace para pagar un billete, lo mejor es pagar enseguida.",
  "Hay mensajes falsos.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c1-u9b-write-appeal",
  "express",
  "La biblioteca te cobra por un libro que devolviste a tiempo. Escribe en polaco el recurso: qué recurres, qué pides, por qué y qué pruebas adjuntas.",
  "Comprueba: odwołuję się od + genitivo, wnoszę o + sustantivo, una causa formal, gdyż en segunda posición, w załączeniu.",
  "Dotyczy: opłaty za przetrzymanie książki. Odwołuję się od decyzji z dnia 10 listopada i wnoszę o anulowanie opłaty, gdyż książkę zwróciłam w terminie. Prawdopodobnie wskutek awarii systemu zwrot nie został zapisany. Powołuję się na paragraf czwarty regulaminu. W załączeniu przesyłam kopię potwierdzenia z datą 2 listopada. Uprzejmie proszę o odpowiedź. Z poważaniem, Marta García",
  ["estructura", "causa", "casos"],
  35,
  100,
  9,
);
b.write(
  "pl-es-c1-u9b-write-day",
  "express",
  "Cuenta en polaco un día en el que todo salió mal y acabó bien. Usa przez, z powodu, z braku y dzięki, cada una al menos una vez.",
  "Comprueba: przez para las culpas, dzięki solo para lo bueno, casos correctos, final positivo.",
  "Wczoraj zaspałam przez telefon, który sam się wyłączył. Metro nie jeździło z powodu awarii, więc pobiegłam na przystanek. Nie zjadłam śniadania z braku czasu, a przez deszcz przyszłam do pracy cała mokra. Okazało się, że spotkanie i tak odwołano. Na szczęście dzięki koleżance dostałam suche skarpetki, a dzięki szefowi, który też się spóźnił, nikt niczego nie zauważył.",
  ["cuatro causas", "casos", "coherencia"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u9-coat-pl.webp",
    prompt:
      "Split mood in one realistic scene: in a Warsaw flat hallway on a dark November evening a young dark-haired Spanish woman turns out the empty pockets of her grey coat in despair, a man in his thirties points at an empty coat hook with an ironic smile, a woman in her thirties holds a small official slip of paper (text not readable), warm lamp light, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 9B", b.save(), "unit 9 total", renumber(9, PL));
