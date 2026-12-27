// Cumulative review of C2 units 10–12 (Spanish for Polish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12B exercises.
//   node infrastructure/content-authoring/c2-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const r = kit(12, "es-c2-unit-12-exam", 1000, C2);
const R = "Powtórka 10–12. ";
// Unit 10A: the column
r.mc(
  "es-c2-r1012-uno",
  "review",
  `${R}Kobieta pisze felieton: Cuando ___ se levanta temprano, el día dura más.`,
  "Zaimek, który ukrywa „ja”.",
  ["una", "alguien", "ella"],
);
r.match(
  "es-c2-r1012-asides",
  "review",
  `${R}Połącz wtrącenie z jego zadaniem.`,
  "Głos na marginesie.",
  [
    ["dicho sea de paso", "uwaga mimochodem"],
    ["para colmo", "ostatnia kropla"],
    ["vaya usted a saber", "rozłożone ręce"],
    ["a este paso", "trend doprowadzony do absurdu"],
  ],
);
r.order("es-c2-r1012-skeleton", "review", `${R}Ułóż części felietonu.`, "Od sceny do powrotu.", [
  "arranque",
  "idea",
  "giro",
  "remate",
]);
r.mc(
  "es-c2-r1012-surprise",
  "review",
  `${R}¡Cuál no sería mi sorpresa cuando ___ la puerta y vi una cabra!`,
  "Zdarzenie już się stało.",
  ["abrí", "abriera", "abriré"],
);
// Unit 10B: registers
r.match(
  "es-c2-r1012-registers",
  "review",
  `${R}Połącz zdanie z gatunkiem.`,
  "Jedna kradzież, cztery głosy.",
  [
    ["Va el tío y me mangan la bici, macho.", "rozmowa z kumplem"],
    ["El compareciente manifiesta que le fue sustraída una bicicleta.", "protokół"],
    ["Érase una vez una bicicleta que quería ver mundo.", "bajka"],
    ["Crecen un 12 % los robos de bicicletas.", "wiadomość"],
  ],
);
r.mc(
  "es-c2-r1012-va",
  "review",
  `${R}Le digo que no toque nada y va y lo ___.`,
  "Zaskoczenie w czasie teraźniejszym.",
  ["toca", "tocar", "tocando"],
);
r.ta(
  "es-c2-r1012-persono",
  "review",
  `${R}Zapisz stylem protokołu, zacznij od Se personó: Vino una ambulancia.`,
  "Czasownik zwrotny, podmiot na końcu.",
  ["Se personó una ambulancia."],
);
r.tf(
  "es-c2-r1012-apology",
  "review",
  `${R}„Se rompió un jarrón” to najlepsze przeprosiny, gdy sam go stłukłeś.`,
  "Gdzie jest sprawca?",
  false,
);
// Unit 11A: mediation
r.mc(
  "es-c2-r1012-mood",
  "review",
  `${R}Ciocia prosi, żebyś usiadł: Dice que te ___.`,
  "Prośba, nie informacja.",
  ["sientes", "sientas", "sentarás"],
);
r.ta(
  "es-c2-r1012-asks",
  "review",
  `${R}Przekaż na żywo, zacznij od Pregunta que si: „¿Quieres sopa?”`,
  "Druga osoba zostaje.",
  ["Pregunta que si quieres sopa."],
);
r.mc(
  "es-c2-r1012-allergy",
  "review",
  `${R}Ciocia: „Mam alergię na orzechy”. Jak przekażesz?`,
  "Tu nie wolno łagodzić.",
  [
    "Es alérgica a los frutos secos.",
    "Dice que no le apetecen mucho las nueces.",
    "Viene a decir que ya ha comido.",
  ],
);
r.gap(
  "es-c2-r1012-glosses",
  "review",
  `${R}Uzupełnij: algo, rasgos, decir.`,
  "Trzy narzędzia tłumacza.",
  "Es ___ así como una sopa fría. A grandes ___, le ha gustado. Viene a ___ que volverá.",
  [["algo"], ["rasgos"], ["decir"]],
);
// Unit 11B: the untranslatable
r.mc("es-c2-r1012-hasta", "review", `${R}Dopiero w domu to zauważyłem.`, "Przeczenie i granica.", [
  "No me di cuenta hasta llegar a casa.",
  "Me di cuenta hasta llegar a casa.",
  "Solo en casa no me di cuenta.",
]);
r.ta(
  "es-c2-r1012-hartarse",
  "review",
  `${R}Oddaj przedrostek z hartarse de: Naczekałem się! (zacznij od Me harté)`,
  "Do granic cierpliwości.",
  ["Me harté de esperar."],
);
r.match("es-c2-r1012-words", "review", `${R}Połącz słowo z objaśnieniem.`, "Bez przypisu.", [
  ["friolero", "komu zawsze zimno"],
  ["trasnochar", "siedzieć do późna w nocy"],
  ["empalagar", "zmęczyć słodyczą"],
  ["consuegros", "rodzice męża mojego dziecka"],
]);
// Unit 12A: the project
r.mc(
  "es-c2-r1012-measure",
  "review",
  `${R}Te contestaré en la medida en que ___.`,
  "Granica w przyszłości.",
  ["pueda", "puedo", "podré"],
);
r.ta(
  "es-c2-r1012-quote",
  "review",
  `${R}Zacznij od cytatu i odwróć szyk: Yoel matiza: «Casi siempre».`,
  "Czasownik wyprzedza imię.",
  ["«Casi siempre», matiza Yoel."],
);
r.gap(
  "es-c2-r1012-verbs",
  "review",
  `${R}Uzupełnij: zanja, admite, bromea.`,
  "Jak to zostało powiedziane?",
  "«Fui yo», ___ en voz baja. «No se hable más», ___ su madre. «Pues me ascenderán», ___ él.",
  [["admite"], ["zanja"], ["bromea"]],
);
r.write(
  "es-c2-r1012-write",
  "review",
  `${R}W dniu ślubu tort zjechał ze stołu wprost na psa. Opisz to trzy razy: dla przyjaciela, w protokole restauracji i jako zakończenie felietonu.`,
  "Sprawdź: te same fakty, trzy skale czasowników, remate bez morału.",
  "La que se lió, macho. Estábamos todos con la copa en alto y va la tarta y se tira. ¡Tres pisos! Y debajo, el perro de mi tía, tan feliz. No quedó ni el novio de azúcar. // Sobre las 17:40 horas, una tarta de tres pisos se desplazó de la mesa e impactó contra un perro que se hallaba en las inmediaciones. No se produjeron daños personales. Se procedió a la limpieza del animal y al reparto de helado entre los asistentes. // Dicen que el matrimonio consiste en compartir. Uno mira las fotos y ve a noventa invitados con cara de funeral y a un solo ser, blanco de nata hasta las orejas, que ha entendido la fiesta. Desde entonces, en los aniversarios, le guardan un trozo. Los novios, dicho sea de paso, siguen sin saber a qué sabía.",
  ["trzy rejestry", "zgodność faktów", "remate"],
  80,
  200,
  14,
);
console.log("C2 review 10–12", r.save(), "unit 12 total", renumber(12, C2));
