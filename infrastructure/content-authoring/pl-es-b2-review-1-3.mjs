// Cumulative review of B2 units 1–3 (Polish for Spanish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/pl-es-b2-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const r = kit(3, "pl-es-b2-unit-3-appearances", 9900, PL);
const R = "Repaso 1–3. ";
// Unit 1: gdyby, jeśli, wishes
r.mc(
  "pl-es-b2-r13-gdyby",
  "review",
  `${R}«Si tuviera más tiempo, aprendería a tocar la guitarra» (mujer). ¿Qué eliges?`,
  "Gdybym + pasado, condicional.",
  [
    "Gdybym miała więcej czasu, nauczyłabym się grać na gitarze.",
    "Jeśli miałabym więcej czasu, nauczę się grać na gitarze.",
    "Gdybym będę miała więcej czasu, nauczyłabym się grać na gitarze.",
  ],
);
r.gap(
  "pl-es-b2-r13-gap-gdyby",
  "review",
  `${R}Completa gdyby con la persona: yo, tú, nosotros.`,
  "La terminación va en gdyby.",
  "___ był tobą, nie robiłbym tego. ___ wiedziała, powiedziałabyś mi? ___ mieli samochód, pojechalibyśmy w góry.",
  [["Gdybym"], ["Gdybyś"], ["Gdybyśmy"]],
);
r.mc(
  "pl-es-b2-r13-jesli",
  "review",
  `${R}Es posible que mañana llueva. «Si llueve, nos quedamos en casa.» ¿Qué eliges?`,
  "Real: jeśli / jak.",
  [
    "Jeśli będzie padać, zostaniemy w domu.",
    "Gdyby padało, zostaniemy w domu.",
    "Jeśli padałoby, zostalibyśmy w domu.",
  ],
);
r.mc(
  "pl-es-b2-r13-szkoda",
  "review",
  `${R}Es lunes. «Ojalá fuera viernes.» ¿Qué eliges?`,
  "Imposible: szkoda, że.",
  ["Szkoda, że to nie piątek.", "Oby był piątek.", "Szkoda, że to nie byłby piątek."],
);
r.mc(
  "pl-es-b2-r13-oby",
  "review",
  `${R}A un amigo que tiene un examen mañana: «¡Ojalá apruebes!» ¿Qué dices?`,
  "Posible: oby + pasado.",
  ["Obyś zdał!", "Szkoda, że zdasz!", "Gdybyś zdał!"],
);
r.tf(
  "pl-es-b2-r13-marzy",
  "review",
  `${R}Marzy mi się o urlopie es correcto.`,
  "Marzy mi się + nominativo; marzę o + locativo.",
  false,
);
// Unit 2: requests, że / żeby
r.mc(
  "pl-es-b2-r13-kazac",
  "review",
  `${R}«El jefe me mandó preparar el informe.» ¿Qué eliges?`,
  "Kazać + dativo.",
  [
    "Szef kazał mi przygotować raport.",
    "Szef kazał mnie przygotować raport.",
    "Szef kazał mi, że przygotuję raport.",
  ],
);
r.match(
  "pl-es-b2-r13-match-cases",
  "review",
  `${R}Une cada verbo con el caso de la persona.`,
  "Mi o mnie.",
  [
    ["poprosić", "mnie (acusativo)"],
    ["kazać", "mi (dativo)"],
    ["radzić", "ci (dativo)"],
    ["zależy", "jej (dativo)"],
  ],
);
r.gap(
  "pl-es-b2-r13-gap-ze-zeby",
  "review",
  `${R}Completa con że, żeby o żebym.`,
  "Hecho, orden o fin.",
  "Powiedziała, ___ jest zmęczona. Powiedziała, ___ odpoczął. Zdziwiło mnie, ___ nikt nie dzwonił. Mówiłam wolno, ___ mnie zrozumieli.",
  [["że"], ["żebym"], ["że"], ["żeby"]],
);
r.mc(
  "pl-es-b2-r13-aspect",
  "review",
  `${R}«Nie podpisuj niczego!», me dijo. ¿Cómo lo transmites? (mujer)`,
  "La prohibición sigue en imperfectivo.",
  [
    "Powiedziała, żebym nic nie podpisywała.",
    "Powiedziała, żebym nic nie podpisała.",
    "Powiedziała, że nic nie podpisuję.",
  ],
);
r.mc(
  "pl-es-b2-r13-feeling",
  "review",
  `${R}«Me molestaba que nadie sonriera.» ¿Qué eliges?`,
  "Sentimiento: że.",
  [
    "Denerwowało mnie, że nikt się nie uśmiechał.",
    "Denerwowało mnie, żeby nikt się nie uśmiechał.",
    "Denerwowało mnie, że nikt by się nie uśmiechał.",
  ],
);
r.ta(
  "pl-es-b2-r13-zalezy",
  "review",
  `${R}Dilo en polaco: Me importa mucho que vengas (a un hombre).`,
  "Zależy mi na tym, żeby…",
  [
    "Zależy mi na tym, żebyś przyszedł.",
    "Bardzo mi zależy na tym, żebyś przyszedł.",
    "Zależy mi na tym, żebyś przyjechał.",
  ],
);
// Unit 3: regrets, jakby
r.mc(
  "pl-es-b2-r13-powinnam",
  "review",
  `${R}«Debería haber leído el contrato» (mujer). ¿Qué eliges?`,
  "Pasado: con była.",
  [
    "Powinnam była przeczytać umowę.",
    "Powinnam przeczytać umowę wczoraj.",
    "Powinnam była przeczytała umowę.",
  ],
);
r.gap(
  "pl-es-b2-r13-gap-powinien",
  "review",
  `${R}Completa: tú (hombre), ella, nosotros (hombres).`,
  "Powinien + był.",
  "___ był mi powiedzieć. ___ była zadzwonić. ___ byli wyjść wcześniej.",
  [["Powinieneś"], ["Powinna"], ["Powinniśmy"]],
);
r.mc("pl-es-b2-r13-zaluje", "review", `${R}¿Qué frase es correcta?`, "Żałuję, że + pasado.", [
  "Żałuję, że nie pojechałem.",
  "Żałuję, że nie pojechałbym.",
  "Żałuję, żebym nie pojechał.",
]);
r.mc("pl-es-b2-r13-trzeba", "review", `${R}Te regalan algo caro. ¿Qué dices?`, "¡No hacía falta!", [
  "Nie trzeba było!",
  "Trzeba było!",
  "Powinienem był!",
]);
r.gap(
  "pl-es-b2-r13-gap-jakby",
  "review",
  `${R}Completa con jakby y la persona o el pasado: él (być), yo (nie wiedzieć, mujer), nic (stać się).`,
  "Jakby + pasado, sin repetir by.",
  "Mówi, ___ szefem. Tłumaczy mi, ___ nic. Pracował dalej, ___ się nie stało.",
  [["jakby był"], ["jakbym nie wiedziała"], ["jakby nic"]],
);
r.mc(
  "pl-es-b2-r13-wyglada",
  "review",
  `${R}«Ella parece cansada.» ¿Qué eliges?`,
  "Wyglądać na + acusativo.",
  ["Wygląda na zmęczoną.", "Wygląda na zmęczona.", "Wygląda, jakby jest zmęczona."],
);
r.ta(
  "pl-es-b2-r13-gdyby-past",
  "review",
  `${R}Dilo en polaco: Si hubiera visto la calle, no habría firmado el contrato (mujer).`,
  "Gdybym…, …bym.",
  [
    "Gdybym zobaczyła ulicę, nie podpisałabym umowy.",
    "Gdybym zobaczyła ulicę, nie podpisałabym tej umowy.",
    "Gdybym zobaczyła ulicę, niczego bym nie podpisała.",
  ],
);
// Vocabulary and expressions across units 1–3
r.match(
  "pl-es-b2-r13-match-expressions",
  "review",
  `${R}Une cada expresión con su situación.`,
  "Expresiones de las unidades 1–3.",
  [
    ["Kto by nie chciał!", "Alguien cuenta sus vacaciones en las Maldivas."],
    ["Gratulacje!", "Tu amiga ha conseguido un trabajo nuevo."],
    ["Co się stało, to się nie odstanie.", "Alguien lamenta un error sin arreglo."],
    ["Marzenie ściętej głowy.", "Alguien sueña con un mes libre en diciembre."],
  ],
);
r.mc(
  "pl-es-b2-r13-niby",
  "review",
  `${R}¿Qué significa Niby jest szefem, a nic nie wie?`,
  "Niby.",
  [
    "Supuestamente es el jefe, pero no sabe nada.",
    "Seguro que es el jefe y lo sabe todo.",
    "Quiere ser el jefe, pero no puede.",
  ],
);
r.order(
  "pl-es-b2-r13-order",
  "review",
  `${R}Ordena: Mi madre me pidió que no me fuera tan lejos.`,
  "Prosić + acusativo + żeby.",
  ["Mama poprosiła mnie,", "żebym nie wyjeżdżała", "tak daleko."],
);
r.tf(
  "pl-es-b2-r13-tf-zeby",
  "review",
  `${R}Żeby + pasado no cambia según el tiempo del verbo principal: prosi, żebym… y prosiła, żebym…`,
  "Una forma para todo.",
  true,
);
r.write(
  "pl-es-b2-r13-write-letter",
  "review",
  `${R}Escribe en polaco una carta a ti mismo de hace cinco años: qué lamentas, qué te aconsejaron, qué te sorprendió en un lugar nuevo y con qué sueñas ahora.`,
  "Comprueba: gdybyś…, …byś; radzili ci, żebyś…; zdziwiło cię, że…; powinieneś był / powinnaś była…; marzy mi się…",
  "Droga Lucío sprzed pięciu lat! Gdybyś w Walencji uczyła się więcej polskiego, pierwsze miesiące w Krakowie byłyby łatwiejsze. Wszyscy radzili ci, żebyś rozmawiała z Polakami, ale ty wolałaś seriale. Zdziwiło cię, że nikt się nie uśmiechał w tramwaju, i myślałaś, że wszyscy są na ciebie źli. Powinnaś była od razu zapytać. Dziś mieszkasz w Warszawie i jesteś szczęśliwa. Marzy mi się tylko jedno: żebyś mogła to zobaczyć. Ściskam, Lucía",
  ["gdybyś…, …byś", "radzili ci, żebyś", "zdziwiło cię, że", "powinnaś była"],
  60,
  130,
  10,
);
console.log("B2 review 1-3 saved", r.save(), "unit 3 total", renumber(3, PL));
