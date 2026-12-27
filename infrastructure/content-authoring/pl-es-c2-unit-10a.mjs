// Polish for Spanish speakers — C2 unit 10A (Reklamówka pełna reklamówek: the felieton, człowiek się…, a nuż,
// nawiasem mówiąc, ba, słowem, mniejsza o, co jak co) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-10a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u10-bags-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(10, "pl-es-c2-unit-10-column", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u10a-listen-report",
  "perceive",
  "Diálogo: ¿qué le reprocha pani Nowicka al borrador?",
  "To raport.",
  ["Que no se oye a quien escribe", "Que tiene faltas", "Que es demasiado corto"],
);
b.mc(
  "pl-es-c2-u10a-listen-where",
  "perceive",
  "Diálogo: ¿dónde descubrió Lucía las bolsas?",
  "U babci.",
  ["Bajo el fregadero de Zofia", "En la escuela", "En el sótano"],
);
b.mc(
  "pl-es-c2-u10a-listen-title",
  "perceive",
  "Diálogo: ¿de quién es la frase que da título al texto?",
  "Dziecko…",
  ["De la abuela", "De Asia", "De la profesora"],
);
b.mc("pl-es-c2-u10a-listen-twist", "perceive", "Diálogo: ¿qué revela Asia?", "Szafka po lewej.", [
  "Que Lucía también guarda bolsas",
  "Que Lucía copió el texto",
  "Que ya no queda té",
]);
b.mc(
  "pl-es-c2-u10a-listen-defence",
  "perceive",
  "Diálogo: ¿cómo se defiende Lucía?",
  "To co innego!",
  ["Dice que las suyas son buenas", "Dice que son de su madre", "Dice que las va a tirar"],
);
b.tf(
  "pl-es-c2-u10a-listen-last",
  "perceive",
  "Diálogo: la profesora pide a Lucía que añada una conclusión.",
  "Niczego nie dopisywać.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u10a-match-words",
  "connect",
  "Une cada palabra con su definición.",
  "Warsztat.",
  [
    ["pointa", "golpe final"],
    ["banał", "idea gastada"],
    ["spostrzeżenie", "observación aguda"],
    ["reklamówka", "bolsa de tienda"],
  ],
);
b.mc(
  "pl-es-c2-u10a-oko",
  "connect",
  "Napisał to z przymrużeniem oka. ¿Cómo hay que leerlo?",
  "Un párpado.",
  ["Como una broma", "Con gafas", "Como una amenaza"],
);
b.mc("pl-es-c2-u10a-domiar", "connect", "Spóźniłam się, a na domiar złego ___.", "Va a peor.", [
  "zgubiłam klucze",
  "dostałam kwiaty",
  "świeciło słońce",
]);
b.mc(
  "pl-es-c2-u10a-dystans",
  "connect",
  "Ona ma dystans do siebie. ¿Qué se dice de ella?",
  "Es un elogio.",
  ["Que sabe reírse de sí misma", "Que vive lejos", "Que es fría con los demás"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u10a-czlowiek",
  "structure",
  "Lucía: „Człowiek się wczoraj ___”.",
  "¿Qué género manda?",
  ["namęczył", "namęczyła", "namęczyło"],
);
b.mc(
  "pl-es-c2-u10a-dative",
  "structure",
  "W taki deszcz ___ nie chce się wychodzić.",
  "Con chce się.",
  ["człowiekowi", "człowieka", "człowiek"],
);
b.mc("pl-es-c2-u10a-nuz", "structure", "Kup los, a nuż ___!", "Esperanza y aspecto.", [
  "wygrasz",
  "wygrywałeś",
  "wygrać",
]);
b.mc(
  "pl-es-c2-u10a-mniejsza",
  "structure",
  "Mniejsza o ___, opowiadaj, co było dalej.",
  "Acusativo.",
  ["szczegóły", "szczegółach", "szczegółów"],
);
b.mc("pl-es-c2-u10a-ba", "structure", "Zna Kraków. Ba, ___.", "Sube la apuesta.", [
  "napisał o nim książkę",
  "nigdy tam nie był",
  "nie lubi podróży",
]);
b.mc(
  "pl-es-c2-u10a-slowem",
  "structure",
  "Zgasło światło, uciekł kot, dzwoniła teściowa. ___: normalny piątek.",
  "De un golpe.",
  ["Słowem", "Ba", "A nuż"],
);
b.mc(
  "pl-es-c2-u10a-cojakco",
  "structure",
  "Co jak co, ale gotować to on umie. ¿Qué se insinúa?",
  "Lo demás.",
  ["Que en otras cosas no destaca tanto", "Que cocina fatal", "Que lo sabe hacer todo"],
);
b.mc(
  "pl-es-c2-u10a-xjakx",
  "structure",
  "I jak ten hotel? — Hotel jak hotel. ¿Qué opina?",
  "Hombros arriba.",
  ["Que es corriente", "Que es el mejor", "Que no parece un hotel"],
);
b.match(
  "pl-es-c2-u10a-match-step",
  "structure",
  "Une la frase con el paso del felieton.",
  "Esqueleto.",
  [
    ["Winda stanęła między trzecim a czwartym piętrem.", "escena"],
    ["Nie umiemy już milczeć przy obcych.", "idea"],
    ["Ja też udaję, że czytam wiadomości.", "confesión"],
    ["Kiedy ruszyła, obojgu nam było szkoda.", "pointa"],
  ],
);
b.gap(
  "pl-es-c2-u10a-gap-particles",
  "structure",
  "Completa: nawiasem, domiar, nuż.",
  "Tres partículas.",
  "Szef, ___ mówiąc, znów się spóźnił, na ___ złego bez kluczy. Czekaliśmy: a ___ przyjdzie.",
  [["nawiasem"], ["domiar"], ["nuż"]],
);
b.gap(
  "pl-es-c2-u10a-gap-cases",
  "structure",
  "Declina człowiek (dos formas distintas).",
  "Acusativo y dativo.",
  "Taka pogoda męczy ___. ___ się wtedy nic nie chce.",
  [["człowieka"], ["Człowiekowi"]],
);
b.tf(
  "pl-es-c2-u10a-explain",
  "structure",
  "Conviene explicar la pointa por si el lector no la ha entendido.",
  "Es una de las dos cosas que no perdona.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u10a-to-czlowiek",
  "transform",
  "Esconde el «yo» tras człowiek: Przyzwyczajam się.",
  "Tercera persona.",
  ["Człowiek się przyzwyczaja."],
);
b.ta(
  "pl-es-c2-u10a-to-czlowiek-past",
  "transform",
  "Lo mismo, y habla una mujer: Zmęczyłam się.",
  "Cuidado con el género.",
  ["Człowiek się zmęczył."],
);
b.ta(
  "pl-es-c2-u10a-to-nuz",
  "transform",
  "Dilo con a nuż: Weź parasol, może będzie padać. (użyj: spadnie deszcz)",
  "Tras la coma.",
  ["Weź parasol, a nuż spadnie deszcz."],
);
b.ta(
  "pl-es-c2-u10a-to-nawiasem",
  "transform",
  "Inserta nawiasem mówiąc tras el sujeto: Zupa była za słona.",
  "Dos comas.",
  ["Zupa, nawiasem mówiąc, była za słona."],
);
b.ta(
  "pl-es-c2-u10a-to-cojakco",
  "transform",
  "Empieza por Co jak co, ale: Pierogi robi świetne.",
  "El resto no cambia.",
  ["Co jak co, ale pierogi robi świetne."],
);
b.ta(
  "pl-es-c2-u10a-fix-mniejsza",
  "transform",
  "Corrige: Mniejsza o cenie, bierzemy.",
  "Un caso.",
  ["Mniejsza o cenę, bierzemy."],
);
// SONAR
b.mc(
  "pl-es-c2-u10a-sound-nuz",
  "sound",
  "¿Cómo suena la última consonante de a nuż?",
  "Final de palabra.",
  ["Como sz", "Como z", "Como rz sonora"],
);
b.mc("pl-es-c2-u10a-sound-ba", "sound", "¿Cómo se dice ba en Ba, mam ulubioną!?", "Apuesta.", [
  "Breve, subiendo y con pausa",
  "Largo y cansado",
  "Pegado a mam",
]);
b.tf(
  "pl-es-c2-u10a-sound-aside",
  "sound",
  "Un inciso como nawiasem mówiąc se dice más bajo y más deprisa.",
  "Entre paréntesis.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u10a-culture-feuille",
  "culture",
  "¿De qué palabra francesa procede felieton?",
  "Papel.",
  ["De la que significa hoja", "De la que significa risa", "De la que significa hijo"],
);
b.mc(
  "pl-es-c2-u10a-culture-memory",
  "culture",
  "Felieton de Lucía: ¿qué representan en realidad las bolsas?",
  "Złe czasy.",
  ["Una reserva por si vuelve la escasez", "La afición a comprar", "Un negocio de la abuela"],
);
b.tf(
  "pl-es-c2-u10a-culture-prus",
  "culture",
  "Bolesław Prus, además de novelas, escribió felietony para la prensa.",
  "Desde 1874.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u10a-write-column",
  "express",
  "Escribe en polaco un felieton sobre un objeto o una manía: escena, idea, confesión y pointa. Usa człowiek się…, a nuż y dos partículas (nawiasem mówiąc, ba, słowem, na domiar złego, mniejsza o, co jak co).",
  "Comprueba: sin tesis al principio, człowiek en masculino, nada tras la pointa.",
  "Wyciągnęłam z szuflady ładowarkę, a za nią, jak girlandę, sześć następnych. Żadna nie pasowała do niczego, co mam. Ba, do niczego, co kiedykolwiek miałam. // Mąż, nawiasem mówiąc, od lat proponuje, żeby je wyrzucić. Co jak co, ale wyrzucać to on umie. Ja nie. W każdej z tych ładowarek jest jakiś telefon, a w telefonie ktoś, kto kiedyś dzwonił codziennie. Człowiek się przywiązuje do kabla, bo z ludźmi jest trudniej. // Mniejsza o sentymenty: szuflada przestała się domykać. Wzięłam worek, wrzuciłam pięć sztuk i poczułam się nowocześnie. // Szósta leży z powrotem. Ta od telefonu taty. A nuż zadzwoni.",
  ["voz", "partículas", "pointa"],
  70,
  190,
  15,
);
b.write(
  "pl-es-c2-u10a-write-opening",
  "express",
  "Convierte esta frase de informe en el arranque de un felieton en polaco: „Korzystanie z telefonów w komunikacji miejskiej bywa uciążliwe”. Escena, persona concreta, tu presencia y un guiño.",
  "Comprueba: ningún sustantivo abstracto en la primera frase.",
  "Cały tramwaj numer siedem wie już, że pani Tereska w czwartek ma operację kolana. Wie motorniczy, wiem ja i wie pan z Radomia, który jechał tylko dwa przystanki. Pani Tereska rozmawia na głośniku, więc znamy też opinię jej siostry, która, nawiasem mówiąc, wolałaby innego lekarza. Ja też.",
  ["escena", "voz", "humor"],
  35,
  100,
  8,
);
planImages([
  {
    asset: "c2-u10-bags-pl.webp",
    prompt:
      "Small tidy kitchen in an old Warsaw flat: a young dark-haired Spanish woman kneels in front of the open cupboard under the sink while a colourful avalanche of plain plastic carrier bags falls out over her, an elegant woman of about eighty stands beside her calmly folding one bag into a small triangle, a young woman in the doorway laughs, afternoon light, affectionate comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 10A", b.save(), "unit 10 total", renumber(10, PL));
