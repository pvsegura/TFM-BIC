// Spanish for Polish speakers — C2 unit 4A (¿Acento, yo?: Andalusian and Canarian features, ustedes + verb,
// answering prejudice with no por…) exercises.
//   node infrastructure/content-authoring/c2-unit-4a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u4-studio.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(4, "es-c2-unit-4-andalusia-canaries", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u4a-listen-brief",
  "perceive",
  "Dialog: jakiego głosu klient chce dla lekarki?",
  "Pierwsza wskazówka.",
  ["Z „neutralnym” akcentem", "Z akcentem andaluzyjskim", "Z akcentem kanaryjskim"],
);
b.mc(
  "es-c2-u4a-listen-sister",
  "perceive",
  "Dialog: po co Rocío wspomina o siostrze?",
  "Ironia zamiast wykładu.",
  [
    "Żeby pokazać, że lekarka może mówić jak ona",
    "Żeby załatwić jej rolę",
    "Żeby wytłumaczyć spóźnienie",
  ],
);
b.mc(
  "es-c2-u4a-listen-rent",
  "perceive",
  "Dialog: co Rocío sugeruje zdaniem o czynszu?",
  "Ten sam głos, zwykły dzień.",
  ["Że jej akcent nie służy do rozweselania innych", "Że czynsz jest za wysoki", "Że płaci z góry"],
);
b.mc(
  "es-c2-u4a-listen-airam",
  "perceive",
  "Dialog: z kim ludzie mylą Airama?",
  "Podobne brzmienie.",
  ["Z Kubańczykiem", "Z Argentyńczykiem", "Z Portugalczykiem"],
);
b.mc(
  "es-c2-u4a-listen-news",
  "perceive",
  "Dialog: czym według Rocío wyróżnia się akcent Carlosa?",
  "El telediario.",
  ["Tym, że słychać go w wiadomościach", "Tym, że jest poprawniejszy", "Tym, że go nie ma"],
);
b.tf(
  "es-c2-u4a-listen-solution",
  "perceive",
  "Dialog: Ola proponuje, by lekarkę zagrała Rocío, naśladując madrycki akcent.",
  "Con su voz.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u4a-match-lexis",
  "connect",
  "Połącz słowo z Kanarów z wyjaśnieniem.",
  "Ślady kilku światów.",
  [
    ["el millo", "kukurydza"],
    ["el baifo", "koźlątko"],
    ["el gofio", "mąka z prażonego ziarna"],
    ["la guagua", "autobus"],
  ],
);
b.mc(
  "es-c2-u4a-bulla",
  "connect",
  "No vayas ahora al mercado, que hay bulla. Dlaczego nie teraz?",
  "Słowo z metra.",
  ["Bo jest ścisk.", "Bo jest zamknięte.", "Bo jest drogo."],
);
b.mc(
  "es-c2-u4a-nonina",
  "connect",
  "—¿Te gusta el jamón? —¡No ni ná! Co odpowiada rozmówczyni?",
  "Trzy przeczenia.",
  ["Pewnie, że tak!", "Ani trochę.", "Nie znam."],
);
b.mc(
  "es-c2-u4a-minino",
  "connect",
  "Sprzedawca z Las Palmas mówi do ciebie: Dime, mi niño. Co to oznacza?",
  "Do dorosłych też.",
  ["Zwykłą serdeczność", "Że wyglądasz na dziecko", "Że się niecierpliwi"],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u4a-tenerife",
  "structure",
  "Airam pyta przyjaciół: ¿Ustedes ___ al concierto?",
  "Norma na wyspach.",
  ["van", "vais", "vas"],
);
b.mc(
  "es-c2-u4a-cadiz",
  "structure",
  "Gdzie najprędzej usłyszysz: Ustedes coméis muy tarde?",
  "Mieszanka.",
  ["W Kadyksie, w luźnej rozmowie", "W Buenos Aires, w telewizji", "W Walencji, w urzędzie"],
);
b.mc(
  "es-c2-u4a-granada",
  "structure",
  "Koleżanka z Granady zaprasza parę przyjaciół. Co powie?",
  "Wschód Andaluzji.",
  ["¿Venís vosotros?", "¿Venís ustedes?", "¿Vení vos?"],
);
b.mc("es-c2-u4a-nopor", "structure", "No por ser de pueblo ___ menos.", "Tryb po no por.", [
  "sabe",
  "sepa",
  "saber",
]);
b.mc(
  "es-c2-u4a-que-subj",
  "structure",
  "Que ___ deprisa no significa que no piense.",
  "Początek zdania z que.",
  ["hable", "habla", "hablar"],
);
b.mc("es-c2-u4a-nimas", "structure", "Tienes acento, ___ que yo.", "Zrównanie stron.", [
  "ni más ni menos",
  "ni más o menos",
  "más ni menos",
]);
b.mc(
  "es-c2-u4a-deja",
  "structure",
  "No por comerse las eses ___ saber gramática.",
  "„Nie przestaje”.",
  ["deja de", "deja que", "se deja"],
);
b.mc("es-c2-u4a-describe", "structure", "Które zdanie opisuje, a nie ocenia?", "Bez etykiety.", [
  "Aspira las eses al final de sílaba.",
  "Habla fatal, no se le entiende nada.",
  "Tiene un acento muy basto.",
]);
b.match(
  "es-c2-u4a-match-reply",
  "structure",
  "Połącz uwagę z celną odpowiedzią.",
  "Spokojnie i w punkt.",
  [
    ["¡Qué gracioso hablas!", "¿En qué sentido?"],
    ["Pareces de pueblo.", "Y a mucha honra."],
    ["No se te nota el acento.", "¿Y eso es bueno?"],
  ],
);
b.gap(
  "es-c2-u4a-gap-map",
  "structure",
  "Wstaw estar w odpowiedniej formie: Teneryfa, Kadyks potocznie, Granada.",
  "Trzy razy „jesteście”.",
  "¿Dónde ___ ustedes? (Tenerife) ¿Dónde ___ ustedes? (Cádiz) ¿Dónde ___ vosotros? (Granada)",
  [["están"], ["estáis"], ["estáis"]],
);
b.gap(
  "es-c2-u4a-gap-logic",
  "structure",
  "Wstaw tener i ser w odpowiednim trybie.",
  "Que… no significa que…",
  "Que mi hermana ___ acento no significa que ___ peor cirujana.",
  [["tenga"], ["sea"]],
);
b.tf(
  "es-c2-u4a-all-ceceo",
  "structure",
  "W całej Andaluzji mówi się z ceceo.",
  "Mapa jest bardziej kolorowa.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u4a-to-full-1",
  "transform",
  "Zapisz w pełnej postaci: Estoy cansao de to.",
  "Dwa ubytki.",
  ["Estoy cansado de todo."],
);
b.ta(
  "es-c2-u4a-to-full-2",
  "transform",
  "Zapisz w pełnej postaci: No hay ná pa comé.",
  "Trzy ubytki.",
  ["No hay nada para comer."],
);
b.ta(
  "es-c2-u4a-to-canary",
  "transform",
  "Przepisz po kanaryjsku, z ustedes: ¿Habéis visto a Airam hoy? (indefinido)",
  "Inny czas i osoba.",
  ["¿Ustedes vieron a Airam hoy?", "¿Vieron ustedes a Airam hoy?"],
);
b.ta(
  "es-c2-u4a-to-nopor",
  "transform",
  "Skróć konstrukcją No por + bezokolicznik: Aunque sesee, no habla peor.",
  "Drugi czasownik w oznajmującym.",
  ["No por sesear habla peor."],
);
b.ta(
  "es-c2-u4a-to-que",
  "transform",
  "Przekształć, zacznij od Que: No por hablar bajo tiene miedo. (no significa que)",
  "Dwa razy subjuntivo.",
  ["Que hable bajo no significa que tenga miedo."],
);
b.ta(
  "es-c2-u4a-to-neutral",
  "transform",
  "Przepisz tak, jak w Walencji, z vosotros: Ustedes habláis muy alto.",
  "Zmienia się tylko zaimek.",
  ["Vosotros habláis muy alto."],
);
// SONAR
b.mc(
  "es-c2-u4a-sound-plural",
  "sound",
  "Po czym w Granadzie poznasz liczbę mnogą, gdy s znika?",
  "Szerokie o.",
  ["Po bardziej otwartej samogłosce", "Po dłuższej pauzie", "Po wyższym tonie"],
);
b.mc(
  "es-c2-u4a-sound-ch",
  "sound",
  "Słyszysz [NO-sze]. Jakie to słowo?",
  "Część zachodniej Andaluzji.",
  ["noche", "nos", "nocivo"],
);
b.tf(
  "es-c2-u4a-sound-final",
  "sound",
  "W andaluzyjskiej wymowie końcowe r w comer często milknie.",
  "Bezokolicznik bez ogona.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u4a-culture-clean",
  "culture",
  "Felieton: na czym polega gra słów w Limpiar, otra vez?",
  "Akcent i rola.",
  [
    "Kazano jej „oczyścić” wymowę, a zwykle gra sprzątające.",
    "Musiała posprzątać studio.",
    "Dostała reklamę proszku.",
  ],
);
b.mc(
  "es-c2-u4a-culture-dog",
  "culture",
  "Felieton: co Rocío myśli o pochwale para ser del sur?",
  "Pies, który podaje łapę.",
  ["Że jest protekcjonalna", "Że jest zasłużona", "Że jest niezrozumiała"],
);
b.tf(
  "es-c2-u4a-culture-minority",
  "culture",
  "Większość ludzi mówiących po hiszpańsku na świecie wymawia casa i caza różnie.",
  "Pomyśl o Ameryce.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u4a-write-client",
  "express",
  "Napisz do klienta przychodni e-mail w imieniu agencji: wyjaśnij, dlaczego lekarkę nagrała Rocío swoim głosem, i przekonaj go, by to zaakceptował. Użyj no por… oraz que… no significa que…",
  "Sprawdź: uprzejmy rejestr, argument korzyści, obie konstrukcje, brak pouczania.",
  "Estimado señor Rivas: Le enviamos la primera versión de la cuña. Verá que la doctora habla con acento de Cádiz. Ha sido una decisión meditada. Su clínica atiende a gente de todas partes, y una voz con origen resulta más cercana que una de contestador. No por tener acento transmite menos autoridad; al contrario, suena a persona real. Que estemos acostumbrados a oír otra cosa en la radio no significa que funcione mejor. Le proponemos probarla una semana y comparar las llamadas. Si no le convence, la grabamos de nuevo sin coste. Un cordial saludo, Aleksandra.",
  ["argumentacja", "konstrukcje", "rejestr"],
  60,
  170,
  10,
);
b.write(
  "es-c2-u4a-write-accent",
  "express",
  "Opisz własny akcent w hiszpańskim albo w polskim: co w nim słychać, co ludzie o nim mówią i co im odpowiadasz. Bez przepraszania.",
  "Sprawdź: opis zamiast oceny, przynajmniej jedna riposta, szczypta humoru.",
  "Tengo un acento polaco discreto pero tozudo. Se me nota en las erres, que me salen con entusiasmo, y en las vocales, que me quedan más cortas que a los demás. Cuando digo «perro», la gente mira al suelo. A veces me felicitan: «¡Si casi no tienes acento!». Antes daba las gracias. Ahora pregunto: «¿Y si lo tuviera?». No por sonar extranjera entiendo menos los chistes; de hecho, algunos los cuento yo. Mi acento es el mapa de los sitios donde he aprendido a hablar, ni más ni menos que el tuyo.",
  ["opis", "riposta", "styl"],
  50,
  160,
  10,
);
planImages([
  {
    asset: "c2-u4-studio.webp",
    prompt:
      "Small radio recording studio in Valencia: an elegant dark-haired actress in her forties stands at a microphone with a script and one ironic raised eyebrow, a man in his late forties beside her wears headphones and looks caught out, behind the glass a young bearded sound engineer from the Canary Islands laughs at the mixing desk next to a plate of small wrinkled potatoes, a young blonde woman holds a printed brief to her chest, warm studio light, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 4A", b.save(), "unit 4 total", renumber(4, C2));
