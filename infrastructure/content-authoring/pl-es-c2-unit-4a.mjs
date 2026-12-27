// Polish for Spanish speakers — C2 unit 4A (Tej, a co to za bacówka?: Poznań lexis, Podhale mazurzenie and -ek past,
// to, że… nie znaczy, że…, capital letters of inhabitants since 2026) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-4a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u4-bacowka-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(4, "pl-es-c2-unit-4-poznan-podhale", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u4a-listen-order",
  "perceive",
  "Diálogo: ¿qué pide Szymon que nadie entiende?",
  "Drożdżówka.",
  ["Un bollo glaseado", "Un queso de caracol", "Un café con miel"],
);
b.mc(
  "pl-es-c2-u4a-listen-price",
  "perceive",
  "Diálogo: ¿qué tópico le aplica Ewa a Szymon?",
  "Od razu pyta o cenę.",
  [
    "Que los de Poznań miran mucho el dinero",
    "Que los de Poznań comen demasiado",
    "Que los de Poznań no saben andar por la montaña",
  ],
);
b.mc(
  "pl-es-c2-u4a-listen-defence",
  "perceive",
  "Diálogo: ¿cómo se defiende Szymon?",
  "Umiem liczyć.",
  ["Diciendo que preguntar no es ser tacaño", "Pagando la cuenta de todos", "Cambiando de tema"],
);
b.mc(
  "pl-es-c2-u4a-listen-baca",
  "perceive",
  "Diálogo: ¿qué descubre Lucía del baca?",
  "Zimą w Krakowie.",
  ["Que es ingeniero jubilado", "Que nació en España", "Que nunca ha salido de la montaña"],
);
b.mc(
  "pl-es-c2-u4a-listen-joke",
  "perceive",
  "Diálogo: ¿de qué se burla el baca al final?",
  "W obu językach.",
  ["Del miedo de Szymon a los precios", "Del acento de Lucía", "De los zapatos de Ewa"],
);
b.tf(
  "pl-es-c2-u4a-listen-only",
  "perceive",
  "Diálogo: el baca solo sabe hablar en montañés.",
  "Zwyczajnie po polsku.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u4a-match-poznan",
  "connect",
  "Une la palabra de Poznań con la general.",
  "La maleta de Szymon.",
  [
    ["pyry", "ziemniaki"],
    ["bimba", "tramwaj"],
    ["laczki", "kapcie"],
    ["wuchta", "mnóstwo"],
  ],
);
b.mc(
  "pl-es-c2-u4a-wiara",
  "connect",
  "En Poznań: Cała wiara już przyszła. ¿Quién ha llegado?",
  "No es religión.",
  ["Todo el grupo de amigos", "Una procesión", "La novia"],
);
b.mc(
  "pl-es-c2-u4a-dziedzina",
  "connect",
  "W jakiej dziedzinie pan pracuje? ¿Qué te preguntan en polaco general?",
  "La trampa montañesa.",
  ["En qué campo trabajas", "En qué aldea trabajas", "En qué herencia trabajas"],
);
b.mc("pl-es-c2-u4a-juhas", "connect", "¿Quién ayuda al baca con las ovejas?", "Podhale.", [
  "El juhas",
  "La watra",
  "El szczun",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u4a-decode-cas",
  "structure",
  "Oyes en el Podhale: Mos cas? ¿Qué te preguntan?",
  "c → cz, s → sz.",
  ["Masz czas?", "Masz las?", "Masz pas?"],
);
b.mc("pl-es-c2-u4a-decode-ek", "structure", "Miołek psa. ¿Quién tenía perro?", "Terminación -ek.", [
  "Yo",
  "Él",
  "Nosotros",
]);
b.mc(
  "pl-es-c2-u4a-rz",
  "structure",
  "¿Qué forma delata al imitador del habla montañesa?",
  "La rz no se vuelve s.",
  ["psysed", "cego", "jesce"],
);
b.mc(
  "pl-es-c2-u4a-notmean",
  "structure",
  "To, że mieszka w górach, nie znaczy, że ___ jeździć na nartach.",
  "Indicativo.",
  ["umie", "umiał by", "umieć"],
);
b.mc(
  "pl-es-c2-u4a-cause",
  "structure",
  "Milczę nie dlatego, że się gniewam, ___, że słucham.",
  "Corrige la causa.",
  ["tylko dlatego", "tylko jeżeli", "ale po to"],
);
b.mc(
  "pl-es-c2-u4a-every",
  "structure",
  "«No todo el mundo en Zakopane esquía»: ___ w Zakopanem jeździ na nartach.",
  "La negación va delante.",
  ["Nie każdy", "Każdy nie", "Nikt nie"],
);
b.mc(
  "pl-es-c2-u4a-capital-city",
  "structure",
  "¿Qué forma sigue la norma vigente desde 2026?",
  "Habitante de una ciudad.",
  ["Mój szef jest Krakowianinem.", "Mój szef jest krakowianinem.", "Mój Szef jest krakowianinem."],
);
b.mc(
  "pl-es-c2-u4a-capital-goral",
  "structure",
  "¿Qué frase está bien escrita?",
  "Nombre común frente a región.",
  [
    "Ten góral ożenił się ze Ślązaczką.",
    "Ten Góral ożenił się ze ślązaczką.",
    "Ten góral ożenił się ze ślązaczką.",
  ],
);
b.match(
  "pl-es-c2-u4a-match-decode",
  "structure",
  "Descifra el habla del Podhale.",
  "Devuelve sz, cz, ż.",
  [
    ["jesce", "jeszcze"],
    ["cysto", "czysto"],
    ["zaba", "żaba"],
    ["sukać", "szukać"],
  ],
);
b.gap(
  "pl-es-c2-u4a-gap-stereotype",
  "structure",
  "Completa la réplica de Szymon.",
  "Dos conectores.",
  "To, ___ jestem z Poznania, nie ___, że kocham tabelki. Robię je nie dlatego, że muszę, ___ dlatego, że lubię.",
  [["że"], ["znaczy"], ["tylko", "lecz", "ale"]],
);
b.gap(
  "pl-es-c2-u4a-gap-inhabitants",
  "structure",
  "Escribe el gentilicio con la mayúscula o minúscula correcta: mujer de Varsovia, hombre de Silesia, mujer de las montañas.",
  "Ciudad, región, nombre común.",
  "Moja żona jest ___, teść jest ___, a teściowa to prawdziwa ___.",
  [["Warszawianką", "Warszawiaczką"], ["Ślązakiem"], ["góralka"]],
);
b.tf(
  "pl-es-c2-u4a-old-books",
  "structure",
  "En un libro de 2010, warszawianin con minúscula era un error.",
  "La norma cambió en 2026.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u4a-to-general-1",
  "transform",
  "Pásalo al polaco general: Cego chcecie?",
  "Una consonante.",
  ["Czego chcecie?"],
);
b.ta(
  "pl-es-c2-u4a-to-general-2",
  "transform",
  "Pásalo al polaco general: Jo tu byłek.",
  "Pronombre y terminación.",
  ["Ja tu byłem.", "Byłem tu."],
);
b.ta(
  "pl-es-c2-u4a-to-general-3",
  "transform",
  "Pásalo al polaco general: Kup pyry i wracaj bimbą.",
  "Dos palabras de Poznań.",
  ["Kup ziemniaki i wracaj tramwajem."],
);
b.ta(
  "pl-es-c2-u4a-to-notmean",
  "transform",
  "Niega la deducción con To, że…, nie znaczy, że…: On mało mówi, więc jest niemiły.",
  "Indicativo en las dos partes.",
  [
    "To, że on mało mówi, nie znaczy, że jest niemiły.",
    "To, że mało mówi, nie znaczy, że jest niemiły.",
  ],
);
b.ta(
  "pl-es-c2-u4a-to-every",
  "transform",
  "Suaviza la generalización con Nie każdy: Każdy góral to baca.",
  "Una palabra delante.",
  ["Nie każdy góral to baca."],
);
b.ta(
  "pl-es-c2-u4a-to-polish",
  "transform",
  "Traduce: Que sea de Cracovia no significa que odie Varsovia. (él; nienawidzić)",
  "Nienawidzić + genitivo.",
  [
    "To, że jest z Krakowa, nie znaczy, że nienawidzi Warszawy.",
    "To, że on jest z Krakowa, nie znaczy, że nienawidzi Warszawy.",
  ],
);
// SONAR
b.mc(
  "pl-es-c2-u4a-sound-stress",
  "sound",
  "¿Dónde cae el golpe en dziywcynka, en el Podhale?",
  "Suena a martillo.",
  ["En la primera sílaba", "En la penúltima", "En la última"],
);
b.mc("pl-es-c2-u4a-sound-tag", "sound", "Zimno dziś, nie? ¿Qué hace nie??", "Sube al final.", [
  "Busca que le den la razón",
  "Niega que haga frío",
  "Rechaza una invitación",
]);
b.tf(
  "pl-es-c2-u4a-sound-voicing",
  "sound",
  "Poznań y Cracovia comparten la pronunciación sonora de la t en brat ojca.",
  "Lo viste en la unidad 3A.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u4a-culture-bill",
  "culture",
  "Rozliczenie: ¿por qué paga Ewa cincuenta groszy más?",
  "Za „Poznaniaka”.",
  ["Por la broma sobre Szymon", "Porque comió más queso", "Por un error de cálculo"],
);
b.mc(
  "pl-es-c2-u4a-culture-silence",
  "culture",
  "Rozliczenie: ¿por qué guarda el baca un minuto de silencio?",
  "Psysedłem.",
  ["Porque Szymon ha destrozado su habla", "Porque ha muerto una oveja", "Porque empieza la misa"],
);
b.tf(
  "pl-es-c2-u4a-culture-cheese",
  "culture",
  "Cualquier queso con forma de huso puede venderse legalmente como oscypek.",
  "Denominación protegida.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u4a-write-letter",
  "express",
  "Una web de viajes escribe: «Los de Poznań son tacaños y los montañeses solo quieren tu dinero». Responde en polaco con humor y argumentos. Usa to, że…, nie znaczy, że… y nie dlatego, że…, tylko dlatego, że…",
  "Comprueba: indicativo tras że, comas, gentilicios bien escritos, tono firme y amable.",
  "Szanowna Redakcjo! Z zainteresowaniem przeczytałam poradnik o polskich regionach. To, że Poznaniak pyta o cenę, nie znaczy, że jest skąpy. Zwykle pyta, bo chce wiedzieć, i potem płaci. Z kolei góral sprzedaje ser nie dlatego, że poluje na turystów, tylko dlatego, że wstał o czwartej rano, żeby go zrobić. Nie każdy góral ma zresztą owce, a nie każdy mieszkaniec Poznania ma kalkulator. Proponuję zmienić tytuł na „Kogo spotkałem w weekend”. Będzie krócej i bliżej prawdy. Z pozdrowieniami, Lucía, Hiszpanka, która nie tańczy flamenco.",
  ["argumentación", "estructuras", "tono"],
  60,
  160,
  10,
);
b.write(
  "pl-es-c2-u4a-write-scene",
  "express",
  "Escribe en polaco una escena breve en la que alguien cree en un tópico regional y se lleva una sorpresa. Incluye al menos una palabra de Poznań o del Podhale que se entienda por el contexto.",
  "Comprueba: la sorpresa llega al final, la palabra regional se entiende, sin caricatura.",
  "W pociągu do Poznania usiadł obok mnie starszy pan z idealnie złożoną gazetą. No tak, pomyślałam, porządek musi być. Wyjął kanapkę, termos i linijkę. Linijkę! Czekałam, aż zmierzy kanapkę. „Tej, pani się przesunie”, powiedział uprzejmie. Rozłożył na stoliku wielki arkusz i zaczął rysować. Godzinę później miałam przed sobą smoka z siedmioma głowami, a każda ziewała inaczej. „Dla wnuczki”, wyjaśnił. „Umie pan liczyć głowy”, zażartowałam. „Nie”, odparł. „Miało być pięć”.",
  ["sorpresa", "contexto", "estilo"],
  50,
  150,
  10,
);
planImages([
  {
    asset: "c2-u4-bacowka-pl.webp",
    prompt:
      "Inside a dark wooden shepherd's hut in the Tatra foothills in September, smoke and light beams: a weathered man in his late sixties in a white embroidered highlander shirt and black felt hat offers a small spindle-shaped smoked cheese on a board, a tidy young man in a rain jacket checks his wallet with suspicion, a young dark-haired Spanish woman writes in a notebook delighted, a blonde young woman laughs, cheeses on shelves under the roof, comic warm mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 4A", b.save(), "unit 4 total", renumber(4, PL));
