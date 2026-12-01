// Spanish for Polish speakers — A2 unit 11B (¿Te importaría…? favours, permission, condicional) exercises.
//   node infrastructure/content-authoring/a2-unit-11b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u11-favour.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const b = kit(11, "es-a2-unit-11-favours", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u11b-listen-trip",
  "perceive",
  "Dialog: dokąd i na jak długo jedzie Ola?",
  "El sábado me voy a Polonia dos semanas.",
  ["Do Polski na dwa tygodnie.", "Do Madrytu na weekend.", "Do Włoch na miesiąc."],
);
b.mc(
  "es-a2-u11b-listen-carmen",
  "perceive",
  "Dialog: o jakie dwie przysługi Ola prosi Carmen?",
  "¿Le importaría regar mis plantas? ¿Podría también recoger el correo?",
  [
    "Podlewanie kwiatów i odbieranie poczty.",
    "Opiekę nad kotką i rowerem.",
    "Sprzątanie i gotowanie.",
  ],
);
b.tf(
  "es-a2-u11b-listen-water",
  "perceive",
  "Dialog: kwiaty trzeba podlewać codziennie.",
  "Dos veces por semana, más o menos.",
  false,
);
b.mc(
  "es-a2-u11b-listen-gift",
  "perceive",
  "Dialog: co Carmen chętnie przyjmie z Polski?",
  "Si es chocolate, no digo que no.",
  ["Czekoladę.", "Wódkę.", "Książkę."],
);
b.mc(
  "es-a2-u11b-listen-marta",
  "perceive",
  "Dialog: dlaczego Marta nie może wziąć Misi?",
  "Es que mi compañera de piso tiene alergia a los gatos.",
  ["Jej współlokatorka ma alergię na koty.", "Wyjeżdża na urlop.", "Nie lubi kotów."],
);
b.mc(
  "es-a2-u11b-listen-bike",
  "perceive",
  "Dialog: o co Piotr prosi w zamian?",
  "¿Me dejas tu bici mientras estás fuera?",
  ["O pożyczenie roweru.", "O czekoladę z Polski.", "O klucze do mieszkania."],
);
b.tf(
  "es-a2-u11b-listen-thursday",
  "perceive",
  "Dialog: Ola przywiezie Misi do Piotra w piątek.",
  "Mejor el jueves, que el viernes trabajo hasta tarde.",
  false,
);
// CONECTAR
b.match(
  "es-a2-u11b-match-answers",
  "connect",
  "Połącz odpowiedzi z tłumaczeniem.",
  "Sin problema = nie ma sprawy.",
  [
    ["Sin problema.", "Nie ma sprawy."],
    ["Trato hecho.", "Umowa stoi."],
    ["Yo me encargo.", "Ja się tym zajmę."],
    ["Hoy me viene fatal.", "Dziś mi bardzo nie pasuje."],
    ["¡Eres un sol!", "Jesteś kochany!"],
  ],
);
b.match(
  "es-a2-u11b-match-favours",
  "connect",
  "Połącz przysługi z tłumaczeniem.",
  "Regar las plantas = podlewać kwiaty.",
  [
    ["regar las plantas", "podlewać kwiaty"],
    ["recoger el correo", "odbierać pocztę"],
    ["quedarse con el gato", "zaopiekować się kotem"],
    ["dejar una llave", "zostawić klucz"],
  ],
);
b.mc(
  "es-a2-u11b-mc-importar",
  "connect",
  "Co dosłownie znaczy ¿Te importa?",
  "Importar = mieć znaczenie, przeszkadzać.",
  ["Czy ci to przeszkadza?", "Czy to importujesz?", "Czy to ważne dla mnie?"],
);
b.mc(
  "es-a2-u11b-mc-polite",
  "connect",
  "Która prośba do sąsiadki jest najgrzeczniejsza?",
  "Condicional + usted to najwyższy poziom.",
  ["¿Le importaría regar las plantas?", "¿Riegas las plantas?", "Riega las plantas."],
);
b.ta(
  "es-a2-u11b-ta-favour",
  "connect",
  "Napisz po hiszpańsku (tú): Zrobisz mi przysługę? (condicional)",
  "¿Me harías un favor?",
  ["¿Me harías un favor?", "Me harías un favor?"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u11b-gap-regular",
  "structure",
  "Uzupełnij condicional.",
  "Bezokolicznik + -ía, -ías, -ía…",
  "¿Te ___ (importar) cerrar la puerta? Me ___ (gustar) ir contigo. ¿Nos ___ (ayudar, vosotros)?",
  [["importaría"], ["gustaría"], ["ayudaríais"]],
);
b.match(
  "es-a2-u11b-match-irregular",
  "structure",
  "Połącz bezokolicznik z formą yo w condicional.",
  "Ten sam rdzeń co w futuro.",
  [
    ["poder", "podría"],
    ["tener", "tendría"],
    ["hacer", "haría"],
    ["decir", "diría"],
    ["venir", "vendría"],
  ],
);
b.gap(
  "es-a2-u11b-gap-irregular",
  "structure",
  "Uzupełnij condicional (nieregularny).",
  "Poder → podrías; hacer → haría; tener → tendría.",
  "¿___ (poder, tú) quedarte con mi gato? ¿Me ___ (hacer, usted) un favor? Yo no ___ (tener) tiempo.",
  [["Podrías"], ["haría"], ["tendría"]],
);
b.mc(
  "es-a2-u11b-mc-poder",
  "structure",
  "„Czy mógłby pan mi pomóc?” Co wybierasz?",
  "Poder → podr- + ía.",
  ["¿Podría ayudarme?", "¿Puedería ayudarme?", "¿Podía ayudarme mañana?"],
);
b.mc(
  "es-a2-u11b-mc-si",
  "structure",
  "„Mogę otworzyć okno?” (z te importa). Co wybierasz?",
  "Pozwolenie dla siebie: ¿te importa si + teraźniejszy?",
  [
    "¿Te importa si abro la ventana?",
    "¿Te importa abrir la ventana?",
    "¿Te importa si abrir la ventana?",
  ],
);
b.mc(
  "es-a2-u11b-mc-infinitive",
  "structure",
  "„Zamkniesz drzwi?” (z te importa). Co wybierasz?",
  "Prośba, żeby ktoś coś zrobił: ¿te importa + bezokolicznik?",
  [
    "¿Te importa cerrar la puerta?",
    "¿Te importa si cierro la puerta?",
    "¿Te importa cierras la puerta?",
  ],
);
b.mc(
  "es-a2-u11b-mc-answer",
  "structure",
  "Ktoś pyta: ¿Te importa si me siento aquí? Chcesz się zgodzić. Co odpowiadasz?",
  "Zgoda: nie, nie przeszkadza mi.",
  ["No, claro que no.", "Sí, me importa mucho.", "Sí, no."],
);
b.mc(
  "es-a2-u11b-mc-dejar",
  "structure",
  "„Pożyczysz mi parasol?” Co wybierasz?",
  "Pożyczyć komuś = dejar: ¿me dejas…?",
  ["¿Me dejas tu paraguas?", "¿Me pides tu paraguas?", "¿Te dejo tu paraguas?"],
);
b.mc(
  "es-a2-u11b-mc-refuse",
  "structure",
  "Która odmowa brzmi po hiszpańsku najgrzeczniej?",
  "Przeprosiny albo wymówka z es que.",
  ["Me encantaría, pero es que trabajo.", "No.", "No quiero."],
);
b.order(
  "es-a2-u11b-order-le",
  "structure",
  "Ułóż: Czy mogłaby pani odbierać moją pocztę?",
  "¿Le importaría + recoger + mi correo?",
  ["¿Le", "importaría", "recoger", "mi correo?"],
);
// SONAR
b.mc(
  "es-a2-u11b-sound-podria",
  "sound",
  "Słyszysz po-DRÍ-a. Jaka to forma?",
  "Dr przed í → condicional: podría.",
  ["Condicional: mógłbym.", "Imperfecto: mogłem.", "Futuro: będę mógł."],
);
b.tf(
  "es-a2-u11b-sound-queria",
  "sound",
  "W querría (condicional) słychać drżące rr, a w quería (imperfecto) jedno r.",
  "Tak: que-RRÍ-a / que-RÍ-a.",
  true,
);
b.mc(
  "es-a2-u11b-sound-pair",
  "sound",
  "Która forma to condicional?",
  "Condicional ma r przed końcówką -ía.",
  ["hablaría", "hablaba", "hablé"],
);
// CULTURA
b.mc(
  "es-a2-u11b-culture-portero",
  "culture",
  "Kultura: kto w wielu hiszpańskich blokach odbiera paczki i pilnuje wejścia?",
  "W starszych budynkach często pracuje dozorca.",
  ["Portero albo conserje.", "Alcalde.", "Cartero."],
);
b.mc(
  "es-a2-u11b-culture-ya-veremos",
  "culture",
  "Kultura: znajomy odpowiada na twoją prośbę: «Ya veremos». Co to często znaczy?",
  "Hiszpanie niechętnie mówią wprost no.",
  ["Raczej grzeczną odmowę.", "Na pewno tak.", "Że zobaczy cię jutro."],
);
b.tf(
  "es-a2-u11b-culture-hija",
  "culture",
  "Kultura: gdy starsza sąsiadka mówi do ciebie hija, jest niegrzeczna.",
  "Nie: to oznaka sympatii.",
  false,
);
b.mc(
  "es-a2-u11b-reading-cactus",
  "culture",
  "Lectura: jak często trzeba podlewać kaktusa?",
  "El cactus, ¡nunca!",
  ["Wcale.", "Raz w tygodniu.", "W poniedziałek i czwartek."],
);
b.mc(
  "es-a2-u11b-reading-parcel",
  "culture",
  "Lectura: co jest w paczce, którą Carmen może odebrać?",
  "Es un libro para mi madre.",
  ["Książka dla mamy Oli.", "Czekolada.", "Klucze."],
);
// TRANSFORMAR
b.ta(
  "es-a2-u11b-translate-could",
  "transform",
  "Napisz po hiszpańsku (usted): Czy mógłby pan zamknąć okno?",
  "¿Podría cerrar la ventana?",
  ["¿Podría cerrar la ventana?", "¿Le importaría cerrar la ventana?"],
);
b.ta(
  "es-a2-u11b-translate-mind",
  "transform",
  "Napisz po hiszpańsku: Mogę tu usiąść? (z te importa si)",
  "¿Te importa si me siento aquí?",
  ["¿Te importa si me siento aquí?"],
);
b.ta(
  "es-a2-u11b-translate-lend",
  "transform",
  "Napisz po hiszpańsku: Pożyczysz mi samochód?",
  "¿Me dejas tu coche?",
  ["¿Me dejas tu coche?", "¿Me dejas el coche?", "¿Me prestas tu coche?"],
);
b.ta(
  "es-a2-u11b-translate-refuse",
  "transform",
  "Napisz po hiszpańsku: Bardzo bym chciała, ale nie mogę.",
  "Me encantaría, pero no puedo.",
  ["Me encantaría, pero no puedo.", "Me gustaría, pero no puedo."],
);
// EXPRESAR
b.write(
  "es-a2-u11b-write-note",
  "express",
  "Wyjeżdżasz na tydzień. Napisz kartkę do sąsiada (usted): podziękuj, poproś o dwie przysługi (condicional) i daj instrukcje.",
  "Sprawdź: muchas gracias por…; ¿le importaría…?, ¿podría…?; riegue…, deje…; le traeré…",
  "Querido Antonio: muchas gracias por ayudarme. Aquí tiene la llave. ¿Le importaría regar las plantas del balcón el martes y el viernes? ¿Y podría también recoger el correo? Déjelo en la mesa de la cocina, por favor. Si hay algún problema, llámeme. Vuelvo el domingo. ¡Le traeré algo de Polonia! Un saludo, Kasia.",
  ["podziękowanie", "dwie prośby z condicional", "instrukcje"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u11b-write-dialogue",
  "express",
  "Napisz dwa krótkie dialogi z kolegą (tú): w pierwszym on się zgadza, w drugim grzecznie odmawia z wymówką.",
  "¿Podrías…? — Claro, sin problema. / ¿Te importaría…? — Me encantaría, pero es que…",
  "— ¿Podrías ayudarme con la mudanza el sábado? — Claro, sin problema. ¿A qué hora? — A las diez. ¡Eres un sol! / — ¿Te importaría prestarme doscientos euros? — Uf, me encantaría, pero es que este mes no tengo nada de dinero.",
  ["zgoda", "grzeczna odmowa z es que", "condicional"],
  25,
  90,
  6,
);
console.log("11B", b.save(), "unit 11 total", renumber(11, A2));

planImages([
  {
    asset: "a2-u11-favour.png",
    prompt:
      "A young woman handing a set of keys to a friendly elderly woman neighbour on the landing of an apartment building, the neighbour holding a potted plant, both smiling, an open apartment door behind them, warm daylight, photorealistic colour photograph, no text, no letters, no numbers, no door numbers, no signs, no logos",
  },
]);
