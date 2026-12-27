// Spanish for Polish speakers — C1 unit 8A (¿Lo pillas?: puns and joke formats — nada, agotado, plantar,
// corriente, expreso / ex preso; va un hombre…, el colmo es que + subj., ¿en qué se parecen? en que + ind.,
// hacer gracia, pillar) exercises.
//   node infrastructure/content-authoring/c1-unit-8a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u8-stage.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(8, "es-c1-unit-8-jokes", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u8a-listen-why",
  "perceive",
  "Dialog: po co Carlos opowiada żarty?",
  "Micrófono abierto.",
  ["Ćwiczy przed występem w barze.", "Chce rozweselić chorą Olę.", "Pisze książkę z dowcipami."],
);
b.mc(
  "es-c1-u8a-listen-old",
  "perceive",
  "Dialog: co Amparo zarzuca pierwszemu żartowi?",
  "Me lo contaba mi abuelo.",
  ["Że jest bardzo stary.", "Że jest niegrzeczny.", "Że jest za długi."],
);
b.mc(
  "es-c1-u8a-listen-works",
  "perceive",
  "Dialog: który żart według Oli działa też po polsku?",
  "Wyczerpany.",
  ["O książkach o zmęczeniu.", "O rybie.", "O ogrodniku."],
);
b.mc(
  "es-c1-u8a-listen-lost",
  "perceive",
  "Dialog: którego wyrażenia Ola nie zna?",
  "Ahí me pierdo.",
  ["seguir la corriente", "dejar plantado", "estar agotado"],
);
b.mc(
  "es-c1-u8a-listen-last",
  "perceive",
  "Dialog: dlaczego Carlos zostawia żart o ogrodniku na koniec?",
  "En primera fila.",
  ["Bo boi się reakcji żony.", "Bo jest najdłuższy.", "Bo zawsze go zapomina."],
);
b.tf(
  "es-c1-u8a-listen-explain",
  "perceive",
  "Dialog: Amparo radzi, żeby każdy żart na końcu wyjaśnić.",
  "Paella recalentada.",
  false,
);
// CONECTAR
b.match(
  "es-c1-u8a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["pillar un chiste", "załapać żart"],
    ["dejar plantado", "wystawić kogoś"],
    ["seguir la corriente", "przytakiwać dla spokoju"],
    ["la primera fila", "pierwszy rząd"],
  ],
);
b.mc(
  "es-c1-u8a-gracia",
  "connect",
  "Szef usłyszał żart o sobie. No le hizo gracia. Jak zareagował?",
  "Hacer gracia.",
  ["Nie było mu do śmiechu.", "Nie podziękował.", "Śmiał się do łez."],
);
b.mc("es-c1-u8a-colmo", "connect", "Kiedy ktoś zawoła ¡Esto es el colmo!?", "Emocja: oburzenie.", [
  "Gdy autobus nie przyjechał trzeci raz z rzędu.",
  "Gdy dostał piękny prezent.",
  "Gdy wszedł na szczyt góry.",
]);
b.tf(
  "es-c1-u8a-chiste-broma",
  "connect",
  "Chiste to dowcip, który się opowiada, a broma to żart, który się komuś robi.",
  "Dwa polskie „żarty”.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u8a-nada",
  "structure",
  "Na czym polega żart: ¿Qué hace un pez? Nada?",
  "Dwie formy, jedna pisownia.",
  ["Nada to „nic” i „pływa”.", "Nada to „nic” i „ryba”.", "Nada to „pływa” i „śpi”."],
);
b.mc(
  "es-c1-u8a-solo",
  "structure",
  "—Camarero, ¿el pescado viene solo? —No, se lo traigo yo. O co pytał klient?",
  "Dwa znaczenia solo.",
  [
    "Czy ryba jest podawana bez dodatków.",
    "Czy ryba przychodzi o własnych siłach.",
    "Czy kelner jest dziś sam na zmianie.",
  ],
);
b.mc(
  "es-c1-u8a-colmo-mood",
  "structure",
  "¿Cuál es el colmo de un panadero? Która puenta jest poprawna gramatycznie?",
  "Tryb po colmo.",
  [
    "Que su hijo sea un pan sin sal.",
    "Que su hijo es un pan sin sal.",
    "Que su hijo será un pan sin sal.",
  ],
);
b.mc(
  "es-c1-u8a-parecido",
  "structure",
  "¿En qué se parecen un libro y un árbol? Która odpowiedź jest poprawna?",
  "Fakt, więc bez subjuntivo.",
  ["En que los dos tienen hojas.", "En que los dos tengan hojas.", "Que los dos tienen hojas en."],
);
b.mc(
  "es-c1-u8a-opening",
  "structure",
  "Jak najnaturalniej zacząć dowcip-historyjkę?",
  "Czasownik na początku, presente.",
  [
    "Va un hombre al médico y le dice…",
    "Un hombre habrá ido al médico y le dijo…",
    "Había ido un hombre al médico para decirle…",
  ],
);
b.mc(
  "es-c1-u8a-expreso",
  "structure",
  "¿Cuál es el café más peligroso del mundo? El expreso. Jakie drugie słowa słyszysz?",
  "Kto siedział w więzieniu?",
  ["ex preso", "es preciso", "el espeso"],
);
b.mc("es-c1-u8a-gracia-form", "structure", "Które zdanie jest poprawne?", "Działa jak gustar.", [
  "Me hacen gracia tus chistes.",
  "Hago gracia de tus chistes.",
  "Me hace gracias tus chistes.",
]);
b.match(
  "es-c1-u8a-match-double",
  "structure",
  "Połącz słowo z parą jego znaczeń.",
  "Materiał na żarty.",
  [
    ["banco", "instytucja finansowa / ławka"],
    ["planta", "roślina / piętro"],
    ["gato", "zwierzę / podnośnik"],
    ["vino", "napój / przyszedł"],
  ],
);
b.gap(
  "es-c1-u8a-gap-colmo",
  "structure",
  "Uzupełnij w presente de subjuntivo: dejar (ellos), llamarse, tener.",
  "Trzy puenty z el colmo.",
  "El colmo de un jardinero es que lo ___ plantado. El colmo de un calvo es que ___ Pelayo. El colmo de un matemático es que su familia ___ muchos problemas.",
  [["dejen"], ["se llame"], ["tenga"]],
);
b.gap(
  "es-c1-u8a-gap-expressions",
  "structure",
  "Uzupełnij słowami: gracia, corriente, plantada.",
  "Stałe wyrażenia.",
  "Le doy la razón y le sigo la ___. Esperé una hora y no vino: me dejó ___. Tu broma no me ha hecho ninguna ___.",
  [["corriente"], ["plantada"], ["gracia"]],
);
b.tf(
  "es-c1-u8a-agotado",
  "structure",
  "Agotado może opisać i zmęczonego człowieka, i wyprzedany towar.",
  "Żart z księgarni.",
  true,
);
b.order(
  "es-c1-u8a-order-opening",
  "structure",
  "Ułóż początek dowcipu: Przychodzi facet do lekarza i mówi mu, że widzi podwójnie.",
  "Czasownik otwiera zdanie.",
  ["Va un hombre", "al médico", "y le dice", "que ve doble."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u8a-to-colmo",
  "transform",
  "Zbuduj puentę z El colmo es que…: Me dejan plantado en mi boda.",
  "Zmień tryb.",
  ["El colmo es que me dejen plantado en mi boda."],
);
b.ta(
  "es-c1-u8a-to-present",
  "transform",
  "Zamień w początek dowcipu (presente, czasownik na początku): Un perro entró en un bar y pidió un café.",
  "Entra… y pide…",
  ["Entra un perro en un bar y pide un café."],
);
b.ta(
  "es-c1-u8a-fix-gracia",
  "transform",
  "Popraw błąd: No le hizo gracias el chiste.",
  "Liczba pojedyncza.",
  ["No le hizo gracia el chiste."],
);
b.ta(
  "es-c1-u8a-translate-got",
  "transform",
  "Powiedz po hiszpańsku (pretérito perfecto, pillar): Nie załapałem żartu.",
  "Pillar + chiste.",
  ["No he pillado el chiste.", "No he pillado la broma."],
);
b.ta(
  "es-c1-u8a-translate-stood-up",
  "transform",
  "Powiedz po hiszpańsku (indefinido): Wystawili mnie. (mówi kobieta)",
  "Dejar + imiesłów.",
  ["Me dejaron plantada."],
);
b.ta(
  "es-c1-u8a-to-alike",
  "transform",
  "Zapytaj po hiszpańsku o podobieństwo: un avión / un pájaro.",
  "Ramka: ¿En qué…?",
  ["¿En qué se parecen un avión y un pájaro?", "¿En qué se parece un avión a un pájaro?"],
);
// SONAR
b.mc("es-c1-u8a-sound-pause", "sound", "Gdzie robisz pauzę, opowiadając żart?", "Napięcie.", [
  "Tuż przed puentą.",
  "Zaraz po puencie, żeby ją wyjaśnić.",
  "Po każdym słowie.",
]);
b.mc(
  "es-c1-u8a-sound-acido",
  "sound",
  "Chemicy żegnają się słowami ¡Ácido un placer! Jakie zdanie naśladują?",
  "Pożegnanie po spotkaniu.",
  ["Ha sido un placer.", "Así da un placer.", "Has ido con placer."],
);
b.tf(
  "es-c1-u8a-sound-seseo",
  "sound",
  "W Ameryce Łacińskiej ácido i ha sido brzmią zwykle jednakowo.",
  "Seseo.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u8a-culture-rosa",
  "culture",
  "Tekst: co zrobiła Rosa po żarcie o ogrodniku?",
  "¿No era ese el chiste?",
  [
    "Udała, że wychodzi, i dopowiedziała puentę.",
    "Obraziła się i wróciła do domu.",
    "Weszła na scenę i opowiedziała inny żart.",
  ],
);
b.mc(
  "es-c1-u8a-culture-applause",
  "culture",
  "Tekst: kto dostał najdłuższe brawa?",
  "No fue para él.",
  ["Rosa", "Carlos", "Pan, który tańczył zumbę"],
);
b.tf(
  "es-c1-u8a-culture-jaimito",
  "culture",
  "Jaimito to odpowiednik polskiego Jasia z dowcipów.",
  "Bohater szkolnych żartów.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u8a-write-joke",
  "express",
  "Napisz dwa krótkie dowcipy: jeden w formie historyjki w presente, drugi z el colmo. Każdy ma się opierać na słowie o dwóch znaczeniach. Potem jednym zdaniem wskaż to słowo.",
  "Sprawdź: czasownik na początku historyjki, que + subjuntivo w el colmo, oba znaczenia są prawdziwe, puenta jest krótka.",
  "Entra un hombre en un hotel y pregunta: «¿Tienen habitaciones en la tercera planta?». «No, señor, pero tenemos un cactus en la segunda». La palabra es planta: piso y vegetal. ¿Cuál es el colmo de un banquero? Que se quede dormido en un banco del parque. La palabra es banco: una empresa y un asiento.",
  ["podwójne znaczenie", "ramka dowcipu", "tryb"],
  35,
  90,
  9,
);
b.write(
  "es-c1-u8a-write-explain",
  "express",
  "Polski znajomy pokazał Hiszpance żart, a ona się nie zaśmiała. Napisz jej wiadomość: przeproś, wyjaśnij grę słów i opowiedz, jak reagujesz na żarty, których nie rozumiesz.",
  "Sprawdź: hacer gracia jak gustar, pillar un chiste, wyjaśnienie dwóch znaczeń, ciepły ton.",
  "Hola, Marta: Perdona, ya he visto que el chiste no te hizo ninguna gracia. Es normal: funciona solo en polaco. La palabra «zamek» significa castillo, pero también cremallera, y ahí está el juego de palabras. A mí me pasa lo mismo aquí: cuando no pillo un chiste, sonrío y luego lo busco en el móvil. La próxima vez te cuento uno de Jaimito. Un abrazo, Ola.",
  ["wyjaśnienie gry słów", "hacer gracia", "ton"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u8-stage.webp",
    prompt:
      "A small crowded bar in Valencia on an open-mic night: on a tiny stage a man in his late forties with a crookedly buttoned shirt holds a microphone and looks nervous, in the front row a smiling woman in her late forties with dark curly hair is standing up with her handbag as if to leave, the audience laughs, a young blonde woman claps, warm stage light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 8A", b.save(), "unit 8 total", renumber(8, C1));
