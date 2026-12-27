// Cumulative review of B2 units 1–3 (Spanish for Polish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/b2-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const r = kit(3, "es-b2-unit-3-appearances", 1000, B2);
const R = "Powtórka 1–3. ";
// Unit 1: present hypotheses, ojalá
r.mc(
  "es-b2-r13-hypothesis",
  "review",
  `${R}„Gdybym miała więcej czasu, nauczyłabym się grać na gitarze.” Co wybierasz?`,
  "Si + imperfecto de subjuntivo, condicional.",
  [
    "Si tuviera más tiempo, aprendería a tocar la guitarra.",
    "Si tendría más tiempo, aprendería a tocar la guitarra.",
    "Si tengo más tiempo, aprendería a tocar la guitarra.",
  ],
);
r.gap(
  "es-b2-r13-gap-hypothesis",
  "review",
  `${R}Uzupełnij: ser (yo), poder (nosotros), ir (tú).`,
  "Imperfecto de subjuntivo; ser i ir mają tę samą formę.",
  "Si ___ tú, no lo haría. Si ___, viajaríamos más. Si ___ a Valencia, ¿dónde vivirías?",
  [
    ["fuera", "fuese"],
    ["pudiéramos", "pudiésemos"],
    ["fueras", "fueses"],
  ],
);
r.mc(
  "es-b2-r13-ojala",
  "review",
  `${R}Jest poniedziałek i pada. Które życzenie jest niemożliwe?`,
  "Ojalá + imperfecto de subjuntivo.",
  ["Ojalá fuera viernes.", "Ojalá haga sol mañana.", "Ojalá me llamen esta semana."],
);
r.mc(
  "es-b2-r13-me-gustaria",
  "review",
  `${R}„Chciałabym, żebyś przyjechał na moje urodziny.” Co wybierasz?`,
  "Me gustaría que + imperfecto de subjuntivo.",
  [
    "Me gustaría que vinieras a mi cumpleaños.",
    "Me gustaría que vienes a mi cumpleaños.",
    "Me gustaría venir tú a mi cumpleaños.",
  ],
);
r.tf(
  "es-b2-r13-hablara",
  "review",
  `${R}Si hablara más despacio znaczy to samo co Si hablará más despacio.`,
  "Akcent zmienia czas.",
  false,
);
// Unit 2: correlation, decir que
r.mc(
  "es-b2-r13-pidio",
  "review",
  `${R}„Szef poprosił, żebym przygotowała raport.” Co wybierasz?`,
  "Pasado + que + imperfecto de subjuntivo.",
  [
    "El jefe me pidió que preparara el informe.",
    "El jefe me pidió que prepare el informe.",
    "El jefe me pidió que preparaba el informe.",
  ],
);
r.match(
  "es-b2-r13-match-decir",
  "review",
  `${R}Połącz zdanie z jego znaczeniem.`,
  "Informacja czy polecenie?",
  [
    ["Me dijo que llegaba tarde.", "Powiedział, że się spóźni."],
    ["Me dijo que llegara pronto.", "Powiedział, żebym przyszedł wcześnie."],
    ["Me dijo que estaba cansada.", "Powiedziała, że jest zmęczona."],
    ["Me dijo que descansara.", "Powiedziała, żebym odpoczął."],
  ],
);
r.gap(
  "es-b2-r13-gap-feelings",
  "review",
  `${R}Uzupełnij: interrumpir (la gente), contestar (ellos), entender (ellos).`,
  "Uczucia i cel w przeszłości.",
  "Me molestaba que la gente ___. Me sorprendió que me ___ en inglés. Hablaba despacio para que me ___.",
  [
    ["interrumpiera", "interrumpiese"],
    ["contestaran", "contestasen"],
    ["entendieran", "entendiesen"],
  ],
);
r.mc(
  "es-b2-r13-te-pido",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Teraźniejszość → presente de subjuntivo.",
  ["Te pido que me ayudes.", "Te pido que me ayudaras.", "Te pido que me ayudarás."],
);
r.mc(
  "es-b2-r13-no-creia",
  "review",
  `${R}„Nie wierzyłam, że to będzie takie łatwe.” Co wybierasz?`,
  "No creía que + subjuntivo.",
  ["No creía que fuera tan fácil.", "No creía que era tan fácil.", "Creía que no fuera tan fácil."],
);
r.ta(
  "es-b2-r13-report",
  "review",
  `${R}Przekaż polecenie z wczoraj: „No llegues tarde”, me dijo mi madre. → Mi madre me dijo que…`,
  "No + imperfecto de subjuntivo.",
  ["Mi madre me dijo que no llegara tarde.", "Mi madre me dijo que no llegase tarde."],
);
// Unit 3: past hypotheses, como si
r.mc(
  "es-b2-r13-past-hypothesis",
  "review",
  `${R}„Gdybym przeczytała umowę, nie podpisałabym jej” (o przeszłości). Co wybierasz?`,
  "Si + hubiera…, habría…",
  [
    "Si hubiera leído el contrato, no lo habría firmado.",
    "Si leyera el contrato, no lo firmaría.",
    "Si habría leído el contrato, no lo hubiera firmado.",
  ],
);
r.gap(
  "es-b2-r13-gap-past",
  "review",
  `${R}Uzupełnij: venir (tú), poder (tú), decir (yo).`,
  "Hubiera + imiesłów, habría + imiesłów.",
  "Si ___ antes, ___ ver el piso. De haberlo sabido, te lo ___.",
  [
    ["hubieras venido", "hubieses venido"],
    ["habrías podido", "hubieras podido"],
    ["habría dicho", "hubiera dicho"],
  ],
);
r.mc(
  "es-b2-r13-mixed",
  "review",
  `${R}„Gdybym nie podpisała umowy, teraz mogłabym się wyprowadzić.” Co wybierasz?`,
  "Przeszłość → teraz.",
  [
    "Si no hubiera firmado el contrato, ahora podría irme.",
    "Si no firmara el contrato, ahora habría podido irme.",
    "Si no habría firmado el contrato, ahora podría irme.",
  ],
);
r.mc(
  "es-b2-r13-ojala-hubiera",
  "review",
  `${R}Żałujesz, że nie posłuchałaś rady. Co mówisz?`,
  "Ojalá + hubiera.",
  ["Ojalá le hubiera hecho caso.", "Ojalá le haga caso.", "Ojalá le habría hecho caso."],
);
r.gap(
  "es-b2-r13-gap-como-si",
  "review",
  `${R}Uzupełnij: ser (él), pasar (nada), conocer (ella, me).`,
  "Como si + imperfecto lub pluscuamperfecto de subjuntivo.",
  "Habla como si ___ el jefe. Siguió como si no ___ nada. Me miró como si no me ___.",
  [
    ["fuera", "fuese"],
    ["hubiera pasado", "hubiese pasado"],
    ["conociera", "conociese"],
  ],
);
r.mc(
  "es-b2-r13-parece",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Twierdzenie: indicativo; przeczenie: subjuntivo.",
  ["No parece que esté enfadada.", "No parece que está enfadada.", "Parece que esté enfadada."],
);
r.ta(
  "es-b2-r13-deberia",
  "review",
  `${R}Powiedz po hiszpańsku: Powinnam była zadzwonić do niego wcześniej.`,
  "Debería haber + imiesłów.",
  [
    "Debería haberlo llamado antes.",
    "Tendría que haberlo llamado antes.",
    "Debería haberle llamado antes.",
  ],
);
r.ta(
  "es-b2-r13-como-si-translate",
  "review",
  `${R}Powiedz po hiszpańsku: Mówisz, jakbyś wszystko wiedział.`,
  "Como si + imperfecto de subjuntivo.",
  [
    "Hablas como si lo supieras todo.",
    "Hablas como si supieras todo.",
    "Hablas como si lo supieses todo.",
  ],
);
// Vocabulary and expressions across units 1–3
r.match(
  "es-b2-r13-match-expressions",
  "review",
  `${R}Połącz wyrażenie z sytuacją.`,
  "Wyrażenia z jednostek 1–3.",
  [
    ["¡Quién pudiera!", "Ktoś opowiada o urlopie na Malediwach."],
    ["¡Enhorabuena!", "Przyjaciółka dostała nową pracę."],
    ["Lo hecho, hecho está.", "Ktoś żałuje błędu, którego nie da się naprawić."],
    ["¡Como si fuera tan fácil!", "Ktoś mówi, że nauczysz się polskiego w miesiąc."],
  ],
);
r.mc(
  "es-b2-r13-hacer-caso",
  "review",
  `${R}Co znaczy Nunca me haces caso?`,
  "Hacer caso a alguien.",
  ["Nigdy mnie nie słuchasz.", "Nigdy mnie nie odwiedzasz.", "Nigdy nie robisz mi przysługi."],
);
r.order(
  "es-b2-r13-order",
  "review",
  `${R}Ułóż: Gdybym wiedziała, że tu jest almuerzo, przyniosłabym kanapkę.`,
  "Si + hubiera…, habría…",
  ["Si hubiera sabido", "que aquí se almuerza,", "habría traído", "un bocadillo."],
);
r.tf(
  "es-b2-r13-de-haber",
  "review",
  `${R}De haberlo sabido, no habría venido znaczy to samo co Si lo hubiera sabido, no habría venido.`,
  "De + haber + imiesłów.",
  true,
);
r.write(
  "es-b2-r13-write-letter",
  "review",
  `${R}Napisz list do siebie sprzed pięciu lat: czego żałujesz, co ci wtedy radzono, o czym marzysz teraz i jaki był twój pierwszy szok w nowym miejscu.`,
  "Sprawdź: si hubiera…, habría…; me aconsejaron que + imperfecto de subjuntivo; ojalá + imperfecto de subjuntivo; me sorprendió que…; como si…",
  "Querida Ola de hace cinco años: si hubieras estudiado más español en Cracovia, los primeros meses en Madrid habrían sido más fáciles. Todos te aconsejaron que practicaras con nativos, pero tú preferías las series. Te sorprendió que la gente hablara tan rápido y que nadie te dejara terminar, como si tuvieran prisa por todo. Hoy vives en Valencia y eres feliz. Ojalá pudieras verte ahora: te reirías de tus miedos. Un abrazo, Ola.",
  [
    "si hubiera…, habría…",
    "me aconsejaron que",
    "ojalá + imperfecto",
    "me sorprendió que / como si",
  ],
  60,
  130,
  10,
);
console.log("B2 review 1-3 saved", r.save(), "unit 3 total", renumber(3, B2));
