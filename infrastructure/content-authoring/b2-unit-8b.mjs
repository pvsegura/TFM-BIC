// Spanish for Polish speakers — B2 unit 8B (No hay mal que por bien no venga: proverbs and their Polish equivalents).
//   node infrastructure/content-authoring/b2-unit-8b.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u8-patio-pl.webp is the pl-es 8B photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(8, "es-b2-unit-8-proverbs", 400, B2);
// PERCIBIR
b.mc("es-b2-u8b-listen-problem", "perceive", "Dialog: co się stało Oli?", "Madrid.", [
  "Odwołano jej wyjazd do Madrytu.",
  "Straciła pracę.",
  "Spóźniła się na pociąg.",
]);
b.mc("es-b2-u8b-listen-when", "perceive", "Dialog: kiedy Ola przedstawi projekt?", "Enero.", [
  "W styczniu.",
  "Jutro.",
  "Za rok.",
]);
b.mc(
  "es-b2-u8b-listen-course",
  "perceive",
  "Dialog: jaki problem ma z propozycją kursu?",
  "Pagan.",
  ["Słabo płacą.", "Jest za daleko.", "Nie zna tematu."],
);
b.mc("es-b2-u8b-listen-advice", "perceive", "Dialog: co Amparo radzi w sprawie Andrésa?", "Boca.", [
  "Poczekać do jutra i przemyśleć.",
  "Od razu się poskarżyć.",
  "Zmienić pracę.",
]);
b.tf(
  "es-b2-u8b-listen-material",
  "perceive",
  "Dialog: materiały na kurs są nowe.",
  "Viejo.",
  false,
);
b.tf(
  "es-b2-u8b-listen-grandma",
  "perceive",
  "Dialog: babcia Amparo znała więcej przysłów.",
  "Abuela.",
  true,
);
// CONECTAR
b.match(
  "es-b2-u8b-match-polish",
  "connect",
  "Połącz przysłowie z polskim odpowiednikiem.",
  "Sens, nie słowa.",
  [
    ["Más vale tarde que nunca.", "Lepiej późno niż wcale."],
    ["En casa del herrero, cuchillo de palo.", "Szewc bez butów chodzi."],
    ["Cuatro ojos ven más que dos.", "Co dwie głowy, to nie jedna."],
    ["A quien madruga, Dios le ayuda.", "Kto rano wstaje, temu Pan Bóg daje."],
  ],
);
b.mc(
  "es-b2-u8b-consolation",
  "connect",
  "Przyjaciel nie dostał pracy, o którą się starał, i zaczyna szukać lepszej. Co mówisz?",
  "Pocieszenie.",
  [
    "No hay mal que por bien no venga.",
    "En boca cerrada no entran moscas.",
    "En casa del herrero, cuchillo de palo.",
  ],
);
b.mc(
  "es-b2-u8b-gift",
  "connect",
  "Ktoś narzeka na darmowy, stary rower. Które przysłowie pasuje?",
  "Prezent.",
  [
    "A caballo regalado no le mires el diente.",
    "Dime con quién andas y te diré quién eres.",
    "Quien mucho abarca, poco aprieta.",
  ],
);
b.tf(
  "es-b2-u8b-formal",
  "connect",
  "Przysłowia dobrze pasują do formalnego pisma urzędowego.",
  "Rejestr.",
  false,
);
// ESTRUCTURAR
b.match("es-b2-u8b-match-halves", "structure", "Połącz początek z końcem.", "Połówki.", [
  ["Ojos que no ven,", "corazón que no siente."],
  ["Dime con quién andas", "y te diré quién eres."],
  ["Quien mucho abarca,", "poco aprieta."],
  ["Más vale pájaro en mano", "que ciento volando."],
]);
b.mc("es-b2-u8b-que", "structure", "Uzupełnij: Más vale tarde ___ nunca.", "Porównanie.", [
  "que",
  "de",
  "como",
]);
b.mc(
  "es-b2-u8b-subj",
  "structure",
  "Uzupełnij: No hay mal que por bien no ___.",
  "Po przeczeniu.",
  ["venga", "viene", "vendrá"],
);
b.gap(
  "es-b2-u8b-gap-caballo",
  "structure",
  "Uzupełnij: caballo, diente, mires.",
  "Prezent.",
  "A ___ regalado no le ___ el ___.",
  [["caballo"], ["mires"], ["diente"]],
);
b.gap(
  "es-b2-u8b-gap-morning",
  "structure",
  "Uzupełnij: madruga, ayuda, ojos.",
  "Rano i oczy.",
  "A quien ___, Dios le ___. Cuatro ___ ven más que dos.",
  [["madruga"], ["ayuda"], ["ojos"]],
);
b.mc(
  "es-b2-u8b-herrero",
  "structure",
  "Programista ma w domu stary, zepsuty komputer. Które przysłowie?",
  "Rzemieślnik.",
  [
    "En casa del herrero, cuchillo de palo.",
    "A quien madruga, Dios le ayuda.",
    "Ojos que no ven, corazón que no siente.",
  ],
);
b.mc(
  "es-b2-u8b-bird",
  "structure",
  "Masz pewną, ale skromną ofertę i mglistą obietnicę lepszej. Co mówisz?",
  "Pewne.",
  [
    "Más vale pájaro en mano que ciento volando.",
    "Quien mucho abarca, poco aprieta.",
    "Cuatro ojos ven más que dos.",
  ],
);
b.mc(
  "es-b2-u8b-abarca",
  "structure",
  "Kolega zapisał się na pięć kursów naraz i nic nie kończy. Co mówisz?",
  "Za dużo naraz.",
  [
    "Quien mucho abarca, poco aprieta.",
    "A caballo regalado no le mires el diente.",
    "Más vale tarde que nunca.",
  ],
);
b.tf(
  "es-b2-u8b-half",
  "structure",
  "Hiszpanie często mówią tylko pierwszą połowę przysłowia.",
  "Połowa.",
  true,
);
b.tf(
  "es-b2-u8b-mires",
  "structure",
  "W „no le mires” występuje forma subjuntivo (przeczony rozkaźnik).",
  "Rozkaz.",
  true,
);
b.order("es-b2-u8b-order-pajaro", "structure", "Ułóż przysłowie o pewnym i niepewnym.", "Ptak.", [
  "Más vale",
  "pájaro en mano",
  "que ciento",
  "volando.",
]);
b.order("es-b2-u8b-order-moscas", "structure", "Ułóż przysłowie o milczeniu.", "Muchy.", [
  "En boca",
  "cerrada",
  "no entran",
  "moscas.",
]);
// TRANSFORMAR
b.ta(
  "es-b2-u8b-to-proverb-1",
  "transform",
  "Zastąp przysłowiem: Lepiej zrobić to późno niż nigdy.",
  "Más vale…",
  ["Más vale tarde que nunca."],
);
b.ta(
  "es-b2-u8b-to-proverb-2",
  "transform",
  "Zastąp przysłowiem: Praca w grupie pozwala zauważyć więcej błędów.",
  "Oczy.",
  ["Cuatro ojos ven más que dos."],
);
b.ta(
  "es-b2-u8b-translate-caballo",
  "transform",
  "Powiedz po hiszpańsku: Darowanemu koniowi w zęby się nie zagląda.",
  "Koń.",
  ["A caballo regalado no le mires el diente.", "A caballo regalado no se le mira el diente."],
);
b.ta(
  "es-b2-u8b-translate-herrero",
  "transform",
  "Powiedz po hiszpańsku: Szewc bez butów chodzi.",
  "Kowal.",
  ["En casa del herrero, cuchillo de palo.", "En casa del herrero cuchillo de palo."],
);
b.ta(
  "es-b2-u8b-fix-error",
  "transform",
  "Popraw błąd: No hay mal que por bien no viene.",
  "Subjuntivo.",
  ["No hay mal que por bien no venga."],
);
b.ta("es-b2-u8b-fix-que", "transform", "Popraw błąd: Más vale prevenir de curar.", "Porównanie.", [
  "Más vale prevenir que curar.",
]);
// SONAR
b.mc(
  "es-b2-u8b-sound-pause",
  "sound",
  "Gdzie robisz pauzę w „A quien madruga, Dios le ayuda”?",
  "Przecinek.",
  ["Po „madruga”.", "Po „quien”.", "Po „Dios”."],
);
b.mc(
  "es-b2-u8b-sound-split",
  "sound",
  "Jak dzieli się „Más vale pájaro en mano que ciento volando”?",
  "Dwie części.",
  [
    "Más vale pájaro en mano / que ciento volando.",
    "Más / vale pájaro en mano que ciento volando.",
    "Más vale pájaro / en mano que / ciento volando.",
  ],
);
b.tf(
  "es-b2-u8b-sound-rhythm",
  "sound",
  "Rytm i pauzy pomagają zapamiętać przysłowia.",
  "Pamięć.",
  true,
);
// CULTURA
b.mc("es-b2-u8b-culture-grandma", "culture", "Tekst: skąd była babcia Amparo?", "Pueblo.", [
  "Ze wsi w prowincji Teruel.",
  "Z centrum Madrytu.",
  "Z Barcelony.",
]);
b.mc("es-b2-u8b-culture-april", "culture", "Co mówi „En abril, aguas mil”?", "Pogoda.", [
  "Że w kwietniu dużo pada.",
  "Że w kwietniu jest upał.",
  "Że w kwietniu wysycha rzeka.",
]);
b.tf(
  "es-b2-u8b-culture-everywhere",
  "culture",
  "Warto wtykać przysłowie do każdego zdania, żeby brzmieć jak Hiszpan.",
  "Umiar.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u8b-write-console",
  "express",
  "Przyjaciel nie dostał wymarzonego mieszkania. Napisz mu po hiszpańsku wiadomość z pociechą i dwoma przysłowiami.",
  "Sprawdź: reakcja, dwa przysłowia, rada, rejestr potoczny, no hay… que + subjuntivo, más vale… que.",
  "¡Vaya, qué pena lo del piso! Pero ya sabes que no hay mal que por bien no venga: seguro que aparece uno mejor y más barato. Además, más vale tarde que nunca, así que no corras. Si quieres, este sábado miramos anuncios juntos. ¡Cuatro ojos ven más que dos! Ánimo.",
  ["reacción", "no hay mal que por bien no venga", "segundo refrán", "propuesta"],
  35,
  100,
  9,
);
b.write(
  "es-b2-u8b-write-story",
  "express",
  "Napisz krótką historię z życia, której morałem jest przysłowie.",
  "Sprawdź: czas przeszły, jedno przysłowie na końcu z wyjaśnieniem, poprawna forma przysłowia.",
  "El año pasado me apunté a clases de guitarra, de cocina y de natación a la vez. Pensé que tendría tiempo para todo, pero a las tres semanas estaba agotada y no avanzaba en nada. Al final me quedé solo con la natación y empecé a mejorar. Ahora entiendo por qué mi abuelo decía que quien mucho abarca, poco aprieta.",
  ["pasado", "refrán al final", "explicación", "conectores"],
  45,
  100,
  9,
);
planImages([
  {
    asset: "b2-u8-patio.webp",
    prompt:
      "Two women talking on a sunny office terrace in Valencia in autumn: a young blonde woman looking disappointed holding a paper coffee cup and an older dark-haired woman smiling and gesturing reassuringly, orange trees in the background, warm light, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u8-patio-pl.webp",
    prompt:
      "Two women talking by the window of a Warsaw office on a grey autumn afternoon: a dark-haired Spanish woman looking disappointed with a mug of tea and a blonde Polish woman smiling and patting her shoulder, yellow leaves outside, soft indoor light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 8B", b.save(), "unit 8 total", renumber(8, B2));
