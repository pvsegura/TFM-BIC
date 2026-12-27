// Spanish for Polish speakers — B2 unit 1A (¿Y si pudieras…? hypotheses; imperfecto de subjuntivo, si + imp. subj. + condicional) exercises.
//   node infrastructure/content-authoring/b2-unit-1a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until b2-u1-sobremesa.webp arrives (shared by both courses)
// (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(1, "es-b2-unit-1-hypotheses", 0, B2);
// PERCIBIR
b.mc(
  "es-b2-u1a-listen-piotr",
  "perceive",
  "Dialog: co zrobiłby Piotr, gdyby mówił po japońsku?",
  "Me iría un año a Tokio…",
  [
    "Pojechałby na rok do Tokio pracować w restauracji.",
    "Zostałby tłumaczem w Madrycie.",
    "Otworzyłby japońską restaurację w Krakowie.",
  ],
);
b.mc(
  "es-b2-u1a-listen-ola-tokyo",
  "perceive",
  "Dialog: co robiłaby Ola w Tokio?",
  "Me pasaría el día paseando.",
  ["Cały dzień by spacerowała.", "Pracowałaby w hotelu.", "Uczyłaby się japońskiego."],
);
b.mc(
  "es-b2-u1a-listen-mayor",
  "perceive",
  "Dialog: co zmieniłaby Ola jako burmistrzyni Krakowa?",
  "Cerraría el centro… y pondría…",
  [
    "Zamknęłaby centrum dla samochodów i postawiła więcej ławek.",
    "Zbudowałaby nowe metro.",
    "Obniżyłaby ceny biletów.",
  ],
);
b.mc(
  "es-b2-u1a-listen-offer",
  "perceive",
  "Dialog: jaki prawdziwy dylemat ma Ola?",
  "La oferta de Valencia.",
  ["Dostała ofertę pracy w Walencji.", "Nie wie, czy kupić mieszkanie.", "Chce wrócić do Polski."],
);
b.tf(
  "es-b2-u1a-listen-train",
  "perceive",
  "Dialog: według Piotra do Walencji jedzie się pociągiem ponad pięć godzin.",
  "A menos de dos horas.",
  false,
);
b.mc("es-b2-u1a-listen-advice", "perceive", "Dialog: co radzi Oli Marta?", "Yo que tú…", [
  "Żeby poszła na rozmowę, a potem zdecydowała.",
  "Żeby od razu odrzuciła ofertę.",
  "Żeby poprosiła o wyższą pensję.",
]);
// CONECTAR
b.match(
  "es-b2-u1a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["te toca", "twoja kolej"],
    ["echar de menos", "tęsknić"],
    ["rechazar una oferta", "odrzucić ofertę"],
    ["mudarse", "przeprowadzić się"],
  ],
);
b.mc("es-b2-u1a-mandar", "connect", "Co znaczy Si tú mandaras…?", "Mandar: nie tylko „wysyłać”.", [
  "Gdybyś ty rządziła…",
  "Gdybyś ty wysłała…",
  "Gdybyś ty zamówiła…",
]);
b.mc("es-b2-u1a-sobremesa", "connect", "Co to jest sobremesa?", "Sobre + mesa, po jedzeniu.", [
  "Rozmowa przy stole po posiłku.",
  "Obrus.",
  "Deser.",
]);
b.tf(
  "es-b2-u1a-mujer",
  "connect",
  "Mujer, Valencia está cerca to niegrzeczne zwrócenie się do koleżanki.",
  "Przyjacielskie „daj spokój”.",
  false,
);
// ESTRUCTURAR
b.match(
  "es-b2-u1a-match-forms",
  "structure",
  "Połącz formę indefinido z imperfecto de subjuntivo.",
  "Ellos − ron + ra.",
  [
    ["tuvieron", "tuviera"],
    ["hicieron", "hiciera"],
    ["dijeron", "dijera"],
    ["durmieron", "durmiera"],
  ],
);
b.gap(
  "es-b2-u1a-gap-forms",
  "structure",
  "Uzupełnij imperfecto de subjuntivo: poder (yo), saber (tú), estar (nosotros).",
  "Od formy ellos w indefinido.",
  "Si ___ , te ayudaría. Si ___ la verdad, no lo dirías. Si ___ en Madrid, iríamos a verte.",
  [["pudiera"], ["supieras"], ["estuviéramos"]],
);
b.mc(
  "es-b2-u1a-ser-ir",
  "structure",
  "Od jakich czasowników pochodzi forma fuera?",
  "Fueron = ellos fueron (ser) i ellos fueron (ir).",
  ["Od ser i od ir.", "Tylko od ir.", "Od estar i od ir."],
);
b.mc(
  "es-b2-u1a-unreal",
  "structure",
  "„Gdybym miała więcej czasu, uczyłabym się japońskiego.” Co wybierasz?",
  "Si + imperfecto de subjuntivo → condicional.",
  [
    "Si tuviera más tiempo, estudiaría japonés.",
    "Si tendría más tiempo, estudiaría japonés.",
    "Si tengo más tiempo, estudiaría japonés.",
  ],
);
b.mc(
  "es-b2-u1a-real",
  "structure",
  "„Jeśli jutro zadzwonią, powiem, że tak.” Co wybierasz?",
  "Warunek realny: si + presente.",
  [
    "Si me llaman mañana, les digo que sí.",
    "Si me llamarán mañana, les digo que sí.",
    "Si me llamarían mañana, les diría que sí.",
  ],
);
b.mc(
  "es-b2-u1a-real-or-not",
  "structure",
  "Które zdanie mówi o sytuacji mało prawdopodobnej?",
  "Forma czasownika po si.",
  [
    "Si me tocara la lotería, dejaría el trabajo.",
    "Si me toca la lotería, dejo el trabajo.",
    "Si mañana llueve, me quedo en casa.",
  ],
);
b.gap(
  "es-b2-u1a-gap-conditional",
  "structure",
  "Uzupełnij condicional: ir (yo), poder (tú), tener (ella).",
  "Druga część zdania.",
  "Si viviera en Valencia, ___ a la playa cada día. Si no te gustara, siempre ___ volver. Si Ola aceptara, ___ que mudarse.",
  [["iría"], ["podrías"], ["tendría"]],
);
b.mc(
  "es-b2-u1a-order-clauses",
  "structure",
  "Które zdanie jest poprawne?",
  "Kolejność może być odwrotna.",
  [
    "Iría a la entrevista si me llamaran.",
    "Iría a la entrevista si me llamarían.",
    "Iré a la entrevista si me llamaran.",
  ],
);
b.tf(
  "es-b2-u1a-se-form",
  "structure",
  "Si tuviese tiempo, iría znaczy to samo co Si tuviera tiempo, iría.",
  "Końcówka -se.",
  true,
);
b.tf(
  "es-b2-u1a-quisiera",
  "structure",
  "Quisiera to imperfecto de subjuntivo od querer.",
  "Quisieron → quisiera.",
  true,
);
b.order(
  "es-b2-u1a-order-unreal",
  "structure",
  "Ułóż: Gdybyś wyjechała, odwiedzalibyśmy cię co miesiąc.",
  "Si + subjuntivo, condicional.",
  ["Si te fueras,", "iríamos", "a verte", "cada mes."],
);
b.order(
  "es-b2-u1a-order-yo-que-tu",
  "structure",
  "Ułóż: Na twoim miejscu przyjęłabym ofertę.",
  "Yo que tú + condicional.",
  ["Yo que tú,", "aceptaría", "la oferta."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u1a-to-unreal",
  "transform",
  "Zmień na warunek mało prawdopodobny: Si tengo dinero, viajo a Japón.",
  "Si tuviera…, viajaría…",
  ["Si tuviera dinero, viajaría a Japón.", "Si tuviese dinero, viajaría a Japón."],
);
b.ta(
  "es-b2-u1a-to-real",
  "transform",
  "Zmień na warunek realny (si + presente, futuro): Si me llamaran, iría a la entrevista.",
  "Si me llaman…",
  ["Si me llaman, iré a la entrevista.", "Si me llaman, voy a la entrevista."],
);
b.ta(
  "es-b2-u1a-translate-mayor",
  "transform",
  "Powiedz po hiszpańsku: Gdybym był burmistrzem, zamknąłbym centrum dla samochodów.",
  "Si fuera…",
  [
    "Si fuera alcalde, cerraría el centro a los coches.",
    "Si yo fuera alcalde, cerraría el centro a los coches.",
    "Si fuese alcalde, cerraría el centro a los coches.",
  ],
);
b.ta(
  "es-b2-u1a-translate-could",
  "transform",
  "Powiedz po hiszpańsku: Gdybyśmy mogli, zamieszkalibyśmy w Walencji.",
  "Nosotros: pudiéramos, viviríamos.",
  [
    "Si pudiéramos, viviríamos en Valencia.",
    "Si pudiésemos, viviríamos en Valencia.",
    "Si pudiéramos, nos iríamos a vivir a Valencia.",
  ],
);
b.ta(
  "es-b2-u1a-fix-error",
  "transform",
  "Popraw błąd: Si sabría la respuesta, te la diría.",
  "Po si nie ma condicional.",
  ["Si supiera la respuesta, te la diría.", "Si supiese la respuesta, te la diría."],
);
b.ta(
  "es-b2-u1a-translate-advice",
  "transform",
  "Doradź po hiszpańsku, zaczynając od Yo que tú: Na twoim miejscu nie rzucałbym pracy.",
  "Yo que tú + condicional.",
  ["Yo que tú, no dejaría el trabajo.", "Yo que tú no dejaría el trabajo."],
);
// SONAR
b.mc(
  "es-b2-u1a-sound-hablara",
  "sound",
  "Która forma znaczy „gdybym mówił”?",
  "Akcent na przedostatniej sylabie.",
  ["hablara [a-BLA-ra]", "hablará [a-bla-RA]", "hablaría [a-bla-RI-a]"],
);
b.mc(
  "es-b2-u1a-sound-nosotros",
  "sound",
  "Gdzie pada akcent w tuviéramos?",
  "Nosotros: trzecia sylaba od końca.",
  ["tu-VIÉ-ra-mos", "tu-vie-RA-mos", "tu-vie-ra-MOS"],
);
b.tf("es-b2-u1a-sound-pasara", "sound", "Pasara i pasará wymawia się tak samo.", "Akcent.", false);
// CULTURA
b.mc(
  "es-b2-u1a-culture-carmen",
  "culture",
  "Tekst: co zrobiłaby Carmen w roku sabatycznym?",
  "Aprendería a navegar.",
  ["Nauczyłaby się żeglować na Majorce.", "Przeszłaby Camino de Santiago.", "Napisałaby powieść."],
);
b.mc(
  "es-b2-u1a-culture-lucia",
  "culture",
  "Tekst: dlaczego Lucía nie podróżowałaby?",
  "Me quedaría en casa…",
  ["Wolałaby czytać i w końcu napisać powieść.", "Boi się samolotów.", "Nie miałaby pieniędzy."],
);
b.tf(
  "es-b2-u1a-culture-tendria",
  "culture",
  "Si tendría tiempo słychać w niektórych regionach Hiszpanii, ale w języku standardowym to błąd.",
  "Cecha regionalna.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u1a-write-cards",
  "express",
  "Odpowiedz na trzy karty z gry: ¿Qué harías si pudieras vivir en cualquier país? ¿Qué cambiarías si fueras presidente o presidenta? ¿Adónde irías si tuvieras una semana libre mañana?",
  "Sprawdź: si + imperfecto de subjuntivo (pudiera, fuera, tuviera), condicional w drugiej części, uzasadnienie z porque.",
  "Si pudiera vivir en cualquier país, viviría en Portugal, porque me encanta el mar y la gente es muy amable. Si fuera presidenta, haría el transporte público gratis para los estudiantes y pondría más dinero en las escuelas. Si tuviera una semana libre mañana, me iría a los Pirineos a caminar: no llevaría el móvil y dormiría en refugios de montaña.",
  ["si + pudiera / fuera / tuviera", "condicional", "porque…", "trzy odpowiedzi"],
  50,
  100,
  9,
);
b.write(
  "es-b2-u1a-write-dilemma",
  "express",
  "Napisz wiadomość do przyjaciela o prawdziwym dylemacie (praca, przeprowadzka, studia). Oddziel to, co realne, od tego, co wyobrażone, i poproś o radę.",
  "Sprawdź: si + presente dla realnych warunków, si + imperfecto de subjuntivo dla wyobrażonych, ¿tú qué harías?",
  "¡Hola, Marta! Tengo que decidir algo importante. Me han ofrecido un puesto en Bilbao. Si me pagan bien, lo acepto, pero no estoy segura. Si me fuera, tendría que dejar el piso y empezar de cero, y os echaría muchísimo de menos. Por otro lado, si me quedara aquí, seguiría en un trabajo que no me gusta. ¿Tú qué harías en mi lugar? Un beso, Ola",
  ["si + presente (realne)", "si + subjuntivo (wyobrażone)", "condicional", "prośba o radę"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u1-sobremesa.webp",
    prompt:
      "Three young friends after Sunday lunch at a table in a bright flat, empty plates pushed aside, coffee cups, a small deck of question cards on the table; a young man holds up a card and reads it aloud with a playful face, a young blonde woman in the middle laughs while imagining something, a dark-haired Spanish woman listens with her chin on her hand, warm afternoon light through a balcony door, photorealistic colour photograph, no text, no letters, no readable cards, no logos",
  },
]);
console.log("B2 1A", b.save(), "unit 1 total", renumber(1, B2));
