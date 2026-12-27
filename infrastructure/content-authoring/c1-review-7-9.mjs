// Cumulative review of C1 units 7–9 (Spanish for Polish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/c1-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const r = kit(9, "es-c1-unit-9-fine", 1000, C1);
const R = "Powtórka 7–9. ";
// Unit 7A: press language
r.mc(
  "es-c1-r79-rumour",
  "review",
  `${R}Nagłówek: El alcalde dimitiría mañana. Co wiemy?`,
  "Tryb plotki prasowej.",
  [
    "To niepotwierdzona informacja.",
    "Burmistrz na pewno odejdzie.",
    "Burmistrz odszedłby, gdyby mógł.",
  ],
);
r.ta(
  "es-c1-r79-rumour-past",
  "review",
  `${R}Zamień na niepotwierdzoną wiadomość: El club ha vendido el estadio.`,
  "Condicional compuesto.",
  ["El club habría vendido el estadio."],
);
r.gap(
  "es-c1-r79-gap-press",
  "review",
  `${R}Uzupełnij: ir (subjuntivo), haber (indefinido).`,
  "Desmentir przeczy, admitir potwierdza.",
  "La actriz desmiente que ___ a retirarse. El ministro admite que ___ errores en 2020.",
  [["vaya"], ["hubo"]],
);
r.mc(
  "es-c1-r79-presunto",
  "review",
  `${R}„domniemana złodziejka” Co wybierasz?`,
  "Przed rzeczownikiem, ze zgodą.",
  ["la presunta ladrona", "la presunto ladrona", "la presumida ladrona"],
);
// Unit 7B: passives without ser, absolute participle
r.match(
  "es-c1-r79-match-passive",
  "review",
  `${R}Połącz początek z zakończeniem.`,
  "Resultar, quedar, verse.",
  [
    ["Dos ciclistas resultaron", "heridos leves."],
    ["Los turistas quedaron", "atrapados en la isla."],
    ["La tienda se vio", "obligada a cerrar."],
    ["Nadie", "resultó herido."],
  ],
);
r.ta(
  "es-c1-r79-absolute",
  "review",
  `${R}Skróć imiesłowem: Cuando terminó la cena, nos fuimos a casa. (użyj terminada)`,
  "Participio przed rzeczownikiem.",
  ["Terminada la cena, nos fuimos a casa.", "Una vez terminada la cena, nos fuimos a casa."],
);
r.gap(
  "es-c1-r79-gap-participles",
  "review",
  `${R}Uzupełnij imiesłowem: firmar, resolver.`,
  "Zgoda z rzeczownikiem.",
  "___ los contratos, todos se dieron la mano. Una vez ___ las dudas, empezó el examen.",
  [["Firmados"], ["resueltas"]],
);
// Unit 8A: puns
r.mc(
  "es-c1-r79-nada",
  "review",
  `${R}—¿Qué hace un pez en el agua? —Nada. Na czym polega żart?`,
  "Jedno słowo, dwa znaczenia.",
  [
    "Nada znaczy „nic” i „pływa”.",
    "Nada znaczy „woda” i „ryba”.",
    "Nada znaczy „nigdy” i „zawsze”.",
  ],
);
r.ta(
  "es-c1-r79-gracia",
  "review",
  `${R}Powiedz po hiszpańsku z hacer gracia: Ten żart nas nie rozśmieszył.`,
  "Nos + hacer w indefinido.",
  [
    "Ese chiste no nos hizo gracia.",
    "Este chiste no nos hizo gracia.",
    "No nos hizo gracia ese chiste.",
    "No nos hizo gracia este chiste.",
  ],
);
r.mc("es-c1-r79-colmo", "review", `${R}Które zdanie jest poprawne?`, "Ocena + subjuntivo.", [
  "El colmo es que encima se enfade.",
  "El colmo es que encima se enfadar.",
  "El colmo es encima se enfade que.",
]);
// Unit 8B: irony
r.mc(
  "es-c1-r79-ni-que",
  "review",
  `${R}Kelner patrzy na ciebie z góry. Jak komentujesz?`,
  "Subjuntivo w imperfecto.",
  ["¡Ni que fuera un marqués!", "¡Ni que sea un marqués!", "¡Ni que es un marqués!"],
);
r.gap(
  "es-c1-r79-gap-irony",
  "review",
  `${R}Uzupełnij: menudo (w odpowiedniej formie), digamos, variar.`,
  "Trzy znaki ironii.",
  "¡___ semana llevo! El jefe no está muy contento que ___. Y el ordenador se ha roto, para ___.",
  [["Menuda"], ["digamos"], ["variar"]],
);
r.tf(
  "es-c1-r79-precisamente",
  "review",
  `${R}No es precisamente joven znaczy, że ktoś jest raczej starszy.`,
  "Krytyka przez przeczenie.",
  true,
);
// Unit 9A: contracts
r.ta(
  "es-c1-r79-contract",
  "review",
  `${R}Przepisz stylem umowy (deber w czasie przyszłym + abonar): La empresa tiene que pagar los gastos.`,
  "Obowiązek w dokumencie.",
  ["La empresa deberá abonar los gastos."],
);
r.mc("es-c1-r79-dicho", "review", `${R}Które zdanie jest poprawne?`, "Bez rodzajnika.", [
  "Dichos documentos se entregarán mañana.",
  "Los dichos documentos se entregarán mañana.",
  "Dicho documentos se entregarán mañana.",
]);
r.match(
  "es-c1-r79-match-register",
  "review",
  `${R}Połącz słowo z dokumentu z codziennym.`,
  "Dwa rejestry.",
  [
    ["abonar", "pagar"],
    ["desistir", "echarse atrás"],
    ["el inmueble", "el piso"],
    ["queda prohibido", "no se puede"],
  ],
);
// Unit 9B: appeals
r.ta(
  "es-c1-r79-por-haber",
  "review",
  `${R}Połącz z por haber: Lo despidieron. Mintió en la entrevista.`,
  "Kara za wcześniejszy czyn.",
  ["Lo despidieron por haber mentido en la entrevista."],
);
r.ta(
  "es-c1-r79-al",
  "review",
  `${R}Zamień como na al + bezokolicznik: Como no había sitio, nos fuimos.`,
  "Haber w bezokoliczniku.",
  ["Al no haber sitio, nos fuimos."],
);
r.gap(
  "es-c1-r79-gap-basis",
  "review",
  `${R}Uzupełnij: conforme, virtud, mediante.`,
  "Podstawa i sposób.",
  "En ___ del contrato, el pago se hará ___ transferencia, ___ a las condiciones acordadas.",
  [["virtud"], ["mediante"], ["conforme"]],
);
// Integrated
r.mc(
  "es-c1-r79-register",
  "review",
  `${R}Które zdanie pasuje do pisma urzędowego?`,
  "Styl formalny.",
  [
    "Al no haber recibido respuesta, solicito que se revise dicha decisión.",
    "¡Vaya respuesta! Llevo un mes esperando, para variar.",
    "Que digo yo que a ver si contestáis de una vez.",
  ],
);
r.order(
  "es-c1-r79-order",
  "review",
  `${R}Ułóż: Po podpisaniu umowy sprzedający zobowiązuje się wydać klucze.`,
  "Participio absoluto + zobowiązanie.",
  ["Firmado el contrato,", "el vendedor", "se compromete a", "entregar las llaves."],
);
r.write(
  "es-c1-r79-write",
  "review",
  `${R}Zamknęli cię przypadkiem na noc w bibliotece. Opisz to dwa razy: najpierw jako krótką wiadomość prasową, potem jako ironiczną wiadomość do przyjaciela.`,
  "Sprawdź: w wiadomości quedar atrapado, participio absoluto i condicional plotki; w wiadomości do przyjaciela menudo albo vaya, ni que + subjuntivo i para variar.",
  "UN LECTOR PASA LA NOCHE EN LA BIBLIOTECA. Un hombre quedó atrapado anoche en la biblioteca municipal. Cerradas las puertas, nadie oyó sus gritos. El hombre se habría quedado dormido leyendo poesía. Avisada la policía, fue liberado a las siete. Resultó ileso. // ¡Menuda nochecita! Me dormí en la sección de poesía y cerraron conmigo dentro. Llamé a mi hermano y no contestó, para variar. Y el guardia me miraba como a un ladrón. ¡Ni que hubiera robado un diccionario! Eso sí, nunca había leído tanto.",
  ["styl prasowy", "ironia", "poprawność"],
  60,
  140,
  10,
);
console.log("C1 review 7-9 saved", r.save(), "unit 9 total", renumber(9, C1));
