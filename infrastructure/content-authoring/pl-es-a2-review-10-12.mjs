// Cumulative review of A2 units 10–12 (Polish for Spanish speakers), printed at the end of unit 12 in
// the workbook (phase "review") and available in the app with the unit 12A exercises.
//   node infrastructure/content-authoring/pl-es-a2-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const r = kit(12, "pl-es-a2-unit-12-stay", 9900, PL);
const R = "Repaso 10–12. ";
// Unit 10: imperative, aspect with nie, numbers and quantities
r.mc(
  "pl-es-a2-r1012-imperative-take",
  "review",
  `${R}«Coge dos huevos» (a un amigo). ¿Qué eliges?`,
  "Wziąć tiene imperativo irregular: weź.",
  ["Weź dwa jajka.", "Wziąć dwa jajka.", "Wzięj dwa jajka."],
);
r.gap(
  "pl-es-a2-r1012-imperative-wy",
  "review",
  `${R}Completa el imperativo para vosotros (wy): pokroić, dodać, mieszać.`,
  "Forma de ty + -cie: pokrój → pokrójcie.",
  "___ cebulę, ___ sól i ___ przez pięć minut.",
  [["Pokrójcie"], ["dodajcie"], ["mieszajcie"]],
);
r.mc(
  "pl-es-a2-r1012-nie-aspect",
  "review",
  `${R}«¡No eches sal!» ¿Qué eliges?`,
  "Con nie el imperativo suele ser imperfectivo y el objeto va en genitivo.",
  ["Nie dodawaj soli!", "Nie dodaj sól!", "Nie dodaj soli!"],
);
r.mc(
  "pl-es-a2-r1012-recipe-inf",
  "review",
  `${R}En un libro de recetas, «Pelar las patatas» se escribe…`,
  "Las recetas polacas usan a menudo el infinitivo.",
  ["Obrać ziemniaki.", "Obrałem ziemniaki.", "Obierasz ziemniaki."],
);
r.gap(
  "pl-es-a2-r1012-numbers",
  "review",
  `${R}Completa: bułka (2), jajko (5), cytryna (3).`,
  "2–4 + nominativo plural (dwie con femeninos); 5+ + genitivo plural.",
  "Kup dwie ___, pięć ___ i trzy ___.",
  [["bułki"], ["jajek"], ["cytryny"]],
);
r.mc(
  "pl-es-a2-r1012-zostalo",
  "review",
  `${R}«Quedan cinco tomates.» ¿Qué eliges?`,
  "Con 5+ el verbo va en singular neutro: zostało.",
  ["Zostało pięć pomidorów.", "Zostały pięć pomidorów.", "Zostało pięć pomidory."],
);
r.mc(
  "pl-es-a2-r1012-troche",
  "review",
  `${R}«Compra un poco de queso.» ¿Qué eliges?`,
  "Trochę + genitivo.",
  ["Kup trochę sera.", "Kup trochę ser.", "Kup trochę serem."],
);
r.mc(
  "pl-es-a2-r1012-dwa-dwie",
  "review",
  `${R}«Dos botellas de agua.» ¿Qué eliges?`,
  "Butelka es femenino, así que va con dwie.",
  ["Dwie butelki wody.", "Dwa butelki wody.", "Dwie butelek wody."],
);
// Unit 11: complaints, za / za dużo, conditional, borrowing
r.mc(
  "pl-es-a2-r1012-za",
  "review",
  `${R}«La sopa está demasiado salada.» ¿Qué eliges?`,
  "Za + adjetivo = demasiado.",
  ["Zupa jest za słona.", "Zupa jest bardzo słona za.", "Zupa jest dużo słona."],
);
r.gap(
  "pl-es-a2-r1012-za-duzo",
  "review",
  `${R}Completa con za dużo o za mało + el sustantivo en genitivo.`,
  "Za dużo / za mało + genitivo: soli, cukru.",
  "W zupie jest ___ soli, a w kawie ___ cukru. (demasiada sal, muy poco azúcar)",
  [["za dużo"], ["za mało"]],
);
r.mc(
  "pl-es-a2-r1012-bardzo-za",
  "review",
  `${R}Quieres decir que el café está muy caliente y te gusta así. ¿Qué eliges?`,
  "Bardzo describe; za indica un problema.",
  ["Kawa jest bardzo gorąca.", "Kawa jest za gorąca.", "Kawa jest za bardzo gorąca."],
);
r.gap(
  "pl-es-a2-r1012-conditional",
  "review",
  `${R}Completa el condicional: móc (ty, mujer), pomóc (pan), być (pani).`,
  "Pasado + by + terminación: mogła + byś.",
  "___ mi pomóc? Czy ___ mi pan pomóc? Czy ___ pani tak miła i podlała kwiaty?",
  [["Mogłabyś"], ["mógłby"], ["byłaby"]],
);
r.mc(
  "pl-es-a2-r1012-conditional-man",
  "review",
  `${R}Un hombre dice: «Me gustaría ir a Gdańsk.» ¿Qué eliges?`,
  "Chciał + bym (hablante masculino).",
  [
    "Chciałbym pojechać do Gdańska.",
    "Chciałabym pojechać do Gdańska.",
    "Chciałbyś pojechać do Gdańska.",
  ],
);
r.mc(
  "pl-es-a2-r1012-pozyczyc",
  "review",
  `${R}«Le he pedido prestado el coche a Tomek.» ¿Qué eliges?`,
  "Pedir prestado: pożyczyć od + genitivo.",
  [
    "Pożyczyłem samochód od Tomka.",
    "Pożyczyłem Tomkowi samochód.",
    "Pożyczyłem samochód Tomka do.",
  ],
);
r.mc(
  "pl-es-a2-r1012-czy-moge",
  "review",
  `${R}«¿Puedo pasar?» ¿Qué eliges?`,
  "Permiso: czy mogę + infinitivo.",
  ["Czy mogę wejść?", "Czy możesz wejść?", "Czy mógłby wejść?"],
);
r.ta(
  "pl-es-a2-r1012-translate-lend",
  "review",
  `${R}Escribe en polaco: ¿Me prestas la bici? (a un amigo)`,
  "Prestar = pożyczyć komuś; en futuro perfectivo: pożyczysz mi…?",
  [
    "Pożyczysz mi rower?",
    "Czy pożyczysz mi rower?",
    "Pożyczyłbyś mi rower?",
    "Czy pożyczyłbyś mi rower?",
  ],
);
// Unit 12: aspect in the past, advice, cases
r.gap(
  "pl-es-a2-r1012-aspect",
  "review",
  `${R}Completa en pasado (habla una mujer): być, pojechać, jeździć.`,
  "Experiencia → być; un viaje → perfectivo; costumbre → imperfectivo.",
  "___ kiedyś w Toruniu? — Tak, ___ tam w 2024 roku. Jako dziecko często ___ do babci.",
  [["Byłaś"], ["pojechałam"], ["jeździłam"]],
);
r.mc(
  "pl-es-a2-r1012-na-twoim",
  "review",
  `${R}«Yo que tú cogería un paraguas» (habla un hombre). ¿Qué eliges?`,
  "Na twoim miejscu + condicional masculino: wziąłbym.",
  [
    "Na twoim miejscu wziąłbym parasol.",
    "Jeśli byłbym tobą, wezmę parasol.",
    "Na twoim miejscu wezmę parasol.",
  ],
);
r.mc(
  "pl-es-a2-r1012-cases",
  "review",
  `${R}«Mañana vamos a la playa y estaremos todo el día en la playa.» ¿Qué eliges?`,
  "¿Adónde? nad + acusativo; ¿dónde? nad + instrumental.",
  [
    "Jutro jedziemy nad morze i będziemy cały dzień nad morzem.",
    "Jutro jedziemy nad morzem i będziemy cały dzień nad morze.",
    "Jutro jedziemy do morza i będziemy cały dzień w morzu.",
  ],
);
r.order(
  "pl-es-a2-r1012-order-email",
  "review",
  `${R}Ordena la pregunta del correo: ¿Sería posible llegar antes?`,
  "Czy + byłoby możliwe + infinitivo?",
  ["Czy", "byłoby", "możliwe", "przyjechać wcześniej?"],
);
r.ta(
  "pl-es-a2-r1012-translate-should",
  "review",
  `${R}Escribe en polaco: Deberías reservar el hotel. (a una mujer)`,
  "Powinnaś + infinitivo.",
  ["Powinnaś zarezerwować hotel.", "Powinnaś zarezerwować ten hotel."],
);
r.tf(
  "pl-es-a2-r1012-tf-habit",
  "review",
  `${R}Para una costumbre del pasado (co roku, często) se usa el aspecto imperfectivo: jeździliśmy.`,
  "El imperfectivo describe acciones repetidas, como el imperfecto español.",
  true,
);
r.tf(
  "pl-es-a2-r1012-tf-recipe",
  "review",
  `${R}En una receta polaca, «Dodać sól» significa «Añadir sal».`,
  "Las recetas usan a menudo el infinitivo.",
  true,
);
r.write(
  "pl-es-a2-r1012-write-visit",
  "review",
  `${R}Un amigo viene a verte el fin de semana. Escríbele un mensaje: el plan (futuro), un consejo (condicional), una petición (mógłbyś…?) y una receta corta de algo que cocinaréis juntos (imperativo).`,
  "Comprueba: przyjedziesz…, pojedziemy…; na twoim miejscu…; mógłbyś…?; obierz…, pokrój…",
  "Cześć, Tomek! Przyjedziesz w piątek o ósmej i zjemy kolację w domu. W sobotę pojedziemy nad morze: na twoim miejscu wziąłbym kurtkę, bo wieje. Mógłbyś kupić chleb po drodze? Zrobimy placki: obierz ziemniaki, zetrzyj je, dodaj jajko i trochę mąki, a potem usmaż. Do zobaczenia w piątek!",
  ["plan en futuro", "consejo y petición en condicional", "receta en imperativo"],
  40,
  120,
  9,
);
console.log("review 10-12 saved", r.save(), "unit 12 total", renumber(12, PL));
