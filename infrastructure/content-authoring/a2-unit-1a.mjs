// Spanish for Polish speakers — A2 unit 1A (¿Has estado alguna vez…?) exercises.
//   node infrastructure/content-authoring/a2-unit-1a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(1, "es-a2-unit-1-experiences", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u1a-listen-andalucia",
  "perceive",
  "Dialog: ile razy Ola była w Andaluzji?",
  "Sí, he estado dos veces, en Sevilla y en Granada.",
  ["Dwa razy: w Sewilli i w Granadzie.", "Nigdy.", "Raz, w Maladze."],
);
b.tf(
  "es-a2-u1a-listen-poland",
  "perceive",
  "Dialog: Javier był kiedyś w Polsce.",
  "Nunca he estado en Polonia, pero he comido pierogi en Valencia.",
  false,
);
b.mc(
  "es-a2-u1a-listen-pierogi",
  "perceive",
  "Dialog: gdzie Javier jadł pierogi?",
  "He comido pierogi en un restaurante polaco aquí, en Valencia.",
  ["W polskiej restauracji w Walencji.", "U Oli w domu.", "W Krakowie."],
);
b.mc(
  "es-a2-u1a-listen-marta",
  "perceive",
  "Dialog: co niebezpiecznego zrobiła Marta?",
  "He saltado en paracaídas una vez… ¡y no he vuelto a hacerlo!",
  ["Raz skoczyła ze spadochronem.", "Weszła na Teide.", "Pływała z rekinami."],
);
b.tf(
  "es-a2-u1a-listen-poem",
  "perceive",
  "Dialog: Ola napisała już wiersz po hiszpańsku.",
  "No, todavía no. He escrito muchos correos de trabajo, pero poemas… nunca.",
  false,
);
b.mc(
  "es-a2-u1a-listen-actor",
  "perceive",
  "Dialog: co zrobiła Sofía, kiedy zobaczyła sławnego aktora?",
  "Pero no he dicho nada. ¡Qué vergüenza!",
  ["Nic nie powiedziała.", "Poprosiła o autograf.", "Zrobiła sobie z nim zdjęcie."],
);
b.mc(
  "es-a2-u1a-listen-mascleta",
  "perceive",
  "Dialog: dlaczego Marta nigdy nie była na mascletà?",
  "Nunca he ido. No me gusta el ruido.",
  ["Nie lubi hałasu.", "Nie mieszka w Walencji.", "Zawsze wtedy pracuje."],
);
// CONECTAR
b.match(
  "es-a2-u1a-match-experiences",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Probar = spróbować; conocer a = poznać; perder = zgubić.",
  [
    ["probar un plato", "spróbować potrawy"],
    ["conocer a alguien", "poznać kogoś"],
    ["perder el pasaporte", "zgubić paszport"],
    ["subir a una montaña", "wejść na górę"],
    ["ganar un premio", "wygrać nagrodę"],
  ],
);
b.match(
  "es-a2-u1a-match-frequency",
  "connect",
  "Połącz określenia z tłumaczeniem.",
  "Alguna vez pyta o doświadczenie w całym życiu.",
  [
    ["¿alguna vez?", "kiedyś? (w życiu)"],
    ["nunca", "nigdy"],
    ["todavía no", "jeszcze nie"],
    ["varias veces", "kilka razy"],
  ],
);
b.mc(
  "es-a2-u1a-mc-paracaidas",
  "connect",
  "Co dosłownie znaczy paracaídas?",
  "Para + caídas: coś, co chroni przed spadaniem, jak paraguas przed wodą.",
  ["„Na upadki” — chroni przed spadaniem.", "„Para spadających ludzi”.", "„Dla par”."],
);
b.mc(
  "es-a2-u1a-mc-probar",
  "connect",
  "Ola pierwszy raz pije horchatę. Jaki czasownik pasuje?",
  "Probar to spróbować czegoś po raz pierwszy: He probado la horchata.",
  ["probar", "conocer", "ganar"],
);
b.ta(
  "es-a2-u1a-ta-word-abroad",
  "connect",
  "Napisz po hiszpańsku: mieszkać za granicą.",
  "Vivir en el extranjero.",
  ["vivir en el extranjero"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u1a-gap-haber",
  "structure",
  "Uzupełnij formy haber.",
  "Yo he, tú has, nosotros hemos, ellos han.",
  "Yo ___ estado en Granada. ¿Tú ___ probado la horchata? Nosotros ___ comido pierogi. Ellos nunca ___ ido a Polonia.",
  [["he"], ["has"], ["hemos"], ["han"]],
);
b.gap(
  "es-a2-u1a-gap-regular",
  "structure",
  "Uzupełnij imiesłowy regularne.",
  "-ar → -ado; -er, -ir → -ido.",
  "He ___ (visitar) el museo, he ___ (comer) paella y he ___ (vivir) en Madrid.",
  [["visitado"], ["comido"], ["vivido"]],
);
b.match(
  "es-a2-u1a-match-irregular",
  "structure",
  "Połącz bezokolicznik z imiesłowem.",
  "Te imiesłowy są nieregularne i trzeba je znać na pamięć.",
  [
    ["hacer", "hecho"],
    ["ver", "visto"],
    ["decir", "dicho"],
    ["escribir", "escrito"],
    ["volver", "vuelto"],
    ["romper", "roto"],
  ],
);
b.gap(
  "es-a2-u1a-gap-irregular",
  "structure",
  "Uzupełnij imiesłowy nieregularne.",
  "Poner → puesto, abrir → abierto, hacer → hecho.",
  "¿Dónde has ___ (poner) las llaves? Han ___ (abrir) un bar nuevo. ¿Qué has ___ (hacer) hoy?",
  [["puesto"], ["abierto"], ["hecho"]],
);
b.mc(
  "es-a2-u1a-mc-agreement",
  "structure",
  "Które zdanie jest poprawne?",
  "Po haber imiesłów się nie zmienia: Ola ha estado, nosotras hemos estado.",
  [
    "Ola y Marta han estado en Sevilla.",
    "Ola y Marta han estadas en Sevilla.",
    "Ola y Marta han estados en Sevilla.",
  ],
);
b.mc(
  "es-a2-u1a-mc-nunca",
  "structure",
  "Które zdanie jest poprawne?",
  "Nie rozdzielasz he i imiesłowu. Nunca przed czasownikiem — bez no.",
  [
    "Nunca he estado en Tenerife.",
    "He nunca estado en Tenerife.",
    "Nunca no he estado en Tenerife.",
  ],
);
b.order(
  "es-a2-u1a-order-never",
  "structure",
  "Ułóż: Nigdy nie byłem w Polsce.",
  "No + he estado + nunca albo Nunca + he estado.",
  ["No", "he estado", "nunca", "en Polonia."],
);
b.order(
  "es-a2-u1a-order-question",
  "structure",
  "Ułóż pytanie: Napisałaś kiedyś wiersz?",
  "¿Has escrito + alguna vez + un poema?",
  ["¿Has escrito", "alguna vez", "un poema?"],
);
b.mc(
  "es-a2-u1a-mc-date",
  "structure",
  "Kolega pyta: ¿Has estado en Sevilla? Która odpowiedź pasuje do tej lekcji?",
  "O doświadczeniu bez daty mówisz w pretérito perfecto. Z datą (en 2019) używa się innego czasu (jednostka 2).",
  ["Sí, he estado dos veces.", "Sí, he estado en 2019.", "Sí, he estado ayer."],
);
// SONAR
b.tf(
  "es-a2-u1a-sound-ha",
  "sound",
  "Ha (z haber) i a (przyimek) brzmią tak samo.",
  "H jest nieme, więc ha i a wymawia się [a].",
  true,
);
b.mc(
  "es-a2-u1a-sound-he-estado",
  "sound",
  "Jak brzmi he estado?",
  "H nieme, a dwa e łączą się w jedno dłuższe: [eestádo].",
  ["[eestádo]", "[heestado]", "[chejestado]"],
);
b.tf(
  "es-a2-u1a-sound-ao",
  "sound",
  "W piśmie można zapisać estoy cansao zamiast estoy cansado.",
  "[ao] to tylko wymowa potoczna. Piszesz zawsze -ado.",
  false,
);
// CULTURA
b.mc(
  "es-a2-u1a-culture-mascleta",
  "culture",
  "Kultura: czym jest mascletà?",
  "Kilkuminutowy pokaz petard w południe, w czasie Fallas, który bardziej się słyszy niż widzi.",
  ["Pokazem głośnych petard w czasie Fallas.", "Walencką potrawą z ryżu.", "Tańcem ludowym."],
);
b.mc(
  "es-a2-u1a-culture-horchata",
  "culture",
  "Kultura: z czego robi się horchatę?",
  "Z cibory jadalnej (chufa); pije się ją z fartons.",
  ["Z cibory jadalnej (chufa).", "Z ryżu i kawy.", "Z migdałów i wina."],
);
b.tf(
  "es-a2-u1a-reading-sagrada",
  "culture",
  "Lectura: Andrés widział Sagrada Familia trzy razy.",
  "He visto la Sagrada Familia en Barcelona tres veces.",
  true,
);
b.mc(
  "es-a2-u1a-reading-alhambra",
  "culture",
  "Lectura: dlaczego Andrés jeszcze nie widział Alhambry?",
  "Las entradas se agotan muy rápido y hay que comprarlas con tiempo.",
  ["Bilety szybko się wyprzedają.", "Nie lubi zabytków.", "Alhambra jest zamknięta."],
);
b.mc(
  "es-a2-u1a-reading-percebes",
  "culture",
  "Lectura: czego Andrés nigdy nie próbował?",
  "Nunca he probado los percebes, porque son caros… y un poco feos.",
  ["Percebes.", "Ośmiornicy.", "Paelli."],
);
// TRANSFORMAR
b.ta(
  "es-a2-u1a-translate-been",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Byłeś kiedyś w Polsce?",
  "¿Has estado alguna vez en Polonia?",
  ["¿Has estado alguna vez en Polonia?", "¿Has estado en Polonia alguna vez?"],
);
b.ta(
  "es-a2-u1a-translate-twice",
  "transform",
  "Napisz po hiszpańsku: Widziałam Alhambrę dwa razy.",
  "He visto la Alhambra dos veces.",
  ["He visto la Alhambra dos veces."],
);
b.ta(
  "es-a2-u1a-translate-never",
  "transform",
  "Napisz po hiszpańsku: Nigdy nie próbowałem percebes.",
  "Nunca he probado los percebes.",
  [
    "Nunca he probado los percebes.",
    "No he probado nunca los percebes.",
    "Nunca he probado percebes.",
  ],
);
b.ta(
  "es-a2-u1a-translate-yet",
  "transform",
  "Napisz po hiszpańsku: Jeszcze nie napisałam maila.",
  "Todavía no he escrito el correo.",
  [
    "Todavía no he escrito el correo.",
    "Todavía no he escrito el email.",
    "Todavía no he escrito el mail.",
    "Aún no he escrito el correo.",
  ],
);
b.ta(
  "es-a2-u1a-translate-said",
  "transform",
  "Napisz po hiszpańsku: Nic nie powiedzieliśmy.",
  "No hemos dicho nada.",
  ["No hemos dicho nada."],
);
// EXPRESAR
b.write(
  "es-a2-u1a-write-list",
  "express",
  "Napisz swoją listę jak Andrés: trzy rzeczy, które już w życiu zrobiłeś, i trzy, których jeszcze nie zrobiłeś albo nigdy nie zrobiłeś. Użyj co najmniej dwóch imiesłowów nieregularnych.",
  "Sprawdź: ya he… / he… dos veces; todavía no he…; nunca he…; hecho, visto, escrito…",
  "He estado en España muchas veces y he visto la Sagrada Familia. También he hecho el Camino de Santiago una vez. Todavía no he visto la Alhambra y nunca he probado los percebes. Nunca he escrito un poema en español, pero quiero intentarlo.",
  ["trzy rzeczy zrobione", "trzy niezrobione (todavía no / nunca)", "dwa imiesłowy nieregularne"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u1a-write-questions",
  "express",
  "Przygotuj pięć pytań do gry «¿Alguna vez…?» dla nowej koleżanki z pracy i odpowiedz na nie sam(a), za każdym razem inaczej (nunca, una vez, muchas veces, todavía no…).",
  "Pytania: ¿Has… alguna vez…? Odpowiedzi: Sí, una vez… / No, nunca… / Todavía no…",
  "¿Has vivido alguna vez en el extranjero? Sí, he vivido en Irlanda un año. ¿Has montado alguna vez a caballo? No, nunca. ¿Has perdido alguna vez el pasaporte? Sí, una vez. ¿Has subido al Teide? Todavía no. ¿Has cantado en público? Sí, muchas veces, ¡en el karaoke!",
  ["pięć pytań z alguna vez", "różne odpowiedzi"],
  30,
  100,
  8,
);
console.log("1A", b.save(), "unit 1 total", renumber(1, A2));

planImages([
  {
    asset: "a2-u1-experiences.png",
    prompt:
      "four young friends, two women and two men, sitting around a table on a terrace in the evening, laughing and talking over plates of dessert and glasses of water, warm string lights, Mediterranean plants, relaxed atmosphere, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
