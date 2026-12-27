// Spanish for Polish speakers — C2 unit 3A (¿Vos de dónde sos?: voseo, River Plate lexis and sound) exercises.
//   node infrastructure/content-authoring/c2-unit-3a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u3-mate.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(3, "es-c2-unit-3-rioplatense", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u3a-listen-shirts",
  "perceive",
  "Dialog: jak Ola zrozumiała słowo remeras?",
  "Fałszywy trop sportowy.",
  ["Jako kobiety, które wiosłują", "Jako rodzaj kawy", "Jako książki o sztuce"],
);
b.mc(
  "es-c2-u3a-listen-verb",
  "perceive",
  "Dialog: dlaczego Flor prosi Carlosa o inny czasownik?",
  "Jedno słowo, dwa kontynenty.",
  ["W Argentynie jest wulgarny.", "Nie zna go.", "Uważa go za przestarzały."],
);
b.mc(
  "es-c2-u3a-listen-bus",
  "perceive",
  "Dialog: co Flor usłyszała pierwszego dnia?",
  "Zwykła wskazówka.",
  ["Radę, by pojechać autobusem", "Zaproszenie na mate", "Komplement o akcencie"],
);
b.mc(
  "es-c2-u3a-listen-advice",
  "perceive",
  "Dialog: jak Ola ma mówić do Flor?",
  "Con que me entiendas.",
  ["Tak jak dotychczas", "Tylko z vos", "Tylko z usted"],
);
b.mc(
  "es-c2-u3a-listen-thanks",
  "perceive",
  "Dialog: co przy mate oznacza gracias?",
  "Koniec dolewki.",
  ["Że nie chcesz już więcej", "Że prosisz o następne", "Że było za gorące"],
);
b.tf(
  "es-c2-u3a-listen-embarrassed",
  "perceive",
  "Dialog: Ola od razu tłumaczy Carlosowi przy Flor, o co chodzi z tym słowem.",
  "En la escalera.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u3a-match-lexis",
  "connect",
  "Połącz słowo znad La Platy z hiszpańskim z Hiszpanii.",
  "Ta sama rzecz, inna nazwa.",
  [
    ["la heladera", "la nevera"],
    ["la pollera", "la falda"],
    ["la pileta", "la piscina"],
    ["el laburo", "el curro"],
  ],
);
b.mc(
  "es-c2-u3a-dale",
  "connect",
  "—¿Nos vemos a las ocho? —¡Dale! Co odpowiada rozmówca?",
  "Zgoda.",
  ["Dobra, jasne!", "Daj mu to!", "Nie ma mowy!"],
);
b.mc("es-c2-u3a-re", "connect", "La película estuvo re buena. Co robi re?", "Mały wzmacniacz.", [
  "Znaczy tyle co muy",
  "Znaczy „znowu”",
  "Osłabia pochwałę",
]);
b.mc(
  "es-c2-u3a-che",
  "connect",
  "Che, ¿me prestás plata? O co prosi znajomy?",
  "Metal, który się wydaje.",
  ["O pieniądze", "O srebrny widelec", "O talerz"],
);
// ESTRUCTURAR
b.mc("es-c2-u3a-ser", "structure", "Vos ___ mi mejor amiga.", "Forma wyjątkowa.", [
  "sos",
  "eres",
  "sés",
]);
b.mc("es-c2-u3a-poder", "structure", "¿___ ayudarme, vos que sabés?", "Bez zmiany samogłoski.", [
  "Podés",
  "Puedés",
  "Puedas",
]);
b.mc("es-c2-u3a-dormir", "structure", "¿Vos cuántas horas ___?", "Jak vosotros w -ir.", [
  "dormís",
  "duermís",
  "dormés",
]);
b.mc(
  "es-c2-u3a-imperative",
  "structure",
  "Rozkaz do vos: ___ la verdad.",
  "Bezokolicznik bez -r.",
  ["Decí", "Dices", "Decíd"],
);
b.mc(
  "es-c2-u3a-ir",
  "structure",
  "___ a ver quién es. (rozkaz do vos)",
  "Pożyczony od innego czasownika.",
  ["Andá", "Í", "Vaya"],
);
b.mc("es-c2-u3a-with", "structure", "Quiero hablar ___.", "Zaimek po przyimku.", [
  "con vos",
  "convos",
  "contivos",
]);
b.mc(
  "es-c2-u3a-pronoun",
  "structure",
  "Które zdanie jest poprawne nad La Platą?",
  "System mieszany.",
  [
    "Vos te olvidaste tu mochila.",
    "Vos os olvidasteis vuestra mochila.",
    "Vos vos olvidaste vos mochila.",
  ],
);
b.mc(
  "es-c2-u3a-plural",
  "structure",
  "Flor zwraca się do dwojga przyjaciół. Co powie?",
  "Jest tylko jedno „wy”.",
  ["¿Ustedes vienen mañana?", "¿Vosotros venís mañana?", "¿Vos venís mañana los dos?"],
);
b.match(
  "es-c2-u3a-match-forms",
  "structure",
  "Połącz formę z vos z formą z tú.",
  "Cztery rozkazy.",
  [
    ["vení", "ven"],
    ["hacé", "haz"],
    ["poné", "pon"],
    ["decí", "di"],
  ],
);
b.gap(
  "es-c2-u3a-gap-present",
  "structure",
  "Wstaw formy vos: tener, querer, vivir.",
  "Akcent na ostatniej sylabie.",
  "Si ___ tiempo y ___ venir, te espero. ¿Todavía ___ en Palermo?",
  [["tenés"], ["querés"], ["vivís"]],
);
b.gap(
  "es-c2-u3a-gap-imperative",
  "structure",
  "Wstaw rozkaz do vos z zaimkiem: sentar + te, decir + me, agarrar + lo.",
  "Bez znaku akcentu.",
  "___ acá. ___ qué pasó. ¿El paraguas? ___, que llueve.",
  [["Sentate"], ["Decime"], ["Agarralo"]],
);
b.tf(
  "es-c2-u3a-vulgar",
  "structure",
  "W Argentynie voseo uchodzi za niestaranne i unika się go w telewizji.",
  "Norma w całym kraju.",
  false,
);
// TRANSFORMAR
b.ta("es-c2-u3a-to-vos-1", "transform", "Zamień na vos: Tú tienes razón.", "Zaimek i czasownik.", [
  "Vos tenés razón.",
]);
b.ta("es-c2-u3a-to-vos-2", "transform", "Zamień na vos: Dime qué quieres.", "Dwa czasowniki.", [
  "Decime qué querés.",
]);
b.ta(
  "es-c2-u3a-to-tu-1",
  "transform",
  "Zamień na tú, jak w Hiszpanii: Vení, sentate con nosotros.",
  "Dwa rozkazy.",
  ["Ven, siéntate con nosotros."],
);
b.ta(
  "es-c2-u3a-to-tu-2",
  "transform",
  "Zamień na tú, jak w Hiszpanii: Me voy con vos.",
  "Jedno słowo.",
  ["Me voy contigo."],
);
b.ta(
  "es-c2-u3a-to-safe",
  "transform",
  "Powiedz to bezpiecznie w Buenos Aires, użyj tomar: Vamos a coger un taxi.",
  "Tylko czasownik.",
  ["Vamos a tomar un taxi."],
);
b.ta(
  "es-c2-u3a-fix-mix",
  "transform",
  "Popraw na spójne voseo: Vos eres polaca, ¿no?",
  "Forma ser.",
  ["Vos sos polaca, ¿no?"],
);
// SONAR
b.mc("es-c2-u3a-sound-ll", "sound", "Jak brzmi calle w Buenos Aires?", "Szum ulicy.", [
  "Mniej więcej „kasze”",
  "„Kale”",
  "„Kalje”",
]);
b.mc("es-c2-u3a-sound-stress", "sound", "Na którą sylabę pada akcent w decime?", "Jak w decí.", [
  "ci",
  "de",
  "me",
]);
b.tf("es-c2-u3a-sound-c", "sound", "W Buenos Aires casa i caza brzmią tak samo.", "Seseo.", true);
// CULTURA
b.mc(
  "es-c2-u3a-culture-skirt",
  "culture",
  "Wiadomość Flor: dlaczego odesłano ją do mięsnego?",
  "Pollera.",
  [
    "Poprosiła o spódnicę słowem, które skojarzono z kurczakiem.",
    "Szukała mięsa na asado.",
    "Pomyliła adres sklepu.",
  ],
);
b.mc(
  "es-c2-u3a-culture-rain",
  "culture",
  "Wiadomość Flor: co znaczy, że tamtejszy deszcz hace ruido hasta en la palabra?",
  "Wymowa słowa lluvia.",
  ["Że w słowie słychać szum „sz”", "Że słowo jest bardzo długie", "Że w Walencji nigdy nie pada"],
);
b.tf(
  "es-c2-u3a-culture-origin",
  "culture",
  "Vos było kiedyś używane także w Hiszpanii.",
  "Dawna forma grzecznościowa.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u3a-write-invite",
  "express",
  "Napisz do Flor wiadomość z zaproszeniem na polską kolację. Użyj konsekwentnie vos: co najmniej trzech form w teraźniejszym, dwóch rozkazów i dwóch słów znad La Platy.",
  "Sprawdź: vos + właściwa forma, ustedes dla grupy, akcenty na końcu, bez coger.",
  "¡Che, Flor! ¿Qué hacés el sábado? Si podés, vení a cenar a casa: hago pierogi y necesito a alguien que me diga la verdad. Vos traé el postre o, si no tenés ganas de cocinar, traé el mate, que ya aprendí a no decir «gracias». Vienen Carlos y Rosa. Tranquila, ya hablé con él sobre la palabra. Tomá el ascensor, que ahora anda. Y ponete algo cómodo, porque acá en casa se come mucho. Avisame, dale. Si querés, invitá también a tu compañera de laburo.",
  ["voseo", "słownictwo", "poprawność"],
  50,
  150,
  10,
);
b.write(
  "es-c2-u3a-write-translate",
  "express",
  "Przepisz tak, jak powiedziałby to Carlos z Walencji: «Che, vos que sos nueva, escuchá: agarrá la plata, tomá el colectivo y comprate una remera linda. Si no te entienden, señalá. ¡Dale, andá!». Potem dodaj dwa zdania własnego komentarza.",
  "Sprawdź: tú we wszystkich czasownikach, hiszpańskie odpowiedniki słów, naturalny ton.",
  "Oye, tú que eres nueva, escucha: coge el dinero, coge el autobús y cómprate una camiseta bonita. Si no te entienden, señala. ¡Venga, ve! // Lo curioso es que las dos versiones dicen lo mismo y casi no comparten palabras. Si las juntas, tienes una canción a dos voces, y si las confundes, tienes una anécdota para toda la vida.",
  ["formy tú", "słownictwo", "komentarz"],
  40,
  130,
  9,
);
planImages([
  {
    asset: "c2-u3-mate.webp",
    prompt:
      "Moving day in an old flat in Valencia: a friendly woman in her early thirties with curly brown hair sits on a cardboard box and offers a mate gourd with a metal straw to a young blonde woman who tries to hide her surprise at the bitter taste, behind them a man in his late forties struggles alone with a sofa in the doorway, boxes and rolled posters around, sunlight from a balcony, comic warm mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 3A", b.save(), "unit 3 total", renumber(3, C2));
