// Spanish for Polish speakers — B2 unit 3A (Si lo hubiera sabido: regrets; pluscuamperfecto de subjuntivo, condicional
// compuesto, mixed conditionals, ojalá + hubiera, debería haber) exercises.
//   node infrastructure/content-authoring/b2-unit-3a.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u3-night-call.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(3, "es-b2-unit-3-regrets", 0, B2);
// PERCIBIR
b.mc(
  "es-b2-u3a-listen-problem",
  "perceive",
  "Dialog: co jest nie tak z mieszkaniem Oli?",
  "Debajo del piso…",
  ["Pod spodem jest bar, który gra do trzeciej.", "Nie ma ogrzewania.", "Jest bardzo drogie."],
);
b.mc(
  "es-b2-u3a-listen-photos",
  "perceive",
  "Dialog: dlaczego Ola nie zauważyła baru?",
  "Las fotos eran…",
  [
    "Zdjęcia pokazywały tylko salon i taras.",
    "Bar otworzył się po jej przeprowadzce.",
    "Oglądała mieszkanie w dzień.",
  ],
);
b.mc(
  "es-b2-u3a-listen-advice",
  "perceive",
  "Dialog: czyjej rady Ola nie posłuchała?",
  "Ojalá le hubiera hecho caso.",
  [
    "Dyrektorki, która mówiła, żeby nie podpisywać bez oglądania.",
    "Marty, która chciała z nią jechać.",
    "Mamy, która nie chciała przeprowadzki.",
  ],
);
b.mc(
  "es-b2-u3a-listen-contract",
  "perceive",
  "Dialog: dlaczego Ola nie może się teraz po prostu wyprowadzić?",
  "Un contrato de un año.",
  ["Bo podpisała umowę na rok.", "Bo nie ma pieniędzy na przeprowadzkę.", "Bo lubi taras."],
);
b.tf(
  "es-b2-u3a-listen-casero",
  "perceive",
  "Dialog: Ola rozmawiała już z właścicielem mieszkania.",
  "Todavía no.",
  false,
);
b.mc(
  "es-b2-u3a-listen-idea",
  "perceive",
  "Dialog: co radzi Marta?",
  "Pregunta en el ayuntamiento.",
  [
    "Zadzwonić do właściciela i zapytać w urzędzie o godziny zamknięcia baru.",
    "Kupić zatyczki do uszu.",
    "Od razu wrócić do Madrytu.",
  ],
);
// CONECTAR
b.match(
  "es-b2-u3a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["hacer caso a alguien", "posłuchać kogoś"],
    ["torturarse", "zadręczać się"],
    ["el casero", "właściciel mieszkania"],
    ["el ayuntamiento", "urząd miasta"],
  ],
);
b.mc(
  "es-b2-u3a-lo-hecho",
  "connect",
  "Przyjaciel nie może przestać myśleć o błędzie, którego nie da się naprawić. Co mówisz?",
  "Co się stało, to się nie odstanie.",
  ["Lo hecho, hecho está.", "Más vale tarde que nunca.", "A quien madruga, Dios le ayuda."],
);
b.mc(
  "es-b2-u3a-ocurrir",
  "connect",
  "„Nie przyszło mi to do głowy.” Co wybierasz?",
  "Ocurrírsele: jak gustar.",
  ["No se me había ocurrido.", "No me había ocurrido.", "No había ocurrido a mí."],
);
b.tf(
  "es-b2-u3a-arrepentirse",
  "connect",
  "Me arrepiento de no haberlo visto znaczy „żałuję, że go nie obejrzałam”.",
  "Arrepentirse de.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u3a-past-past",
  "structure",
  "„Gdybym zobaczyła ulicę, nie podpisałabym” (o przeszłości). Co wybierasz?",
  "Si + hubiera…, habría…",
  [
    "Si hubiera visto la calle, no habría firmado.",
    "Si viera la calle, no firmaría.",
    "Si habría visto la calle, no hubiera firmado.",
  ],
);
b.gap(
  "es-b2-u3a-gap-hubiera",
  "structure",
  "Uzupełnij pluscuamperfecto de subjuntivo: yo (leer), tú (venir), nosotros (saber).",
  "Hubiera + imiesłów.",
  "Si ___ el contrato… Si ___ antes… Si lo ___…",
  [
    ["hubiera leído", "hubiese leído"],
    ["hubieras venido", "hubieses venido"],
    ["hubiéramos sabido", "hubiésemos sabido"],
  ],
);
b.gap(
  "es-b2-u3a-gap-habria",
  "structure",
  "Uzupełnij condicional compuesto: yo (no firmar), tú (poder), ellos (decir).",
  "Habría + imiesłów.",
  "…no ___ nada. …___ verlo con calma. …nos lo ___.",
  [["habría firmado"], ["habrías podido"], ["habrían dicho"]],
);
b.match(
  "es-b2-u3a-match-participles",
  "structure",
  "Połącz bezokolicznik z nieregularnym imiesłowem.",
  "Imiesłowy nieregularne.",
  [
    ["hacer", "hecho"],
    ["ver", "visto"],
    ["decir", "dicho"],
    ["poner", "puesto"],
  ],
);
b.mc(
  "es-b2-u3a-mixed",
  "structure",
  "„Gdybym nie podpisała umowy, teraz mogłabym się wyprowadzić.” Co wybierasz?",
  "Przeszłość → teraz.",
  [
    "Si no hubiera firmado el contrato, ahora podría irme.",
    "Si no hubiera firmado el contrato, ahora habría podido irme.",
    "Si no firmara el contrato, ahora podría irme.",
  ],
);
b.mc(
  "es-b2-u3a-ojala",
  "structure",
  "„Gdybym tylko jej posłuchała!” (o przeszłości) Co wybierasz?",
  "Żal: ojalá + hubiera.",
  ["¡Ojalá le hubiera hecho caso!", "¡Ojalá le haga caso!", "¡Ojalá le habría hecho caso!"],
);
b.mc(
  "es-b2-u3a-ojala-haya",
  "structure",
  "Twój brat leciał dziś do Madrytu i nie wiesz, czy dotarł. Co mówisz?",
  "Nadzieja, nie żal.",
  ["Ojalá haya llegado bien.", "Ojalá hubiera llegado bien.", "Ojalá habría llegado bien."],
);
b.mc(
  "es-b2-u3a-deberia",
  "structure",
  "„Powinnam była zadzwonić do niego pierwszego dnia.” Co wybierasz?",
  "Debería haber + imiesłów.",
  [
    "Debería haberlo llamado el primer día.",
    "Debería llamarlo el primer día.",
    "Hubiera debido de llamar el primer día.",
  ],
);
b.tf(
  "es-b2-u3a-si-habria",
  "structure",
  "Po si może stać condicional compuesto: Si habría sabido, habría venido.",
  "Po si: hubiera.",
  false,
);
b.tf(
  "es-b2-u3a-no-hubiera",
  "structure",
  "W mowie poprawne jest też Si lo hubiera sabido, no hubiera venido.",
  "Hubiera w obu częściach.",
  true,
);
b.order(
  "es-b2-u3a-order-past",
  "structure",
  "Ułóż: Gdybyś przyjechała wcześniej, mogłabyś je obejrzeć.",
  "Si + hubiera…, habría…",
  ["Si hubieras venido", "antes,", "habrías podido", "verlo."],
);
b.order(
  "es-b2-u3a-order-mixed",
  "structure",
  "Ułóż: Gdybym do ciebie nie zadzwoniła, dalej bym tu płakała.",
  "Przeszłość → teraz.",
  ["Si no te", "hubiera llamado,", "seguiría", "aquí llorando."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u3a-to-past",
  "transform",
  "Przenieś hipotezę do przeszłości: Si tuviera dinero, compraría el piso. → (wczoraj)",
  "Si hubiera tenido…, habría…",
  [
    "Si hubiera tenido dinero, habría comprado el piso.",
    "Si hubiese tenido dinero, habría comprado el piso.",
    "Si hubiera tenido dinero, hubiera comprado el piso.",
  ],
);
b.ta(
  "es-b2-u3a-from-facts",
  "transform",
  "Utwórz zdanie z si o przeszłości: No estudié. Suspendí el examen.",
  "Si hubiera…, no habría…",
  [
    "Si hubiera estudiado, no habría suspendido el examen.",
    "Si hubiese estudiado, no habría suspendido el examen.",
    "Si hubiera estudiado, no hubiera suspendido el examen.",
  ],
);
b.ta(
  "es-b2-u3a-from-facts-mixed",
  "transform",
  "Połącz przeszłość z teraźniejszością: No aprendí inglés de pequeño. Ahora no hablo bien.",
  "Si hubiera…, ahora…",
  [
    "Si hubiera aprendido inglés de pequeño, ahora hablaría bien.",
    "Si hubiese aprendido inglés de pequeño, ahora hablaría bien.",
  ],
);
b.ta(
  "es-b2-u3a-translate-regret",
  "transform",
  "Powiedz po hiszpańsku z ojalá: Gdybym tylko przeczytała umowę!",
  "Ojalá + hubiera.",
  [
    "¡Ojalá hubiera leído el contrato!",
    "¡Ojalá hubiese leído el contrato!",
    "Ojalá hubiera leído el contrato.",
  ],
);
b.ta(
  "es-b2-u3a-translate-should",
  "transform",
  "Powiedz po hiszpańsku: Powinniśmy byli wyjść wcześniej.",
  "Deberíamos haber…",
  ["Deberíamos haber salido antes.", "Tendríamos que haber salido antes."],
);
b.ta(
  "es-b2-u3a-fix-error",
  "transform",
  "Popraw błąd: Si habrías venido, lo habrías visto.",
  "Po si: hubiera.",
  ["Si hubieras venido, lo habrías visto.", "Si hubieses venido, lo habrías visto."],
);
// SONAR
b.mc("es-b2-u3a-sound-h", "sound", "Jak brzmi początek hubiera?", "H jest nieme.", [
  "[u-], bez h",
  "[chu-], jak polskie ch",
  "[hu-], z lekkim h",
]);
b.mc("es-b2-u3a-sound-habria", "sound", "Ile sylab ma habría?", "Í z akcentem.", [
  "Trzy: [a-BRI-a]",
  "Dwie: [A-bria]",
  "Cztery: [a-bri-i-a]",
]);
b.tf(
  "es-b2-u3a-sound-hubieramos",
  "sound",
  "W hubiéramos akcent pada na -bié-.",
  "[u-BIE-ra-mos].",
  true,
);
// CULTURA
b.mc(
  "es-b2-u3a-culture-clause",
  "culture",
  "Tekst: co Ola wiedziałaby, gdyby przeczytała klauzulę wyjścia?",
  "Si la hubiera leído…",
  [
    "Że może się wyprowadzić po sześciu miesiącach z miesięcznym wypowiedzeniem.",
    "Że czynsz wzrośnie.",
    "Że nie może mieć zwierząt.",
  ],
);
b.mc(
  "es-b2-u3a-culture-vicente",
  "culture",
  "Tekst: jak skończyła się historia z barem?",
  "Juntos fuimos al ayuntamiento…",
  ["Bar zamyka się teraz o wpół do drugiej.", "Bar zamknięto na zawsze.", "Ola się wyprowadziła."],
);
b.tf(
  "es-b2-u3a-culture-fianza",
  "culture",
  "Fianza to kaucja, zwykle w wysokości jednego miesięcznego czynszu.",
  "Kaucja.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u3a-write-decision",
  "express",
  "Opowiedz o decyzji z przeszłości, której żałujesz: co by się stało, gdybyś postąpił inaczej, i jak to wpływa na teraźniejszość.",
  "Sprawdź: si + hubiera + imiesłów, habría + imiesłów; jedno zdanie przeszłość → teraz; ojalá hubiera; debería haber.",
  "Hace cinco años me ofrecieron un trabajo en Londres y dije que no. Si hubiera aceptado, habría aprendido inglés de verdad y habría conocido otra cultura. Quizás ahora tendría un trabajo mejor. A veces pienso: ojalá hubiera sido más valiente. Debería haberlo intentado al menos un año. Pero si me hubiera ido, no habría conocido a mi pareja, así que no me arrepiento del todo.",
  ["si + hubiera…, habría…", "przeszłość → teraz", "ojalá hubiera", "debería haber"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u3a-write-advice",
  "express",
  "Napisz wiadomość do przyjaciela, który właśnie wynajmuje pierwsze mieszkanie w Hiszpanii: opowiedz o swoich błędach, żeby ich nie powtórzył.",
  "Sprawdź: si hubiera…, habría…; debería haber…; zakończ radą w teraźniejszości (te recomiendo que + presente de subjuntivo).",
  "¡Hola, Piotr! Ya que vas a alquilar tu primer piso, te cuento mis errores. Yo alquilé sin verlo y debajo había un bar. Si hubiera ido a verlo de noche, me habría dado cuenta enseguida. Además, debería haber leído el contrato con más calma: si lo hubiera hecho, habría sabido que podía irme después de seis meses. Te recomiendo que visites el piso dos veces y que preguntes por la fianza. ¡Suerte!",
  ["si hubiera…, habría…", "debería haber", "te recomiendo que", "słownictwo mieszkaniowe"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u3-night-call.webp",
    prompt:
      "Night in a small new flat in Valencia, a young blonde woman in pyjamas sits on the edge of her bed holding a phone to her ear with a tired, frustrated face, hand on her forehead; moving boxes still unopened, the balcony door shows a lively street bar with warm lights and people below, blue night tones inside and warm orange light from the street, photorealistic colour photograph, no text, no letters, no readable signs, no logos",
  },
]);
console.log("B2 3A", b.save(), "unit 3 total", renumber(3, B2));
