// Spanish for Polish speakers — C2 unit 2B (Años después moriría rico: narrative imperfect, biographical conditional and
// future, -ra with pluperfect value) exercises.
//   node infrastructure/content-authoring/c2-unit-2b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u2-bakery.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(2, "es-c2-unit-2-biography", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u2b-listen-first",
  "perceive",
  "Dialog: co Nuria prostuje już w pierwszym zdaniu?",
  "Pomnik zaczyna się chwiać.",
  [
    "Piekarnia nie była pierwsza w dzielnicy.",
    "Piekarnia nie nazywała się Ferrer.",
    "Otwarto ją w sierpniu.",
  ],
);
b.mc(
  "es-c2-u2b-listen-ola",
  "perceive",
  "Dialog: co dziwi Olę w słowie abría?",
  "Raz czy wiele razy.",
  ["Że opisuje jednorazowe zdarzenie", "Że jest napisane z błędem", "Że to słowo potoczne"],
);
b.mc(
  "es-c2-u2b-listen-pilar",
  "perceive",
  "Dialog: jak naprawdę poznali się dziadkowie Nurii?",
  "Reklamacja.",
  [
    "Ona przyszła poskarżyć się na chleb.",
    "On sprzedał jej tort weselny.",
    "Poznał ich ze sobą poeta.",
  ],
);
b.mc(
  "es-c2-u2b-listen-poet",
  "perceive",
  "Dialog: dlaczego Carlos lubi formę dijera?",
  "Con «dijera» nadie pregunta.",
  [
    "Brzmi tak poważnie, że nikt nie sprawdza źródła.",
    "Jest krótsza od innych.",
    "Tak mówiła jego babcia.",
  ],
);
b.mc(
  "es-c2-u2b-listen-users",
  "perceive",
  "Dialog: kto według profesor Vidal używa dziś tej formy?",
  "Żart na trzy głosy.",
  ["Prasa, politycy i Carlos", "Tylko poeci", "Młodzież w internecie"],
);
b.tf(
  "es-c2-u2b-listen-end",
  "perceive",
  "Dialog: Nuria potwierdza, że dziadek umarł bogaty.",
  "Debiéndole la harina a medio barrio.",
  false,
);
// CONECTAR
b.match("es-c2-u2b-match-vocab", "connect", "Połącz słowa z tłumaczeniem.", "Stulecie piekarni.", [
  ["el centenario", "stulecie"],
  ["el fundador", "założyciel"],
  ["la harina", "mąka"],
  ["los suyos", "najbliżsi"],
]);
b.mc("es-c2-u2b-raw", "connect", "Sin inglés, lo tienes crudo. Co słyszysz?", "Nie o jedzeniu.", [
  "Bez angielskiego masz marne szanse.",
  "Bez angielskiego zjesz na surowo.",
  "Bez angielskiego masz spokój.",
]);
b.mc(
  "es-c2-u2b-doors",
  "connect",
  "Mañana abre sus puertas ___. Co pasuje najlepiej?",
  "Początek działalności.",
  ["el nuevo museo", "mi armario", "la nevera"],
);
b.mc(
  "es-c2-u2b-credit",
  "connect",
  "Hoy no se fía, mañana sí. Na czym polega żart?",
  "Tabliczka wisi codziennie.",
  ["Jutro znów będzie „dziś”.", "Jutro sklep jest zamknięty.", "Jutro wszystko jest droższe."],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u2b-single",
  "structure",
  "Które zdanie zawiera imperfecto narrativo?",
  "Jedno zdarzenie, dokładny moment.",
  [
    "A las tres en punto llegaba el tren con la noticia.",
    "Los domingos llegaba siempre tarde.",
    "Mientras llegaba, iba pensando en ella.",
  ],
);
b.mc(
  "es-c2-u2b-camera",
  "structure",
  "En el minuto 90 marcaba Ruiz. Ile goli strzelił w tej minucie?",
  "Zwolnione tempo, nie powtarzanie.",
  ["Jednego", "Kilka", "Żadnego, tylko próbował"],
);
b.mc(
  "es-c2-u2b-future-past",
  "structure",
  "Llegó a París sin un franco. Diez años después ___ el dueño del hotel.",
  "Przyszłość widziana z przeszłości.",
  ["sería", "sea", "ha sido"],
);
b.mc(
  "es-c2-u2b-historic",
  "structure",
  "Nace en Cuenca en 1902 y a los veinte años ___ a América. Która forma zachowa punkt widzenia?",
  "Opowieść w czasie teraźniejszym.",
  ["emigrará", "emigraría", "emigrara"],
);
b.mc(
  "es-c2-u2b-ra-meaning",
  "structure",
  "Vendieron la que fuera su primera casa. Czym zastąpisz fuera?",
  "Fakt z dawnych czasów.",
  ["había sido", "sería", "sea"],
);
b.mc("es-c2-u2b-ra-main", "structure", "Które zdanie jest poprawne?", "Tylko w podrzędnym.", [
  "El puente que construyera su padre sigue en pie.",
  "Su padre construyera el puente en 1910.",
  "Construyera su padre el puente y murió.",
]);
b.mc(
  "es-c2-u2b-ra-subj",
  "structure",
  "W którym zdaniu -ra jest zwykłym subjuntivo?",
  "Osoba nieznana.",
  [
    "Necesitaban a alguien que supiera latín.",
    "Regresó a la aldea que lo viera nacer.",
    "Habló el que fuera ministro de Hacienda.",
  ],
);
b.mc(
  "es-c2-u2b-register",
  "structure",
  "Gdzie como dijera Cervantes zabrzmi komicznie?",
  "Rejestr.",
  ["W wiadomości o liście zakupów", "W przemówieniu na jubileuszu", "W eseju literackim"],
);
b.match(
  "es-c2-u2b-match-effects",
  "structure",
  "Połącz formę z efektem.",
  "Pięć ujęć jednego życia.",
  [
    ["se casó", "neutralny fakt"],
    ["se casaba", "zatrzymany kadr"],
    ["se casa", "dzieje się na naszych oczach"],
    ["se casaría", "zapowiedź widziana z przeszłości"],
  ],
);
b.gap(
  "es-c2-u2b-gap-bio",
  "structure",
  "Uzupełnij: ser w condicional, abrir w imperfecto, morir w condicional.",
  "Kronika w trzech ruchach.",
  "El 5 de mayo de 1920 ___ su taller. Allí conoció al que ___ su socio. Cuarenta años después ___ en la misma calle.",
  [["abría"], ["sería"], ["moriría"]],
);
b.gap(
  "es-c2-u2b-gap-ra",
  "structure",
  "Wstaw formy na -ra w znaczeniu había + participio: ser, ver, decir.",
  "Trzy razy zdanie podrzędne.",
  "Volvió a la ciudad que lo ___ crecer, entró en la que ___ su escuela y recordó lo que tantas veces le ___ su maestro.",
  [["viera"], ["fuera"], ["dijera"]],
);
b.tf(
  "es-c2-u2b-everyday",
  "structure",
  "W zwykłej rozmowie o wczorajszym zakupie naturalnie powiesz: Ayer me compraba un coche.",
  "Rozmówca czekałby na ciąg dalszy.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u2b-to-imperfect",
  "transform",
  "Zatrzymaj kadr, użyj imperfecto narrativo: A medianoche murió el rey.",
  "Zmieniasz tylko czasownik.",
  ["A medianoche moría el rey."],
);
b.ta(
  "es-c2-u2b-to-conditional",
  "transform",
  "Przetłumacz: Tam poznała tego, który miał zostać jej mężem. (użyj al que i marido)",
  "Bez tener que.",
  ["Allí conoció al que sería su marido."],
);
b.ta(
  "es-c2-u2b-to-ra",
  "transform",
  "Podnieś styl, użyj formy -ra: Visitó la casa que había sido de Lorca.",
  "Jedno słowo zamiast dwóch.",
  ["Visitó la casa que fuera de Lorca."],
);
b.ta(
  "es-c2-u2b-to-plain",
  "transform",
  "Obniż styl, użyj había + participio: el teatro que fundara su abuela",
  "Dwa słowa zamiast jednego.",
  ["el teatro que había fundado su abuela"],
);
b.ta(
  "es-c2-u2b-to-present",
  "transform",
  "Przepisz w presente histórico: En 1936 dejó Madrid y se instaló en Valencia.",
  "Dwa czasowniki.",
  ["En 1936 deja Madrid y se instala en Valencia."],
);
b.ta(
  "es-c2-u2b-fix-main",
  "transform",
  "Popraw, zostań przy neutralnym fakcie: Mi abuelo fundara la tienda en 1926.",
  "Zdanie główne.",
  ["Mi abuelo fundó la tienda en 1926."],
);
// SONAR
b.mc("es-c2-u2b-sound-homophone", "sound", "Które dwie formy brzmią identycznie?", "Nieme h.", [
  "abría i habría",
  "abría i abriría",
  "abrí i habría",
]);
b.mc(
  "es-c2-u2b-sound-stress",
  "sound",
  "Na którą sylabę pada akcent w moriría?",
  "Akcent zapisany.",
  ["Na drugie ri, to z akcentem", "Na mo", "Na końcowe a"],
);
b.tf(
  "es-c2-u2b-sound-melody",
  "sound",
  "W stylu kroniki okolicznik na początku (treinta años después) zwykle czeka z melodią w górze.",
  "Potem pauza i spadek.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u2b-culture-notebook",
  "culture",
  "Broszura: co odkryto o zeszycie z długami?",
  "Todos los nombres tachados.",
  ["Dziadek go schował i darował długi.", "Naprawdę zginął w 1950 roku.", "Babcia go sprzedała."],
);
b.mc("es-c2-u2b-culture-fiar", "culture", "Co znaczy fiar w sklepie?", "Zeszyt pod ladą.", [
  "Sprzedawać na kredyt, na zeszyt",
  "Dawać zniżkę",
  "Pakować na prezent",
]);
b.tf(
  "es-c2-u2b-culture-sport",
  "culture",
  "W hiszpańskiej prasie sportowej imperfecto o pojedynczym golu uchodzi za błąd.",
  "Ulubiony chwyt dziennikarzy.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u2b-write-bio",
  "express",
  "Napisz krótką biografię kogoś z twojej rodziny lub ulicy w stylu kroniki. Użyj imperfecto narrativo, condicional o późniejszych losach i jednej formy -ra w znaczeniu había, a w zakończeniu zejdź z pomnika.",
  "Sprawdź: dokładne okoliczniki czasu, jedno -ra w podrzędnym, zakończenie w prostym czasie.",
  "El 12 de octubre de 1958 llegaba a la estación de Gdańsk una mujer con una máquina de coser y ningún billete de vuelta. Era mi abuela Irena. En aquel mismo andén conocería al revisor que la multó y que, dos años después, sería su marido. Cosió vestidos de novia para media ciudad y nunca quiso cobrar el suyo. En 1990 cerraba la que fuera la tienda más pequeña del puerto. La multa la guardó siempre. Está enmarcada en el baño.",
  ["czasy i efekt", "forma -ra", "zakończenie"],
  55,
  160,
  10,
);
b.write(
  "es-c2-u2b-write-two-versions",
  "express",
  "Opisz to samo błahe zdarzenie (zgubione klucze, spóźniony autobus) dwa razy: najpierw patetycznie jak kronikarz, potem zwyczajnie, jak znajomemu.",
  "Sprawdź: w pierwszej wersji imperfecto narrativo i condicional, w drugiej indefinido; kontrast bawi.",
  "A las siete y doce de la tarde se cerraba, implacable, la puerta del tercero B. Dentro quedaban las llaves; fuera, un hombre en zapatillas que jamás volvería a ser el mismo. Como dijera su madre tantas veces, aquello se veía venir. Tres horas después llegaría el cerrajero. // Tía, que ayer bajé la basura y me dejé las llaves dentro. En zapatillas, imagínate. El cerrajero tardó tres horas y me cobró un dineral. Y encima me había dejado la sopa al fuego.",
  ["kontrast rejestrów", "czasy", "poprawność"],
  55,
  160,
  10,
);
planImages([
  {
    asset: "c2-u2-bakery.webp",
    prompt:
      "Traditional neighbourhood bakery in Valencia during its centenary: a baker in her late fifties in a floured apron stands arms crossed with an amused sceptical look behind the old wooden counter, a man in his late forties solemnly reads from a sheet of paper with one hand raised like an orator, a young blonde woman smiles, a tiny elderly lady with a blue notebook writes, a glass case with an old worn ledger on the counter, sepia framed photo of a 1920s baker on the wall, warm light, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 2B", b.save(), "unit 2 total", renumber(2, C2));
