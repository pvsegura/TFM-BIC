// Cumulative review of C1 units 1–3 (Spanish for Polish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/c1-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const r = kit(3, "es-c1-unit-3-feedback", 1000, C1);
const R = "Powtórka 1–3. ";
// Unit 1A: narrative tenses, historical present
r.mc(
  "es-c1-r13-narrative",
  "review",
  `${R}Które zdanie poprawnie łączy tło i wydarzenie?`,
  "Imperfecto + indefinido.",
  [
    "Estaba en el balcón cuando se cerró la puerta.",
    "Estuve en el balcón cuando se cerraba la puerta.",
    "Estaba en el balcón cuando se cerraba la puerta de golpe una vez.",
  ],
);
r.gap(
  "es-c1-r13-gap-pluperfect",
  "review",
  `${R}Uzupełnij: salir (yo) w pluscuamperfecto, darse cuenta (yo) w indefinido.`,
  "Co stało się wcześniej?",
  "Cuando ___ de que no tenía llaves, ya ___ de casa.",
  [["me di cuenta"], ["había salido"]],
);
r.tf(
  "es-c1-r13-historic",
  "review",
  `${R}W opowiadaniu można przejść na presente histórico w punkcie kulminacyjnym: y de repente suena el timbre.`,
  "Presente histórico.",
  true,
);
// Unit 1B: periphrases
r.match(
  "es-c1-r13-match-periphrases",
  "review",
  `${R}Połącz peryfrazę ze znaczeniem.`,
  "Peryfrazy.",
  [
    ["acabar de + bezokolicznik", "dopiero co"],
    ["acabar + gerundio", "skończyło się na tym, że"],
    ["volver a + bezokolicznik", "znowu"],
    ["llevar + czas + gerundio", "od jakiegoś czasu"],
  ],
);
r.mc("es-c1-r13-echarse", "review", `${R}Które zdanie jest poprawne?`, "Echarse a.", [
  "Cuando lo vio, se echó a llorar.",
  "Cuando lo vio, se echó a estudiar.",
  "Cuando lo vio, se echó de llorar.",
]);
r.ta(
  "es-c1-r13-a-punto",
  "review",
  `${R}Powiedz po hiszpańsku: Już miałam wychodzić, kiedy zadzwonił telefon.`,
  "Estar a punto de… cuando…",
  [
    "Estaba a punto de salir cuando sonó el teléfono.",
    "Estaba a punto de irme cuando sonó el teléfono.",
  ],
);
// Unit 2A: softening
r.mc(
  "es-c1-r13-alomejor",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "A lo mejor + indicativo.",
  [
    "A lo mejor es un pelín largo.",
    "A lo mejor sea un pelín largo.",
    "A lo mejor fuera un pelín largo.",
  ],
);
r.mc(
  "es-c1-r13-soft",
  "review",
  `${R}Które zdanie najłagodniej krytykuje czyjś tekst?`,
  "Łagodzenie.",
  [
    "Me encanta. Yo diría, eso sí, que el final es algo largo.",
    "El final es demasiado largo.",
    "El final está mal.",
  ],
);
r.tf(
  "es-c1-r13-veremos",
  "review",
  `${R}Ya veremos jako odpowiedź na zaproszenie zwykle znaczy „na pewno tak”.`,
  "Ukryte „nie”.",
  false,
);
// Unit 2B: reproach in the past
r.mc(
  "es-c1-r13-haberlo",
  "review",
  `${R}„Trzeba było mi powiedzieć!” Co wybierasz?`,
  "¡Haber + participio!",
  ["¡Haberlo dicho!", "¡Tenías que decirlo!", "¡Lo has dicho!"],
);
r.gap(
  "es-c1-r13-gap-reproach",
  "review",
  `${R}Uzupełnij: tener que (yo) i poder (tú) + haber + participio.`,
  "Niespełniona przeszłość.",
  "Yo ___ llamado antes, y tú ___ preguntado.",
  [["tendría que haber"], ["podrías haber"]],
);
r.mc("es-c1-r13-debi-de", "review", `${R}Które zdanie jest przypuszczeniem?`, "Debí de.", [
  "Debí de dejarme las gafas en el tren.",
  "Debí avisarte antes.",
  "Debería haberte avisado.",
]);
r.ta(
  "es-c1-r13-por-que",
  "review",
  `${R}Powiedz po hiszpańsku: Nie musiałeś niczego przynosić.`,
  "No tener por qué.",
  [
    "No tenías por qué traer nada.",
    "No hacía falta traer nada.",
    "No hacía falta que trajeras nada.",
  ],
);
// Unit 3A: advanced concessives
r.mc(
  "es-c1-r13-asi",
  "review",
  `${R}„Choćby mi płacili podwójnie, nie zgodzę się.” Co wybierasz?`,
  "Así + subjuntivo.",
  [
    "Así me paguen el doble, no acepto.",
    "Así me pagan el doble, no acepto.",
    "Aunque me pagan el doble, no acepto.",
  ],
);
r.mc("es-c1-r13-si-bien", "review", `${R}Które zdanie jest poprawne?`, "Si bien + indicativo.", [
  "Si bien el plan es bueno, es caro.",
  "Si bien el plan sea bueno, es caro.",
  "Si bien el plan fuera bueno, es caro.",
]);
r.ta(
  "es-c1-r13-aunque-sea",
  "review",
  `${R}Powiedz po hiszpańsku: Zostań przynajmniej na kawę.`,
  "Aunque sea.",
  [
    "Quédate aunque sea a un café.",
    "Quédate, aunque sea, a tomar un café.",
    "Quédate aunque sea para un café.",
  ],
);
// Unit 3B: contrast connectors
r.mc("es-c1-r13-sino", "review", `${R}Które zdanie jest poprawne?`, "Sino.", [
  "No es caro, sino carísimo.",
  "No es caro, pero carísimo.",
  "No es caro, sino que carísimo.",
]);
r.gap(
  "es-c1-r13-gap-contrast",
  "review",
  `${R}Uzupełnij: sino que, en cambio.`,
  "Poprawka i zestawienie.",
  "No es que no quiera, ___ no puedo. Yo trabajo de día; mi pareja, ___, trabaja de noche.",
  [["sino que"], ["en cambio"]],
);
r.order(
  "es-c1-r13-order-nosolo",
  "review",
  `${R}Ułóż: Nie tylko jest tani, ale też smaczny.`,
  "No solo… sino también.",
  ["No solo", "es barato,", "sino también", "rico."],
);
// Mixed
r.match(
  "es-c1-r13-match-mixed",
  "review",
  `${R}Połącz wyrażenie z jednostką, w której je poznałeś.`,
  "Przegląd.",
  [
    ["total, que…", "anegdota"],
    ["un pelín", "łagodzenie opinii"],
    ["¡haberlo dicho!", "wyrzuty"],
    ["mal que me pese", "zastrzeżenia na zebraniu"],
  ],
);
r.ta(
  "es-c1-r13-mixed-fix",
  "review",
  `${R}Popraw dwa błędy: Acabamos de cenar juntos (= skończyło się na wspólnej kolacji) y no quiero más dinero, pero más tiempo.`,
  "Acabar + gerundio; sino.",
  [
    "Acabamos cenando juntos y no quiero más dinero, sino más tiempo.",
    "Acabamos cenando juntos, y no quiero más dinero, sino más tiempo.",
  ],
);
r.write(
  "es-c1-r13-write",
  "review",
  `${R}Opowiedz anegdotę z pracy: co się stało, kto popełnił błąd i jak to rozwiązaliście. Użyj co najmniej sześciu konstrukcji z jednostek 1–3.`,
  "Sprawdź: czasy narracji i presente histórico, peryfrazy (estaba a punto de, acabamos + gerundio), łagodzenie (yo diría, igual), wyrzuty (tendría que haber, ¡haberlo dicho!), zastrzeżenia (si bien, aunque sea), kontrast (sino, en cambio).",
  "El año pasado llevábamos dos semanas preparando una presentación para un cliente muy importante. El día antes, estaba a punto de irme a casa cuando me doy cuenta de que el archivo final no está en el servidor. Mi compañero acababa de borrarlo sin querer. Yo diría que nunca he pasado tanto miedo. Él se echó a llorar y repetía: «Tendría que haberlo comprobado». Si bien la culpa no era solo suya, porque nadie había hecho una copia, el problema no era quién, sino cómo arreglarlo. Total, que acabamos trabajando hasta las tres de la mañana y, aunque sea con ojeras, presentamos a tiempo.",
  ["sześć konstrukcji", "anegdota z puentą", "poprawne czasy"],
  70,
  150,
  10,
);
console.log("C1 review 1-3 saved", r.save(), "unit 3 total", renumber(3, C1));
