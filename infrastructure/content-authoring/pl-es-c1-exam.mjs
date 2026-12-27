// Polish for Spanish speakers — C1 final exam (own model, not an official exam), unit 12B.
//   node infrastructure/content-authoring/pl-es-c1-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const x = kit(12, "pl-es-c1-unit-12-exam", 14000, PL);
const P1 = "Examen C1 · Parte 1 (lectura). ";
const P2 = "Examen C1 · Parte 2 (comprensión auditiva). ";
const P3 = "Examen C1 · Parte 3 (gramática). ";
const P4 = "Examen C1 · Parte 4 (expresión escrita). ";
const mc = (id, part, prompt, hint, options) =>
  x.mc(`pl-es-exam-c1-${id}`, "review", part + prompt, hint, options);
const tf = (id, part, prompt, hint, value) =>
  x.tf(`pl-es-exam-c1-${id}`, "review", part + prompt, hint, value);
const gap = (id, prompt, hint, text, answers) =>
  x.gap(`pl-es-exam-c1-${id}`, "review", P3 + prompt, hint, text, answers);

// PARTE 1 — LECTURA (12)
mc("r1-doctor", P1, "Texto 1: ¿por qué le preguntaron si era médico?", "Piszę tak brzydko…", [
  "Porque su letra no se entendía.",
  "Porque sabía mucho de medicinas.",
  "Porque llevaba bata blanca.",
]);
mc("r1-slow", P1, "Texto 1: ¿qué ventaja tiene la lentitud de la mano?", "Zmusza do…", [
  "Obliga a elegir lo importante.",
  "Permite anotar cada palabra.",
  "Relaja antes de dormir.",
]);
tf("r1-goose", P1, "Texto 1: el autor propone abandonar el teclado.", "Nie namawiam.", false);
mc("r1-thesis", P1, "Texto 1: ¿qué pide al final?", "Coś skromniejszego.", [
  "Que los niños sigan aprendiendo a escribir a mano.",
  "Que los periódicos acepten servilletas.",
  "Que se prohíban los móviles en la escuela.",
]);
mc("r2-start", P1, "Texto 2: ¿para cuánto tiempo llegó Julian?", "W zastępstwie.", [
  "Para tres semanas.",
  "Para dos años.",
  "Para veintisiete años.",
]);
mc("r2-violin", P1, "Texto 2: ¿qué hizo la dueña del violín?", "Następnego dnia.", [
  "Volvió y tocó para él.",
  "Le dio una recompensa en dinero.",
  "Le regaló el violín.",
]);
tf("r2-dress", P1, "Texto 2: alguien ha recogido ya el vestido de novia.", "Nadal wisi.", false);
mc("r2-train", P1, "Texto 2: ¿qué quiere decir su última respuesta?", "Celowo.", [
  "Que se queda más tiempo en el trabajo porque quiere.",
  "Que es muy despistado.",
  "Que busca otro empleo.",
]);
mc("r3-minor", P1, "Texto 3: ¿qué necesita alguien de diecisiete años?", "Niepełnoletni.", [
  "El permiso escrito de su padre, su madre o su tutor.",
  "El carné de conducir.",
  "Nada, basta con tener dieciséis años.",
]);
mc("r3-surcharge", P1, "Texto 3: ¿cuándo no se paga el recargo?", "Awaria.", [
  "Si hubo una avería y se avisó enseguida.",
  "Si el retraso es de menos de una hora.",
  "Si llueve.",
]);
mc(
  "r3-theft",
  P1,
  "Texto 3: ¿qué pasa si no se denuncia un robo en un día?",
  "W przeciwnym razie…",
  [
    "El usuario responde del valor de la bicicleta.",
    "Se pagan cinco złotych.",
    "Se pierde la tarjeta durante un mes.",
  ],
);
tf("r3-lend", P1, "Texto 3: se puede prestar la tarjeta a un amigo.", "Osoby trzecie.", false);
// PARTE 2 — COMPRENSIÓN AUDITIVA (8)
mc("l1-irony", P2, "Grabación 1: ¿qué piensa Daniel en realidad del piso?", "Też mi…", [
  "Está decepcionado.",
  "Está encantado.",
  "Le da igual.",
]);
mc("l1-reproach", P2, "Grabación 1: ¿qué le reprocha Marta?", "Trzeba było…", [
  "No haber visto el piso antes de firmar.",
  "Haber pagado demasiado.",
  "No haberla invitado.",
]);
mc("l1-neighbour", P2, "Grabación 1: ¿qué problema hay con el vecino?", "Un instrumento.", [
  "Toca la batería.",
  "Tiene un perro ruidoso.",
  "No paga el alquiler.",
]);
mc("l2-where", P2, "Grabación 2: ¿dónde estaba el cuadro?", "Stołówka.", [
  "En el comedor de un colegio.",
  "En el sótano del museo.",
  "En casa del conserje.",
]);
tf("l2-certain", P2, "Grabación 2: ya se ha confirmado que es el original.", "Jesienią.", false);
mc("l3-idea", P2, "Grabación 3: ¿qué distingue la directora?", "Co innego…", [
  "Estar en la oficina y trabajar de verdad.",
  "El viernes y el sábado.",
  "Los clientes buenos y los malos.",
]);
mc("l3-concede", P2, "Grabación 3: ¿qué admite?", "Owszem…", [
  "Que no todos los sectores pueden hacerlo.",
  "Que la empresa ha perdido clientes.",
  "Que los empleados se aburren.",
]);
mc("l3-friday", P2, "Grabación 3: ¿qué hace ella los viernes?", "Obawiam się.", [
  "Contesta correos.",
  "Descansa en la montaña.",
  "Trabaja en un hospital.",
]);
// PARTE 3 — GRAMÁTICA Y LÉXICO (16)
mc(
  "g-frequent",
  P3,
  "Dziadek ___ mi, że kiedyś był marynarzem. (muchas veces)",
  "Verbo frecuentativo.",
  ["mawiał", "powiedział", "powie"],
);
mc("g-reproach", P3, "«¡Haber llamado!» ¿Qué eliges?", "Reproche en pasado.", [
  "Trzeba było zadzwonić!",
  "Trzeba zadzwonić!",
  "Trzeba by zadzwoniłeś!",
]);
mc("g-number", P3, "Pięć osób ___ na autobus.", "Concordancia con numerales.", [
  "czekało",
  "czekały",
  "czekali",
]);
mc("g-noun", P3, "¿Cómo se dice en estilo nominal zamknąć sklep?", "Sustantivo + genitivo.", [
  "zamknięcie sklepu",
  "zamknięcie sklep",
  "zamykany sklep",
]);
mc(
  "g-condition",
  P3,
  "«Compra hoy y pagarás más tarde.» ¿Qué eliges?",
  "Condición sin conjunción condicional.",
  [
    "Kup dziś, a zapłacisz później.",
    "Kupiłeś dziś, a zapłacisz później.",
    "Kupować dziś, żeby zapłacisz później.",
  ],
);
mc("g-verb-case", P3, "Obraziła się ___.", "Preposición y caso.", [
  "na brata",
  "na bracie",
  "z bratem",
]);
mc("g-noun-case", P3, "Miłość ___ psów łączy całą rodzinę.", "Régimen del nombre.", [
  "do",
  "od",
  "na",
]);
mc("g-no-to", P3, "W nocy ___ dwa rowery.", "Pasado impersonal.", [
  "skradziono",
  "skradzione",
  "skradł",
]);
mc("g-irony", P3, "Zapomniał o własnych urodzinach. ___!", "Ironía.", [
  "Też mi geniusz",
  "Oby geniusz",
  "Mimo geniusz",
]);
mc("g-cause", P3, "___ awarii pociąg stanął w polu.", "Causa negativa, genitivo.", [
  "Wskutek",
  "Dzięki",
  "Przez",
]);
mc(
  "g-participle",
  P3,
  "___ list, rozpłakała się. (primero una cosa, luego la otra)",
  "Anterioridad.",
  ["Przeczytawszy", "Czytany", "Przeczytano"],
);
mc("g-subject", P3, "¿Qué frase es correcta?", "¿Quién hace cada acción?", [
  "Wracając do domu, zgubiłam klucze.",
  "Wracając do domu, zgubiły się klucze.",
  "Wracając do domu, zaczął padać deszcz.",
]);
gap(
  "g-gap-fixed",
  "Completa en el caso correcto: wiek (biorąc pod uwagę), mina (sądząc po).",
  "Acusativo y locativo.",
  "Biorąc pod uwagę jej ___, to rekord. Sądząc po ___ trenera, jest zadowolony.",
  [["wiek"], ["minie"]],
);
gap(
  "g-gap-argument",
  "Completa: bowiem, sposób, ile.",
  "Razón, imposibilidad, matiz.",
  "Kończymy, jest ___ późno. Nie ___ tego zapomnieć. To nie tyle problem, ___ okazja.",
  [["bowiem"], ["sposób"], ["ile"]],
);
gap(
  "g-gap-co",
  "Completa con el pronombre que recoge toda la frase, en su caso.",
  "Mira el verbo que sigue.",
  "Wygrał konkurs, ___ nas ucieszyło. Wyjechał bez pożegnania, ___ nie rozumiem.",
  [["co"], ["czego"]],
);
mc("g-register", P3, "¿Qué frase encaja en una reclamación?", "Tono y léxico.", [
  "Wnoszę o zwrot niesłusznie pobranej opłaty.",
  "Oddajcie mi wreszcie tę kasę.",
  "No i skasowali mnie na trzydzieści pięć złotych.",
]);
// PARTE 4 — ESCRITURA (2)
x.write(
  "pl-es-exam-c1-w1-claim",
  "review",
  `${P4}Tarea 1: te han cobrado 35 złotych de recargo por una bicicleta municipal, aunque se averió y llamaste enseguida. Escribe una reclamación formal (100–160 palabras).`,
  "Lista de control (6 puntos): encabezado y objeto, hechos con fecha y hora, referencia al reglamento, prueba, petición concreta con plazo, cierre formal.",
  "Szanowni Państwo, zwracam się z reklamacją dotyczącą opłaty w wysokości 35 złotych, naliczonej na moim koncie 12 maja. Tego dnia o godzinie 18.10 wypożyczyłem rower na stacji przy moście. Po dwudziestu minutach pękł łańcuch, co natychmiast zgłosiłem telefonicznie. Pracownik infolinii polecił mi odprowadzić rower na najbliższą stację, oddaloną o trzy kilometry, toteż oddałem go po terminie. Zgodnie z regulaminem opłaty nie pobiera się, jeżeli opóźnienie nastąpiło wskutek awarii zgłoszonej niezwłocznie po jej wystąpieniu. W załączeniu przesyłam wykaz połączeń oraz zdjęcie łańcucha. Biorąc pod uwagę powyższe, wnoszę o zwrot całej kwoty w terminie czternastu dni. W razie braku odpowiedzi zwrócę się o pomoc do rzecznika konsumentów. Z poważaniem, Javier Molina",
  ["objeto", "hechos", "reglamento", "prueba", "petición y plazo", "cierre"],
  90,
  180,
  12,
);
x.write(
  "pl-es-exam-c1-w2-essay",
  "review",
  `${P4}Tarea 2: escribe un ensayo en respuesta al texto 1: ¿debe la escuela seguir enseñando a escribir a mano? (150–220 palabras).`,
  "Lista de control (6 puntos): escena y tesis, argumento con ejemplo, concesión y réplica, cohesión (ten, taki, co), al menos cuatro estructuras de C1, conclusión que no repita.",
  "Mam przepis babci zapisany na odwrocie rachunku. Atrament wyblakł, a słowo „cynamon” pochyla się, jakby się spieszyło. Gdyby przyszedł mailem, dawno bym go zgubił. Nie bronię jednak ręcznego pisania ze wzruszenia, lecz dlatego, że uczy myśleć powoli. // Pisząc ołówkiem, dziecko nie może niczego skasować bez śladu, co zmusza je do przygotowania zdania. Mój siostrzeniec pisze na klawiaturze szybciej niż ja, ale życzenia urodzinowe układał ręcznie przez dziesięć minut. W tym czasie zdecydował, co naprawdę chce powiedzieć. Taka powolność to nie tyle wada, ile największa zaleta. // Owszem, godzin lekcyjnych jest mało, a umów nikt już nie pisze piórem. Klawiatura jest zatem niezbędna. Nie znaczy to jednak, że wystarcza. Kalkulatora też używamy, a mimo to nadal uczymy dodawania. Oba narzędzia nie walczą ze sobą, wręcz przeciwnie: uzupełniają się. // Może za pięćdziesiąt lat nikt nie będzie potrzebował ołówka. Chciałbym jednak, żeby ktoś, otworzywszy szufladę, znalazł krzywo zapisaną kartkę i bez podpisu wiedział, czyja to ręka. Żadna czcionka tego nie potrafi.",
  [
    "escena y tesis",
    "argumento con ejemplo",
    "concesión",
    "cohesión",
    "estructuras de C1",
    "conclusión",
  ],
  130,
  240,
  14,
);
console.log("C1 exam", x.save(), "unit 12 total", renumber(12, PL));
