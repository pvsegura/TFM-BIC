// Cumulative review of A2 units 10–12 (Spanish for Polish speakers), printed at the end of unit 12 in
// the workbook (phase "review") and available in the app with the unit 12A exercises.
//   node infrastructure/content-authoring/a2-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const r = kit(12, "es-a2-unit-12-stay", 1000, A2);
const R = "Powtórka 10–12. ";
// Unit 10: imperative with pronouns, vosotros, se in recipes, quantities
r.mc(
  "es-a2-r1012-imperative-pron",
  "review",
  `${R}„Daj mi go” (nóż, do kolegi). Co wybierasz?`,
  "Zaimki doklejamy do imperativo: da + me + lo.",
  ["Dámelo.", "Me lo da.", "Da me lo."],
);
r.mc(
  "es-a2-r1012-vosotros",
  "review",
  `${R}„Umyjcie ręce!” (do dzieci) Co wybierasz?`,
  "Lavad + os → lavaos (d znika przed os).",
  ["¡Lavaos las manos!", "¡Lavados las manos!", "¡Lavad os las manos!"],
);
r.gap(
  "es-a2-r1012-vosotros-gap",
  "review",
  `${R}Uzupełnij imperativo vosotros: cortar, poner, venir.`,
  "Bezokolicznik: -r → -d.",
  "___ la cebolla, ___ el aceite en la sartén y ___ a probarlo.",
  [["Cortad"], ["poned"], ["venid"]],
);
r.mc(
  "es-a2-r1012-se-recipe",
  "review",
  `${R}Jak napiszesz w przepisie: „Ziemniaki obiera się i kroi”?`,
  "Se + czasownik w liczbie mnogiej, bo patatas to liczba mnoga.",
  [
    "Las patatas se pelan y se cortan.",
    "Las patatas se pela y se corta.",
    "Las patatas pelan y cortan.",
  ],
);
r.mc(
  "es-a2-r1012-dos-pron",
  "review",
  `${R}„Daj mu je” (klucze, do kolegi). Co wybierasz?`,
  "Le + las → se las, doklejone do imperativo: da + se + las.",
  ["Dáselas.", "Dalelas.", "Da le las."],
);
r.gap(
  "es-a2-r1012-queda",
  "review",
  `${R}Uzupełnij queda albo quedan.`,
  "Queda + liczba pojedyncza, quedan + mnoga.",
  "No ___ leche. Solo ___ dos huevos. ¿___ algo de pan?",
  [["queda"], ["quedan"], ["Queda"]],
);
r.mc(
  "es-a2-r1012-ninguno",
  "review",
  `${R}„Nie mamy żadnego pomidora.” Co wybierasz?`,
  "Przed rzeczownikiem męskim ninguno → ningún; no + czasownik + ningún.",
  ["No tenemos ningún tomate.", "Tenemos ningún tomate.", "No tenemos ninguno tomate."],
);
r.gap(
  "es-a2-r1012-uno",
  "review",
  `${R}Uzupełnij uno albo una (zamiast rzeczownika).`,
  "Uno zastępuje rodzaj męski, una żeński.",
  "¿Tienes un cuchillo? — Sí, aquí tengo ___. ¿Y una bolsa? — Espera, creo que tengo ___.",
  [["uno"], ["una"]],
);
// Unit 11: complaints, demasiado/bastante, conditional, permission
r.gap(
  "es-a2-r1012-demasiado",
  "review",
  `${R}Uzupełnij demasiado, demasiada albo demasiados.`,
  "Przed rzeczownikiem demasiado się odmienia; przed przymiotnikiem nie.",
  "La sopa está ___ salada. Hay ___ gente. Has puesto ___ tomates.",
  [["demasiado"], ["demasiada"], ["demasiados"]],
);
r.mc(
  "es-a2-r1012-muy-demasiado",
  "review",
  `${R}„Ta zupa jest za gorąca, nie da się jej jeść.” Co wybierasz?`,
  "Za + przymiotnik (problem) → demasiado.",
  [
    "Esta sopa está demasiado caliente.",
    "Esta sopa es muy caliente.",
    "Esta sopa está bastante caliente.",
  ],
);
r.mc(
  "es-a2-r1012-estar-food",
  "review",
  `${R}Reklamacja w restauracji: „Mięso jest zimne.” Co wybierasz?`,
  "Stan potrawy w danej chwili: estar.",
  ["La carne está fría.", "La carne es fría.", "La carne tiene fría."],
);
r.gap(
  "es-a2-r1012-conditional",
  "review",
  `${R}Uzupełnij condicional: poder (usted), importar (a ti), hacer (tú).`,
  "Podr-, importar-, har- + -ía, -ías.",
  "¿___ traerme la cuenta? ¿Te ___ cerrar la ventana? ¿Me ___ un favor?",
  [["Podría"], ["importaría"], ["harías"]],
);
r.mc(
  "es-a2-r1012-importa-si",
  "review",
  `${R}„Mogę otworzyć okno?” Co wybierasz?`,
  "Pozwolenie dla siebie: ¿te importa si + teraźniejszy?",
  [
    "¿Te importa si abro la ventana?",
    "¿Te importa si abrir la ventana?",
    "¿Te importa abro la ventana?",
  ],
);
r.mc(
  "es-a2-r1012-answer",
  "review",
  `${R}Ktoś pyta: ¿Te importa si me siento aquí? Chcesz się zgodzić. Co odpowiadasz?`,
  "Pytanie brzmi „czy ci to przeszkadza?”, więc zgoda zaczyna się od no.",
  ["No, claro que no.", "Sí, me importa mucho.", "Sí, claro."],
);
r.order(
  "es-a2-r1012-order-refuse",
  "review",
  `${R}Ułóż grzeczną odmowę: Bardzo bym chciała, ale dziś pracuję.`,
  "Me encantaría + pero es que + powód.",
  ["Me encantaría,", "pero es que", "hoy", "trabajo."],
);
r.ta(
  "es-a2-r1012-translate-lend",
  "review",
  `${R}Napisz po hiszpańsku: Pożyczysz mi rower?`,
  "¿Me dejas…? = pożyczysz mi…?",
  [
    "¿Me dejas tu bici?",
    "¿Me dejas tu bicicleta?",
    "¿Me prestas tu bici?",
    "¿Me prestas tu bicicleta?",
  ],
);
// Unit 12: tenses together, advice
r.gap(
  "es-a2-r1012-tenses",
  "review",
  `${R}Uzupełnij: estar (perfecto, tú), ir (indefinido, yo), haber (imperfecto).`,
  "Doświadczenie → perfecto; wydarzenie z datą → indefinido; opis → imperfecto.",
  "¿___ alguna vez en Toledo? — Sí, ___ en 2024. ___ muchos turistas.",
  [["Has estado"], ["fui"], ["Había"]],
);
r.mc(
  "es-a2-r1012-yo-que-tu",
  "review",
  `${R}„Na twoim miejscu wziąłbym parasol.” Co wybierasz?`,
  "Yo que tú + condicional: llevar → llevaría.",
  [
    "Yo que tú llevaría un paraguas.",
    "Si yo sería tú, llevo un paraguas.",
    "Yo que tú llevaré un paraguas.",
  ],
);
r.mc(
  "es-a2-r1012-future",
  "review",
  `${R}„Przyjadą w piątek i zostaną do niedzieli.” Co wybierasz?`,
  "Plan w futuro: vendr-, quedar-.",
  [
    "Vendrán el viernes y se quedarán hasta el domingo.",
    "Venirán el viernes y se quedarán hasta el domingo.",
    "Vinieron el viernes y se quedan hasta el domingo.",
  ],
);
r.order(
  "es-a2-r1012-order-email",
  "review",
  `${R}Ułóż pytanie z maila: Czy byłoby możliwe przyjechać wcześniej?`,
  "¿Sería posible + bezokolicznik?",
  ["¿Sería", "posible", "llegar", "antes?"],
);
r.ta(
  "es-a2-r1012-translate-should",
  "review",
  `${R}Napisz po hiszpańsku: Powinnaś zarezerwować hotel. (do koleżanki)`,
  "Deberías + bezokolicznik.",
  ["Deberías reservar el hotel.", "Deberías reservar un hotel.", "Tendrías que reservar el hotel."],
);
r.tf(
  "es-a2-r1012-tf-alguna-vez",
  "review",
  `${R}W Hiszpanii pytanie o doświadczenie z alguna vez zwykle stawia się w pretérito perfecto: ¿Has estado alguna vez…?`,
  "Perfecto służy do doświadczeń bez daty.",
  true,
);
r.tf(
  "es-a2-r1012-tf-recipe",
  "review",
  `${R}W przepisie zdanie „Se añade la sal” znaczy „Dodaje się sól”.`,
  "Se + czasownik to forma bezosobowa, typowa dla przepisów.",
  true,
);
r.write(
  "es-a2-r1012-write-visit",
  "review",
  `${R}Przyjaciel przyjeżdża do Ciebie na weekend. Napisz mu wiadomość: plan (futuro), rada (condicional), prośba (¿te importaría…?) i krótki przepis na coś, co razem ugotujecie (imperativo).`,
  "Sprawdź: llegarás…, iremos…; yo que tú…; ¿te importaría…?; corta…, ponlo…",
  "¡Hola, Tomek! Llegarás el viernes a las ocho y cenaremos en casa. El sábado iremos a la playa: yo que tú traería bañador. ¿Te importaría traer una botella de vino? Haremos tortilla: pela las patatas, córtalas y fríelas. Luego bate los huevos y mézclalo todo. ¡Hasta el viernes!",
  ["plan w futuro", "rada i prośba w condicional", "przepis w imperativo"],
  40,
  120,
  9,
);
console.log("review 10-12 saved", r.save(), "unit 12 total", renumber(12, A2));
