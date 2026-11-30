// Cumulative review of A2 units 4–6 (Spanish for Polish speakers), printed at the end of unit 6 in
// the workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/a2-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const r = kit(6, "es-a2-unit-6-office", 1000, A2);
const R = "Powtórka 4–6. ";
r.gap(
  "es-a2-r46-imperfecto",
  "review",
  `${R}Uzupełnij imperfecto.`,
  "-aba / -ía; ser → era, ir → iba.",
  "De pequeño ___ (yo, vivir) en un pueblo, ___ (ser) muy tímido y todos los veranos ___ (ir) a la playa.",
  [["vivía"], ["era"], ["iba"]],
);
r.mc("es-a2-r46-habia", "review", `${R}Które zdanie jest poprawne?`, "Había się nie odmienia.", [
  "Había muchos niños en la calle.",
  "Habían muchos niños en la calle.",
  "Hubieron muchos niños en la calle.",
]);
r.mc(
  "es-a2-r46-soler",
  "review",
  `${R}„Zwykle jedliśmy u babci.” Co wybierasz?`,
  "Soler + bezokolicznik bez przyimka.",
  [
    "Solíamos comer en casa de la abuela.",
    "Solíamos a comer en casa de la abuela.",
    "Solimos comer en casa de la abuela.",
  ],
);
r.gap(
  "es-a2-r46-antes-ahora",
  "review",
  `${R}Uzupełnij: antes + imperfecto, ahora + teraźniejszy.`,
  "Antes trabajaba; ahora trabajo.",
  "Antes ___ (yo, trabajar) en un banco; ahora ___ (trabajar) en un hotel.",
  [["trabajaba"], ["trabajo"]],
);
r.mc("es-a2-r46-ya-no", "review", `${R}Rzuciłeś palenie. Co mówisz?`, "Ya no = już nie.", [
  "Ya no fumo.",
  "Todavía no fumo.",
  "No fumo ya todavía.",
]);
r.gap(
  "es-a2-r46-seguir",
  "review",
  `${R}Uzupełnij seguir + gerundio.`,
  "Sigo / sigue + gerundio.",
  "Mi abuela ___ ___ (vivir) en el mismo barrio.",
  [["sigue"], ["viviendo"]],
);
r.mc(
  "es-a2-r46-queria",
  "review",
  `${R}Najgrzeczniejszy początek rozmowy przy recepcji:`,
  "Quería + bezokolicznik.",
  [
    "Quería reservar una habitación.",
    "Quiero una habitación ya.",
    "Quise reservar una habitación.",
  ],
);
r.gap(
  "es-a2-r46-faltar",
  "review",
  `${R}Uzupełnij falta albo faltan.`,
  "Faltar zgadza się z rzeczą.",
  "En el baño ___ una toalla y ___ dos almohadas.",
  [["falta"], ["faltan"]],
);
r.mc(
  "es-a2-r46-dates",
  "review",
  `${R}Jak powiesz „od 3 do 6 stycznia”?`,
  "Del… al…, liczby główne.",
  ["del 3 al 6 de enero", "desde el tercero hasta el sexto de enero", "de 3 a 6 enero"],
);
r.mc(
  "es-a2-r46-ser-estar",
  "review",
  `${R}„Łazienka jest brudna.” Co wybierasz?`,
  "Stan → estar.",
  ["El baño está sucio.", "El baño es sucio.", "El baño hay sucio."],
);
r.gap(
  "es-a2-r46-story",
  "review",
  `${R}Uzupełnij historię: tło w imperfecto, zdarzenia w indefinido.`,
  "Hacía (tło), perdí / se acercó (zdarzenia).",
  "___ (hacer) mucho frío. Mientras ___ (yo, hacer) fotos, ___ (perder) la cartera. De repente ___ (acercarse) un vigilante.",
  [["Hacía"], ["hacía"], ["perdí"], ["se acercó"]],
);
r.mc("es-a2-r46-mientras", "review", `${R}Które zdanie jest poprawne?`, "Mientras + imperfecto.", [
  "Mientras cenábamos, sonó el teléfono.",
  "Mientras cenamos, sonaba el teléfono de repente.",
  "Mientras cenaremos, sonó el teléfono.",
]);
r.mc(
  "es-a2-r46-de-repente",
  "review",
  `${R}„Nagle zgasło światło.” Co wybierasz?`,
  "De repente + indefinido.",
  ["De repente se fue la luz.", "De repente se iba la luz.", "De repente se ha ido la luz ayer."],
);
r.gap(
  "es-a2-r46-desde-hace",
  "review",
  `${R}Uzupełnij desde albo desde hace.`,
  "Desde hace + okres; desde + punkt w czasie.",
  "Vivo aquí ___ ___ dos años y trabajo en el hotel ___ marzo.",
  [["desde"], ["hace"], ["desde"]],
);
r.mc(
  "es-a2-r46-llevar",
  "review",
  `${R}„Uczę się hiszpańskiego od trzech lat.” Co wybierasz?`,
  "Llevar + okres + gerundio.",
  [
    "Llevo tres años estudiando español.",
    "Llevo tres años estudiar español.",
    "Estudio español desde tres años.",
  ],
);
r.mc(
  "es-a2-r46-saber-poder",
  "review",
  `${R}„Umiem pływać, ale dziś nie mogę.” Co wybierasz?`,
  "Saber = umieć; poder = móc.",
  ["Sé nadar, pero hoy no puedo.", "Puedo nadar, pero hoy no sé.", "Sé nadar, pero hoy no sé."],
);
r.mc(
  "es-a2-r46-phone",
  "review",
  `${R}Klient prosi o rozmowę z dyrektorem. Co mówisz najpierw?`,
  "W pracy: ¿De parte de quién?",
  ["¿De parte de quién?", "¿Quién eres?", "¿Qué quieres?"],
);
r.mc(
  "es-a2-r46-state",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Stan: está reunido; czynność w toku: está hablando.",
  [
    "El director está reunido y no puede hablar.",
    "El director es reunido y no puede hablar.",
    "El director está queriendo hablar.",
  ],
);
r.order(
  "es-a2-r46-order",
  "review",
  `${R}Ułóż: Byliśmy w muzeum, kiedy zadzwonił telefon.`,
  "Imperfecto + cuando + indefinido.",
  ["Estábamos", "en el museo", "cuando", "sonó el teléfono."],
);
r.ta(
  "es-a2-r46-translate-1",
  "review",
  `${R}Napisz po hiszpańsku: Kiedy byłam mała, mieszkałam w Gdańsku.`,
  "Cuando era pequeña, vivía en Gdańsk.",
  [
    "Cuando era pequeña, vivía en Gdańsk.",
    "De pequeña vivía en Gdańsk.",
    "Cuando era niña, vivía en Gdańsk.",
  ],
);
r.ta(
  "es-a2-r46-translate-2",
  "review",
  `${R}Napisz po hiszpańsku: Nie było internetu.`,
  "No había internet.",
  ["No había internet."],
);
r.ta(
  "es-a2-r46-translate-3",
  "review",
  `${R}Napisz po hiszpańsku: Mieszkam w Walencji od roku.`,
  "Vivo en Valencia desde hace un año.",
  [
    "Vivo en Valencia desde hace un año.",
    "Hace un año que vivo en Valencia.",
    "Llevo un año viviendo en Valencia.",
    "Llevo un año en Valencia.",
  ],
);
r.ta(
  "es-a2-r46-translate-4",
  "review",
  `${R}Napisz po hiszpańsku: Ogrzewanie nie działa.`,
  "La calefacción no funciona.",
  ["La calefacción no funciona."],
);
r.write(
  "es-a2-r46-write",
  "review",
  `${R}Napisz tekst o sobie w trzech częściach: jak było, kiedy byłeś dzieckiem (imperfecto); krótka historia z podróży z tłem i zdarzeniami; od kiedy robisz to, co robisz teraz (desde hace / llevar).`,
  "Sprawdź: de pequeño / cuando era…; hacía…, mientras…, de repente…; vivo en… desde hace…, llevo… trabajando…",
  "Cuando era pequeña, vivía en un pueblo cerca de Toruń y siempre jugaba en el bosque con mi hermano. El verano pasado fui a Portugal: hacía mucho calor y, mientras comíamos en la playa, un perro se llevó mi sándwich. Ahora vivo en Sevilla desde hace dos años y llevo uno trabajando en un hotel.",
  ["dzieciństwo w imperfecto", "historia z tłem i zdarzeniami", "desde hace / llevar"],
  45,
  130,
  10,
);
console.log("review 4-6 saved", r.save(), "unit 6 total", renumber(6, A2));
