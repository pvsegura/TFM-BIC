// Spanish for Polish speakers — B2 unit 12A (final task: un artículo de opinión; integrates B2: aunque, si + imperfect
// subjunctive, no es que, cuanto más, según, llevar + gerund, convertirse en, formal register) exercises.
//   node infrastructure/content-authoring/b2-unit-12a.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u12-article-pl.webp is the pl-es 12A photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(12, "es-b2-unit-12-article", 0, B2);
// PERCIBIR
b.mc("es-b2-u12a-listen-task", "perceive", "Dialog: o co prosi Andrés?", "Boletín.", [
  "O artykuł z opinią o nauce języków.",
  "O tłumaczenie biuletynu na polski.",
  "O instrukcję do tłumacza.",
]);
b.mc(
  "es-b2-u12a-listen-condition",
  "perceive",
  "Dialog: czego jeszcze chce Andrés?",
  "Contrario.",
  ["Żeby uwzględniła przeciwne zdanie.", "Żeby nie wyrażała opinii.", "Żeby dodała zdjęcia."],
);
b.mc("es-b2-u12a-listen-thesis", "perceive", "Dialog: jaka jest teza Oli?", "Sustituye.", [
  "Tłumacz nie zastąpi człowieka.",
  "Tłumacz zawsze się myli.",
  "Języki są niepotrzebne.",
]);
b.mc(
  "es-b2-u12a-listen-example",
  "perceive",
  "Dialog: kiedy Ola poczuła się w Walencji jak w domu?",
  "Bromear.",
  ["Kiedy zaczęła żartować po hiszpańsku.", "Kiedy kupiła mieszkanie.", "Kiedy przyjechała."],
);
b.tf(
  "es-b2-u12a-listen-nuria",
  "perceive",
  "Dialog: Nuria mówi, że jutro użyłaby tłumacza.",
  "Si tuviera.",
  true,
);
b.tf(
  "es-b2-u12a-listen-info",
  "perceive",
  "Dialog: Andrés chce czysto informacyjnego tekstu.",
  "Opinión.",
  false,
);
// CONECTAR
b.match("es-b2-u12a-match-words", "connect", "Połącz słowo z polskim odpowiednikiem.", "Artykuł.", [
  ["la tesis", "teza"],
  ["el boletín", "biuletyn"],
  ["sustituir", "zastępować"],
  ["convencer", "przekonać"],
]);
b.mc("es-b2-u12a-apuros", "connect", "Co znaczy „sacar de apuros”?", "Kłopot.", [
  "Pomóc wyjść z kłopotu.",
  "Wyciągnąć telefon.",
  "Spieszyć się.",
]);
b.mc(
  "es-b2-u12a-opinion",
  "connect",
  "Który zwrot wyraża „moim zdaniem” w stylu formalnym?",
  "Juicio.",
  ["A mi juicio", "En efecto", "Por cierto"],
);
b.tf(
  "es-b2-u12a-question-title",
  "connect",
  "Artykuł opinii może mieć pytanie w tytule.",
  "Tytuł.",
  true,
);
// ESTRUCTURAR
b.mc("es-b2-u12a-aunque", "structure", "Aunque ___ cómodo, no basta. (hipoteza)", "Subjuntivo.", [
  "sea",
  "es",
  "será",
]);
b.mc(
  "es-b2-u12a-si",
  "structure",
  "Si mañana ___ que viajar, usaría un traductor.",
  "Imperfecto de subjuntivo.",
  ["tuviera", "tengo", "tendría"],
);
b.mc("es-b2-u12a-no-es-que", "structure", "No es que la máquina se ___ siempre.", "Equivocarse.", [
  "equivoque",
  "equivoca",
  "equivocará",
]);
b.mc("es-b2-u12a-cierto", "structure", "Es cierto que el traductor ___ mucho.", "Es cierto que.", [
  "ayuda",
  "ayude",
  "ayudara",
]);
b.mc("es-b2-u12a-cuyo", "structure", "Un país ___ idioma no conozco.", "Posesión.", [
  "cuyo",
  "que",
  "del cual",
]);
b.gap(
  "es-b2-u12a-gap-mood",
  "structure",
  "Uzupełnij: ser (subj.), ayudar (indic.), hablar (imperf. subj.).",
  "Tryby.",
  "Aunque ___ cómodo, no basta. Es cierto que ___. Si no ___, me aburriría.",
  [["sea"], ["ayuda"], ["hablara", "hablase"]],
);
b.gap(
  "es-b2-u12a-gap-tools",
  "structure",
  "Uzupełnij: cuanto, menos, convertirse.",
  "B2.",
  "___ más dependemos, ___ hablamos. Aprender es ___ en parte de un lugar.",
  [["Cuanto"], ["menos"], ["convertirse"]],
);
b.tf(
  "es-b2-u12a-aunque-pero",
  "structure",
  "Po zdaniu z „aunque” dodajemy „pero”.",
  "Aunque.",
  false,
);
b.tf(
  "es-b2-u12a-llevar",
  "structure",
  "„Llevo más de un año viviendo” mówi o czynności trwającej do teraz.",
  "Llevar + gerundio.",
  true,
);
b.match("es-b2-u12a-match-halves", "structure", "Połącz początek z końcem.", "Sens.", [
  ["Aunque no lo creas,", "funciona."],
  ["Si no estudiara,", "no podría trabajar aquí."],
  ["Es cierto que ayuda;", "sin embargo, no basta."],
  ["Cuanto más practico,", "más me atrevo."],
]);
b.order(
  "es-b2-u12a-order-thesis",
  "structure",
  "Ułóż: Moim zdaniem warto się uczyć języków.",
  "A mi juicio.",
  ["A mi juicio,", "merece", "la pena", "aprender idiomas."],
);
b.order(
  "es-b2-u12a-order-concede",
  "structure",
  "Ułóż: To prawda, że tłumacz pomaga, ale nie wystarcza.",
  "Es cierto.",
  ["Es cierto que", "ayuda,", "pero", "no basta."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u12a-to-nominal",
  "transform",
  "Zamień na styl formalny z rzeczownikiem: Aprender idiomas es útil.",
  "Aprendizaje.",
  ["El aprendizaje de idiomas es útil."],
);
b.ta(
  "es-b2-u12a-to-aunque",
  "transform",
  "Połącz z „aunque”: El traductor es cómodo. No basta.",
  "Indicativo.",
  ["Aunque el traductor es cómodo, no basta.", "Aunque el traductor sea cómodo, no basta."],
);
b.ta(
  "es-b2-u12a-to-si",
  "transform",
  "Zrób hipotezę z „si”: No tengo tiempo, así que no estudio.",
  "Tuviera.",
  ["Si tuviera tiempo, estudiaría.", "Si tuviese tiempo, estudiaría."],
);
b.ta("es-b2-u12a-translate", "transform", "Powiedz po hiszpańsku: W sumie warto.", "Definitiva.", [
  "En definitiva, merece la pena.",
  "En definitiva, vale la pena.",
]);
b.ta("es-b2-u12a-fix-cierto", "transform", "Popraw błąd: Es cierto que ayude.", "Indicativo.", [
  "Es cierto que ayuda.",
]);
b.ta(
  "es-b2-u12a-fix-aunque",
  "transform",
  "Popraw błąd: Aunque estudio mucho, pero no apruebo.",
  "Pero.",
  ["Aunque estudio mucho, no apruebo."],
);
// SONAR
b.mc("es-b2-u12a-sound-title", "sound", "Jak brzmi pytanie w tytule na końcu?", "Pytanie.", [
  "Głos idzie w górę.",
  "Głos spada.",
  "Jednostajnie.",
]);
b.mc(
  "es-b2-u12a-sound-pause",
  "sound",
  "Gdzie zrobić pauzę w „Es cómodo, pero no basta”?",
  "Kontrast.",
  ["Przed „pero”.", "Po „no”.", "W środku słowa „cómodo”."],
);
b.tf("es-b2-u12a-sound-thesis", "sound", "Przy tezie warto zwolnić.", "Tempo.", true);
// CULTURA
b.mc(
  "es-b2-u12a-culture-main",
  "culture",
  "Tekst: czym według Oli jest nauka języka?",
  "Convertirse.",
  ["Sposobem, by stać się częścią miejsca.", "Stratą czasu.", "Tylko narzędziem w podróży."],
);
b.mc(
  "es-b2-u12a-culture-gadget",
  "culture",
  "Tekst: co się dzieje, im bardziej zależymy od aparatu?",
  "Atrevemos.",
  ["Mniej się ośmielamy mówić.", "Lepiej żartujemy.", "Uczymy się szybciej."],
);
b.tf(
  "es-b2-u12a-culture-ending",
  "culture",
  "Dobre zakończenie wraca do pytania z tytułu.",
  "Kompozycja.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u12a-write-article",
  "express",
  "Zadanie końcowe: napisz artykuł opinii o tym, czy warto uczyć się języków w erze tłumaczy automatycznych.",
  "Sprawdź: pytanie w tytule, a mi juicio, es cierto que…, pero, aunque, cuanto más, en definitiva.",
  "¿Sirve de algo estudiar idiomas? A mi juicio, sí. Es cierto que los traductores ayudan mucho, pero no conversan contigo. Aunque sean rápidos, no entienden las bromas ni los gestos. Además, cuanto más practico, más me atrevo a hablar. Llevo un año estudiando español y ya pido cita sin ayuda. Si solo usara el móvil, me sentiría siempre turista. En definitiva, merece la pena aprender.",
  [
    "a mi juicio",
    "es cierto que… pero",
    "aunque",
    "cuanto más",
    "si + imperfecto de subjuntivo",
    "en definitiva",
  ],
  60,
  160,
  10,
);
b.write(
  "es-b2-u12a-write-reply",
  "express",
  "Przeczytałeś artykuł Oli i nie do końca się zgadzasz. Napisz komentarz z jednym argumentem przeciw i jednym za.",
  "Sprawdź: zgoda częściowa, sin embargo, przykład.",
  "Me ha gustado el artículo, aunque no estoy del todo de acuerdo. Es cierto que hablar da confianza; sin embargo, no todo el mundo tiene tiempo. A mi padre, por ejemplo, el traductor le ha abierto la puerta a hacer cosas que antes no se atrevía.",
  ["zgoda częściowa", "es cierto que", "sin embargo", "przykład"],
  30,
  100,
  9,
);
planImages([
  {
    asset: "b2-u12-article.webp",
    prompt:
      "A young blonde woman writing an article on a laptop at a desk by a window in Valencia, a notebook and a coffee beside her, a smartphone lying face down, warm May evening light, photorealistic colour photograph, no readable text, no letters, no logos",
  },
  {
    asset: "b2-u12-article-pl.webp",
    prompt:
      "A dark-haired Spanish woman writing on a laptop at a desk by a window in Warsaw, a cat asleep near the notebook, a smartphone face down, warm May evening light over city rooftops, photorealistic colour photograph, no readable text, no letters, no logos",
  },
]);
console.log("B2 12A", b.save(), "unit 12 total", renumber(12, B2));
