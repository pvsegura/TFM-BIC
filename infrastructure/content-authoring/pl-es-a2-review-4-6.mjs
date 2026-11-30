// Polish for Spanish speakers — cumulative review of A2 units 4–6, printed at the end of unit 6 in
// the workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/pl-es-a2-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";
const PL = { language: "pl", instruction: "es", level: "a2" };
const r = kit(6, "pl-es-a2-unit-6-office", 9900, PL);
const R = "Repaso 4–6. ";
r.gap(
  "pl-es-a2-r46-habits",
  "review",
  `${R}Completa con el pasado imperfectivo (habla una mujer).`,
  "Costumbres → imperfectivo: mieszkałam, jeździłam, byłam.",
  "Kiedy byłam mała, ___ (mieszkać) na wsi, co roku ___ (jeździć) nad morze i ___ (być) bardzo nieśmiała.",
  [["mieszkałam"], ["jeździłam"], ["byłam"]],
);
r.mc(
  "pl-es-a2-r46-nie-bylo",
  "review",
  `${R}«No había teléfonos móviles.» ¿Qué eliges?`,
  "Nie było + genitivo.",
  ["Nie było komórek.", "Nie były komórki.", "Nie był komórek."],
);
r.mc(
  "pl-es-a2-r46-habit",
  "review",
  `${R}«Todos los domingos íbamos a casa de la abuela» (a pie, grupo con hombres).`,
  "Costumbre a pie → chodzić.",
  [
    "Co niedzielę chodziliśmy do babci.",
    "Co niedzielę szliśmy do babci.",
    "Co niedzielę poszliśmy do babci.",
  ],
);
r.gap(
  "pl-es-a2-r46-then-now",
  "review",
  `${R}Completa: kiedyś + pasado, teraz + presente (habla un hombre).`,
  "Kiedyś pracowałem; teraz pracuję.",
  "Kiedyś ___ (pracować) w banku, a teraz ___ (pracować) w hotelu.",
  [["pracowałem"], ["pracuję"]],
);
r.mc("pl-es-a2-r46-juz-nie", "review", `${R}Has dejado de fumar. ¿Qué dices?`, "Ya no = już nie.", [
  "Już nie palę.",
  "Jeszcze nie palę.",
  "Nadal nie paliłem.",
]);
r.gap(
  "pl-es-a2-r46-coraz",
  "review",
  `${R}Completa con el genitivo.`,
  "Coraz więcej / mniej + genitivo.",
  "Jest coraz więcej ___ (turyści) i coraz mniej ___ (sklepy).",
  [["turystów"], ["sklepów"]],
);
r.mc(
  "pl-es-a2-r46-chcialbym",
  "review",
  `${R}Javier llama a un hotel. ¿Cómo empieza con cortesía?`,
  "Hombre: chciałbym.",
  ["Chciałbym zarezerwować pokój.", "Chciałabym zarezerwować pokój.", "Chcę pokój."],
);
r.gap(
  "pl-es-a2-r46-brakuje",
  "review",
  `${R}Completa con el genitivo después de brakuje.`,
  "Brakuje + genitivo.",
  "Brakuje jednego ___ (ręcznik) i dwóch ___ (poduszki).",
  [["ręcznika"], ["poduszek"]],
);
r.mc(
  "pl-es-a2-r46-dates",
  "review",
  `${R}¿Cómo se dice «del 10 al 13 de marzo»?`,
  "Od… do… + ordinales en genitivo.",
  [
    "od dziesiątego do trzynastego marca",
    "od dziesięć do trzynaście marzec",
    "od dziesiąty do trzynasty marca",
  ],
);
r.mc(
  "pl-es-a2-r46-nie-ma",
  "review",
  `${R}«No hay agua caliente.» ¿Qué eliges?`,
  "Nie ma + genitivo.",
  ["Nie ma ciepłej wody.", "Nie jest ciepła woda.", "Nie działa ciepłej wody."],
);
r.gap(
  "pl-es-a2-r46-story",
  "review",
  `${R}Completa la historia: fondo imperfectivo, hechos perfectivos (habla una mujer).`,
  "Było (fondo), robiłam (en curso), zgubiłam / podszedł (hechos).",
  "___ (być) bardzo zimno. Kiedy ___ (robić) zdjęcia, ___ (zgubić) portfel. Nagle ___ (podejść) strażnik.",
  [["Było"], ["robiłam"], ["zgubiłam"], ["podszedł"]],
);
r.mc(
  "pl-es-a2-r46-nagle",
  "review",
  `${R}«De repente se fue la luz.» ¿Qué eliges?`,
  "Nagle + perfectivo.",
  ["Nagle zgasło światło.", "Nagle gasło światło.", "Nagle gaśnie światło wczoraj."],
);
r.mc(
  "pl-es-a2-r46-interrupted",
  "review",
  `${R}«Estábamos en casa cuando sonó el teléfono.» ¿Qué eliges?`,
  "Imperfectivo (fondo) + kiedy + perfectivo (hecho).",
  [
    "Byliśmy w domu, kiedy zadzwonił telefon.",
    "Byliśmy w domu, kiedy dzwonił telefon nagle.",
    "Będziemy w domu, kiedy zadzwonił telefon.",
  ],
);
r.gap(
  "pl-es-a2-r46-instrumental",
  "review",
  `${R}Completa la profesión.`,
  "Być + instrumental; jako + nominativo.",
  "Jestem ___ (nauczycielka), ale teraz pracuję jako ___ (tłumaczka).",
  [["nauczycielką"], ["tłumaczka"]],
);
r.mc(
  "pl-es-a2-r46-od",
  "review",
  `${R}«Vivo en Gdańsk desde hace dos años» (y sigues allí).`,
  "Presente + od + genitivo.",
  [
    "Od dwóch lat mieszkam w Gdańsku.",
    "Od dwóch lat mieszkałem w Gdańsku.",
    "Przez dwa lata mieszkam w Gdańsku.",
  ],
);
r.mc(
  "pl-es-a2-r46-umiec",
  "review",
  `${R}«Sé nadar, pero hoy no puedo.» ¿Qué eliges?`,
  "Umieć = saber hacer; móc = poder.",
  [
    "Umiem pływać, ale dziś nie mogę.",
    "Mogę pływać, ale dziś nie umiem.",
    "Umiem pływać, ale dziś nie umiem.",
  ],
);
r.mc(
  "pl-es-a2-r46-phone",
  "review",
  `${R}Un cliente pide hablar con el director. ¿Qué dices primero?`,
  "Lo educado es preguntar con quién se habla.",
  ["Z kim rozmawiam?", "Kim jesteś?", "Czego pan chce?"],
);
r.mc(
  "pl-es-a2-r46-email",
  "review",
  `${R}¿Qué inicio de correo formal es correcto en polaco?`,
  "Coma y minúscula.",
  [
    "Szanowny Panie, / piszę w sprawie rezerwacji.",
    "Szanowny Panie: / Piszę w sprawie rezerwacji.",
    "Drogi Panie: / Piszę w sprawie rezerwacji.",
  ],
);
r.order(
  "pl-es-a2-r46-order",
  "review",
  `${R}Ordena: Antes no había metro.`,
  "Kiedyś + nie było + metra.",
  ["Kiedyś", "nie było", "metra."],
);
r.ta(
  "pl-es-a2-r46-translate-1",
  "review",
  `${R}Escribe en polaco (habla una mujer): De niña tenía un perro.`,
  "Jako dziecko miałam psa.",
  ["Jako dziecko miałam psa.", "Kiedy byłam mała, miałam psa.", "W dzieciństwie miałam psa."],
);
r.ta(
  "pl-es-a2-r46-translate-2",
  "review",
  `${R}Escribe en polaco: Sigo viviendo en la misma calle.`,
  "Nadal mieszkam na tej samej ulicy.",
  [
    "Wciąż mieszkam na tej samej ulicy.",
    "Nadal mieszkam na tej samej ulicy.",
    "Ciągle mieszkam na tej samej ulicy.",
  ],
);
r.ta(
  "pl-es-a2-r46-translate-3",
  "review",
  `${R}Escribe en polaco: El radiador no calienta.`,
  "Kaloryfer nie grzeje.",
  ["Kaloryfer nie grzeje."],
);
r.ta(
  "pl-es-a2-r46-translate-4",
  "review",
  `${R}Escribe en polaco (habla un hombre): Trabajo como recepcionista.`,
  "Pracuję jako recepcjonista.",
  ["Pracuję jako recepcjonista."],
);
r.write(
  "pl-es-a2-r46-write",
  "review",
  `${R}Escribe un texto sobre ti en tres partes: cómo era tu infancia (imperfectivo), una pequeña historia de viaje con fondo y hechos, y desde cuándo haces lo que haces ahora (od + genitivo).`,
  "Comprueba: kiedy byłem mały / byłam mała…; było…, kiedy…, nagle…; od… mieszkam / pracuję…",
  "Kiedy byłem mały, mieszkałem w Kadyksie i codziennie grałem w piłkę na plaży. Zeszłego lata byłem w Gdańsku: było zimno i padał deszcz, a kiedy spacerowaliśmy po Starym Mieście, nagle zgubiłem parasol. Od roku mieszkam w Warszawie i od pół roku pracuję jako kelner.",
  ["infancia", "historia con fondo y hechos", "od + genitivo"],
  40,
  120,
  9,
);
console.log("review 4-6 saved", r.save(), "unit 6 total", renumber(6, PL));
