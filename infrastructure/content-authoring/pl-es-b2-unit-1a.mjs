// Polish for Spanish speakers — B2 unit 1A (Co byś zrobił, gdyby…? hypotheses; gdyby for present and past, gdyby nie + nominative,
// jeśli / jak versus gdyby) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-1a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until b2-u1-sobremesa.png (shared with the es course) arrives.
import { kit, renumber } from "./ex-kit.mjs";

// Draft until pl B2 has at least four lessons (shipped-content.test.ts); then publish them and mark pl b2 available.
const PL = { language: "pl", instruction: "es", level: "b2", status: "draft" };
const b = kit(1, "pl-es-b2-unit-1-hypotheses", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u1a-listen-tomek",
  "perceive",
  "Diálogo: ¿qué haría Tomek si supiera japonés?",
  "Pojechałbym na rok do Tokio…",
  [
    "Se iría un año a Tokio a trabajar en un restaurante.",
    "Sería traductor en Cracovia.",
    "Abriría un restaurante japonés.",
  ],
);
b.mc(
  "pl-es-b2-u1a-listen-back",
  "perceive",
  "Diálogo: si pudiera volver atrás, ¿qué cambiaría Lucía?",
  "Szczerze mówiąc, nic.",
  [
    "Nada, porque si no hubiera venido no los habría conocido.",
    "No vendría a Cracovia.",
    "Estudiaría japonés.",
  ],
);
b.mc(
  "pl-es-b2-u1a-listen-kasia",
  "perceive",
  "Diálogo: ¿con qué ayudó Kasia a Lucía?",
  "Gdyby nie ja…",
  ["A encontrar piso.", "A encontrar trabajo.", "A aprender polaco."],
);
b.mc(
  "pl-es-b2-u1a-listen-offer",
  "perceive",
  "Diálogo: ¿cuál es el dilema real de Lucía?",
  "Oferta z Warszawy.",
  [
    "Le han ofrecido un trabajo en Varsovia.",
    "No sabe si comprar un piso.",
    "Quiere volver a España.",
  ],
);
b.tf(
  "pl-es-b2-u1a-listen-train",
  "perceive",
  "Diálogo: según Tomek, a Varsovia se tarda más de cinco horas en tren.",
  "Niecałe trzy godziny.",
  false,
);
b.mc(
  "pl-es-b2-u1a-listen-advice",
  "perceive",
  "Diálogo: ¿qué le aconseja Kasia?",
  "Na twoim miejscu…",
  ["Que vaya a la entrevista.", "Que rechace la oferta.", "Que pida más dinero."],
);
// CONECTAR
b.match(
  "pl-es-b2-u1a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["twoja kolej", "te toca"],
    ["przeprowadzić się", "mudarse"],
    ["odrzucić ofertę", "rechazar una oferta"],
    ["cofnąć czas", "volver atrás en el tiempo"],
  ],
);
b.mc(
  "pl-es-b2-u1a-tesknic",
  "connect",
  "«Te echaremos de menos.» ¿Qué eliges?",
  "Tęsknić za + instrumental.",
  ["Będziemy za tobą tęsknić.", "Będziemy tobie tęsknić.", "Będziemy tęsknić ciebie."],
);
b.mc(
  "pl-es-b2-u1a-grzyb",
  "connect",
  "En el diálogo, ¿qué es grzyb na ścianie?",
  "Grzyb: seta y…",
  ["Moho en la pared.", "Un cuadro de setas.", "Una grieta."],
);
b.tf(
  "pl-es-b2-u1a-kolej",
  "connect",
  "Kolej significa «turno» y también «ferrocarril».",
  "PKP.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u1a-gdyby-form",
  "structure",
  "«Si tuviera tiempo, te ayudaría» (mujer). ¿Qué eliges?",
  "Gdybym + pasado, condicional.",
  [
    "Gdybym miała czas, pomogłabym ci.",
    "Gdybym miałabym czas, pomogłabym ci.",
    "Gdyby miałam czas, pomogłabym ci.",
  ],
);
b.mc(
  "pl-es-b2-u1a-past",
  "structure",
  "«Si entonces lo hubiera sabido, no habría ido» (hombre). ¿Qué eliges?",
  "La misma forma, con wtedy.",
  [
    "Gdybym wtedy wiedział, nie poszedłbym.",
    "Gdybym wtedy wiedziałbym, nie poszedłem.",
    "Jeśli wtedy wiedziałem, nie poszedłbym.",
  ],
);
b.tf(
  "pl-es-b2-u1a-one-form",
  "structure",
  "Gdybym miała czas, pojechałabym puede referirse al presente y también al pasado, según el contexto.",
  "Una forma, dos tiempos.",
  true,
);
b.mc(
  "pl-es-b2-u1a-gdyby-nie",
  "structure",
  "«Si no fuera por ti, no habría encontrado piso» (mujer). ¿Qué eliges?",
  "Gdyby nie + nominativo.",
  [
    "Gdyby nie ty, nie znalazłabym mieszkania.",
    "Gdyby nie ciebie, nie znalazłabym mieszkania.",
    "Gdyby nie tobie, nie znalazłabym mieszkania.",
  ],
);
b.gap(
  "pl-es-b2-u1a-gap-gdyby-nie",
  "structure",
  "Completa con el nominativo: deszcz, korki, ona.",
  "Gdyby nie + nominativo.",
  "Gdyby nie ___, poszlibyśmy na spacer. Gdyby nie ___, byłbym na czas. Gdyby nie ___, nie zdałbym egzaminu.",
  [["deszcz"], ["korki"], ["ona"]],
);
b.mc(
  "pl-es-b2-u1a-real",
  "structure",
  "«Si me llaman mañana, diré que sí» (mujer). ¿Qué eliges?",
  "Real: jeśli + futuro.",
  [
    "Jeśli jutro zadzwonią, zgodzę się.",
    "Jeśli jutro dzwonią, zgodziłabym się.",
    "Gdyby jutro zadzwonią, zgodzę się.",
  ],
);
b.mc("pl-es-b2-u1a-real-or-not", "structure", "¿Qué frase habla de algo imaginado?", "Gdyby.", [
  "Gdybyś się przeprowadziła, odwiedzalibyśmy cię.",
  "Jak się przeprowadzisz, odwiedzimy cię.",
  "Jeśli się przeprowadzisz, odwiedzimy cię.",
]);
b.gap(
  "pl-es-b2-u1a-gap-gdyby-person",
  "structure",
  "Completa gdyby con la persona: tú, nosotros, vosotros.",
  "Gdybyś, gdybyśmy, gdybyście.",
  "___ mogła, co byś zmieniła? ___ mieli więcej czasu, częściej byśmy się widzieli. ___ przyjechali, pokazałabym wam Kraków.",
  [["Gdybyś"], ["Gdybyśmy"], ["Gdybyście"]],
);
b.gap(
  "pl-es-b2-u1a-gap-conditional",
  "structure",
  "Completa con el condicional: pojechać (yo, hombre), musieć (yo, mujer), móc (tú, mujer).",
  "Pasado + by + persona.",
  "Gdybym znał japoński, ___ do Tokio. Gdybym przyjęła ofertę, ___ zostawić Kraków. Gdyby ci się nie spodobało, ___ wrócić.",
  [["pojechałbym"], ["musiałabym"], ["mogłabyś"]],
);
b.tf(
  "pl-es-b2-u1a-jak",
  "structure",
  "Jak będę miał czas, zadzwonię expresa una condición imaginada, como gdyby.",
  "Jak + futuro.",
  false,
);
b.order(
  "pl-es-b2-u1a-order-past",
  "structure",
  "Ordena: Si no hubiera venido a Cracovia, no os habría conocido (mujer).",
  "Gdybym nie…, nie…",
  ["Gdybym nie przyjechała", "do Krakowa,", "nie poznałabym", "was."],
);
b.order(
  "pl-es-b2-u1a-order-visit",
  "structure",
  "Ordena: Si te mudaras, iríamos a verte cada mes.",
  "Gdybyś…, -libyśmy.",
  ["Gdybyś się przeprowadziła,", "odwiedzalibyśmy cię", "co miesiąc."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u1a-to-unreal",
  "transform",
  "Pasa a condición imaginada (hombre): Jeśli będę miał pieniądze, pojadę do Japonii.",
  "Gdybym…, …bym.",
  ["Gdybym miał pieniądze, pojechałbym do Japonii."],
);
b.ta(
  "pl-es-b2-u1a-to-real",
  "transform",
  "Pasa a condición real con jeśli (mujer): Gdyby zadzwonili, zgodziłabym się.",
  "Jeśli + futuro.",
  ["Jeśli zadzwonią, zgodzę się."],
);
b.ta(
  "pl-es-b2-u1a-translate-mayor",
  "transform",
  "Dilo en polaco: Si fuera alcalde, cerraría el centro a los coches (hombre).",
  "Gdybym był…",
  [
    "Gdybym był burmistrzem, zamknąłbym centrum dla samochodów.",
    "Gdybym był prezydentem miasta, zamknąłbym centrum dla samochodów.",
  ],
);
b.ta(
  "pl-es-b2-u1a-translate-thanks",
  "transform",
  "Da las gracias en polaco: Si no fuera por vosotros, no habría aprendido polaco (mujer).",
  "Gdyby nie + nominativo.",
  ["Gdyby nie wy, nie nauczyłabym się polskiego."],
);
b.ta(
  "pl-es-b2-u1a-fix-error",
  "transform",
  "Corrige el error: Gdybym wiedziałbym, powiedziałbym ci.",
  "La persona solo en gdyby.",
  ["Gdybym wiedział, powiedziałbym ci.", "Gdybym wiedział, to bym ci powiedział."],
);
b.ta(
  "pl-es-b2-u1a-translate-past",
  "transform",
  "Dilo en polaco: Si ayer hubiera llovido, nos habríamos quedado en casa.",
  "Gdyby wczoraj…",
  [
    "Gdyby wczoraj padało, zostalibyśmy w domu.",
    "Gdyby wczoraj padał deszcz, zostalibyśmy w domu.",
  ],
);
// SONAR
b.mc("pl-es-b2-u1a-sound-gd", "sound", "¿Cómo empieza gdyby?", "Sin vocal entre g y d.", [
  "[GDY-by], gd de un golpe.",
  "[ge-DY-by], con una e.",
  "[DY-by], sin g.",
]);
b.mc(
  "pl-es-b2-u1a-sound-long",
  "sound",
  "¿Dónde va el acento en pojechalibyśmy?",
  "Donde estaba en el pasado.",
  ["po-je-CHA-li-by-śmy", "po-je-cha-li-BY-śmy", "PO-je-cha-li-by-śmy"],
);
b.tf(
  "pl-es-b2-u1a-sound-group",
  "sound",
  "Gdyby nie ty se pronuncia como un solo grupo: [GDY-by-ñe-ty].",
  "Un solo grupo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u1a-culture-ewa",
  "culture",
  "Texto: ¿qué haría Ewa con un año libre?",
  "Nauczyłabym się żeglować.",
  ["Aprendería a navegar en Masuria.", "Haría el Camino de Santiago.", "Escribiría una novela."],
);
b.mc(
  "pl-es-b2-u1a-culture-agnieszka",
  "culture",
  "Texto: ¿qué frena a Agnieszka para escribir su novela?",
  "Gdyby nie praca…",
  ["El trabajo.", "El miedo.", "Los niños."],
);
b.mc(
  "pl-es-b2-u1a-culture-babcia",
  "culture",
  "¿Para qué se usa Gdyby babcia miała wąsy, to byłaby dziadkiem?",
  "Equivale a «si mi abuela tuviera ruedas…».",
  [
    "Para burlarse de una hipótesis inútil.",
    "Para hablar de la familia.",
    "Para felicitar a la abuela.",
  ],
);
// EXPRESAR
b.write(
  "pl-es-b2-u1a-write-cards",
  "express",
  "Contesta en polaco a tres cartas: Gdzie byś zamieszkał(a), gdybyś mógł / mogła wybrać dowolny kraj? Co byś zmienił(a), gdybyś był(a) prezydentem? Co zrobiłbyś / zrobiłabyś inaczej, gdybyś mógł / mogła cofnąć czas?",
  "Comprueba: gdybym + pasado sin by, condicional con la terminación correcta, una frase sobre el pasado (wtedy…), porque = bo.",
  "Gdybym mogła wybrać dowolny kraj, zamieszkałabym w Portugalii, bo kocham morze, a ludzie są tam bardzo mili. Gdybym była prezydentką, wprowadziłabym darmowy transport dla studentów i dałabym więcej pieniędzy szkołom. Gdybym mogła cofnąć czas, wcześniej zaczęłabym uczyć się polskiego. Gdybym wtedy wiedziała, jak bardzo polubię Kraków, przyjechałabym tu kilka lat wcześniej.",
  ["gdybym + pasado", "condicional", "wtedy… (pasado)", "bo…"],
  50,
  100,
  9,
);
b.write(
  "pl-es-b2-u1a-write-thanks",
  "express",
  "Escribe un mensaje a un amigo o una amiga para darle las gracias por algo importante y cuéntale qué habría pasado sin su ayuda. Termina con un plan real (jeśli…).",
  "Comprueba: gdyby nie ty, gdyby + pasado para el pasado irreal, jeśli + futuro para el plan.",
  "Kasiu, chciałam ci jeszcze raz podziękować. Gdyby nie ty, nie znalazłabym tego mieszkania i pewnie dalej mieszkałabym w tym starym, z grzybem na ścianie. Gdybyś wtedy do mnie nie zadzwoniła, wróciłabym chyba do Hiszpanii. Jeśli w sobotę będziesz miała czas, zapraszam cię na paellę. Ja gotuję! Buziaki, Lucía",
  ["gdyby nie ty", "gdyby + pasado irreal", "jeśli + futuro", "saludo y despedida"],
  40,
  110,
  9,
);
console.log("B2 1A", b.save(), "unit 1 total", renumber(1, PL));
