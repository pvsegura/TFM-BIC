// Cumulative review of B1 units 1–3 (Polish for Spanish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/pl-es-b1-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const r = kit(3, "pl-es-b1-unit-3-rules", 9900, PL);
const R = "Repaso 1–3. ";
// Unit 1: aspect in a story, anteriority, prefixed motion, duration and result
r.mc(
  "pl-es-b1-r13-earlier",
  "review",
  `${R}«Cuando llegamos, la película ya había empezado.» ¿Qué eliges?`,
  "Acción anterior y completa: już + perfectivo.",
  [
    "Kiedy przyszliśmy, film już się zaczął.",
    "Kiedy przyszliśmy, film już się zaczynał.",
    "Kiedy przychodziliśmy, film już się zacznie.",
  ],
);
r.gap(
  "pl-es-b1-r13-story",
  "review",
  `${R}Elige el aspecto (habla una mujer): szłam / poszłam, zobaczyłam / widziałam, siedział / usiadł.`,
  "Acción en curso, hecho repentino y descripción.",
  "___ przez park, kiedy nagle ___ psa. Pies ___ pod drzewem i był sam.",
  [["Szłam"], ["zobaczyłam"], ["siedział"]],
);
r.gap(
  "pl-es-b1-r13-enter",
  "review",
  `${R}Completa en pasado: wejść (Ania), wyjść (Tomek), podejść (goście, grupo mixto).`,
  "Femenino -szła, masculino -szedł, plural -szli.",
  "Ania ___ do sali. Tomek ___ z kuchni. Goście ___ do stołu.",
  [["weszła"], ["wyszedł"], ["podeszli"]],
);
r.mc(
  "pl-es-b1-r13-duration",
  "review",
  `${R}«Escribí la carta en una hora (y la terminé)» (habla un hombre). ¿Qué eliges?`,
  "Resultado y tiempo empleado.",
  ["Napisałem list w godzinę.", "Pisałem list w godzinę.", "Napisałem list od godziny."],
);
r.mc(
  "pl-es-b1-r13-about-to",
  "review",
  `${R}«Estaba a punto de salir cuando llamaste» (habla un hombre a una mujer). ¿Qué eliges?`,
  "Último instante: już + mieć en pasado + infinitivo.",
  [
    "Już miałem wyjść, kiedy zadzwoniłaś.",
    "Już wyszedłem, kiedy zadzwoniłaś.",
    "Już mam wyjść, kiedy zadzwoniłaś.",
  ],
);
r.gap(
  "pl-es-b1-r13-linkers",
  "review",
  `${R}Completa con: po, zanim, aż, gdy tylko.`,
  "Uno va con sustantivo; los demás, con verbo conjugado.",
  "___ kolacji graliśmy w karty. ___ wyszłam z domu, zgasiłam światło. Czekaliśmy, ___ przestało padać. ___ otworzyłam drzwi, kot uciekł.",
  [["Po"], ["Zanim"], ["aż"], ["Gdy tylko"]],
);
r.mc(
  "pl-es-b1-r13-reaction",
  "review",
  `${R}Un amigo dice: Zgubiłem portfel, ale sąsiadka go znalazła. ¿Cómo reaccionas?`,
  "La historia acaba bien.",
  ["Całe szczęście!", "Ale wstyd!", "Smacznego!"],
);
r.order(
  "pl-es-b1-r13-order-wrong-train",
  "review",
  `${R}Ordena: Resulta que me había equivocado de salón (habla un hombre).`,
  "Okazało się, coma, że.",
  ["Okazało", "się,", "że", "pomyliłem", "sale."],
);
// Unit 2: żeby, życzyć, future time clauses, zostać
r.gap(
  "pl-es-b1-r13-zeby",
  "review",
  `${R}Completa con żebym, żebyś, żeby o żebyście.`,
  "La persona está en la conjunción.",
  "Chcę, ___ (ty) wróciła. Mama chce, ___ (ja) zadzwonił. Chcemy, ___ (wy) przyszli. Chcę, ___ Ania była szczęśliwa.",
  [["żebyś"], ["żebym"], ["żebyście"], ["żeby"]],
);
r.mc(
  "pl-es-b1-r13-hope",
  "review",
  `${R}«Espero que vengáis a mi boda.» ¿Qué eliges?`,
  "Mieć nadzieję pide że + futuro.",
  [
    "Mam nadzieję, że przyjedziecie na mój ślub.",
    "Mam nadzieję, żebyście przyjechali na mój ślub.",
    "Mam nadzieję przyjechać wam na mój ślub.",
  ],
);
r.match(
  "pl-es-b1-r13-match-wishes",
  "review",
  `${R}Relaciona la situación con el deseo.`,
  "Muchas de estas fórmulas van en genitivo.",
  [
    ["Alguien tiene un examen.", "Powodzenia!"],
    ["Alguien tiene gripe.", "Wracaj do zdrowia!"],
    ["Alguien se va de viaje.", "Szczęśliwej podróży!"],
    ["Alguien cumple años.", "Wszystkiego najlepszego!"],
  ],
);
r.gap(
  "pl-es-b1-r13-zyczyc",
  "review",
  `${R}Completa en genitivo: szczęście, zdrowie, miłość.`,
  "Życzyć + dativo + genitivo.",
  "Życzę ci ___ w nowej pracy. Życzymy babci dużo ___. Życzę wam ___ na całe życie.",
  [["szczęścia"], ["zdrowia"], ["miłości"]],
);
r.mc(
  "pl-es-b1-r13-kiedy",
  "review",
  `${R}«Cuando tenga tiempo, te llamaré» (habla una mujer). ¿Qué eliges?`,
  "Futuro en las dos partes.",
  [
    "Kiedy będę miała czas, zadzwonię do ciebie.",
    "Kiedy mam czas, zadzwonię do ciebie.",
    "Kiedy miałabym czas, zadzwonię do ciebie.",
  ],
);
r.mc(
  "pl-es-b1-r13-dopoki",
  "review",
  `${R}«No saldrás hasta que termines.» ¿Qué eliges?`,
  "«Hasta que» lleva negación en polaco.",
  [
    "Nie wyjdziesz, dopóki nie skończysz.",
    "Nie wyjdziesz, dopóki skończysz.",
    "Nie wyjdziesz, kiedy nie skończysz.",
  ],
);
r.ta(
  "pl-es-b1-r13-translate-return",
  "review",
  `${R}Escribe en polaco (a una mujer): Quiero que vuelvas pronto. (pronto = szybko)`,
  "Żebyś + forma en -ła.",
  ["Chcę, żebyś szybko wróciła.", "Chcę, żebyś wróciła szybko."],
);
r.ta(
  "pl-es-b1-r13-translate-pilot",
  "review",
  `${R}Escribe en polaco: Mi hermano quiere ser piloto. (usa zostać)`,
  "Pilot en instrumental.",
  ["Mój brat chce zostać pilotem.", "Brat chce zostać pilotem."],
);
// Unit 3: advice, prohibitions and warnings
r.gap(
  "pl-es-b1-r13-advice",
  "review",
  `${R}Completa con odpocząć: infinitivo o forma en -ł (a un hombre).`,
  "Con żebyś, forma en -ł; sin żebyś, infinitivo.",
  "Radzę ci ___. Ważne, żebyś ___. Po pracy warto ___.",
  [["odpocząć"], ["odpoczął"], ["odpocząć"]],
);
r.mc(
  "pl-es-b1-r13-dative",
  "review",
  `${R}«Le aconsejo que vaya al médico» (a una señora). ¿Qué eliges?`,
  "Radzić pide dativo.",
  [
    "Radzę pani pójść do lekarza.",
    "Radzę panią pójść do lekarza.",
    "Radzę pani, że pójdzie do lekarza.",
  ],
);
r.match(
  "pl-es-b1-r13-match-negative",
  "review",
  `${R}Relaciona la petición con su prohibición.`,
  "Cambian el aspecto y el caso.",
  [
    ["Otwórz okno.", "Nie otwieraj okna."],
    ["Powiedz mu to.", "Nie mów mu tego."],
    ["Weź klucz.", "Nie bierz klucza."],
    ["Kup chleb.", "Nie kupuj chleba."],
  ],
);
r.mc(
  "pl-es-b1-r13-warning",
  "review",
  `${R}«¡No pierdas el pasaporte!» ¿Qué eliges?`,
  "Es un aviso: perfectivo.",
  ["Nie zgub paszportu!", "Nie gub paszport!", "Nie wolno zgubić paszport!"],
);
r.ta(
  "pl-es-b1-r13-to-negative",
  "review",
  `${R}Conviértelo en prohibición: Zamknij drzwi.`,
  "Zamykać; drzwi no cambia en genitivo.",
  ["Nie zamykaj drzwi."],
);
r.mc(
  "pl-es-b1-r13-sign",
  "review",
  `${R}En una puerta pone Zakaz wstępu. ¿Qué significa?`,
  "Zakaz + genitivo.",
  ["Prohibido el paso.", "Prohibido fumar.", "No tocar."],
);
r.tf(
  "pl-es-b1-r13-tf-infinitive",
  "review",
  `${R}A un niño que toca un cuadro se le dice Nie dotykać!`,
  "Esa es la forma de los carteles; a una persona se le dice nie dotykaj.",
  false,
);
r.write(
  "pl-es-b1-r13-write-friend",
  "review",
  `${R}Un amigo te ha contado su día de mala suerte y te pide consejo. Contéstale: cuenta una historia parecida, aconséjale y deséale algo bueno.`,
  "Comprueba: los dos aspectos en la historia; radzę ci… o lepiej, żebyś…; una prohibición en imperfectivo; kiedy + futuro; un deseo con oby o en genitivo.",
  "Cześć, Nico! Co za dzień! Mnie też się coś takiego przydarzyło. Szłam na rozmowę o pracę i kiedy weszłam do biura, zobaczyłam, że mam na nogach dwa różne buty. W końcu dostałam tę pracę! Więc nie martw się tak. Radzę ci zadzwonić do szefa i wszystko wyjaśnić. Nie pisz maila: lepiej, żebyś z nim porozmawiał. Kiedy wszystko się skończy, opowiedz mi o tym. Powodzenia i oby jutro był nudny dzień! Ściskam, Eva.",
  ["historia con los dos aspectos", "un consejo", "una prohibición", "un deseo"],
  50,
  130,
  10,
);
console.log("B1 review 1-3 saved", r.save(), "unit 3 total", renumber(3, PL));
