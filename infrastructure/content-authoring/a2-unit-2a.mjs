// Spanish for Polish speakers — A2 unit 2A (¿Qué hiciste el fin de semana?) exercises.
//   node infrastructure/content-authoring/a2-unit-2a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(2, "es-a2-unit-2-weekend", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u2a-listen-ola",
  "perceive",
  "Dialog: co Ola robiła w sobotę?",
  "El sábado fui en bici con Marta hasta la Albufera.",
  ["Pojechała z Martą rowerem nad Albuferę.", "Była na ślubie w Alicante.", "Została w domu."],
);
b.mc(
  "es-a2-u2a-listen-times",
  "perceive",
  "Dialog: o której Ola i Marta wyjechały i kiedy dojechały?",
  "Salimos a las diez y llegamos a mediodía.",
  [
    "O dziesiątej; dojechały w południe.",
    "O ósmej; dojechały o dziesiątej.",
    "W południe; dojechały wieczorem.",
  ],
);
b.tf(
  "es-a2-u2a-listen-paella",
  "perceive",
  "Dialog: Ola i Marta zjadły paellę w El Palmar.",
  "Comimos una paella en El Palmar.",
  true,
);
b.mc(
  "es-a2-u2a-listen-wedding",
  "perceive",
  "Dialog: gdzie była ceremonia ślubu kuzynki Sofíi?",
  "La ceremonia fue en la playa.",
  ["Na plaży.", "W kościele w Walencji.", "W hotelu w górach."],
);
b.mc(
  "es-a2-u2a-listen-dance",
  "perceive",
  "Dialog: do której tańczyli na weselu?",
  "Bailamos hasta las cuatro de la mañana.",
  ["Do czwartej rano.", "Do północy.", "Do siódmej rano."],
);
b.tf(
  "es-a2-u2a-listen-sunday",
  "perceive",
  "Dialog: w niedzielę Sofía zwiedzała Alicante.",
  "El domingo no hice nada. Dormí hasta la una.",
  false,
);
b.mc(
  "es-a2-u2a-listen-javier",
  "perceive",
  "Dialog: czego Javier NIE robił w weekend?",
  "Me quedé en casa, cociné, leí un libro y vi tres capítulos de una serie.",
  ["Nie wychodził tańczyć.", "Nie gotował.", "Nie oglądał serialu."],
);
// CONECTAR
b.match(
  "es-a2-u2a-match-weekend",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Quedarse = zostać; dar un paseo = pójść na spacer.",
  [
    ["quedarse en casa", "zostać w domu"],
    ["dar un paseo", "pójść na spacer"],
    ["ir de excursión", "pojechać na wycieczkę"],
    ["limpiar la casa", "sprzątać mieszkanie"],
    ["pasarlo bien", "dobrze się bawić"],
  ],
);
b.match(
  "es-a2-u2a-match-time",
  "connect",
  "Połącz określenia czasu z tłumaczeniem.",
  "Wszystkie oznaczają czas, który już minął.",
  [
    ["anoche", "wczoraj wieczorem"],
    ["anteayer", "przedwczoraj"],
    ["la semana pasada", "w zeszłym tygodniu"],
    ["hace un año", "rok temu"],
    ["el otro día", "któregoś dnia"],
  ],
);
b.mc(
  "es-a2-u2a-mc-envidia",
  "connect",
  "Koleżanka opowiada o wspaniałej wycieczce. Jak powiesz „zazdroszczę!”?",
  "¡Qué envidia! — bez złych intencji.",
  ["¡Qué envidia!", "¡Qué aburrido!", "¡Qué pena!"],
);
b.ta(
  "es-a2-u2a-ta-word-ago",
  "connect",
  "Napisz po hiszpańsku: trzy dni temu.",
  "Hace tres días.",
  ["hace tres días"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u2a-gap-ar",
  "structure",
  "Uzupełnij indefinido czasowników na -ar.",
  "-é, -aste, -ó, -amos, -asteis, -aron.",
  "Ayer yo ___ (trabajar) hasta las seis. Sofía ___ (bailar) toda la noche. Ellos ___ (cenar) en un hotel.",
  [["trabajé"], ["bailó"], ["cenaron"]],
);
b.gap(
  "es-a2-u2a-gap-er-ir",
  "structure",
  "Uzupełnij indefinido czasowników na -er i -ir.",
  "-í, -iste, -ió, -imos, -isteis, -ieron.",
  "El domingo ___ (yo, dormir) hasta la una. ¿A qué hora ___ (tú, salir)? Javier ___ (comer) en casa.",
  [["dormí"], ["saliste"], ["comió"]],
);
b.mc(
  "es-a2-u2a-mc-accent",
  "structure",
  "„Wczoraj Javier pracował do ósmej.” Które zdanie jest poprawne?",
  "Trabajó z tildą = pracował; trabajo = pracuję.",
  [
    "Ayer Javier trabajó hasta las ocho.",
    "Ayer Javier trabajo hasta las ocho.",
    "Ayer Javier trabajé hasta las ocho.",
  ],
);
b.match(
  "es-a2-u2a-match-irregular",
  "structure",
  "Połącz bezokolicznik z formą yo w indefinido.",
  "Ser i ir mają tę samą formę: fui.",
  [
    ["ir", "fui"],
    ["hacer", "hice"],
    ["tener", "tuve"],
    ["estar", "estuve"],
  ],
);
b.gap(
  "es-a2-u2a-gap-irregular",
  "structure",
  "Uzupełnij formy nieregularne.",
  "Hacer → hizo; tener → tuvimos; ir → fueron; ser → fue.",
  "¿Qué ___ (hacer) Javier? Nosotros ___ (tener) un fin de semana tranquilo. Ellas ___ (ir) a Alicante. La boda ___ (ser) en la playa.",
  [["hizo"], ["tuvimos"], ["fueron"], ["fue"]],
);
b.gap(
  "es-a2-u2a-gap-spelling",
  "structure",
  "Uzupełnij formę yo (uwaga na pisownię).",
  "-car → -qué, -gar → -gué, -zar → -cé.",
  "Ayer ___ (llegar) tarde, ___ (buscar) las llaves y ___ (empezar) a cocinar.",
  [["llegué"], ["busqué"], ["empecé"]],
);
b.mc(
  "es-a2-u2a-mc-tense",
  "structure",
  "Które zdanie jest poprawne w Hiszpanii?",
  "Ayer to czas zamknięty → indefinido. Hoy → perfecto.",
  ["Ayer fui al cine.", "Ayer he ido al cine.", "Ayer he fui al cine."],
);
b.mc(
  "es-a2-u2a-mc-cinema",
  "structure",
  "Jak Hiszpan najczęściej powie „W sobotę byłam w kinie”?",
  "Polskie „byłam w kinie” to zwykle fui al cine (ir).",
  ["El sábado fui al cine.", "El sábado fui en el cine.", "El sábado era en el cine."],
);
b.order(
  "es-a2-u2a-order-sunday",
  "structure",
  "Ułóż: W niedzielę nic nie robiłam.",
  "El domingo + no hice + nada.",
  ["El domingo", "no", "hice", "nada."],
);
b.order(
  "es-a2-u2a-order-ago",
  "structure",
  "Ułóż: Dwa tygodnie temu byliśmy w Alicante.",
  "Hace + dos semanas + estuvimos en Alicante.",
  ["Hace", "dos semanas", "estuvimos", "en Alicante."],
);
// SONAR
b.mc(
  "es-a2-u2a-sound-trabajo",
  "sound",
  "Gdzie pada akcent w trabajó (pracował)?",
  "Na ostatnią sylabę: tra-ba-JÓ. W trabajo (pracuję) — na przedostatnią.",
  ["Na ostatnią sylabę.", "Na przedostatnią sylabę.", "Na pierwszą sylabę."],
);
b.tf(
  "es-a2-u2a-sound-bailo",
  "sound",
  "Bailo i bailó brzmią tak samo.",
  "Nie: BAI-lo (tańczę) i bai-LÓ (tańczył) różnią się akcentem.",
  false,
);
b.mc(
  "es-a2-u2a-sound-pair",
  "sound",
  "Słyszysz: lle-GÓ. Co to znaczy?",
  "Llegó z akcentem na końcu = przyjechał (wczoraj).",
  ["Przyjechał.", "Przyjeżdżam.", "Przyjedź."],
);
// CULTURA
b.mc(
  "es-a2-u2a-culture-albufera",
  "culture",
  "Kultura: czym jest Albufera?",
  "Laguną koło Walencji, otoczoną polami ryżowymi — kolebką paelli.",
  ["Laguną z polami ryżowymi koło Walencji.", "Górą koło Alicante.", "Dzielnicą Madrytu."],
);
b.tf(
  "es-a2-u2a-culture-sobre",
  "culture",
  "Kultura: na hiszpańskim weselu goście często dają pieniądze w kopercie.",
  "Tak: el sobre albo przelew zamiast prezentu.",
  true,
);
b.mc(
  "es-a2-u2a-culture-vermut",
  "culture",
  "Kultura: kiedy tradycyjnie „robi się vermut”?",
  "W niedzielę przed obiadem, około pierwszej.",
  ["W niedzielę przed obiadem.", "W piątek po północy.", "W poniedziałek rano."],
);
b.mc(
  "es-a2-u2a-reading-rastro",
  "culture",
  "Lectura: co Lucía kupiła na Rastro?",
  "Compró un espejo antiguo y unos libros.",
  ["Stare lustro i książki.", "Rower i lampę.", "Ubrania i buty."],
);
b.tf(
  "es-a2-u2a-reading-boat",
  "culture",
  "Lectura: w Retiro brat Lucíi wiosłował przez dwadzieścia minut.",
  "Lucía remó veinte minutos… ¡y su hermano no hizo nada!",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u2a-translate-what",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Co robiłeś w weekend?",
  "¿Qué hiciste el fin de semana?",
  ["¿Qué hiciste el fin de semana?"],
);
b.ta(
  "es-a2-u2a-translate-cinema",
  "transform",
  "Napisz po hiszpańsku: Wczoraj wieczorem byłem w kinie.",
  "Anoche fui al cine.",
  ["Anoche fui al cine.", "Ayer por la noche fui al cine."],
);
b.ta(
  "es-a2-u2a-translate-stayed",
  "transform",
  "Napisz po hiszpańsku: W niedzielę zostałam w domu.",
  "El domingo me quedé en casa.",
  ["El domingo me quedé en casa."],
);
b.ta(
  "es-a2-u2a-translate-ago",
  "transform",
  "Napisz po hiszpańsku: Rok temu byliśmy w Walencji.",
  "Hace un año estuvimos en Valencia.",
  [
    "Hace un año estuvimos en Valencia.",
    "Hace un año fuimos a Valencia.",
    "Estuvimos en Valencia hace un año.",
  ],
);
b.ta(
  "es-a2-u2a-translate-perfect",
  "transform",
  "Napisz po hiszpańsku: Było idealnie!",
  "¡Fue perfecto!",
  ["¡Fue perfecto!"],
);
// EXPRESAR
b.write(
  "es-a2-u2a-write-weekend",
  "express",
  "Opisz swój zeszły weekend: gdzie byłeś, co robiłeś w sobotę i w niedzielę, z kim i jak było. Użyj co najmniej trzech form nieregularnych.",
  "Sprawdź: el sábado…, el domingo…, fui / fue, hice, tuve, estuve; akcent w formach yo i él.",
  "El fin de semana pasado fui a la montaña con mi novia. El sábado salimos muy temprano y caminamos cinco horas. Comimos en un pueblo pequeño y por la noche estuvimos en una casa rural. El domingo no hice nada especial: dormí mucho y volví a casa en coche. Fue un fin de semana estupendo.",
  ["sobota i niedziela", "trzy formy nieregularne", "jak było (fue…)"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u2a-write-message",
  "express",
  "Kolega pyta w wiadomości: ¿Qué tal el fin de semana? Odpowiedz krótko i zapytaj go o jego weekend.",
  "¿Qué tal…? → Muy bien / Regular… + dwa, trzy zdania w indefinido + pytanie ¿Y tú? ¿Qué hiciste?",
  "¡Muy bien! El sábado estuve en Toledo con mi familia y visitamos la catedral. Por la noche cenamos en un restaurante muy bueno. El domingo me quedé en casa y limpié el piso. ¿Y tú? ¿Qué hiciste? ¿Saliste?",
  ["co najmniej trzy czasowniki w indefinido", "pytanie do kolegi"],
  25,
  80,
  6,
);
console.log("2A", b.save(), "unit 2 total", renumber(2, A2));

planImages([
  {
    asset: "a2-u2-weekend.png",
    prompt:
      "two young women with bicycles standing on the shore of a large calm lagoon at sunset, reeds and rice fields around, a traditional flat wooden boat with a small sail on the water, warm peaceful atmosphere, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
