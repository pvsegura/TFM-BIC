// Cumulative review of B2 units 7–9 (Spanish for Polish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/b2-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const r = kit(9, "es-b2-unit-9-reporting", 1000, B2);
const R = "Powtórka 7–9. ";
// Unit 7: registers
r.mc("es-b2-r79-formal", "review", `${R}Która forma pasuje do pisma do urzędu?`, "Rejestr.", [
  "Solicito que se me informe del plazo.",
  "¿Me dices cuándo es el plazo, porfa?",
  "Oye, ¿para cuándo es?",
]);
r.mc("es-b2-r79-connector", "review", `${R}Który łącznik jest formalny?`, "Pismo.", [
  "No obstante",
  "Pues nada",
  "O sea",
]);
r.mc("es-b2-r79-muletilla", "review", `${R}„To znaczy” w mowie potocznej to…`, "Muletilla.", [
  "o sea",
  "asimismo",
  "por consiguiente",
]);
// Unit 8: idioms and proverbs
r.mc("es-b2-r79-pelo", "review", `${R}„Żartujesz sobie ze mnie?” Co wybierasz?`, "Włosy.", [
  "¿Me estás tomando el pelo?",
  "¿Me estás tocando el pelo?",
  "¿Me estás dando el pelo?",
]);
r.mc("es-b2-r79-pata", "review", `${R}Popełniłeś gafę. Co mówisz?`, "Łapa.", [
  "He metido la pata.",
  "He puesto la mano.",
  "He echado el ojo.",
]);
r.mc("es-b2-r79-proverb", "review", `${R}Spóźnione, ale przyszło. Które przysłowie?`, "Czas.", [
  "Más vale tarde que nunca.",
  "Quien mucho abarca, poco aprieta.",
  "En casa del herrero, cuchillo de palo.",
]);
// Unit 9: relatives and reporting
r.mc(
  "es-b2-r79-cuyo",
  "review",
  `${R}El autor ___ novela leí vive en Sevilla.`,
  "Zgoda z rzeczą.",
  ["cuya", "cuyo", "cuyas"],
);
r.mc("es-b2-r79-sin", "review", `${R}Una herramienta ___ no podríamos trabajar.`, "Sin.", [
  "sin la cual",
  "sin cual",
  "sin lo que",
]);
r.mc("es-b2-r79-se", "review", `${R}___ dos habitaciones en el centro.`, "Zgoda.", [
  "Se alquilan",
  "Se alquila",
  "Alquila se",
]);
r.mc("es-b2-r79-doubt", "review", `${R}Który zwrot wyraża wątpliwość?`, "Dystans.", [
  "supuestamente",
  "sin duda",
  "desde luego",
]);
r.gap(
  "es-b2-r79-gap-relative",
  "review",
  `${R}Uzupełnij: el que, quien, lo cual.`,
  "Zdania względne.",
  "El piso en ___ vivo es pequeño. La vecina con ___ hablo es simpática. No llamó, ___ me extrañó.",
  [["el que"], ["quien"], ["lo cual"]],
);
r.gap(
  "es-b2-r79-gap-idiom",
  "review",
  `${R}Uzupełnij: ojo, mano, narices.`,
  "Części ciała.",
  "Cuesta un ___ de la cara. ¿Me echas una ___? Estoy hasta las ___.",
  [["ojo"], ["mano"], ["narices"]],
);
r.gap(
  "es-b2-r79-gap-proverb",
  "review",
  `${R}Uzupełnij: dos, mal, mano.`,
  "Przysłowia.",
  "Cuatro ojos ven más que ___. No hay ___ que por bien no venga. Más vale pájaro en ___.",
  [["dos"], ["mal"], ["mano"]],
);
r.match("es-b2-r79-match-register", "review", `${R}Połącz potoczne z formalnym.`, "Rejestr.", [
  ["pero", "no obstante"],
  ["por eso", "por consiguiente"],
  ["además", "asimismo"],
  ["quiero", "solicito"],
]);
r.match("es-b2-r79-match-idioms", "review", `${R}Połącz zwrot ze znaczeniem.`, "Sens.", [
  ["estar como una cabra", "być szalonym"],
  ["haber gato encerrado", "coś tu nie gra"],
  ["ser la oveja negra", "być czarną owcą"],
  ["quedarse en blanco", "mieć pustkę w głowie"],
]);
r.tf(
  "es-b2-r79-tf-formal",
  "review",
  `${R}„Me estás tomando el pelo” pasuje do pisma do urzędu.`,
  "Rejestr.",
  false,
);
r.tf("es-b2-r79-tf-segun", "review", `${R}Po „según” nie stawiamy „de”.`, "Según.", true);
r.order(
  "es-b2-r79-order-cuyo",
  "review",
  `${R}Ułóż: Znam kogoś, czyj brat jest lekarzem.`,
  "Cuyo.",
  ["Conozco a alguien", "cuyo hermano", "es", "médico."],
);
r.order(
  "es-b2-r79-order-rumour",
  "review",
  `${R}Ułóż: Podobno szukają nowego dyrektora.`,
  "Al parecer.",
  ["Al parecer,", "se busca", "un nuevo", "director."],
);
r.ta(
  "es-b2-r79-to-formal",
  "review",
  `${R}Napisz formalnie z „solicito que”: Quiero que me devuelvan el dinero.`,
  "Solicitar + subjuntivo.",
  ["Solicito que me devuelvan el dinero."],
);
r.ta(
  "es-b2-r79-join",
  "review",
  `${R}Połącz z „cuyo”: Es un barrio. Sus calles son tranquilas.`,
  "Cuyo.",
  ["Es un barrio cuyas calles son tranquilas."],
);
r.ta(
  "es-b2-r79-translate",
  "review",
  `${R}Powiedz po hiszpańsku: Lepiej późno niż wcale.`,
  "Przysłowie.",
  ["Más vale tarde que nunca."],
);
r.ta(
  "es-b2-r79-report",
  "review",
  `${R}Przekształć z „según”: El periódico dice que subirá el precio.`,
  "Según.",
  ["Según el periódico, subirá el precio."],
);
r.write(
  "es-b2-r79-write",
  "review",
  `${R}Napisz wiadomość do znajomego o plotce w twojej pracy lub na osiedlu: podaj źródło, użyj idiomu i przysłowia oraz zdania z cuyo lub en el que.`,
  "Sprawdź: según / al parecer, se dice que, idiom, przysłowie, zdanie względne.",
  "¿Te has enterado? Según Amparo, se dice que van a cerrar la cafetería en la que comemos. Me ha dejado en blanco, porque el dueño, cuyo hijo estudia con mi prima, no ha dicho nada. Al parecer hay gato encerrado. Yo creo que es mejor esperar: no hay mal que por bien no venga. ¿Comemos el viernes allí, por si acaso?",
  ["según / al parecer", "zdanie względne", "idiom", "przysłowie"],
  50,
  130,
  10,
);
console.log("B2 review 7-9 saved", r.save(), "unit 9 total", renumber(9, B2));
