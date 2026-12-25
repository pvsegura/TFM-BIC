// Polish for Spanish speakers — B1 unit 3A (Radzę ci, żebyś… advice, infinitive vs żeby + past) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-3a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u3-advice.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(3, "pl-es-b1-unit-3-advice", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u3a-listen-problem",
  "perceive",
  "Diálogo: ¿qué problema tiene Tomek?",
  "Kładę się o dwunastej, a o czwartej dalej patrzę w sufit.",
  ["No consigue dormirse.", "Duerme demasiado.", "Le duele la cabeza."],
);
b.mc(
  "pl-es-b1-u3a-listen-coffee",
  "perceive",
  "Diálogo: ¿cuál cree Kasia que es la causa?",
  "Ważne, żebyś nie pił kawy po obiedzie.",
  ["Demasiado café.", "Poco deporte.", "El ruido de los vecinos."],
);
b.mc(
  "pl-es-b1-u3a-listen-sport",
  "perceive",
  "Diálogo: ¿en qué no están de acuerdo Kasia y Javier?",
  "Wieczorem? Przecież to go obudzi!",
  [
    "En la hora de hacer deporte.",
    "En si hay que leer antes de dormir.",
    "En si tiene que ir al médico.",
  ],
);
b.tf(
  "pl-es-b1-u3a-listen-sheep",
  "perceive",
  "Diálogo: Tomek todavía no ha probado a contar ovejas.",
  "Już próbowałem. Doliczyłem do dwóch tysięcy trzystu.",
  false,
);
b.mc(
  "pl-es-b1-u3a-listen-washing",
  "perceive",
  "Diálogo: ¿qué lee Javier para dormirse?",
  "Ja czytam instrukcję obsługi pralki.",
  ["Las instrucciones de la lavadora.", "Una novela policíaca.", "Las noticias en el móvil."],
);
b.mc(
  "pl-es-b1-u3a-listen-end",
  "perceive",
  "Diálogo: ¿qué funcionó al final?",
  "Nasze rady są strasznie nudne!",
  ["La conversación aburrida de Kasia y Javier.", "La infusión de melisa.", "Correr por la noche."],
);
// CONECTAR
b.match(
  "pl-es-b1-u3a-match-problems",
  "connect",
  "Relaciona cada problema con un consejo.",
  "Piensa en qué ayudaría de verdad.",
  [
    ["Nie mogę spać.", "Odstaw kawę."],
    ["Nie starcza mi do pierwszego.", "Zapisuj wydatki."],
    ["Bolą mnie plecy.", "Rozciągaj się co godzinę."],
    ["Pokłóciłem się z siostrą.", "Porozmawiaj z nią spokojnie."],
  ],
);
b.match(
  "pl-es-b1-u3a-match-replies",
  "connect",
  "Relaciona las respuestas con su traducción.",
  "Así se contesta a un consejo.",
  [
    ["Już próbowałam.", "Ya lo he intentado."],
    ["Pomyślę o tym.", "Lo pensaré."],
    ["Masz rację.", "Tienes razón."],
    ["Spróbuję.", "Lo voy a probar."],
  ],
);
b.mc(
  "pl-es-b1-u3a-radzic-sobie",
  "connect",
  "— Potrzebujesz pomocy? — Nie, dziękuję, radzę sobie. ¿Qué responde esta persona?",
  "Con sobie, el verbo cambia de significado.",
  ["Que se las apaña.", "Que se aconseja a sí misma ir al médico.", "Que necesita un consejo."],
);
b.gap(
  "pl-es-b1-u3a-gap-vocab",
  "connect",
  "Completa con: przemęczona, przerwę, wydatki, pierwszego.",
  "Agotamiento, descanso, gastos y fin de mes.",
  "Mam za dużo pracy, jestem ___. Zrób sobie krótką ___. Co wieczór zapisuję swoje ___. Znowu nie starczy nam do ___.",
  [["przemęczona"], ["przerwę"], ["wydatki"], ["pierwszego"]],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u3a-gap-dative",
  "structure",
  "Completa con el pronombre en dativo: a ti, a usted (señora), a vosotros, a él.",
  "Radzić pide dativo.",
  "Radzę ___ więcej spać. Radzę ___ porozmawiać z szefem. Radzę ___ wyjść wcześniej. Lekarz radzi ___ odpocząć.",
  [["ci"], ["pani"], ["wam"], ["mu"]],
);
b.mc(
  "pl-es-b1-u3a-advise",
  "structure",
  "«Te aconsejo que dejes el café.» ¿Qué eliges?",
  "Dativo + infinitivo.",
  ["Radzę ci odstawić kawę.", "Radzę cię odstawić kawę.", "Radzę ci, że odstawisz kawę."],
);
b.mc(
  "pl-es-b1-u3a-general",
  "structure",
  "«Es mejor hacer deporte por la mañana» (en general). ¿Qué eliges?",
  "Para todo el mundo basta el infinitivo.",
  ["Lepiej ćwiczyć rano.", "Lepiej, żeby ćwiczyć rano.", "Lepiej, że ćwiczysz rano."],
);
b.mc(
  "pl-es-b1-u3a-personal",
  "structure",
  "«Es mejor que hables con ella mañana» (a un hombre). ¿Qué eliges?",
  "Una persona concreta: żeby con terminación personal.",
  [
    "Lepiej, żebyś porozmawiał z nią jutro.",
    "Lepiej, żeby porozmawiałeś z nią jutro.",
    "Lepiej, że porozmawiasz z nią jutro.",
  ],
);
b.gap(
  "pl-es-b1-u3a-gap-choose",
  "structure",
  "Completa con odpocząć: infinitivo o forma en -ł (a una mujer).",
  "Si hay żebyś, forma en -ł. Si no, infinitivo.",
  "Po pracy dobrze jest ___. Ważne, żebyś ___. Radzę ci ___. Najlepiej, żebyś dzisiaj ___.",
  [["odpocząć"], ["odpoczęła"], ["odpocząć"], ["odpoczęła"]],
);
b.mc(
  "pl-es-b1-u3a-warto",
  "structure",
  "«Merece la pena leer este libro.» ¿Qué eliges?",
  "Warto es impersonal y solo admite una forma detrás.",
  [
    "Warto przeczytać tę książkę.",
    "Warto, że przeczytasz tę książkę.",
    "Warto przeczytasz tę książkę.",
  ],
);
b.gap(
  "pl-es-b1-u3a-gap-impersonal",
  "structure",
  "Completa con warto, trzeba y można (cada una, una vez).",
  "Merece la pena, hay que, se puede.",
  "Żeby być zdrowym, ___ dobrze spać: bez tego się nie da. ___ zobaczyć ten film, jest świetny. Przepraszam, czy ___ tu usiąść?",
  [["trzeba"], ["Warto"], ["można"]],
);
b.mc(
  "pl-es-b1-u3a-habit-aspect",
  "structure",
  "Quieres aconsejar una infusión todas las noches. ¿Qué eliges?",
  "Un hábito va en imperfectivo.",
  [
    "Radzę ci codziennie pić melisę.",
    "Radzę ci codziennie wypić melisę.",
    "Radzę ci codziennie wypijesz melisę.",
  ],
);
b.mc(
  "pl-es-b1-u3a-negative",
  "structure",
  "«Te aconsejo que no tomes café por la noche.» ¿Qué eliges?",
  "Tras nie: imperfectivo y genitivo.",
  [
    "Radzę ci nie pić kawy wieczorem.",
    "Radzę ci nie wypić kawę wieczorem.",
    "Nie radzę ci pić kawę wieczorem.",
  ],
);
b.gap(
  "pl-es-b1-u3a-gap-zeby",
  "structure",
  "Completa con żebyś, żebyście o żeby.",
  "La persona está en el resto de la frase.",
  "Ważne, ___ (ty) nie pił tyle kawy. Proponuję, ___ (wy) wyjechali w piątek. Dobrze by było, ___ Tomek poszedł do lekarza. Najlepiej, ___ pani do nas zadzwoniła.",
  [["żebyś"], ["żebyście"], ["żeby"], ["żeby"]],
);
b.match(
  "pl-es-b1-u3a-match-strength",
  "structure",
  "Relaciona cada consejo con su fuerza.",
  "El condicional suaviza; musisz aprieta.",
  [
    ["Mógłbyś pójść do lekarza.", "propuesta suave"],
    ["Radzę ci pójść do lekarza.", "consejo claro"],
    ["Musisz pójść do lekarza.", "casi una orden"],
    ["Znasz dobrego lekarza?", "una pregunta"],
  ],
);
b.order(
  "pl-es-b1-u3a-order-best",
  "structure",
  "Ordena: Lo mejor es que dejes el móvil en la cocina (a un hombre).",
  "Najlepiej, coma y żebyś.",
  ["Najlepiej,", "żebyś", "zostawił", "telefon", "w kuchni."],
);
b.mc(
  "pl-es-b1-u3a-once-aspect",
  "structure",
  "Aconsejas a una amiga leer un artículo concreto, una vez, hasta el final. ¿Qué eliges?",
  "Una acción única y completa va en perfectivo.",
  [
    "Radzę ci przeczytać ten artykuł.",
    "Radzę ci czytać ten artykuł codziennie.",
    "Radzę ci nie czytać tego artykułu.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u3a-to-advice",
  "transform",
  "Conviértelo en consejo con Radzę ci: Odpocznij.",
  "Del imperativo al infinitivo.",
  ["Radzę ci odpocząć."],
);
b.ta(
  "pl-es-b1-u3a-to-personal",
  "transform",
  "Dirige el consejo a una mujer (empieza por Lepiej, żebyś): Lepiej jeść wolno.",
  "Jeść en pasado femenino: jadła.",
  ["Lepiej, żebyś jadła wolno."],
);
b.ta(
  "pl-es-b1-u3a-to-general",
  "transform",
  "Conviértelo en un consejo para todos: Lepiej, żebyś wyszedł wcześniej.",
  "Desaparecen żebyś y la persona.",
  ["Lepiej wyjść wcześniej."],
);
b.ta(
  "pl-es-b1-u3a-translate-doctor",
  "transform",
  "Escribe en polaco (a un señor): Le aconsejo que vaya al médico.",
  "Pan en dativo: panu.",
  [
    "Radzę panu pójść do lekarza.",
    "Radzę panu iść do lekarza.",
    "Radzę panu, żeby pan poszedł do lekarza.",
  ],
);
b.ta(
  "pl-es-b1-u3a-translate-try",
  "transform",
  "Escribe en polaco: Merece la pena probar.",
  "Impersonal + infinitivo perfectivo.",
  ["Warto spróbować."],
);
// SONAR
b.mc(
  "pl-es-b1-u3a-sound-first",
  "sound",
  "¿Qué palabra empieza por ś?",
  "Busca la forma conjugada, no el infinitivo.",
  ["śpisz", "spać", "sen"],
);
b.gap(
  "pl-es-b1-u3a-sound-family",
  "sound",
  "Completa con la forma de spać: ja, ty, infinitivo.",
  "La familia alterna s y ś.",
  "Ja zawsze ___ do ósmej. A ty jak długo ___? Chce mi się ___.",
  [["śpię"], ["śpisz"], ["spać"]],
);
b.tf(
  "pl-es-b1-u3a-sound-vowel",
  "sound",
  "En śniadanie hay que pronunciar una e corta antes de la ś.",
  "La palabra empieza directamente por consonante.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u3a-culture-onion",
  "culture",
  "¿Para qué sirve el syrop z cebuli?",
  "Es un remedio casero de cebolla y azúcar o miel.",
  ["Para el resfriado.", "Para aliñar ensaladas.", "Para dormir mejor."],
);
b.mc(
  "pl-es-b1-u3a-read-first",
  "culture",
  "Texto Kącik porad: ¿qué aconseja Waleria cuando alguien pide un favor?",
  "Lepiej nie odpowiadać od razu.",
  ["Darse tiempo antes de contestar.", "Negarse al momento.", "Aceptar y pedir algo a cambio."],
);
b.tf(
  "pl-es-b1-u3a-read-explain",
  "culture",
  "Texto Kącik porad: para negarse hay que dar muchas explicaciones.",
  "Nie trzeba długo tłumaczyć.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u3a-write-reply",
  "express",
  "Un amigo te escribe: «Estudio polaco desde hace un año, entiendo mucho, pero me da miedo hablar». Contéstale en polaco con consejos.",
  "Comprueba: un consejo general con infinitivo (lepiej, warto o trzeba), tres personales (radzę ci…, ważne, żebyś…) y uno suave con na twoim miejscu….",
  "Cześć, Pablo! Dobrze cię rozumiem, bo też tak miałem. Na początku wszyscy się boją, ale trzeba mówić codziennie. Radzę ci mówić do siebie w domu: opowiadaj, co robisz, kiedy gotujesz. Proponuję też, żebyś znalazł Polaka, który uczy się hiszpańskiego. Lepiej mówić z błędami, niż nie mówić wcale. Ważne, żebyś się nie poddawał. Na twoim miejscu nagrywałbym co tydzień krótką wiadomość i słuchałbym jej po miesiącu. Na pewno usłyszysz różnicę. Powodzenia!",
  ["un consejo general", "tres consejos personales", "un consejo suave", "ánimo final"],
  50,
  130,
  10,
);
b.write(
  "pl-es-b1-u3a-write-dialogue",
  "express",
  "Escribe un diálogo: alguien se queja de que no llega a fin de mes y dos amigos le dan consejos contrarios.",
  "Comprueba: radzę ci…, lepiej, żebyś…, una respuesta con już próbowałem / próbowałam o tylko że…, y un final divertido.",
  "— Znowu nie starcza mi do pierwszego. — Radzę ci zapisywać wszystkie wydatki. — Ale to nudne! Lepiej, żebyś znalazła inną pracę. — Już próbowałam. — To może gotuj w domu? — W domu? Najlepiej, żebyś jadła u mnie: moja mama zawsze gotuje dla dziesięciu osób. — Ta rada mi się podoba! O której mam przyjść?",
  ["dos consejos contrarios", "żebyś + pasado", "respuesta a un consejo", "final"],
  35,
  100,
  9,
);
console.log("B1 3A", b.save(), "unit 3 total", renumber(3, PL));
