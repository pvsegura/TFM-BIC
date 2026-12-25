// Polish for Spanish speakers — A2 unit 1A (Byłeś kiedyś…?) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-1a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(1, "pl-es-a2-unit-1-experiences", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u1a-listen-mountains",
  "perceive",
  "Diálogo: ¿cuántas veces ha estado Javier en Zakopane?",
  "Tak, byłem dwa razy w Zakopanem.",
  ["Dos veces.", "Nunca.", "Una vez, en invierno."],
);
b.tf(
  "pl-es-a2-u1a-listen-spain",
  "perceive",
  "Diálogo: Tomek ha estado en España.",
  "Nigdy nie byłem w Hiszpanii.",
  false,
);
b.mc(
  "pl-es-a2-u1a-listen-paella",
  "perceive",
  "Diálogo: ¿dónde ha comido paella Tomek?",
  "Jadłem paellę w hiszpańskiej restauracji tutaj, w Warszawie.",
  ["En un restaurante español de Varsovia.", "En Valencia.", "En casa de Javier."],
);
b.mc(
  "pl-es-a2-u1a-listen-kasia",
  "perceive",
  "Diálogo: ¿qué hizo Kasia de peligroso?",
  "Raz skakałam ze spadochronem… i nigdy więcej!",
  ["Saltó una vez en paracaídas.", "Subió a los Rysy en invierno.", "Buceó con tiburones."],
);
b.tf(
  "pl-es-a2-u1a-listen-poem",
  "perceive",
  "Diálogo: Tomek ha escrito poemas.",
  "Nie, jeszcze nigdy. Pisałem dużo maili w pracy, ale wierszy nigdy.",
  false,
);
b.mc(
  "pl-es-a2-u1a-listen-actor",
  "perceive",
  "Diálogo: ¿qué hizo Javier cuando vio al actor famoso?",
  "Ale nic nie powiedziałem. Ale wstyd!",
  ["No le dijo nada.", "Le pidió un autógrafo.", "Se hizo una foto con él."],
);
b.mc(
  "pl-es-a2-u1a-listen-morsowanie",
  "perceive",
  "Diálogo: ¿por qué Tomek no se ha bañado nunca en agua helada?",
  "Nigdy nie morsowałem. Za zimno!",
  ["Porque hace demasiado frío.", "Porque no sabe nadar.", "Porque no tiene tiempo."],
);
// CONECTAR
b.match(
  "pl-es-a2-u1a-match-experiences",
  "connect",
  "Une cada expresión con su traducción.",
  "Próbować = probar; zgubić = perder; na żywo = en persona.",
  [
    ["próbować potrawy", "probar un plato"],
    ["zgubić paszport", "perder el pasaporte"],
    ["widzieć coś na żywo", "ver algo en persona"],
    ["wygrać nagrodę", "ganar un premio"],
    ["mieszkać za granicą", "vivir en el extranjero"],
  ],
);
b.match(
  "pl-es-a2-u1a-match-frequency",
  "connect",
  "Une cada expresión con su traducción.",
  "Kiedyś en una pregunta en pasado es «alguna vez».",
  [
    ["nigdy nie", "nunca"],
    ["kilka razy", "varias veces"],
    ["jeszcze nie", "todavía no"],
    ["już", "ya"],
  ],
);
b.mc(
  "pl-es-a2-u1a-mc-spadochron",
  "connect",
  "¿De dónde viene spadochron (paracaídas)?",
  "Spadać (caer) + chronić (proteger): protege contra la caída, como para-caídas.",
  ["De spadać y chronić.", "De spać y chodzić.", "De spadek y ochrona."],
);
b.mc(
  "pl-es-a2-u1a-mc-kiedys",
  "connect",
  "En Byłeś kiedyś w Krakowie?, ¿qué significa kiedyś?",
  "Con el pasado, kiedyś es «alguna vez»; con el futuro, «algún día».",
  ["alguna vez", "algún día", "ayer"],
);
b.ta(
  "pl-es-a2-u1a-ta-word-tent",
  "connect",
  "Escribe en polaco: dormir en una tienda de campaña.",
  "Spać pod namiotem.",
  ["spać pod namiotem"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u1a-gap-byc",
  "structure",
  "Completa con el pasado de być. Habla Kasia (mujer) y luego Tomek (hombre).",
  "Mujer: byłam, byłaś; hombre: byłem, byłeś.",
  "Kasia: Ja ___ w Gdańsku. Tomek, a ty ___ w Gdańsku? Tomek: Nie, ja ___ tylko w Sopocie.",
  [["byłam"], ["byłeś"], ["byłem"]],
);
b.gap(
  "pl-es-a2-u1a-gap-third",
  "structure",
  "Completa en tercera persona.",
  "On -ł, ona -ła: Javier widział, Kasia skakała.",
  "Javier ___ (widzieć) Morskie Oko, a Kasia ___ (skakać) ze spadochronem.",
  [["widział"], ["skakała"]],
);
b.mc(
  "pl-es-a2-u1a-mc-woman",
  "structure",
  "Ola cuenta su viaje. ¿Qué frase es correcta?",
  "Una mujer habla de sí misma con -łam.",
  [
    "Byłam w Krakowie i jadłam obwarzanek.",
    "Byłem w Krakowie i jadłem obwarzanek.",
    "Była w Krakowie i jadła obwarzanek.",
  ],
);
b.mc(
  "pl-es-a2-u1a-mc-plural",
  "structure",
  "Kasia y Tomek han ido al cine. ¿Qué forma va?",
  "En el grupo hay un hombre, así que va byli.",
  ["Kasia i Tomek byli w kinie.", "Kasia i Tomek były w kinie.", "Kasia i Tomek był w kinie."],
);
b.gap(
  "pl-es-a2-u1a-gap-irregular",
  "structure",
  "Completa con el pasado (hablan hombres).",
  "Jeść → jadłem, oni jedli; widzieć → oni widzieli; mieć → miałem.",
  "Ja ___ (jeść) bigos. Oni ___ (widzieć) żubra. Ja nigdy nie ___ (mieć) psa.",
  [["jadłem"], ["widzieli"], ["miałem"]],
);
b.mc(
  "pl-es-a2-u1a-mc-nigdy",
  "structure",
  "¿Qué frase es correcta?",
  "Nigdy siempre lleva nie delante del verbo.",
  ["Nigdy nie byłem w Malborku.", "Nigdy byłem w Malborku.", "Nie nigdy byłem w Malborku."],
);
b.mc(
  "pl-es-a2-u1a-mc-auxiliary",
  "structure",
  "¿Cómo se dice «he estado en Polonia» (hombre)?",
  "No hay auxiliar: la persona va en la terminación -em.",
  ["Byłem w Polsce.", "Mam był w Polsce.", "Jestem był w Polsce."],
);
b.order(
  "pl-es-a2-u1a-order-never",
  "structure",
  "Ordena: Todavía nunca he comido oscypek (mujer).",
  "Jeszcze nigdy + nie + jadłam; tras la negación, oscypka en genitivo.",
  ["Jeszcze nigdy", "nie", "jadłam", "oscypka."],
);
b.order(
  "pl-es-a2-u1a-order-question",
  "structure",
  "Ordena la pregunta (a una mujer): ¿Has estado alguna vez en Wieliczka?",
  "Byłaś + kiedyś + w Wieliczce?",
  ["Byłaś", "kiedyś", "w Wieliczce?"],
);
// SONAR
b.mc(
  "pl-es-a2-u1a-sound-l",
  "sound",
  "¿Cómo suena la ł de była?",
  "La ł suena como una u breve, la w inglesa: [byua].",
  ["Como una u breve: [byua].", "Como una l española: [byla].", "Como una ll: [byja]."],
);
b.tf(
  "pl-es-a2-u1a-sound-stress",
  "sound",
  "Según la norma, en byliśmy el acento cae en LI.",
  "En las formas -liśmy y -liście la norma pone el acento en la antepenúltima: by-LI-śmy.",
  true,
);
b.tf(
  "pl-es-a2-u1a-sound-gdzies",
  "sound",
  "Gdzieś był? es una forma coloquial de Gdzie byłeś?",
  "En el habla la terminación -ś puede ir pegada a otra palabra. Tú usa Gdzie byłeś?",
  true,
);
// CULTURA
b.mc(
  "pl-es-a2-u1a-culture-wieliczka",
  "culture",
  "Cultura: ¿qué es Wieliczka?",
  "Una antigua mina de sal cerca de Cracovia, con capillas talladas en sal.",
  ["Una mina de sal cerca de Cracovia.", "Un castillo junto al Báltico.", "Un lago de los Tatras."],
);
b.mc(
  "pl-es-a2-u1a-culture-zubr",
  "culture",
  "Cultura: ¿qué animal vive en el bosque de Białowieża?",
  "El żubr, el bisonte europeo.",
  ["El żubr (bisonte europeo).", "El oso polar.", "El lince ibérico."],
);
b.tf(
  "pl-es-a2-u1a-reading-wieliczka",
  "culture",
  "Lectura: Michał ha estado dos veces en Wieliczka.",
  "Byłem w kopalni soli w Wieliczce dwa razy.",
  true,
);
b.mc(
  "pl-es-a2-u1a-reading-rysy",
  "culture",
  "Lectura: ¿dónde no ha estado nunca Michał?",
  "Jeszcze nigdy nie byłem na Rysach.",
  ["En los Rysy.", "En el Wawel.", "En Zakopane."],
);
b.mc(
  "pl-es-a2-u1a-reading-wife",
  "culture",
  "Lectura: ¿cuántas veces ha estado la mujer de Michał en Malbork?",
  "Moja żona była tam już trzy razy!",
  ["Tres veces.", "Nunca.", "Una vez."],
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u1a-translate-been-m",
  "transform",
  "Escribe en polaco (a un amigo): ¿Has estado alguna vez en Cracovia?",
  "Byłeś kiedyś w Krakowie?",
  ["Byłeś kiedyś w Krakowie?", "Czy byłeś kiedyś w Krakowie?"],
);
b.ta(
  "pl-es-a2-u1a-translate-been-f",
  "transform",
  "Escribe en polaco (a una amiga): ¿Has estado alguna vez en Cracovia?",
  "Byłaś kiedyś w Krakowie?",
  ["Byłaś kiedyś w Krakowie?", "Czy byłaś kiedyś w Krakowie?"],
);
b.ta(
  "pl-es-a2-u1a-translate-never",
  "transform",
  "Escribe en polaco (habla un hombre): Nunca he estado en Malbork.",
  "Nigdy nie byłem w Malborku.",
  ["Nigdy nie byłem w Malborku."],
);
b.ta(
  "pl-es-a2-u1a-translate-ate",
  "transform",
  "Escribe en polaco (habla una mujer): He comido pierogi muchas veces.",
  "Jadłam pierogi wiele razy.",
  ["Jadłam pierogi wiele razy.", "Wiele razy jadłam pierogi."],
);
b.ta(
  "pl-es-a2-u1a-translate-we",
  "transform",
  "Escribe en polaco (un grupo de amigos y amigas): Hemos estado en los Tatras.",
  "Byliśmy w Tatrach.",
  ["Byliśmy w Tatrach."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u1a-write-list",
  "express",
  "Escribe tu lista como Michał: tres cosas que ya has hecho en la vida y tres que todavía no has hecho o no has hecho nunca. Usa el pasado de tu género.",
  "Comprueba: byłem / byłam…, jadłem / jadłam…, już…, jeszcze nigdy nie…, nigdy nie… (con nie).",
  "Byłam w Polsce trzy razy. Widziałam Wawel i jadłam pierogi w Krakowie. Mieszkałam też rok w Irlandii. Jeszcze nigdy nie byłam w Gdańsku i nigdy nie widziałam żubra. Nigdy nie morsowałam, bo nie lubię zimna.",
  ["tres cosas hechas", "tres no hechas con nigdy nie", "género correcto (-łem / -łam)"],
  30,
  100,
  8,
);
b.write(
  "pl-es-a2-u1a-write-questions",
  "express",
  "Prepara cinco preguntas para el juego «Czy kiedyś…?» (al menos dos para una mujer) y contéstalas tú, cada vez de forma distinta (nigdy nie, raz, kilka razy, jeszcze nigdy…).",
  "Preguntas: Byłeś / Byłaś kiedyś…? Respuestas: Tak, raz… / Nie, nigdy nie… / Jeszcze nigdy nie…",
  "Byłaś kiedyś w Tatrach? Tak, raz. Jadłeś kiedyś oscypek? Tak, kilka razy. Widziałaś kiedyś żubra? Nie, nigdy nie widziałam. Mieszkałeś kiedyś za granicą? Tak, w Hiszpanii. Śpiewałaś kiedyś publicznie? Jeszcze nigdy!",
  ["cinco preguntas con kiedyś", "dos para una mujer", "respuestas variadas"],
  25,
  90,
  8,
);
console.log("1A", b.save(), "unit 1 total", renumber(1, PL));

planImages([
  {
    asset: "a2-pl-u1-experiences.webp",
    prompt:
      "three friends, one young woman and two young men, having dinner in a cosy living room in the evening, laughing around a wooden table with cake and cups of tea, warm lamp light, bookshelves and plants, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
