// Spanish for Polish speakers — C1 unit 8B (¡Menudo pisito!: irony — menudo / vaya + noun, ni que + imperfect or
// pluperfect subjunctive, no… que digamos, no… precisamente, para variar, ¡bonito momento…!) exercises.
//   node infrastructure/content-authoring/c1-unit-8b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u8-flat.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(8, "es-c1-unit-8-irony", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u8b-listen-kitchen",
  "perceive",
  "Dialog: jaka jest kuchnia, którą Carlos nazywa „pałacem”?",
  "Contando la nevera.",
  ["Bardzo mała.", "Ogromna i elegancka.", "Nowa, ale ciemna."],
);
b.mc("es-c1-u8b-listen-view", "perceive", "Dialog: jaki widok ma mieszkanie?", "Vistas tiene…", [
  "Na pranie sąsiadki.",
  "Na morze.",
  "Na park.",
]);
b.tf(
  "es-c1-u8b-listen-lift",
  "perceive",
  "Dialog: winda w budynku działa bez zarzutu.",
  "Desde Navidad.",
  false,
);
b.mc(
  "es-c1-u8b-listen-carlos",
  "perceive",
  "Dialog: z czego Ola żartuje, mówiąc „ty tak lubisz windy”?",
  "Przypomnij sobie awarię prądu.",
  [
    "Z tego, że Carlos kiedyś w windzie utknął.",
    "Z tego, że Carlos naprawia windy.",
    "Z tego, że Carlos nigdy nie chodzi po schodach.",
  ],
);
b.mc(
  "es-c1-u8b-listen-price",
  "perceive",
  "Dialog: co Carlos sądzi o cenie?",
  "¡Ni que tuviera vistas al mar!",
  ["Że jest zdecydowanie za wysoka.", "Że to okazja.", "Że jest normalna jak na widok na morze."],
);
b.mc(
  "es-c1-u8b-listen-truth",
  "perceive",
  "Dialog: co Ola naprawdę myśli o mieszkaniu?",
  "Ostatnie pytanie Oli.",
  [
    "Spodobało jej się i chce negocjować.",
    "Uważa je za norę i szuka dalej.",
    "Chce je pokazać Amparo.",
  ],
);
// CONECTAR
b.match(
  "es-c1-u8b-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["acogedor", "przytulny"],
    ["estropeado", "zepsuty"],
    ["el tendedero", "suszarka na pranie"],
    ["un cuchitril", "nora"],
  ],
);
b.mc(
  "es-c1-u8b-caber",
  "connect",
  "„Nie mieszczę się w tych spodniach.” Co wybierasz?",
  "Caber, 1. osoba.",
  [
    "No quepo en estos pantalones.",
    "No cabo en estos pantalones.",
    "No cabe en estos pantalones yo.",
  ],
);
b.mc(
  "es-c1-u8b-reformar",
  "connect",
  "W ogłoszeniu jest: piso a reformar. Czego się spodziewasz?",
  "Język ogłoszeń.",
  ["Mieszkania do remontu.", "Mieszkania zaraz po remoncie.", "Mieszkania w nowym bloku."],
);
b.tf(
  "es-c1-u8b-exterior",
  "connect",
  "Piso interior to mieszkanie z oknami na podwórze.",
  "Exterior / interior.",
  true,
);
// ESTRUCTURAR
b.mc("es-c1-u8b-menudo", "structure", "Które zdanie jest poprawne?", "Zgoda z rzeczownikiem.", [
  "¡Menuda tormenta!",
  "¡Menudo tormenta!",
  "¡Menudas tormenta!",
]);
b.mc(
  "es-c1-u8b-vaya",
  "structure",
  "„Ładne mi wakacje!” Co wybierasz?",
  "Wykrzyknik się nie odmienia.",
  ["¡Vaya vacaciones!", "¡Vayan vacaciones!", "¡Vayas vacaciones!"],
);
b.mc(
  "es-c1-u8b-ni-que",
  "structure",
  "Kolega wydaje na kolację 200 euro. Jak komentujesz?",
  "Subjuntivo jak po como si.",
  ["¡Ni que fuera rico!", "¡Ni que es rico!", "¡Ni que sea rico!"],
);
b.mc(
  "es-c1-u8b-ni-que-past",
  "structure",
  "Ktoś obraził się o drobiazg z wczoraj. Jak komentujesz?",
  "Przeszłość.",
  [
    "¡Ni que le hubiera robado el coche!",
    "¡Ni que le robé el coche!",
    "¡Ni que le haya robado el coche!",
  ],
);
b.mc(
  "es-c1-u8b-ni-que-meaning",
  "structure",
  "Co wynika z ¡Ni que tuviera quince años!?",
  "Jakby…, a przecież nie.",
  [
    "Ta osoba nie ma piętnastu lat.",
    "Ta osoba ma piętnaście lat.",
    "Nie wiadomo, ile ta osoba ma lat.",
  ],
);
b.mc("es-c1-u8b-digamos", "structure", "Które zdanie jest poprawne?", "Tylko po przeczeniu.", [
  "El hotel no estaba muy limpio que digamos.",
  "El hotel estaba muy sucio que digamos.",
  "El hotel que digamos no limpio estaba muy.",
]);
b.mc(
  "es-c1-u8b-variar",
  "structure",
  "Ha perdido las llaves, para variar. Co to znaczy?",
  "Ironia.",
  ["Ciągle je gubi.", "Zgubił je pierwszy raz.", "Zgubił inne klucze niż zwykle."],
);
b.match(
  "es-c1-u8b-match-meaning",
  "structure",
  "Połącz ironiczne zdanie z tym, co naprawdę znaczy.",
  "Czytaj odwrotnie.",
  [
    ["¡Bonito momento has elegido!", "To najgorsza chwila."],
    ["No es precisamente barato.", "Jest drogi."],
    ["¡Vaya ayuda!", "W niczym nie pomogłeś."],
    ["Llueve, para variar.", "Leje bez przerwy."],
  ],
);
b.gap(
  "es-c1-u8b-gap-ni-que",
  "structure",
  "Uzupełnij formą subjuntivo: ser (ja), tener (on), ver (ty, przeszłość).",
  "Dwa razy imperfecto, raz pluscuamperfecto.",
  "¿Por qué me lo preguntas a mí? ¡Ni que ___ médico! Se queja como un viejo. ¡Ni que ___ ochenta años! ¡Qué cara pones! ¡Ni que ___ un fantasma!",
  [
    ["fuera", "fuese"],
    ["tuviera", "tuviese"],
    ["hubieras visto", "hubieses visto"],
  ],
);
b.gap(
  "es-c1-u8b-gap-menudo",
  "structure",
  "Uzupełnij odpowiednią formą menudo.",
  "Rodzaj i liczba.",
  "¡___ amigos tienes! ¡___ sorpresa nos diste! ¡___ frío hace!",
  [["Menudos"], ["Menuda"], ["Menudo"]],
);
b.tf(
  "es-c1-u8b-menudo-positive",
  "structure",
  "¡Menuda casa! może być szczerym zachwytem; decyduje ton i sytuacja.",
  "Menudo wzmacnia.",
  true,
);
b.order(
  "es-c1-u8b-order-digamos",
  "structure",
  "Ułóż: Delikatnie mówiąc, mieszkanie nie jest zbyt jasne.",
  "Wyrażenie zamyka zdanie.",
  ["El piso", "no es", "muy luminoso", "que digamos."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u8b-to-ni-que-boss",
  "transform",
  "Skomentuj z ni que: Da órdenes a todos, pero no es el jefe.",
  "Zaczynasz od ¡Ni que…!",
  ["¡Ni que fuera el jefe!", "¡Ni que fuese el jefe!"],
);
b.ta(
  "es-c1-u8b-to-digamos",
  "transform",
  "Złagodź ironicznie z muy… que digamos: Es antipático. (użyj przymiotnika simpático)",
  "Przeczenie + muy.",
  ["No es muy simpático que digamos."],
);
b.ta(
  "es-c1-u8b-to-precisamente",
  "transform",
  "Powiedz przez przeczenie z precisamente: El examen fue difícil. (użyj przymiotnika fácil)",
  "No + ser + precisamente.",
  ["El examen no fue precisamente fácil.", "El examen no fue fácil precisamente."],
);
b.ta(
  "es-c1-u8b-fix-mood",
  "transform",
  "Popraw błąd: ¡Ni que tengo tres manos!",
  "Imperfecto de subjuntivo.",
  ["¡Ni que tuviera tres manos!", "¡Ni que tuviese tres manos!"],
);
b.ta(
  "es-c1-u8b-translate-serious",
  "transform",
  "Zapytaj po hiszpańsku kolegę, czy mówi serio. (użyj lo)",
  "Decir en…",
  ["¿Lo dices en serio?", "¿Me lo dices en serio?"],
);
b.ta(
  "es-c1-u8b-translate-luck",
  "transform",
  "Powiedz po hiszpańsku z menudo: Ale szczęście!",
  "Suerte jest rodzaju żeńskiego.",
  ["¡Menuda suerte!"],
);
// SONAR
b.mc(
  "es-c1-u8b-sound-ironic",
  "sound",
  "Jak brzmi ironiczne ¡Muy bonito!?",
  "Ganisz, nie chwalisz.",
  [
    "Wolno, nisko, z opadającym głosem.",
    "Szybko i wysoko, z uśmiechem.",
    "Szeptem, jak tajemnica.",
  ],
);
b.mc(
  "es-c1-u8b-sound-ni",
  "sound",
  "Które słowo jest najmocniejsze w ¡Ni que fuera rica!?",
  "Pierwsze uderzenie.",
  ["ni", "que", "żadne, zdanie jest płaskie"],
);
b.tf(
  "es-c1-u8b-sound-message",
  "sound",
  "W wiadomości tekstowej ironia jest zawsze oczywista, nawet bez tonu głosu.",
  "Dlatego dodaje się emotikon.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u8b-culture-cosy",
  "culture",
  "Tekst: co według Oli znaczy acogedor?",
  "Usmażyć jajko…",
  ["Że mieszkanie jest maleńkie.", "Że sąsiedzi są serdeczni.", "Że jest dobre ogrzewanie."],
);
b.mc(
  "es-c1-u8b-culture-end",
  "culture",
  "Tekst: jak zmienia się ton w ostatnim akapicie?",
  "Y, sin embargo…",
  [
    "Z kpiny na szczere wzruszenie.",
    "Z wesołego na gniewny.",
    "Nie zmienia się, do końca jest kpiący.",
  ],
);
b.tf(
  "es-c1-u8b-culture-friends",
  "culture",
  "Lekkie docinki między hiszpańskimi przyjaciółmi często są oznaką sympatii.",
  "Muy gracioso.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u8b-write-review",
  "express",
  "Napisz ironiczną, ale uprzejmą opinię o hotelu, który nie był taki jak w ogłoszeniu. Użyj menudo albo vaya, no… que digamos, para variar i ni que + subjuntivo. Zakończ jednym szczerym plusem.",
  "Sprawdź: zgoda menudo, tryb po ni que, przeczenie przy que digamos, żartujesz z rzeczy, a nie z ludzi.",
  "«Hotel tranquilo con vistas al mar». ¡Menudas vistas! Si te subes a una silla, ves un trozo azul entre dos edificios. Tranquilo no es muy tranquilo que digamos: debajo hay una discoteca. El ascensor no funcionaba, para variar. Y por una botella de agua nos cobraron seis euros. ¡Ni que fuera champán! Eso sí, la señora del desayuno nos hizo la mejor tortilla del viaje. Solo por ella, volveríamos.",
  ["cztery znaki ironii", "tryb", "uprzejmość"],
  45,
  110,
  9,
);
b.write(
  "es-c1-u8b-write-dictionary",
  "express",
  "Dopisz cztery hasła do ironicznego słownika: słowa z ogłoszeń o pracę (na przykład ambiente joven, flexibilidad, sueldo competitivo) i to, co naprawdę znaczą.",
  "Sprawdź: hasło + dwukropek + krótka definicja w presente, każda z niespodzianką, bez obrażania nikogo.",
  "AMBIENTE JOVEN: nadie lleva más de seis meses en la empresa. FLEXIBILIDAD: tú eres flexible, el horario no. SUELDO COMPETITIVO: compite con el de un estudiante en verano. BUSCAMOS PERSONAS CON PASIÓN: el dinero no es precisamente nuestro punto fuerte. INCORPORACIÓN INMEDIATA: el anterior salió corriendo ayer.",
  ["ironia", "zwięzłość", "poprawność"],
  30,
  80,
  9,
);
planImages([
  {
    asset: "c1-u8-flat.webp",
    prompt:
      "Interior of a tiny old flat for sale in Valencia: a narrow kitchen where a man in his late forties can barely fit next to an old fridge and lights the dark corner with his phone, while a young blonde woman stands at an open balcony door in the sun, looking out dreamily over old patterned flower floor tiles, laundry hanging across the courtyard, comic and tender mood, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 8B", b.save(), "unit 8 total", renumber(8, C1));
