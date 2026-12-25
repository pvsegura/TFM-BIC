// Polish for Spanish speakers — B1 unit 8A (Szanowna Pani: formal e-mails, Pan / Pani, verbal nouns, aby, zanim) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-8a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u8-email.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(8, "pl-es-b1-unit-8-formal", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u8a-listen-problem",
  "perceive",
  "Diálogo: ¿qué falla en el primer borrador de Lucía?",
  "„Cześć! Macie pokoje…?” Lucía, to nie jest twoja koleżanka.",
  ["Es demasiado informal.", "Es demasiado largo.", "Está escrito en español."],
);
b.mc(
  "pl-es-b1-u8a-listen-trip",
  "perceive",
  "Diálogo: ¿para qué escribe Lucía a la pensión?",
  "W sprawie wyjazdu firmowego od 14 do 16 maja.",
  [
    "Por un viaje de empresa en mayo.",
    "Por sus vacaciones de agosto.",
    "Por la boda de una prima.",
  ],
);
b.mc(
  "pl-es-b1-u8a-listen-kochana",
  "perceive",
  "Diálogo: ¿qué opina Tomek de empezar con «Kochana Pani»?",
  "Broń Boże! „Szanowna Pani,” z przecinkiem.",
  ["Que ni hablar: hay que escribir Szanowna Pani.", "Que es perfecto.", "Que es mejor «Cześć»."],
);
b.tf(
  "pl-es-b1-u8a-listen-capital",
  "perceive",
  "Diálogo: según Tomek, en una carta Pani se escribe con mayúscula.",
  "W liście Pani wielką literą.",
  true,
);
b.mc(
  "pl-es-b1-u8a-listen-pay",
  "perceive",
  "Diálogo: ¿qué quiere la jefa?",
  "Żeby zarezerwowali bez przedpłaty, zanim zatwierdzi budżet.",
  ["Una reserva sin pago previo.", "Pagarlo todo por adelantado.", "Cancelar el viaje."],
);
b.mc(
  "pl-es-b1-u8a-listen-midnight",
  "perceive",
  "Diálogo: ¿qué consejo final da Tomek?",
  "Nie pisz o północy.",
  ["Que no envíe el correo a medianoche.", "Que lo envíe muy temprano.", "Que llame por teléfono."],
);
// CONECTAR
b.match(
  "pl-es-b1-u8a-match-formulas",
  "connect",
  "Une cada fórmula con su traducción.",
  "Fórmulas de un correo formal.",
  [
    ["Szanowni Państwo,", "Estimados señores:"],
    ["W związku z", "En relación con"],
    ["Uprzejmie proszę o", "Le ruego"],
    ["Z poważaniem,", "Atentamente,"],
  ],
);
b.match(
  "pl-es-b1-u8a-match-trip",
  "connect",
  "Une cada palabra con su traducción.",
  "Viaje de empresa.",
  [
    ["zaliczka", "señal"],
    ["zakwaterowanie", "alojamiento"],
    ["wyżywienie", "comidas"],
    ["pensjonat", "pensión"],
  ],
);
b.mc(
  "pl-es-b1-u8a-w-sprawie",
  "connect",
  "«Escribo por lo de la factura.» ¿Qué eliges?",
  "W sprawie + genitivo.",
  ["Piszę w sprawie faktury.", "Piszę w sprawie faktura.", "Piszę o sprawie fakturę."],
);
b.mc(
  "pl-es-b1-u8a-comma",
  "connect",
  "¿Qué inicio es correcto en un correo polaco?",
  "Tras el saludo: coma.",
  ["Szanowna Pani,", "Szanowna Pani:", "Kochana Pani,"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u8a-gap-pani",
  "structure",
  "Completa con la forma de usted: a una mujer, a un hombre, a una empresa.",
  "Mogłaby Pani / mógłby Pan / mogliby Państwo.",
  "Czy ___ Pani podać cenę? Czy ___ Pan przesłać cennik? Czy ___ Państwo potwierdzić rezerwację?",
  [["mogłaby"], ["mógłby"], ["mogliby"]],
);
b.mc(
  "pl-es-b1-u8a-third-person",
  "structure",
  "«¿Tiene usted (señora) habitaciones libres?» ¿Qué eliges?",
  "Pani + verbo en 3.ª persona.",
  ["Czy Pani ma wolne pokoje?", "Czy Pani masz wolne pokoje?", "Czy ty Pani ma wolne pokoje?"],
);
b.match(
  "pl-es-b1-u8a-match-register",
  "structure",
  "Une la frase informal con la formal.",
  "Ty → Pani / Państwo.",
  [
    ["Macie pokoje?", "Czy dysponują Państwo pokojami?"],
    ["Możesz mi wysłać cenę?", "Czy mogłaby Pani przesłać cenę?"],
    ["Twój pensjonat", "Pani pensjonat"],
    ["Buziaki!", "Z poważaniem,"],
  ],
);
b.gap(
  "pl-es-b1-u8a-gap-nouns",
  "structure",
  "Forma el sustantivo verbal: potwierdzić, przesłać, odwołać.",
  "-enie / -anie.",
  "Proszę o ___ rezerwacji. Proszę o ___ cennika. W przypadku ___ rezerwacji…",
  [["potwierdzenie"], ["przesłanie"], ["odwołania"]],
);
b.mc(
  "pl-es-b1-u8a-noun-genitive",
  "structure",
  "«Le ruego que confirme la reserva» en estilo oficial. ¿Qué eliges?",
  "Proszę o + sustantivo; complemento en genitivo.",
  [
    "Uprzejmie proszę o potwierdzenie rezerwacji.",
    "Uprzejmie proszę o potwierdzenie rezerwację.",
    "Uprzejmie proszę potwierdzenie rezerwacja.",
  ],
);
b.mc(
  "pl-es-b1-u8a-aby",
  "structure",
  "«Necesitamos una sala para que el equipo pueda trabajar.» (formal) ¿Qué eliges?",
  "Aby + pasado.",
  [
    "Potrzebujemy sali, aby zespół mógł pracować.",
    "Potrzebujemy sali, aby zespół może pracować.",
    "Potrzebujemy sali, że zespół mógł pracować.",
  ],
);
b.mc(
  "pl-es-b1-u8a-zanim",
  "structure",
  "«Antes de que confirmemos la reserva…» ¿Qué eliges?",
  "Zanim + futuro perfectivo.",
  [
    "Zanim potwierdzimy rezerwację…",
    "Zanim potwierdzilibyśmy rezerwację…",
    "Zanim potwierdzać rezerwację…",
  ],
);
b.gap(
  "pl-es-b1-u8a-gap-przed",
  "structure",
  "Di lo mismo con przed + instrumental: Zanim potwierdzimy rezerwację…",
  "Przed + potwierdzeniem.",
  "Przed ___ rezerwacji…",
  [["potwierdzeniem"]],
);
b.tf(
  "pl-es-b1-u8a-aby-zeby",
  "structure",
  "Aby y żeby significan lo mismo, pero aby suena más formal.",
  "Aby: estilo escrito y oficial.",
  true,
);
b.order(
  "pl-es-b1-u8a-order-question",
  "structure",
  "Ordena: ¿Podría usted (señora) indicarme el precio por persona?",
  "Czy + mogłaby Pani + infinitivo.",
  ["Czy mogłaby Pani", "podać", "cenę", "za osobę?"],
);
b.order(
  "pl-es-b1-u8a-order-request",
  "structure",
  "Ordena: Me dirijo a usted para pedir información sobre el viaje.",
  "Zwracam się z prośbą o…",
  ["Zwracam się", "z prośbą o informację", "w sprawie", "wyjazdu."],
);
b.mc(
  "pl-es-b1-u8a-dysponowac",
  "structure",
  "«¿Disponen de sala de reuniones?» ¿Qué eliges?",
  "Dysponować + instrumental.",
  [
    "Czy dysponują Państwo salą konferencyjną?",
    "Czy dysponują Państwo salę konferencyjną?",
    "Czy dysponujecie Państwo sali konferencyjnej?",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u8a-formal-greeting",
  "transform",
  "Escribe el saludo formal para una empresa de la que no conoces a nadie.",
  "Szanowni Państwo + coma.",
  ["Szanowni Państwo,"],
);
b.ta(
  "pl-es-b1-u8a-formal-request",
  "transform",
  "Hazlo formal, a un hombre, empezando por Czy mógłby Pan: Możesz mi wysłać program?",
  "Wysłać → przesłać; mógłby Pan.",
  [
    "Czy mógłby Pan przesłać mi program?",
    "Czy mógłby Pan wysłać mi program?",
    "Czy mógłby mi Pan przesłać program?",
  ],
);
b.ta(
  "pl-es-b1-u8a-to-noun",
  "transform",
  "Hazlo oficial, empezando por Proszę o: Proszę przesłać cennik.",
  "Przesłać → przesłanie + genitivo.",
  ["Proszę o przesłanie cennika."],
);
b.ta(
  "pl-es-b1-u8a-join-aby",
  "transform",
  "Une las frases con aby: Przesyłam program. Pani może go sprawdzić.",
  "Może → mogła.",
  ["Przesyłam program, aby Pani mogła go sprawdzić."],
);
b.ta(
  "pl-es-b1-u8a-translate-sprawa",
  "transform",
  "Escribe en polaco: Escribo por lo de la reserva.",
  "W sprawie + genitivo.",
  ["Piszę w sprawie rezerwacji."],
);
b.ta(
  "pl-es-b1-u8a-translate-thanks",
  "transform",
  "Escribe en polaco: Gracias de antemano por la respuesta.",
  "Z góry…",
  ["Z góry dziękuję za odpowiedź."],
);
// SONAR
b.mc(
  "pl-es-b1-u8a-sound-prz",
  "sound",
  "¿Cómo suena prz en przesłać?",
  "Rz tras p se vuelve sordo.",
  ["[psh]", "[pr]", "[pzh]"],
);
b.mc(
  "pl-es-b1-u8a-sound-uprzejmie",
  "sound",
  "¿Dónde cae el acento en uprzejmie?",
  "Penúltima sílaba.",
  ["u-PRZEJ-mie", "U-przej-mie", "u-przej-MIE"],
);
b.tf(
  "pl-es-b1-u8a-sound-panstwo",
  "sound",
  "En Państwo, la ń suena como la ñ española.",
  "PAÑ-stfo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u8a-culture-title",
  "culture",
  "Escribes a la directora de un colegio. ¿Qué saludo es el más adecuado en Polonia?",
  "Se usan los títulos en vocativo.",
  ["Szanowna Pani Dyrektor,", "Kochana Dyrektorko,", "Cześć, Pani Dyrektor!"],
);
b.mc(
  "pl-es-b1-u8a-culture-obiadokolacja",
  "culture",
  "¿Qué es la obiadokolacja de las pensiones polacas?",
  "Obiad + kolacja.",
  [
    "Una comida caliente a media tarde que sustituye a la comida y la cena.",
    "Un desayuno muy grande.",
    "Una cena fría a medianoche.",
  ],
);
b.tf(
  "pl-es-b1-u8a-read-room",
  "culture",
  "Texto Zapytanie ofertowe: la empresa pide veinte habitaciones individuales.",
  "Dziesięciu pokoi dwuosobowych.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u8a-write-course",
  "express",
  "Escribe un correo formal a una escuela de cocina de Cracovia: quieres apuntarte con dos personas a un curso de pierogi y tienes preguntas.",
  "Comprueba: Szanowni Państwo, w sprawie…, Czy mogliby Państwo…?, un sustantivo verbal, aby, Z poważaniem.",
  "Szanowni Państwo, zwracam się z prośbą o informację w sprawie kursu lepienia pierogów w czerwcu. Jesteśmy grupą trzech osób i chcielibyśmy wziąć udział w kursie razem. Czy mogliby Państwo podać cenę za osobę i godziny zajęć? Jedna osoba jest wegetarianką. Czy byłoby możliwe przygotowanie pierogów bez mięsa, aby ona też mogła uczestniczyć? Uprzejmie proszę również o informację, do kiedy możliwe jest odwołanie rezerwacji. Z poważaniem, Carmen López",
  ["Szanowni Państwo,", "Czy mogliby Państwo…?", "aby / sustantivo verbal", "Z poważaniem"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u8a-write-rewrite",
  "express",
  "Reescribe de forma formal este correo a una agente inmobiliaria: «Cześć! Możesz mi wysłać zdjęcia mieszkania? Chcę je zobaczyć, zanim je wynajmiecie. Buziaki!».",
  "Comprueba: Szanowna Pani, mogłaby Pani, proszę o przesłanie…, zanim, fórmula final.",
  "Szanowna Pani, piszę w sprawie mieszkania przy ulicy Długiej, które jest na Państwa stronie internetowej. Czy mogłaby Pani przesłać mi więcej zdjęć kuchni i łazienki? Mieszkanie bardzo mnie interesuje i chciałbym je obejrzeć osobiście, zanim ktoś je wynajmie. Czy byłoby możliwe spotkanie w czwartek po południu? Z góry dziękuję za odpowiedź. Z poważaniem, Pablo García",
  ["Szanowna Pani,", "mogłaby Pani", "zanim", "Z poważaniem"],
  45,
  110,
  9,
);
console.log("B1 8A", b.save(), "unit 8 total", renumber(8, PL));
