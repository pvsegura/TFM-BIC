// Polish for Spanish speakers — A2 unit 5A (Chciałbym zarezerwować pokój) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-5a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u5-hotel.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(5, "pl-es-a2-unit-5-hotel", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u5a-listen-room",
  "perceive",
  "Diálogo: ¿qué habitación reserva Javier?",
  "Chciałbym zarezerwować pokój dwuosobowy… Z łóżkiem małżeńskim.",
  ["Doble con cama de matrimonio.", "Individual.", "Doble con dos camas."],
);
b.mc(
  "pl-es-a2-u5a-listen-dates",
  "perceive",
  "Diálogo: ¿para qué fechas es la reserva?",
  "Od trzeciego do szóstego stycznia.",
  ["Del 3 al 6 de enero.", "Del 6 al 9 de enero.", "Del 3 al 6 de febrero."],
);
b.mc(
  "pl-es-a2-u5a-listen-price",
  "perceive",
  "Diálogo: ¿cuánto cuesta en total la estancia?",
  "Trzysta pięćdziesiąt złotych za dobę… razem tysiąc pięćdziesiąt złotych.",
  ["1050 esloti.", "350 esloti.", "1500 esloti."],
);
b.tf(
  "pl-es-a2-u5a-listen-breakfast",
  "perceive",
  "Diálogo: el desayuno está incluido en el precio.",
  "Tak, śniadanie jest wliczone, od siódmej do dziesiątej.",
  true,
);
b.mc(
  "pl-es-a2-u5a-listen-name",
  "perceive",
  "Diálogo: ¿a nombre de quién está la reserva?",
  "Na nazwisko Carmen García.",
  ["De la madre de Javier, Carmen García.", "De Javier.", "Del padre de Javier."],
);
b.mc(
  "pl-es-a2-u5a-listen-problem",
  "perceive",
  "Diálogo: ¿qué problemas hay en la habitación 214?",
  "Kaloryfer nie grzeje… łazienka nie jest zbyt czysta i brakuje jednego ręcznika… jest bardzo głośno.",
  [
    "El radiador no calienta, el baño no está limpio, falta una toalla y hay ruido.",
    "No hay agua caliente y no funciona la tele.",
    "La habitación es pequeña y no tiene ventana.",
  ],
);
b.tf(
  "pl-es-a2-u5a-listen-new-room",
  "perceive",
  "Diálogo: la nueva habitación da a la calle.",
  "Pokój 305: jest większy, z oknem na cichy dziedziniec.",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u5a-match-hotel",
  "connect",
  "Une cada palabra con su traducción.",
  "Ręcznik = toalla; poduszka = almohada.",
  [
    ["łóżko małżeńskie", "la cama de matrimonio"],
    ["poduszka", "la almohada"],
    ["ręcznik", "la toalla"],
    ["kaloryfer", "el radiador"],
    ["winda", "el ascensor"],
  ],
);
b.match(
  "pl-es-a2-u5a-match-problems",
  "connect",
  "Une cada problema con su traducción.",
  "Averías típicas en un hotel.",
  [
    ["nie działa", "no funciona"],
    ["jest zepsuty", "está roto"],
    ["jest brudny", "está sucio"],
    ["nie ma ciepłej wody", "no hay agua caliente"],
  ],
);
b.mc(
  "pl-es-a2-u5a-mc-doba",
  "connect",
  "¿Qué es la doba hotelowa?",
  "El «día de hotel»: normalmente de las 14:00 a las 12:00 del día siguiente.",
  ["El día de hotel, de 14:00 a 12:00.", "El desayuno del hotel.", "La recepción por la noche."],
);
b.mc(
  "pl-es-a2-u5a-mc-agro",
  "connect",
  "¿Qué es la agroturystyka?",
  "Alojarse en una casa de campo con una familia de agricultores.",
  [
    "Dormir en una granja con una familia de agricultores.",
    "Un hotel de lujo en la ciudad.",
    "Un camping en la playa.",
  ],
);
b.ta("pl-es-a2-u5a-ta-word-towel", "connect", "Escribe en polaco: la toalla.", "Ręcznik.", [
  "ręcznik",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-a2-u5a-mc-chcialbym",
  "structure",
  "Javier llama al hotel. ¿Cómo empieza con más cortesía?",
  "Un hombre: chciałbym (condicional de cortesía).",
  ["Chciałbym zarezerwować pokój.", "Chciałabym zarezerwować pokój.", "Chcę pokój."],
);
b.mc(
  "pl-es-a2-u5a-mc-chcialabym",
  "structure",
  "Una mujer quiere preguntar el precio. ¿Qué dice?",
  "Una mujer: chciałabym.",
  ["Chciałabym zapytać o cenę.", "Chciałbym zapytać o cenę.", "Chciałam zapytać o cena."],
);
b.gap(
  "pl-es-a2-u5a-gap-dates",
  "structure",
  "Completa la reserva con ordinales en genitivo.",
  "Od + genitivo, do + genitivo: od dziesiątego do trzynastego marca.",
  "Chciałbym pokój od ___ (10) do ___ (13) marca, na trzy ___.",
  [["dziesiątego"], ["trzynastego"], ["noce"]],
);
b.mc(
  "pl-es-a2-u5a-mc-dates",
  "structure",
  "¿Cómo se dice «del 1 al 4 de mayo»?",
  "Ordinales en genitivo y el mes en genitivo.",
  ["od pierwszego do czwartego maja", "od jeden do cztery maj", "od pierwszy do czwarty maja"],
);
b.gap(
  "pl-es-a2-u5a-gap-brakuje",
  "structure",
  "Completa con el genitivo después de brakuje.",
  "Brakuje + genitivo: ręcznika, poduszek.",
  "W pokoju brakuje jednego ___ (ręcznik) i dwóch ___ (poduszki).",
  [["ręcznika"], ["poduszek"]],
);
b.mc(
  "pl-es-a2-u5a-mc-brakuje",
  "structure",
  "«Faltan dos almohadas.» ¿Qué frase es correcta?",
  "Brakuje no cambia; dos almohadas en genitivo: dwóch poduszek.",
  ["Brakuje dwóch poduszek.", "Brakują dwie poduszki.", "Brakuje dwie poduszki."],
);
b.mc(
  "pl-es-a2-u5a-mc-nie-ma",
  "structure",
  "«No hay agua caliente.» ¿Qué eliges?",
  "Nie ma + genitivo: ciepłej wody.",
  ["Nie ma ciepłej wody.", "Nie jest ciepła woda.", "Nie działa ciepłej wody."],
);
b.gap(
  "pl-es-a2-u5a-gap-problems",
  "structure",
  "Completa con nie działa, nie grzeje o nie ma.",
  "Aparatos: nie działa; radiador: nie grzeje; falta total: nie ma + genitivo.",
  "Telewizor ___ ___, kaloryfer ___ ___, a w łazience ___ ___ ciepłej wody.",
  [["nie"], ["działa"], ["nie"], ["grzeje"], ["nie"], ["ma"]],
);
b.order(
  "pl-es-a2-u5a-order-change",
  "structure",
  "Ordena: ¿Podría usted (mujer) cambiarnos de habitación?",
  "Czy mogłaby pani + zmienić nam + pokój?",
  ["Czy", "mogłaby pani", "zmienić nam", "pokój?"],
);
b.order(
  "pl-es-a2-u5a-order-breakfast",
  "structure",
  "Ordena: ¿Está incluido el desayuno en el precio?",
  "Czy śniadanie + jest wliczone + w cenę?",
  ["Czy", "śniadanie", "jest wliczone", "w cenę?"],
);
// SONAR
b.mc("pl-es-a2-u5a-sound-j", "sound", "¿Cómo se llama en polaco la letra j?", "J se llama jot.", [
  "jot",
  "jota",
  "igrek",
]);
b.mc("pl-es-a2-u5a-sound-y", "sound", "¿Cómo se llama en polaco la letra y?", "Y se llama igrek.", [
  "igrek",
  "i griega",
  "jot",
]);
b.ta(
  "pl-es-a2-u5a-sound-spell",
  "sound",
  "Deletrea en polaco el apellido Pérez (nombres de las letras separados por comas).",
  "Pe, e z akcentem, er, e, zet.",
  ["pe, e z akcentem, er, e, zet", "pe e z akcentem er e zet"],
);
// CULTURA
b.tf(
  "pl-es-a2-u5a-culture-oplata",
  "culture",
  "Cultura: en Zakopane se cobra una tasa local por noche.",
  "Sí, la opłata miejscowa o klimatyczna.",
  true,
);
b.mc(
  "pl-es-a2-u5a-culture-pensjonat",
  "culture",
  "Cultura: ¿qué es un pensjonat?",
  "Una pensión familiar, típica en la montaña y en la costa.",
  ["Una pensión familiar.", "Una residencia de mayores.", "Un camping."],
);
b.mc(
  "pl-es-a2-u5a-reading-where",
  "culture",
  "Lectura: ¿dónde está el hotel?",
  "Hotel jest w starej kamienicy, dziesięć minut pieszo od Wawelu.",
  [
    "En un edificio antiguo a diez minutos del Wawel.",
    "En las afueras de Cracovia.",
    "Junto al aeropuerto.",
  ],
);
b.mc(
  "pl-es-a2-u5a-reading-breakfast",
  "culture",
  "Lectura: ¿qué había en el desayuno?",
  "Jajecznica, wędliny, sery, świeże pieczywo i domowe ciasto.",
  [
    "Huevos revueltos, embutidos, quesos, pan y bizcocho casero.",
    "Churros con chocolate.",
    "Solo café y tostadas.",
  ],
);
b.tf(
  "pl-es-a2-u5a-reading-lift",
  "culture",
  "Lectura: el hotel tiene ascensor.",
  "W hotelu nie ma windy.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u5a-translate-book",
  "transform",
  "Escribe en polaco (habla una mujer): Querría reservar una habitación individual.",
  "Chciałabym zarezerwować pokój jednoosobowy.",
  ["Chciałabym zarezerwować pokój jednoosobowy."],
);
b.ta(
  "pl-es-a2-u5a-translate-price",
  "transform",
  "Escribe en polaco: ¿Cuánto cuesta la noche (doba)?",
  "Ile kosztuje doba?",
  ["Ile kosztuje doba?", "Ile kosztuje doba hotelowa?"],
);
b.ta(
  "pl-es-a2-u5a-translate-radiator",
  "transform",
  "Escribe en polaco: El radiador no calienta.",
  "Kaloryfer nie grzeje.",
  ["Kaloryfer nie grzeje."],
);
b.ta(
  "pl-es-a2-u5a-translate-towel",
  "transform",
  "Escribe en polaco: Falta una toalla.",
  "Brakuje ręcznika.",
  ["Brakuje ręcznika.", "Brakuje jednego ręcznika."],
);
b.ta(
  "pl-es-a2-u5a-translate-water",
  "transform",
  "Escribe en polaco: No hay agua caliente.",
  "Nie ma ciepłej wody.",
  ["Nie ma ciepłej wody."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u5a-write-email",
  "express",
  "Escribe un correo a un hotel con una reserva: qué habitación, qué fechas, para cuántas personas, y haz dos preguntas (precio, desayuno, aparcamiento…).",
  "Comprueba: Dzień dobry, chciałbym / chciałabym zarezerwować…, od… do… (ordinales en genitivo), dla… osób, Czy…?, Pozdrawiam.",
  "Dzień dobry, chciałabym zarezerwować pokój dwuosobowy z dwoma łóżkami od czternastego do siedemnastego kwietnia, dla dwóch osób. Ile kosztuje doba? Czy śniadanie jest wliczone w cenę? Czy jest parking? Nazywam się Lucía Martínez. Z góry dziękuję. Pozdrawiam.",
  ["chciałbym / chciałabym", "fechas con ordinales", "dos preguntas", "despedida"],
  30,
  100,
  8,
);
b.write(
  "pl-es-a2-u5a-write-complaint",
  "express",
  "Estás en la recepción. Escribe qué dices: dos o tres problemas en la habitación y una petición amable.",
  "Przepraszam, mamy problem z pokojem…, nie działa…, brakuje + genitivo…, nie ma…, Czy mógłby pan / mogłaby pani…?",
  "Przepraszam, mam problem z pokojem numer 112. Klimatyzacja nie działa i jest bardzo gorąco. Poza tym brakuje poduszki, a prysznic jest brudny. Czy mógłby pan zmienić mi pokój? Bardzo dziękuję.",
  ["dos o tres problemas", "brakuje / nie ma", "petición amable"],
  25,
  80,
  6,
);
console.log("5A", b.save(), "unit 5 total", renumber(5, PL));
