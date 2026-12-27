// Polish for Spanish speakers — C2 unit 6A (Bez aluzji, oczywiście: understatement, nie żebym…, presupposition,
// aspect that gives you away, allusions) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-6a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u6-slides-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(6, "pl-es-c2-unit-6-implied", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u6a-listen-brave",
  "perceive",
  "Diálogo: ¿qué indica en realidad odważna?",
  "Kasia: „Aha”.",
  [
    "Que la presentación fue arriesgada y no convenció",
    "Que Lucía no tiene miedo escénico",
    "Que merece un ascenso",
  ],
);
b.mc(
  "pl-es-c2-u6a-listen-pause",
  "perceive",
  "Diálogo: ¿por qué pregunta la profesora por la pausa?",
  "O, „ciekawe”.",
  [
    "Porque la pausa convierte el elogio en duda",
    "Porque corrige la pronunciación",
    "Porque la directora es tartamuda",
  ],
);
b.mc(
  "pl-es-c2-u6a-listen-some",
  "perceive",
  "Diálogo: ¿quiénes son niektórzy?",
  "Tenían la comida programada.",
  ["La propia directora", "Los cocineros", "Los compañeros de Lucía"],
);
b.mc(
  "pl-es-c2-u6a-listen-horn",
  "perceive",
  "Diálogo: ¿qué significa la alusión al cuerno de oro?",
  "Czapka.",
  ["Una oportunidad desperdiciada", "Un premio de la empresa", "Una voz demasiado alta"],
);
b.mc(
  "pl-es-c2-u6a-listen-hope",
  "perceive",
  "Diálogo: ¿qué hay de bueno en jak na pierwszy raz?",
  "Przewiduje drugi.",
  ["Que habrá otra ocasión", "Que nadie la superó", "Que fue corta"],
);
b.tf(
  "pl-es-c2-u6a-listen-zofia",
  "perceive",
  "Diálogo: la abuela Zofia tiene fama de andarse con rodeos.",
  "Wszyscy się jej boją.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u6a-match-hints",
  "connect",
  "Une la expresión con su sentido.",
  "Mówić, nie mówiąc.",
  [
    ["owijać w bawełnę", "andarse con rodeos"],
    ["pić do kogoś", "ir una indirecta por alguien"],
    ["czepiać się", "poner pegas"],
    ["mówić bez ogródek", "hablar claro"],
  ],
);
b.mc("pl-es-c2-u6a-pic", "connect", "Do mnie pijesz? ¿Qué pregunta?", "No hay vasos.", [
  "Si la indirecta va por él",
  "Si brindan por él",
  "Si le invitan a beber",
]);
b.mc("pl-es-c2-u6a-proverb", "connect", "Uderz w stół, a ___ się odezwą.", "Quien se pica…", [
  "nożyce",
  "talerze",
  "sąsiedzi",
]);
b.mc("pl-es-c2-u6a-aluzja-do", "connect", "To była aluzja ___.", "Régimen fijo.", [
  "do mojego spóźnienia",
  "na moje spóźnienie",
  "o moim spóźnieniu",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u6a-niezeby-1",
  "structure",
  "(una mujer) Nie ___ zazdrosna, ale kim ona jest?",
  "Persona + forma en -ł.",
  ["żebym była", "żebym jestem", "że bym być"],
);
b.mc(
  "pl-es-c2-u6a-niezeby-2",
  "structure",
  "(nosotros, hombres) Nie ___ narzekali, ale jest zimno.",
  "La terminación viaja.",
  ["żebyśmy", "żebyście", "żebym"],
);
b.mc(
  "pl-es-c2-u6a-aspect-1",
  "structure",
  "—Naprawiłeś kran? —Naprawiałem. ¿Qué pasa con el grifo?",
  "El aspecto confiesa.",
  ["Seguramente sigue goteando", "Está perfecto", "Nunca se estropeó"],
);
b.mc(
  "pl-es-c2-u6a-aspect-2",
  "structure",
  "Has aprobado y quieres celebrarlo. ¿Qué dices?",
  "Resultado.",
  ["Zdałam!", "Zdawałam!", "Zdaję!"],
);
b.mc(
  "pl-es-c2-u6a-nawet",
  "structure",
  "Nawet szef się uśmiechnął. ¿Qué se cuela?",
  "Contrabando.",
  ["Que el jefe casi nunca sonríe", "Que el jefe es muy alegre", "Que nadie más sonrió"],
);
b.mc("pl-es-c2-u6a-znowu", "structure", "Winda znowu nie działa. ¿Qué sabemos?", "Presuposición.", [
  "Que ya había fallado antes",
  "Que es la primera avería",
  "Que la están arreglando",
]);
b.mc(
  "pl-es-c2-u6a-could",
  "structure",
  "Można by pomyśleć o krótszym tytule. ¿Qué pide la jefa?",
  "El by suaviza.",
  ["Que acortes el título", "Que reflexiones sin prisa", "Que añadas un subtítulo"],
);
b.mc("pl-es-c2-u6a-title", "structure", "To cytat z ___.", "El título se declina.", [
  "„Wesela”",
  "„Wesele”",
  "„Weselu”",
]);
b.match(
  "pl-es-c2-u6a-match-aspect",
  "structure",
  "Une la respuesta con lo que confiesa.",
  "Imperfectivos delatores.",
  [
    ["Dzwoniłem.", "Nadie lo cogió."],
    ["Zdawałam.", "No aprobé."],
    ["Czytałem.", "No lo terminé."],
    ["Przekonywałam go.", "No cedió."],
  ],
);
b.gap(
  "pl-es-c2-u6a-gap-words",
  "structure",
  "Completa con nawet, wreszcie, znowu.",
  "Cada una cuela algo.",
  "___ jesteś, czekam od godziny! ___ zapomniałeś zegarka, jak wczoraj? ___ pies stracił cierpliwość.",
  [["Wreszcie"], ["Znowu"], ["Nawet"]],
);
b.gap(
  "pl-es-c2-u6a-gap-aspect",
  "structure",
  "Completa en pasado (él): zdać / zdawać.",
  "Intento y resultado.",
  "Trzy razy ___ egzamin na prawo jazdy, aż w końcu za czwartym razem ___.",
  [["zdawał"], ["zdał"]],
);
b.tf(
  "pl-es-c2-u6a-bezaluzji",
  "structure",
  "Quien dice bez aluzji suele estar lanzando una indirecta.",
  "Falsa negación.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u6a-direct-1",
  "transform",
  "Dilo sin rodeos, en imperativo (tú, skrócić): Można by pomyśleć o krótszej prezentacji.",
  "Dos palabras y un complemento.",
  ["Skróć prezentację.", "Skróć tę prezentację."],
);
b.ta(
  "pl-es-c2-u6a-soften-1",
  "transform",
  "Añade la falsa negación (hombre, yo, narzekać): Zupa jest zimna.",
  "Nie żebym…, ale…",
  ["Nie żebym narzekał, ale zupa jest zimna."],
);
b.ta(
  "pl-es-c2-u6a-confess",
  "transform",
  "Contesta con un solo verbo que confiese el fracaso (mujer): —Przekonałaś go?",
  "Cambia el aspecto.",
  ["Przekonywałam.", "Przekonywałam…"],
);
b.ta(
  "pl-es-c2-u6a-smuggle",
  "transform",
  "Cuela el pasado con już nie: Kiedyś Marek palił. Teraz nie pali.",
  "Una frase en lugar de dos.",
  ["Marek już nie pali."],
);
b.ta(
  "pl-es-c2-u6a-aluzja-title",
  "transform",
  "Completa la frase entera: To (aluzja, do, „Seksmisja”).",
  "Genitivo del título.",
  ["To aluzja do „Seksmisji”.", "To aluzja do Seksmisji.", "To jest aluzja do „Seksmisji”."],
);
b.ta(
  "pl-es-c2-u6a-report",
  "transform",
  "Cuenta con Dała mi do zrozumienia, że + być za długi: «Niektórzy mieli zaplanowany obiad». (prezentacja, pasado)",
  "La intención, no las palabras.",
  ["Dała mi do zrozumienia, że prezentacja była za długa."],
);
// SONAR
b.mc(
  "pl-es-c2-u6a-sound-ty",
  "sound",
  "TY to ugotowałeś? (carga en ty) ¿Qué se oye?",
  "Contraste de personas.",
  ["De ti no me lo esperaba", "Quiero la receta", "No sabía que estaba cocinado"],
);
b.mc("pl-es-c2-u6a-sound-pause", "sound", "¿Qué versión es un elogio sincero?", "Pausa y tono.", [
  "Ciekawe! (vivo, sin pausa)",
  "To jest… ciekawe. (plano)",
  "No… ciekawe. (cae)",
]);
b.tf(
  "pl-es-c2-u6a-sound-long",
  "sound",
  "Alargar la vocal acentuada en Świeeetne! suele expresar entusiasmo.",
  "Sube y se alarga.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u6a-culture-yoghurt",
  "culture",
  "Nota: ¿qué le ha pasado al yogur?",
  "Wyruszył w podróż.",
  ["Alguien se lo ha comido", "Ha caducado", "Dorota se lo ha llevado de viaje"],
);
b.mc(
  "pl-es-c2-u6a-culture-marcin",
  "culture",
  "Nota: ¿a quién va dirigida?",
  "„Do nikogo konkretnego”.",
  ["A Marcin, de contabilidad", "A nadie, como dice", "Al departamento jurídico"],
);
b.tf(
  "pl-es-c2-u6a-culture-censor",
  "culture",
  "La censura comunista favoreció la costumbre de escribir y leer con dobles sentidos.",
  "Język ezopowy.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u6a-write-note",
  "express",
  "Escribe en polaco una nota para el portal o la nevera sobre un vecino que hace ruido. No acuses a nadie: usa nie żebym, niektórzy, un nawet y un bez aluzji.",
  "Comprueba: ninguna acusación directa, todos saben quién es, casos y persona correctos.",
  "Szanowni Sąsiedzi! Nie żebym miała coś przeciwko muzyce, ale niektórzy ćwiczą grę na perkusji o szóstej rano. Podziwiam ich wytrwałość. Po trzech miesiącach nawet mój kot rozpoznaje tę piosenkę, choć wykonawca jeszcze nie. Chciałabym też podziękować za niedzielę, kiedy było cicho przez całe czterdzieści minut. Zdążyłam zaparzyć herbatę. Kartkę wieszam na czwartym piętrze zupełnie przypadkowo. Bez aluzji. Z serdecznymi pozdrowieniami, sąsiadka z trzeciego",
  ["insinuación", "humor", "corrección"],
  45,
  140,
  10,
);
b.write(
  "pl-es-c2-u6a-write-direct",
  "express",
  "La directora se arrepiente de tantas medias palabras. Escribe en polaco su correo a Lucía: dos críticas claras, un elogio verdadero y una propuesta. Sin rodeos, pero con respeto.",
  "Comprueba: nada de ciekawe ni odważne, críticas concretas, Pani con mayúscula.",
  "Pani Lucío, wczoraj mówiłam półsłówkami, więc dziś napiszę wprost. Prezentacja była za długa: dziewięćdziesiąt sześć slajdów to o osiemdziesiąt za dużo. Żółte litery na białym tle są nieczytelne. Natomiast analiza klientów była najlepsza, jaką widziałam w tym roku, i to właśnie ona zginęła w tłumie. Proszę przygotować wersję na dziesięć minut i zacząć od wniosków. Spotkajmy się w czwartek o dziesiątej. Chcę, żeby pokazała to Pani zarządowi. Z pozdrowieniami, Dorota Maj",
  ["claridad", "respeto", "concreción"],
  45,
  140,
  10,
);
planImages([
  {
    asset: "c2-u6-slides-pl.webp",
    prompt:
      "Modern Warsaw office meeting room: a radiant dark-haired young Spanish woman presents in front of a screen covered with chaotic bright coloured shapes and charts, an elegant director in her fifties smiles very politely with narrowed eyes, two colleagues discreetly look at the clock and at a lunch box, daylight, subtle comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 6A", b.save(), "unit 6 total", renumber(6, PL));
