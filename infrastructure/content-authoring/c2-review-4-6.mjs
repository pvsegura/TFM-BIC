// Cumulative review of C2 units 4–6 (Spanish for Polish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/c2-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const r = kit(6, "es-c2-unit-6-courtesy", 1000, C2);
const R = "Powtórka 4–6. ";
// Unit 4A: Andalusia, the Canaries and prejudice
r.mc(
  "es-c2-r46-ustedes",
  "review",
  `${R}Do przyjaciół na Teneryfie: ¿Ustedes ___ a la playa?`,
  "Norma wysp.",
  ["vienen", "venís", "vienes"],
);
r.ta("es-c2-r46-rebuild", "review", `${R}Zapisz starannie: Está to cerrao.`, "Dwa ubytki.", [
  "Está todo cerrado.",
]);
r.gap(
  "es-c2-r46-nopor",
  "review",
  `${R}Obal uprzedzenie: hablar (bezokolicznik), saber (subjuntivo).`,
  "Fałszywy wniosek.",
  "No por ___ deprisa se piensa menos. Que tenga acento no significa que ___ menos.",
  [["hablar"], ["sepa"]],
);
// Unit 4B: norm and usage
r.mc("es-c2-r46-deque", "review", `${R}Które zdanie jest poprawne?`, "Test z eso.", [
  "Me di cuenta de que faltaba uno.",
  "Creo de que falta uno.",
  "Recuerdo de que faltaba uno.",
]);
r.ta(
  "es-c2-r46-haber",
  "review",
  `${R}Popraw: Habían muchos coches detrás nuestro.`,
  "Dwa błędy.",
  ["Había muchos coches detrás de nosotros."],
);
r.tf(
  "es-c2-r46-leismo",
  "review",
  `${R}Zdanie A Juan le vi ayer mieści się w normie.`,
  "Jeden mężczyzna.",
  true,
);
// Unit 5A: fast speech
r.ta(
  "es-c2-r46-topic",
  "review",
  `${R}Zapisz starannie, zacznij od No me gusta: Yo, planchar, como que no.`,
  "Mowa → pismo.",
  ["No me gusta planchar."],
);
r.match("es-c2-r46-suspended", "review", `${R}Dopasuj ukryty koniec.`, "Zdania w powietrzu.", [
  ["Como llegues tarde…", "te vas a enterar"],
  ["Si yo te contara…", "no te lo creerías"],
  ["Es de un tacaño…", "que no invita ni a agua"],
  ["Hombre, si tú lo dices…", "pero lo dudo"],
]);
r.mc(
  "es-c2-r46-repair",
  "review",
  `${R}Vive en el tercero, ___, en el cuarto.`,
  "Naprawa w locie.",
  ["digo", "digamos que", "dicho"],
);
// Unit 5B: slang
r.mc("es-c2-r46-clip", "review", `${R}Które zestawienie jest poprawne?`, "Rodzaj pełnego słowa.", [
  "la peli, el finde",
  "el peli, el finde",
  "la peli, la finde",
]);
r.gap(
  "es-c2-r46-ear",
  "review",
  `${R}Wstaw ghostear (ella, indefinido) i stalkear (tú, rozkaz przeczący).`,
  "Regularnie.",
  "Me ___ en enero. Y tú no me ___ más las fotos.",
  [["ghosteó"], ["stalkees"]],
);
r.ta(
  "es-c2-r46-neutral",
  "review",
  `${R}Powiedz dla wszystkich, z vergüenza ajena: Me da cringe.`,
  "Tłumacz pokoleń.",
  ["Me da vergüenza ajena."],
);
// Unit 6A: implied meaning
r.mc(
  "es-c2-r46-presup",
  "review",
  `${R}Eva ha vuelto a suspender. Co wiemy?`,
  "Peryfraza przemyca.",
  ["Że oblała już wcześniej", "Że oblała pierwszy raz", "Że wróciła do szkoły"],
);
r.mc(
  "es-c2-r46-answer",
  "review",
  `${R}—¿Qué tal canta Luis? —Viste muy bien. Co sugeruję?`,
  "Odpowiedź nie na temat.",
  ["Że śpiewa kiepsko", "Że śpiewa świetnie", "Że nie znam Luisa"],
);
r.ta(
  "es-c2-r46-yano",
  "review",
  `${R}Połącz z ya no: Antes vivía en Cádiz. Ahora no.`,
  "Jedno krótkie zdanie.",
  ["Ya no vive en Cádiz."],
);
// Unit 6B: courtesy
r.mc("es-c2-r46-condolence", "review", `${R}Do sąsiada po stracie żony:`, "Bez rad.", [
  "Le acompaño en el sentimiento.",
  "Tiene que ser fuerte.",
  "Lo siento que murió.",
]);
r.mc(
  "es-c2-r46-ice",
  "review",
  `${R}Kolega nagle mówi ci usted. Co to najpewniej znaczy?`,
  "Nadwyżka.",
  ["Jest zły", "Jest wzruszony", "Awansowałeś"],
);
r.ta(
  "es-c2-r46-high",
  "review",
  `${R}Podnieś rejestr, z Tenga la bondad de: Pase.`,
  "Bezokolicznik.",
  ["Tenga la bondad de pasar."],
);
r.write(
  "es-c2-r46-write",
  "review",
  `${R}Pablo zepsuł wazon ciotki Rosy. Napisz trzy krótkie wersje tej wiadomości: audio do przyjaciela, aluzję przy rodzinnym obiedzie i uprzejmy list do ciotki.`,
  "Sprawdź: mowa z urwanym zdaniem, aluzja bez słowa jarrón, list z usted.",
  "Bro, lo del jarrón de mi tía, digo, lo que queda del jarrón… Es de un caro que flipas. Como se entere… // Tía, qué despejada ha quedado la estantería, ¿no? Así entra más luz. Lo digo por decir. // Querida tía: Siento mucho tener que decirle que el sábado rompí el jarrón de la entrada. Fue un descuido mío y no tengo excusa. Sé que era un regalo de su madre y que no se puede sustituir. Si me lo permite, me gustaría llevarlo a un restaurador, que ya ha visto los pedazos y es optimista. Reciba un fuerte abrazo de su sobrino, Pablo",
  ["trzy rejestry", "gramatyka mowy", "takt"],
  60,
  170,
  12,
);
console.log("C2 review 4–6", r.save(), "unit 6 total", renumber(6, C2));
