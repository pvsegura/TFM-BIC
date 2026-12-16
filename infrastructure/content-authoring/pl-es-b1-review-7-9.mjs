// Cumulative review of B1 units 7–9 (Polish for Spanish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/pl-es-b1-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const r = kit(9, "pl-es-b1-unit-9-papers", 9900, PL);
const R = "Repaso 7–9. ";
// Unit 7: reported speech
r.gap(
  "pl-es-b1-r79-present",
  "review",
  `${R}Transmite las palabras de Piotr: „Jestem zmęczony.” „Przyjdziesz?” „Zadzwoń do mnie.”`,
  "Mówi, że…; pyta, czy…; prosi, żebyś + pasado.",
  "Mówi, że ___ zmęczony. Pyta, ___ przyjdziesz. Prosi, żebyś do niego ___.",
  [["jest"], ["czy"], ["zadzwoniła", "zadzwonił"]],
);
r.mc(
  "pl-es-b1-r79-no-shift",
  "review",
  `${R}Ayer Marta dijo: „Mieszkam w Sewilli”. ¿Cómo lo cuentas hoy?`,
  "En polaco el tiempo no cambia.",
  [
    "Powiedziała, że mieszka w Sewilli.",
    "Powiedziała, że mieszkała w Sewilli.",
    "Powiedziała, że mieszkałaby w Sewilli.",
  ],
);
r.gap(
  "pl-es-b1-r79-past-forms",
  "review",
  `${R}Cuenta: „Spóźniłem się na pociąg.” „Zadzwonię.” „Gdzie jesteś?”`,
  "El tiempo del original se queda; cambia la persona.",
  "Powiedział, że ___ się na pociąg, że ___ i zapytał, gdzie ___.",
  [["spóźnił"], ["zadzwoni"], ["jestem"]],
);
r.match(
  "pl-es-b1-r79-time-words",
  "review",
  `${R}Une las palabras de la conversación con su forma al contarla.`,
  "Miras desde otro día.",
  [
    ["jutro", "następnego dnia"],
    ["wczoraj", "poprzedniego dnia"],
    ["dziś", "tamtego dnia"],
    ["tutaj", "tam"],
  ],
);
r.mc(
  "pl-es-b1-r79-pytac",
  "review",
  `${R}«Me preguntó por el trabajo.» ¿Qué eliges?`,
  "Pytać + acusativo + o + acusativo.",
  ["Zapytał mnie o pracę.", "Zapytał mi o pracę.", "Zapytał mnie o pracy."],
);
r.tf(
  "pl-es-b1-r79-kazac",
  "review",
  `${R}Kazał mi zadzwonić significa «me mandó llamar» y no lleva żeby.`,
  "Kazać + dativo + infinitivo.",
  true,
);
// Unit 8: formal e-mails and complaints
r.mc(
  "pl-es-b1-r79-greeting",
  "review",
  `${R}¿Qué inicio es correcto para un correo a una empresa?`,
  "Coma tras el saludo.",
  ["Szanowni Państwo,", "Kochani Państwo:", "Cześć, Państwo!"],
);
r.gap(
  "pl-es-b1-r79-pani",
  "review",
  `${R}Completa con la forma de usted (a una mujer): móc, przesłać.`,
  "Mogłaby Pani + infinitivo.",
  "Czy ___ Pani ___ mi fakturę?",
  [["mogłaby"], ["przesłać"]],
);
r.mc(
  "pl-es-b1-r79-noun",
  "review",
  `${R}«Le ruego que me confirme la reserva» en estilo oficial. ¿Qué eliges?`,
  "Proszę o + sustantivo verbal + genitivo.",
  [
    "Uprzejmie proszę o potwierdzenie rezerwacji.",
    "Uprzejmie proszę o potwierdzić rezerwację.",
    "Uprzejmie proszę potwierdzenie rezerwacja.",
  ],
);
r.gap(
  "pl-es-b1-r79-zadam",
  "review",
  `${R}Completa en genitivo: zwrot pieniędzy, wymiana towaru.`,
  "Żądać + genitivo.",
  "Żądam ___ pieniędzy albo ___ towaru.",
  [["zwrotu"], ["wymiany"]],
);
r.mc(
  "pl-es-b1-r79-dopoki",
  "review",
  `${R}«No pagaré hasta que me devuelvan el dinero.» ¿Qué eliges?`,
  "Dopóki nie + futuro; tras la negación, genitivo.",
  [
    "Nie zapłacę, dopóki nie zwrócą mi pieniędzy.",
    "Nie zapłacę, dopóki zwrócą mi pieniądze.",
    "Nie zapłacę, dopóki nie zwróciliby mi pieniędzy.",
  ],
);
r.ta(
  "pl-es-b1-r79-zanim",
  "review",
  `${R}Escribe en polaco, con zanim: Antes de que confirmemos la reserva, necesitamos el precio.`,
  "Zanim + futuro perfectivo.",
  ["Zanim potwierdzimy rezerwację, potrzebujemy ceny."],
);
// Unit 9: który, impersonal się
r.gap(
  "pl-es-b1-r79-ktory",
  "review",
  `${R}Completa con la forma de który: mieszkanie (sujeto), pokój (w + locativo), koleżanka (z + instrumental).`,
  "Género del sustantivo + caso de la función.",
  "Mieszkanie, ___ ma balkon. Pokój, w ___ pracuję. Koleżanka, z ___ mieszkam.",
  [["które"], ["którym"], ["którą"]],
);
r.mc(
  "pl-es-b1-r79-ktorego",
  "review",
  `${R}«El piso que busco.» ¿Qué eliges?`,
  "Szukać + genitivo → którego.",
  ["Mieszkanie, którego szukam.", "Mieszkanie, które szukam.", "Mieszkanie, który szukam."],
);
r.mc(
  "pl-es-b1-r79-szukam",
  "review",
  `${R}«Busco una compañera de piso.» ¿Qué eliges?`,
  "Szukać + genitivo.",
  ["Szukam współlokatorki.", "Szukam współlokatorkę.", "Szukam współlokatorka."],
);
r.gap(
  "pl-es-b1-r79-sie",
  "review",
  `${R}Completa con la forma impersonal: płacić, wypełniać.`,
  "Się + verbo en singular, objeto en acusativo.",
  "Gdzie się ___ opłatę? Tu ___ się dwa formularze.",
  [["płaci"], ["wypełnia"]],
);
r.ta(
  "pl-es-b1-r79-potrzeba",
  "review",
  `${R}Escribe en polaco con potrzeba: Se necesitan dos fotos.`,
  "Potrzeba + genitivo.",
  ["Potrzeba dwóch zdjęć."],
);
r.mc(
  "pl-es-b1-r79-mowia",
  "review",
  `${R}«Dicen que este barrio es muy tranquilo.» ¿Qué eliges?`,
  "3.ª persona del plural sin oni.",
  [
    "Mówią, że ta dzielnica jest bardzo spokojna.",
    "Oni mówią, że ta dzielnica jest bardzo spokojna.",
    "Mówi się, że ta dzielnica są bardzo spokojne.",
  ],
);
// Mixed
r.match(
  "pl-es-b1-r79-vocab",
  "review",
  `${R}Une cada palabra con su traducción.`,
  "Vocabulario de las unidades 7–9.",
  [
    ["reklama", "publicidad"],
    ["reklamacja", "reclamación"],
    ["kaucja", "fianza"],
    ["wniosek", "solicitud"],
  ],
);
r.mc(
  "pl-es-b1-r79-sound",
  "review",
  `${R}¿Cómo suena urząd, más o menos?`,
  "Ą delante de d: on; d final: t.",
  ["[U-zhont]", "[U-rzond]", "[u-ZHAD]"],
);
r.tf(
  "pl-es-b1-r79-14-days",
  "review",
  `${R}En Polonia, si el vendedor no responde a una reclamación en 14 días, se considera aceptada.`,
  "Silencio = aceptación.",
  true,
);
r.order(
  "pl-es-b1-r79-order",
  "review",
  `${R}Ordena: Me prometió que llamaría al día siguiente.`,
  "Obiecał + że + futuro.",
  ["Obiecał,", "że zadzwoni", "następnego", "dnia."],
);
r.write(
  "pl-es-b1-r79-write-complaint",
  "review",
  `${R}Has dejado un piso alquilado y el dueño no te devuelve la fianza. Escríbele un correo formal y cuenta lo que te prometió al firmar el contrato.`,
  "Comprueba: fórmulas formales, obiecał, że… sin cambiar el tiempo, żądam + genitivo, dopóki nie / jak tylko.",
  "Szanowny Panie, piszę w sprawie kaucji za mieszkanie przy ulicy Długiej, z którego wyprowadziłam się trzydziestego czerwca. Przy podpisaniu umowy obiecał Pan, że zwróci mi kaucję w ciągu dwóch tygodni, jeśli mieszkanie będzie w dobrym stanie. Oddałam klucze, a mieszkanie było czyste. W załączniku przesyłam zdjęcia wszystkich pokoi. Minął miesiąc, a pieniędzy nadal nie ma. Żądam zwrotu kaucji w wysokości 3000 złotych. Jak tylko otrzymam przelew, potwierdzę to mailem. Z poważaniem, Carmen Ruiz",
  ["Szanowny Panie,", "obiecał Pan, że…", "żądam + genitivo", "jak tylko"],
  60,
  130,
  10,
);
r.write(
  "pl-es-b1-r79-write-ad",
  "review",
  `${R}Escribe un anuncio: buscas habitación en Polonia. Explica también qué se suele necesitar para alquilar.`,
  "Comprueba: szukam pokoju w mieszkaniu, które…, z którymi / w którym, się impersonal, potrzebne są.",
  "Szukam pokoju w mieszkaniu, które jest blisko centrum i kosztuje najwyżej 1500 złotych. Chciałabym mieszkać z osobami, z którymi mogłabym rozmawiać po polsku, bo się uczę. Pracuję w firmie informatycznej i jestem spokojna. Wiem, że zwykle płaci się kaucję i podpisuje się umowę najmu, i mam wszystko przygotowane. Potrzebne są też dokumenty, które pokazują, że pracuję. Jeśli znasz kogoś, kto wynajmuje pokój, napisz do mnie.",
  ["pokoju, w mieszkaniu, które…", "z którymi", "się impersonal", "potrzebne są"],
  50,
  120,
  10,
);
console.log("B1 review 7-9 saved", r.save(), "unit 9 total", renumber(9, PL));
