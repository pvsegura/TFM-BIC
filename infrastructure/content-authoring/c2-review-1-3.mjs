// Cumulative review of C2 units 1–3 (Spanish for Polish speakers), printed at the end of unit 3 in the
// workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/c2-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const r = kit(3, "es-c2-unit-3-mexico-caribbean", 1000, C2);
const R = "Powtórka 1–3. ";
// Unit 1A: narrators and free indirect style
r.mc(
  "es-c2-r13-voice",
  "review",
  `${R}Rosa miró la factura. ¿Quién había llamado tanto? Do kogo należy pytanie?`,
  "Mowa pozornie zależna.",
  ["Do Rosy", "Do czytelnika", "Do autora"],
);
r.ta(
  "es-c2-r13-free",
  "review",
  `${R}Zamień na indirecto libre (samą myśl, o niej): Pensó: «Mañana hablaré con él».`,
  "Condicional, a mañana zostaje.",
  ["Mañana hablaría con él."],
);
r.tf(
  "es-c2-r13-reliable",
  "review",
  `${R}Narrador, który mówi Yo nunca miento i opisuje swoje kłamstwa, jest poco fiable.`,
  "Fakty przeczą słowom.",
  true,
);
// Unit 1B: figures
r.match("es-c2-r13-figures", "review", `${R}Połącz zdanie z figurą.`, "Cztery obrazy.", [
  ["La nevera gruñía toda la noche.", "personificación"],
  ["Te esperé mil años.", "hipérbole"],
  ["Tu tío es una enciclopedia.", "metáfora"],
  ["Corre como un galgo.", "símil"],
]);
r.gap(
  "es-c2-r13-set",
  "review",
  `${R}Uzupełnij hiszpańskie obrazy.`,
  "Nie tłumacz dosłownie.",
  "Llueve a ___ y tengo un hambre de ___. Está más claro que el ___: pedimos una pizza.",
  [["cántaros"], ["lobo"], ["agua"]],
);
r.mc(
  "es-c2-r13-encanto",
  "review",
  `${R}To był koszmarny weekend: Fue ___.`,
  "Ocena stoi przed rzeczą.",
  [
    "un desastre de fin de semana",
    "un fin de semana de un desastre",
    "una desastre de fin de semana",
  ],
);
// Unit 2A: reviewing
r.mc(
  "es-c2-r13-softest",
  "review",
  `${R}Która opinia jest najsurowsza?`,
  "Przelicz grzeczność na treść.",
  ["No acaba de despegar en ningún momento.", "No está nada mal.", "Es de lo más entretenida."],
);
r.ta(
  "es-c2-r13-puro",
  "review",
  `${R}Skróć, zacznij od De puro: Es tan rara que engancha.`,
  "Nieodmienne puro.",
  ["De puro rara, engancha.", "De puro rara engancha."],
);
r.gap(
  "es-c2-r13-mood",
  "review",
  `${R}Wstaw haber w odpowiedniej formie.`,
  "Zaprzeczasz istnieniu.",
  "No hay actor que me ___ emocionado tanto.",
  [["haya"]],
);
// Unit 2B: narrative tenses
r.mc(
  "es-c2-r13-narrative-imperfect",
  "review",
  `${R}Al día siguiente el presidente dimitía. Ile razy podał się do dymisji?`,
  "Zatrzymany kadr.",
  ["Raz", "Wielokrotnie", "Ani razu"],
);
r.ta(
  "es-c2-r13-ra",
  "review",
  `${R}Podnieś styl formą -ra: el hotel que había sido convento`,
  "Jedno słowo.",
  ["el hotel que fuera convento"],
);
r.mc(
  "es-c2-r13-future-past",
  "review",
  `${R}En 1950 abrió un bar que veinte años después ___ famoso.`,
  "Przyszłość widziana z przeszłości.",
  ["sería", "será", "fuera"],
);
// Unit 3A: River Plate
r.gap(
  "es-c2-r13-vos",
  "review",
  `${R}Wstaw formy vos: ser, poder, venir (rozkaz).`,
  "Akcent na końcu.",
  "Vos ___ la única que me ___ ayudar. ¡___ ya!",
  [["sos"], ["podés"], ["Vení"]],
);
r.ta(
  "es-c2-r13-to-tu",
  "review",
  `${R}Zamień na tú, jak w Hiszpanii: Decime si querés mate.`,
  "Rozkaz i czas teraźniejszy.",
  ["Dime si quieres mate."],
);
r.mc(
  "es-c2-r13-take",
  "review",
  `${R}Który czasownik jest bezpieczny w całym świecie hiszpańskojęzycznym: ___ un taxi?`,
  "Unikaj wpadki.",
  ["tomar", "coger", "colar"],
);
// Unit 3B: Mexico and the Caribbean
r.mc(
  "es-c2-r13-until",
  "review",
  `${R}Meksykanin pisze: El banco abre hasta las nueve. Kiedy pójdziesz?`,
  "Dopiero.",
  ["Po dziewiątej", "Przed dziewiątą", "Obojętne kiedy"],
);
r.match("es-c2-r13-bus", "review", `${R}Połącz autobus z miejscem.`, "Jeden pojazd, trzy nazwy.", [
  ["el camión", "Meksyk"],
  ["la guagua", "Kuba"],
  ["el colectivo", "Argentyna"],
]);
r.tf(
  "es-c2-r13-fijese",
  "review",
  `${R}Fíjese que… na początku zdania zwykle zapowiada w Meksyku jakąś trudność.`,
  "Zła wiadomość na poduszce.",
  true,
);
r.write(
  "es-c2-r13-write",
  "review",
  `${R}Napisz początek opowiadania, w którym w jednym budynku mieszkają osoby z Hiszpanii, Argentyny i Meksyku. Użyj co najmniej sześciu konstrukcji z jednostek 1–3.`,
  "Sprawdź: myśl w indirecto libre, własny obraz, imperfecto narrativo lub condicional, vos i słownictwo argentyńskie, meksykańska uprzejmość, szczypta oceny z niuansem.",
  "A las ocho en punto se paraba el ascensor con tres personas dentro. Doña Pilar miró el techo. ¿Por qué le pasaba todo a ella? Mañana mismo hablaba con el presidente. «Che, no te preocupes, vos respirá», dijo el argentino del segundo. «Fíjese que ya llamé», añadió la mexicana, «y vienen ahorita». El ascensor tosió como un viejo fumador. Para ser martes, no estaba nada mal: el argentino traía mate y la mexicana, un desastre de tarta aplastada que, de puro fea, daba ternura. Doña Pilar aceptó un trozo. Años después diría que aquella fue la mejor cena de su vida.",
  ["sześć konstrukcji", "głosy postaci", "poprawność"],
  70,
  170,
  11,
);
console.log("C2 review 1-3 saved", r.save(), "unit 3 total", renumber(3, C2));
