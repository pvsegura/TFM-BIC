// Cumulative review of B2 units 4–6 (Polish for Spanish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/pl-es-b2-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const r = kit(6, "pl-es-b2-unit-6-impressions", 9900, PL);
const R = "Repaso 4–6. ";
// Unit 4: prefixes with nuance, motion verbs, o mało nie, mieć + participle
r.mc(
  "pl-es-b2-r46-naszukac",
  "review",
  `${R}«Me he hartado de buscar piso» (mujer). ¿Qué eliges?`,
  "Na- + się.",
  ["Naszukałam się mieszkania.", "Wyszukałam się mieszkania.", "Poszukałam się mieszkania."],
);
r.mc(
  "pl-es-b2-r46-od",
  "review",
  `${R}«Llevo tres meses buscando trabajo.» ¿Qué eliges?`,
  "Od + genitivo + presente.",
  [
    "Od trzech miesięcy szukam pracy.",
    "Od trzech miesięcy szukałam pracy.",
    "Przez trzy miesiące szukam pracy.",
  ],
);
r.mc(
  "pl-es-b2-r46-omalo",
  "review",
  `${R}«Estuve a punto de perder el tren» (hombre). ¿Qué eliges?`,
  "O mało + nie.",
  [
    "O mało nie spóźniłem się na pociąg.",
    "O mało spóźniłem się na pociąg.",
    "Prawie nie spóźniłem się na pociąg.",
  ],
);
r.gap(
  "pl-es-b2-r46-gap-motion",
  "review",
  `${R}Completa con el verbo de movimiento con prefijo (mujer, pasado): entrar, salir, acercarse.`,
  "W-, wy-, pod-.",
  "___ do biura o ósmej. ___ z domu bez śniadania. ___ do recepcji i zapytałam o salę.",
  [["Weszłam"], ["Wyszłam"], ["Podeszłam"]],
);
r.tf(
  "pl-es-b2-r46-wpasc",
  "review",
  `${R}Wpadłam na pomysł significa «se me ocurrió una idea».`,
  "Uso figurado.",
  true,
);
r.match(
  "pl-es-b2-r46-match-prefixes",
  "review",
  `${R}Une cada frase con su traducción.`,
  "Unidad 4.",
  [
    ["Rozpakowałam walizki.", "Deshice las maletas."],
    ["Przeczytałam całą książkę.", "Me leí el libro entero."],
    ["Wybuchnął śmiechem.", "Se echó a reír."],
    ["Mam przygotowane odpowiedzi.", "Tengo preparadas las respuestas."],
  ],
);
// Unit 5: concessions
r.mc(
  "pl-es-b2-r46-nawet-jesli",
  "review",
  `${R}No sabes si mañana hará frío. «Aunque haga frío, iremos a la playa.» ¿Qué eliges?`,
  "Posibilidad: futuro.",
  [
    "Nawet jeśli będzie zimno, pójdziemy na plażę.",
    "Chociaż jest zimno, pójdziemy na plażę.",
    "Nawet gdyby będzie zimno, pójdziemy na plażę.",
  ],
);
r.mc(
  "pl-es-b2-r46-mimo",
  "review",
  `${R}«A pesar de la lluvia, salimos.» ¿Qué eliges?`,
  "Mimo + genitivo.",
  ["Mimo deszczu wyszliśmy.", "Mimo deszcz wyszliśmy.", "Mimo że deszczu wyszliśmy."],
);
r.mc(
  "pl-es-b2-r46-chocby",
  "review",
  `${R}«Por mucho que insistas (hombre), no cambiaré de opinión.» ¿Qué eliges?`,
  "Choćby + pasado.",
  [
    "Choćbyś nie wiem jak nalegał, nie zmienię zdania.",
    "Choćby nie wiem jak nalegasz, nie zmienię zdania.",
    "Choćbyś nie wiem jak nalegał, nie zmienię nic zdania.",
  ],
);
r.gap(
  "pl-es-b2-r46-gap-concessions",
  "review",
  `${R}Completa: nawet gdyby (yo, mujer), mimo że, cokolwiek.`,
  "Unidad 5.",
  "___ była bogata, nie mieszkałabym w pałacu. ___ dużo się uczyłam, nie zdałam. ___ się stanie, zadzwoń.",
  [["Nawet gdybym"], ["Mimo że", "Chociaż", "Choć"], ["Cokolwiek"]],
);
r.mc(
  "pl-es-b2-r46-a-przeciez",
  "review",
  `${R}«Pasé frío, y eso que llevaba abrigo» (mujer). ¿Qué eliges?`,
  "Y eso que.",
  [
    "Zmarzłam, a przecież miałam płaszcz.",
    "Zmarzłam, i tak miałam płaszcz.",
    "Zmarzłam, nawet gdybym miała płaszcz.",
  ],
);
r.tf(
  "pl-es-b2-r46-kolwiek",
  "review",
  `${R}Co kolwiek, separado, es la forma correcta.`,
  "Se escribe junto.",
  false,
);
r.ta(
  "pl-es-b2-r46-to-bez-wzgledu",
  "review",
  `${R}Dilo en polaco: Cueste lo que cueste, lo compro.`,
  "Bez względu na to, ile…",
  [
    "Bez względu na to, ile kosztuje, kupuję to.",
    "Bez względu na to, ile kosztuje, kupię to.",
    "Kupię to, bez względu na to, ile kosztuje.",
  ],
);
// Unit 6: change, impressions
r.mc(
  "pl-es-b2-r46-zostac",
  "review",
  `${R}«Después de años de estudio se hizo abogada.» ¿Qué eliges?`,
  "Zostać + instrumental.",
  [
    "Po latach nauki została prawniczką.",
    "Po latach nauki została prawniczka.",
    "Po latach nauki zrobiła się prawniczką.",
  ],
);
r.mc(
  "pl-es-b2-r46-zrobilo",
  "review",
  `${R}«Se ha hecho de noche y empieza a hacer frío.» ¿Qué eliges?`,
  "Impersonal + adverbio.",
  ["Zrobiło się ciemno i zimno.", "Zrobiła się ciemna i zimna.", "Stało się ciemne i zimne."],
);
r.match(
  "pl-es-b2-r46-match-change",
  "review",
  `${R}Une cada frase con su traducción.`,
  "Verbos de cambio e impresiones.",
  [
    ["Zbladł.", "Se puso pálido."],
    ["Wyłysiał.", "Se quedó calvo."],
    ["Okazał się świetnym szefem.", "Resultó ser un jefe estupendo."],
    ["Uchodzi za geniusza.", "Tiene fama de genio."],
  ],
);
r.gap(
  "pl-es-b2-r46-gap-instr",
  "review",
  `${R}Completa con la forma correcta: gwiazda (instrumental), dobry lekarz (instrumental), mądry człowiek (acusativo tras za).`,
  "Instrumental o za + acusativo.",
  "Stała się ___ internetu. Okazał się dobrym ___. Uważam go za mądrego ___.",
  [["gwiazdą"], ["lekarzem"], ["człowieka"]],
);
r.mc(
  "pl-es-b2-r46-odbyc",
  "review",
  `${R}«La reunión es (se celebra) en la sala 3.» ¿Qué eliges?`,
  "Evento.",
  [
    "Spotkanie odbędzie się w sali 3.",
    "Spotkanie znajduje się w sali 3.",
    "Spotkanie okaże się w sali 3.",
  ],
);
r.tf(
  "pl-es-b2-r46-delegacja",
  "review",
  `${R}Jest w delegacji significa «está de viaje de trabajo».`,
  "Być w + locativo.",
  true,
);
r.tf(
  "pl-es-b2-r46-wydaje",
  "review",
  `${R}Okazał się dobry lekarz es una frase correcta.`,
  "Instrumental.",
  false,
);
r.ta(
  "pl-es-b2-r46-to-zwolnienie",
  "review",
  `${R}Dilo en polaco: Marek está de baja y Ewa está de vacaciones.`,
  "Być na + locativo.",
  [
    "Marek jest na zwolnieniu, a Ewa jest na urlopie.",
    "Marek jest na zwolnieniu, a Ewa na urlopie.",
    "Marek jest na L4, a Ewa jest na urlopie.",
  ],
);
r.ta(
  "pl-es-b2-r46-fix-error",
  "review",
  `${R}Corrige los errores: Został lekarz, a potem stał się dyrektor szpitala.`,
  "Instrumental.",
  [
    "Został lekarzem, a potem stał się dyrektorem szpitala.",
    "Został lekarzem, a potem został dyrektorem szpitala.",
  ],
);
r.order(
  "pl-es-b2-r46-order",
  "review",
  `${R}Ordena: Al principio parecía severo, pero aunque llovía vino a la fiesta y resultó ser muy simpático.`,
  "Unidades 5 y 6.",
  [
    "Na początku wydawał się surowy,",
    "ale mimo deszczu",
    "przyszedł na imprezę",
    "i okazał się bardzo miły.",
  ],
);
r.write(
  "pl-es-b2-r46-write-letter",
  "review",
  `${R}Escribe en polaco un correo a un amigo al que no ves desde hace tiempo: cuánto tiempo llevas haciendo algo, qué estuvo a punto de pasar, cómo has cambiado tú y la gente de tu alrededor, y qué harás a pesar de los obstáculos.`,
  "Comprueba: od + genitivo + presente, o mało nie…, zostać / stać się + instrumental, zrobić się, wydawać się / okazać się, nawet jeśli / choćby…",
  "Cześć, Tomek! Od czterech miesięcy mieszkam w Warszawie i jestem zachwycona. W maju o mało nie wróciłam do Krakowa, ale w końcu znalazłam pracę i mieszkanie. Lucía mówi, że zrobiłam się bardzo warszawska. Szef na początku wydawał się surowy, ale okazał się świetnym człowiekiem. Ewa została wegetarianką, a Marek jest na zwolnieniu. Choćby mnie nie wiem jak prosili, nie wracam do Krakowa. Nawet jeśli będzie padać, przyjedź do mnie jesienią. Ściskam, Kasia",
  [
    "od + genitivo / o mało nie",
    "zostać / zrobić się",
    "wydawać się / okazać się",
    "nawet jeśli / choćby",
  ],
  60,
  130,
  10,
);
console.log("B2 review 4-6 saved", r.save(), "unit 6 total", renumber(6, PL));
