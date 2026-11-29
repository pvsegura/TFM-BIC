// Polish for Spanish speakers — unit 0: the 7-day challenge ("Reto: 7 días para empezar a hablar"),
// explained in Spanish. Writes the seven lessons and their exercises.
//   node infrastructure/content-authoring/pl-es-a1-unit-0.mjs
import fs from "node:fs";

import { kit, planImages, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const DIR = "c:/Users/usuario/TFM-BIC/content/languages/pl/levels/a1/content/";
const sec = (phase, title) => ({ type: "section", phase, title });
const ex = (text) => ({ type: "explanation", text });
const tbl = (caption, columns, rows) => ({ type: "table", caption, columns, rows });
const dlg = (lines) => ({
  type: "dialogue",
  lines: lines.map(([speaker, text, translation]) => ({ speaker, text, translation })),
});
const pit = (wrong, right, explanation) => ({ type: "pitfall", wrong, right, explanation });
const cul = (paragraphs) => ({ type: "culture", title: "Para saber más", paragraphs });
const mis = (title, steps) => ({ type: "mission", title, steps });
const sum = (phrases, canDo) => ({
  type: "summary",
  phrases: phrases.map(([text, translation]) => ({ text, translation })),
  canDo,
});
function lesson(day, slug, title, description, blocks) {
  const id = `pl-es-day-${String(day)}-${slug}`;
  const json = {
    schemaVersion: 1,
    id,
    languageId: "pl",
    levelId: "a1",
    type: "lesson",
    status: "published",
    order: 1000 + day * 10,
    unit: 0,
    instructionLanguage: "es",
    access: "free",
    title: `Día ${String(day)}. ${title}`,
    description,
    blocks,
  };
  fs.writeFileSync(`${DIR}${id}.json`, `${JSON.stringify(json, null, 2)}\n`);
  return id;
}
const img = (day, alt) => ({ type: "image", asset: `a1-pl-u0-day${String(day)}.png`, alt });

// ── DAY 1 ───────────────────────────────────────────────────────────────────────────────────────
const L1 = lesson(
  1,
  "greetings",
  "Cześć! Dzień dobry — saludar y presentarse",
  "Saludas, te presentas, dices de dónde eres y conoces los primeros sonidos polacos: cześć, dzień dobry, mam na imię…, jestem z Hiszpanii, miło mi.",
  [
    sec("perceive", "Un café en Cracovia"),
    ex(
      "¡Bienvenido al reto! Durante siete días harás una lección corta al día. Hoy Lucía, una sevillana que acaba de llegar a Cracovia, conoce a Tomek en una cafetería, en un intercambio de idiomas. Primera escucha: ¿cómo se saludan? Segunda: ¿cómo se llaman y de dónde son? Tercera: repite en voz alta cada frase de Lucía.",
    ),
    img(
      1,
      "Una mujer joven y un hombre joven se saludan con un apretón de manos junto a una mesa de cafetería.",
    ),
    dlg([
      ["Tomek", "Cześć! Jestem Tomek.", "¡Hola! Soy Tomek."],
      ["Lucía", "Cześć! Mam na imię Lucía.", "¡Hola! Me llamo Lucía."],
      ["Tomek", "Skąd jesteś?", "¿De dónde eres?"],
      ["Lucía", "Jestem z Hiszpanii, z Sewilli. A ty?", "Soy de España, de Sevilla. ¿Y tú?"],
      ["Tomek", "Jestem z Krakowa. Miło mi!", "Soy de Cracovia. ¡Encantado!"],
      ["Lucía", "Mnie też miło. Jak się masz?", "Encantada también. ¿Qué tal estás?"],
      ["Tomek", "Dobrze, dziękuję. A ty?", "Bien, gracias. ¿Y tú?"],
      ["Lucía", "Też dobrze. Na razie!", "También bien. ¡Hasta luego!"],
    ]),
    sec("connect", "Palabras para el primer día"),
    tbl(
      "Saludos y despedidas",
      ["Polaco", "Español", "Cuándo"],
      [
        ["Cześć!", "¡Hola! / ¡Adiós!", "entre amigos, para llegar y para irse"],
        ["Dzień dobry.", "Buenos días. / Buenas tardes.", "formal, durante todo el día"],
        ["Dobry wieczór.", "Buenas tardes / noches.", "al llegar, por la tarde-noche"],
        ["Do widzenia.", "Adiós.", "formal"],
        ["Na razie! / Pa!", "¡Hasta luego! / ¡Chao!", "informal"],
        ["Dziękuję. / Proszę.", "Gracias. / Por favor; de nada.", "siempre"],
        ["Przepraszam.", "Perdón. / Disculpe.", "para pedir perdón o llamar la atención"],
      ],
    ),
    ex(
      "Une y memoriza — CZEŚĆ suena como «chesch»: imagina que estornudas suavemente al saludar a un amigo. DZIEŃ DOBRY es literalmente «día bueno», igual que «buenos días», pero en singular. DZIĘKUJĘ suena aproximadamente «yienkuie»: piensa en «¡yen, cuyé!» para dar las gracias. PROSZĘ sirve para casi todo: por favor, de nada, aquí tiene… Es la palabra comodín del polaco.",
    ),
    sec("structure", "Mam na imię, jestem z… y los pronombres"),
    ex(
      "Para presentarte dices Mam na imię… (literalmente «tengo de nombre…») o Jestem… (soy…). Para preguntar: Jak masz na imię? (¿cómo te llamas?) y Skąd jesteś? (¿de dónde eres?). El origen se dice con z + el nombre del país o de la ciudad, que cambia de forma: Hiszpania → z Hiszpanii, Polska → z Polski, Kraków → z Krakowa. Por ahora apréndelo como bloque.",
    ),
    tbl(
      "Pronombres personales",
      ["Polaco", "Español", "Polaco", "Español"],
      [
        ["ja", "yo", "my", "nosotros, nosotras"],
        ["ty", "tú", "wy", "vosotros, vosotras"],
        ["on / ona / ono", "él / ella / ello", "oni / one", "ellos / ellas"],
        ["pan / pani", "usted (hombre / mujer)", "państwo", "ustedes"],
      ],
    ),
    ex(
      "Como en español, el pronombre suele omitirse porque la forma del verbo ya dice quién es: Jestem Tomek, no siempre Ja jestem Tomek. El trato formal no es «usted», sino pan (señor) y pani (señora) con el verbo en tercera persona: Jak pan ma na imię? — ¿Cómo se llama usted?",
    ),
    pit(
      "Jestem Hiszpania. / Jestem de Hiszpanii.",
      "Jestem z Hiszpanii.",
      "El origen se dice con z (de) y el país cambia de forma: z Hiszpanii, z Polski, z Meksyku. «Jestem Hiszpania» significaría «soy España».",
    ),
    pit(
      "Dzień dobry (a las nueve de la noche).",
      "Dobry wieczór.",
      "Dzień dobry sirve todo el día, hasta que oscurece; por la noche, al llegar, se dice dobry wieczór. Dobranoc es solo para despedirse antes de dormir.",
    ),
    sec("sound", "Los primeros sonidos: cz, sz, ł, w y ś"),
    ex(
      "Cinco sonidos para empezar. Cz suena como la ch española: cześć. Sz suena como la sh inglesa de «show»: proszę. Ł suena como la u de «huevo»: miło [miwo]. W suena como una v francesa, con los dientes sobre el labio: wieczór. Ś y ć son versiones suaves de sz y cz, con la lengua pegada al paladar: cześć termina en «ść». Y el acento cae casi siempre en la penúltima sílaba: DZIĘ-ku-ję → dzię-KU-ję.",
    ),
    tbl(
      "Lee en voz alta",
      ["Palabra", "Suena (aprox.)", "Fíjate en"],
      [
        ["cześć", "[chesch], suave al final", "cz = ch; ść suave"],
        ["proszę", "[proshe]", "sz = sh"],
        ["miło", "[miwo]", "ł = u breve"],
        ["wieczór", "[vyechur]", "w = v francesa; ó = u"],
        ["dziękuję", "[yienkuie]", "acento en la penúltima: -KU-"],
      ],
    ),
    sec("culture", "Cómo se saludan los polacos"),
    cul([
      "En Polonia, al conocer a alguien, se da la mano; los besos se reservan para la familia y los amigos (y entonces suelen ser uno o tres, según la región y la familia). En el trabajo y con personas mayores se usa pan / pani hasta que te propongan tutearos: Mów mi Tomek (llámame Tomek).",
      "Dzień dobry es la palabra mágica: se dice al entrar en una tienda, en el ascensor o en la consulta del médico. Los polacos agradecen muchísimo que un extranjero lo intente en polaco, aunque solo sea con un dzień dobry y un dziękuję.",
    ]),
    sec("express", "Misión del día: preséntate"),
    mis("Tus primeras frases en polaco", [
      "Escucha el diálogo otra vez y repite en voz alta las frases de Lucía.",
      "Di el saludo adecuado a la hora: dzień dobry o dobry wieczór.",
      "Preséntate: Mam na imię… / Jestem…",
      "Di de dónde eres: Jestem z Hiszpanii (z Meksyku, z Argentyny…).",
      "Pregunta a alguien: Jak masz na imię? Skąd jesteś?",
      "Grábate y comprueba los sonidos cz, sz y ł.",
    ]),
    sum(
      [
        ["Cześć! / Dzień dobry.", "¡Hola! / Buenos días."],
        ["Mam na imię Lucía.", "Me llamo Lucía."],
        ["Jestem z Hiszpanii.", "Soy de España."],
        ["Skąd jesteś?", "¿De dónde eres?"],
        ["Miło mi.", "Encantado / encantada."],
        ["Dziękuję. — Proszę.", "Gracias. — De nada."],
      ],
      [
        "saludar y despedirte en situaciones formales e informales",
        "presentarte y decir de dónde eres",
        "preguntar a alguien su nombre y su origen",
        "usar los pronombres y el trato pan / pani",
        "pronunciar cz, sz, ł, w y ś",
      ],
    ),
  ],
);

// ── DAY 2 ───────────────────────────────────────────────────────────────────────────────────────
const L2 = lesson(
  2,
  "building-sentences",
  "Jestem, mam, chcę — construir frases",
  "Tres verbos con los que harás decenas de frases y una buena noticia: el polaco tiene un solo verbo para ser y estar. Jestem zmęczona, mam trzydzieści lat, chcę kawę, nie mam czasu.",
  [
    sec("perceive", "Una pausa en la oficina"),
    ex(
      "Javier, un madrileño que trabaja en una oficina de Cracovia, ve a su compañera Kasia muy cansada. Primera escucha: ¿cómo está Kasia? Segunda: ¿qué le ofrece Javier y qué quiere ella? Tercera: busca los tres verbos del día: jestem, mam, chcę.",
    ),
    img(
      2,
      "Una mujer joven cansada frente a un portátil y un compañero que le ofrece una taza de café.",
    ),
    dlg([
      ["Javier", "Cześć, Kasia. Jesteś zmęczona?", "Hola, Kasia. ¿Estás cansada?"],
      [
        "Kasia",
        "Tak, jestem trochę zmęczona. Mam dużo pracy.",
        "Sí, estoy un poco cansada. Tengo mucho trabajo.",
      ],
      ["Javier", "Chcesz kawę?", "¿Quieres un café?"],
      ["Kasia", "Tak, chcę kawę z mlekiem. Dziękuję!", "Sí, quiero un café con leche. ¡Gracias!"],
      ["Javier", "Twoja siostra jest w Gdańsku, tak?", "Tu hermana está en Gdańsk, ¿no?"],
      [
        "Kasia",
        "Tak, jest w Gdańsku. Ma dwadzieścia osiem lat.",
        "Sí, está en Gdańsk. Tiene veintiocho años.",
      ],
      ["Javier", "A ty chcesz mieszkać w Hiszpanii?", "¿Y tú quieres vivir en España?"],
      [
        "Kasia",
        "Nie wiem… Nie mam czasu myśleć! Mam za dużo pracy.",
        "No sé… ¡No tengo tiempo para pensar! Tengo demasiado trabajo.",
      ],
    ]),
    sec("connect", "Tres verbos para empezar"),
    tbl(
      "Być, mieć, chcieć en presente",
      ["Persona", "być (ser / estar)", "mieć (tener)", "chcieć (querer)"],
      [
        ["ja", "jestem", "mam", "chcę"],
        ["ty", "jesteś", "masz", "chcesz"],
        ["on / ona / pan / pani", "jest", "ma", "chce"],
        ["my", "jesteśmy", "mamy", "chcemy"],
        ["wy", "jesteście", "macie", "chcecie"],
        ["oni / one / państwo", "są", "mają", "chcą"],
      ],
    ),
    ex(
      "Une y memoriza — JESTEM se parece a «estem»: imagina un «estoy» con una j delante. MAM es como el «ma, ma» de un niño que lo tiene todo: tengo. CHCĘ suena como «jtse»: es el sonido de alguien que quiere algo con muchas ganas. Y una buena noticia: być es ser y estar a la vez, así que el gran problema del español (ser o estar) aquí no existe.",
    ),
    sec("structure", "Un solo «ser / estar», la edad y la negación"),
    ex(
      "Być sirve para lo que en español se reparte entre ser y estar: Jestem z Hiszpanii (soy de España), Jestem w Krakowie (estoy en Cracovia), Jestem zmęczona (estoy cansada). El adjetivo concuerda con la persona: zmęczony (hombre), zmęczona (mujer). La edad se dice con mieć, como en español: Mam trzydzieści lat (tengo treinta años). Chcieć va con un sustantivo (chcę kawę) o con un infinitivo (chcę mieszkać w Polsce).",
    ),
    {
      type: "comparison",
      source: "Soy de España. Estoy en Cracovia. Estoy cansada.",
      target: "Jestem z Hiszpanii. Jestem w Krakowie. Jestem zmęczona.",
      note: "Donde el español elige entre ser y estar, el polaco usa siempre być. Lo que cambia es la forma del sustantivo: z Hiszpanii, w Krakowie.",
    },
    ex(
      "La negación es fácil: nie delante del verbo. Nie jestem zmęczony, nie chcę kawy, nie mam czasu. Fíjate en que tras nie el objeto cambia de forma (kawę → kawy, czas → czasu): es el genitivo, que verás en la unidad 3. Por ahora, aprende nie mam czasu como bloque.",
    ),
    pit(
      "Jestem trzydzieści lat.",
      "Mam trzydzieści lat.",
      "Como en español, la edad se «tiene»: mieć + número + lat.",
    ),
    pit(
      "Ja jestem zmęczony (dice una mujer).",
      "Jestem zmęczona.",
      "El adjetivo concuerda con quien habla: zmęczony (hombre), zmęczona (mujer). Y el pronombre ja sobra si no quieres contrastar.",
    ),
    sec("sound", "La ę al final y el acento"),
    ex(
      "Al final de palabra la ę suena casi como una e normal: chcę [jtse], proszę [proshe]. La ą final suena como «om» suave: chcą [jtsom]. Ch suena como la j española: chcę, chcesz. Y el acento, en la penúltima sílaba: JES-tem, jes-TEŚ-my, CHCE-my.",
    ),
    sec("culture", "Café, té y trabajo"),
    cul([
      "En Polonia se bebe mucho té (herbata), a menudo con limón, y en las oficinas siempre hay hervidor de agua. El café también es muy popular; kawa z mlekiem es café con leche y kawa czarna, café solo.",
      "Los polacos son algo más reservados que los españoles con la gente que acaban de conocer: preguntar por la edad o por el sueldo no es habitual. Hablar del trabajo o del tiempo es un buen tema para empezar.",
    ]),
    sec("express", "Misión del día: cuatro frases sobre ti"),
    mis("Construye frases con tres verbos", [
      "Di de dónde eres y dónde estás: Jestem z… Jestem w…",
      "Di cómo estás: Jestem zmęczony / zmęczona, jestem dobrze…",
      "Di cuántos años tienes: Mam… lat.",
      "Di qué quieres: Chcę kawę… / Chcę mieszkać w…",
      "Di lo mismo con nie: Nie jestem zmęczony, nie mam czasu…",
      "Grábate y fíjate en la ę final y en el acento en la penúltima.",
    ]),
    sum(
      [
        ["Jestem z Hiszpanii. Jestem w Krakowie.", "Soy de España. Estoy en Cracovia."],
        ["Jestem trochę zmęczona.", "Estoy un poco cansada."],
        ["Mam trzydzieści lat.", "Tengo treinta años."],
        ["Chcę kawę z mlekiem.", "Quiero un café con leche."],
        ["Mam dużo pracy.", "Tengo mucho trabajo."],
        ["Nie mam czasu.", "No tengo tiempo."],
      ],
      [
        "conjugar być, mieć y chcieć en presente",
        "usar być para ser y estar",
        "decir tu edad con mieć",
        "decir qué quieres con chcieć",
        "negar con nie",
      ],
    ),
  ],
);

// ── DAY 3 ───────────────────────────────────────────────────────────────────────────────────────
const L3 = lesson(
  3,
  "questions",
  "Pytania — preguntar y responder",
  "Co, kto, gdzie, kiedy, ile, jak y czy: las preguntas que abren cualquier conversación, y respuestas rápidas como tutaj, tam, dzisiaj, jutro.",
  [
    sec("perceive", "Por la calle en Cracovia"),
    ex(
      "Lucía quiere ir en tren a Katowice y busca la estación. Para a una señora por la calle. Primera escucha: ¿qué pregunta Lucía? Segunda: apunta las respuestas: dónde está la estación, cuándo sale el tren y cuánto cuesta el billete. Tercera: busca las palabras interrogativas: gdzie, kiedy, ile.",
    ),
    img(
      3,
      "Una joven con mochila y un plano en la mano pregunta el camino a una señora mayor en una calle con casas antiguas.",
    ),
    dlg([
      ["Lucía", "Przepraszam, gdzie jest dworzec?", "Perdone, ¿dónde está la estación?"],
      ["Pani", "Tam, na prawo.", "Allí, a la derecha."],
      ["Lucía", "A kiedy jest pociąg do Katowic?", "¿Y cuándo hay tren a Katowice?"],
      ["Pani", "Co godzinę. Następny jest o dziesiątej.", "Cada hora. El próximo es a las diez."],
      ["Lucía", "Ile kosztuje bilet?", "¿Cuánto cuesta el billete?"],
      ["Pani", "Chyba trzydzieści złotych.", "Creo que treinta złotys."],
      ["Lucía", "Dziękuję bardzo!", "¡Muchas gracias!"],
      ["Pani", "Proszę bardzo. Szczęśliwej podróży!", "De nada. ¡Buen viaje!"],
    ]),
    sec("connect", "Palabras interrogativas y respuestas rápidas"),
    tbl(
      "Siete preguntas",
      ["Polaco", "Español", "Ejemplo"],
      [
        ["co?", "¿qué?", "Co to jest?"],
        ["kto?", "¿quién?", "Kto to jest?"],
        ["gdzie?", "¿dónde?", "Gdzie jest toaleta?"],
        ["kiedy?", "¿cuándo?", "Kiedy jest pociąg?"],
        ["ile?", "¿cuánto?", "Ile kosztuje?"],
        ["jak?", "¿cómo?", "Jak się masz?"],
        ["czy…?", "(pregunta de sí / no)", "Czy masz czas?"],
      ],
    ),
    tbl(
      "Respuestas rápidas",
      ["Polaco", "Español", "Polaco", "Español"],
      [
        ["tutaj / tu", "aquí", "tam", "allí"],
        ["dzisiaj", "hoy", "jutro", "mañana"],
        ["teraz", "ahora", "na prawo / na lewo", "a la derecha / a la izquierda"],
        ["tak / nie", "sí / no", "nie wiem", "no sé"],
      ],
    ),
    ex(
      "Une y memoriza — GDZIE suena «gdye»: imagina a alguien que busca algo y dice «¿g-dye está?». KIEDY empieza como «¿qué día?»: pregunta por el tiempo. ILE es corto como la respuesta que esperas: un número. Y CZY es la palabrita que convierte una frase en pregunta: Masz czas. → Czy masz czas?",
    ),
    sec("structure", "Cómo se hace una pregunta"),
    ex(
      "En polaco no hay signo de interrogación al principio: solo al final. Gdzie jest dworzec? Después de la palabra interrogativa suele ir el verbo: Gdzie jest…?, Ile kosztuje…?, Kiedy jest…? Para las preguntas de sí / no puedes usar czy al principio (Czy masz czas?) o solo la entonación (Masz czas?). Czy es más claro y más formal.",
    ),
    pit(
      "¿Gdzie jest dworzec?",
      "Gdzie jest dworzec?",
      "El signo ¿ no existe en polaco: solo se escribe el de cierre.",
    ),
    pit(
      "Dziękuję! — De nada… (y te quedas sin palabras)",
      "Dziękuję! — Proszę. / Proszę bardzo.",
      "La respuesta a dziękuję es proszę (o proszę bardzo). La misma palabra sirve para «por favor» y para «aquí tiene»: Proszę, kawa.",
    ),
    sec("sound", "La melodía de la pregunta"),
    ex(
      "Las preguntas con czy suben al final, como en español: Czy masz czas? ↗. Las preguntas con palabra interrogativa empiezan altas y bajan: Gdzie jest dworzec? ↘. Practica con las mismas palabras: To jest dworzec. ↘ (afirmación) — Czy to jest dworzec? ↗ (pregunta).",
    ),
    sec("culture", "Proszę: la palabra comodín"),
    cul([
      "Proszę es probablemente la palabra más útil del polaco: por favor (Kawę, proszę), de nada (Dziękuję! — Proszę), aquí tiene (Proszę, bilet), adelante (al abrir la puerta) y también «¿perdón?» cuando no has oído algo (Proszę?).",
      "Para llamar la atención de un desconocido se empieza con Przepraszam (perdone). Los polacos suelen explicar el camino con mucha precisión; si no lo saben, lo dirán: Nie wiem, przepraszam.",
    ]),
    sec("express", "Misión del día: cinco preguntas"),
    mis("Pregunta lo que necesitas", [
      "Haz en voz alta cinco preguntas con palabras interrogativas distintas.",
      "Contesta cada una con una sola palabra: tam, jutro, trzydzieści złotych…",
      "Convierte tres frases en preguntas con czy.",
      "Para a alguien con educación: Przepraszam, gdzie jest…?",
      "Da las gracias y responde: Dziękuję! — Proszę bardzo.",
      "Escribe tres preguntas sin el signo ¿.",
    ]),
    sum(
      [
        ["Przepraszam, gdzie jest dworzec?", "Perdone, ¿dónde está la estación?"],
        ["Kiedy jest pociąg?", "¿Cuándo hay tren?"],
        ["Ile kosztuje bilet?", "¿Cuánto cuesta el billete?"],
        ["Co to jest?", "¿Qué es esto?"],
        ["Czy masz czas?", "¿Tienes tiempo?"],
        ["Dziękuję bardzo! — Proszę bardzo.", "¡Muchas gracias! — De nada."],
      ],
      [
        "hacer preguntas con co, kto, gdzie, kiedy, ile y jak",
        "hacer preguntas de sí / no con czy",
        "contestar con respuestas cortas",
        "escribir preguntas sin el signo ¿",
        "usar proszę en sus distintos sentidos",
      ],
    ),
  ],
);

// ── DAY 4 ───────────────────────────────────────────────────────────────────────────────────────
const L4 = lesson(
  4,
  "cafe",
  "W kawiarni — pedir, preguntar el precio y pagar",
  "Pides en una cafetería, preguntas el precio y pagas: poproszę kawę, na miejscu czy na wynos?, ile płacę?, mogę zapłacić kartą? Y descubres el acusativo con -ę.",
  [
    sec("perceive", "Café y tarta de queso"),
    ex(
      "Lucía entra en una cafetería del centro de Cracovia. Primera escucha: ¿qué pide? Segunda: ¿se lo toma allí o para llevar? ¿Cuánto paga y cómo? Tercera: fíjate en cómo cambian las palabras después de poproszę: kawa → kawę.",
    ),
    img(
      4,
      "Una joven en el mostrador de una cafetería mientras la camarera le sirve un café y un trozo de tarta.",
    ),
    dlg([
      ["Kelnerka", "Dzień dobry. Co dla pani?", "Buenos días. ¿Qué le pongo?"],
      [
        "Lucía",
        "Poproszę kawę z mlekiem i sernik.",
        "Un café con leche y una tarta de queso, por favor.",
      ],
      ["Kelnerka", "Na miejscu czy na wynos?", "¿Para tomar aquí o para llevar?"],
      ["Lucía", "Na miejscu. I jeszcze wodę, proszę.", "Para tomar aquí. Y un agua, por favor."],
      ["Kelnerka", "Gazowaną czy niegazowaną?", "¿Con gas o sin gas?"],
      ["Lucía", "Niegazowaną. Ile płacę?", "Sin gas. ¿Cuánto es?"],
      ["Kelnerka", "Razem trzydzieści dwa złote.", "En total treinta y dos złotys."],
      ["Lucía", "Mogę zapłacić kartą?", "¿Puedo pagar con tarjeta?"],
      ["Kelnerka", "Tak, oczywiście. Smacznego!", "Sí, claro. ¡Que aproveche!"],
    ]),
    sec("connect", "En la cafetería"),
    tbl(
      "Frases útiles",
      ["Polaco", "Español"],
      [
        ["Poproszę kawę.", "Un café, por favor."],
        ["Co dla pana / pani?", "¿Qué le pongo?"],
        ["Na miejscu czy na wynos?", "¿Para tomar aquí o para llevar?"],
        ["Ile płacę? / Ile kosztuje?", "¿Cuánto es? / ¿Cuánto cuesta?"],
        ["Mogę zapłacić kartą?", "¿Puedo pagar con tarjeta?"],
        ["Rachunek, proszę.", "La cuenta, por favor."],
        ["Smacznego!", "¡Que aproveche!"],
      ],
    ),
    tbl(
      "Bebidas y dulces",
      ["Polaco", "Español", "Polaco", "Español"],
      [
        ["kawa", "el café", "herbata", "el té"],
        ["woda (gazowana / niegazowana)", "el agua (con / sin gas)", "sok", "el zumo"],
        ["piwo", "la cerveza", "mleko", "la leche"],
        ["sernik", "la tarta de queso", "ciastko", "el pastel, la galleta"],
      ],
    ),
    ex(
      "Une y memoriza — PIWO (cerveza) suena a «pivo»: el que se toma después del trabajo. SERNIK viene de ser, el queso fresco polaco: tarta de queso. NA WYNOS es literalmente «para sacar»: wynosić es llevar fuera. Y SMACZNEGO viene de smak (sabor): ¡que tenga buen sabor!",
    ),
    sec("structure", "Poproszę + acusativo y el género"),
    ex(
      "El polaco no tiene artículos: kawa es «café», «un café» y «el café» a la vez. ¡Buena noticia! A cambio, las palabras cambian su final según su función. Después de poproszę (por favor, deme), chcę o mam, las palabras femeninas en -a cambian a -ę: kawa → kawę, herbata → herbatę, woda → wodę. Las masculinas y neutras de cosas no cambian: sok, sernik, piwo, ciastko.",
    ),
    tbl(
      "El género por la terminación",
      ["Género", "Termina en…", "Ejemplos", "Poproszę…"],
      [
        ["femenino", "-a", "kawa, herbata, woda", "kawę, herbatę, wodę"],
        ["masculino", "consonante", "sok, sernik, bilet", "sok, sernik, bilet"],
        ["neutro", "-o / -e", "piwo, ciastko, mleko", "piwo, ciastko, mleko"],
      ],
    ),
    pit(
      "Poproszę kawa. / Chcę herbata.",
      "Poproszę kawę. / Chcę herbatę.",
      "Después de poproszę, chcę y mam, las palabras femeninas en -a terminan en -ę. Es el acusativo, el caso del objeto.",
    ),
    pit(
      "Poproszę jedna kawa.",
      "Poproszę kawę. / Poproszę jedną kawę.",
      "No hace falta decir «una»: kawę ya es «un café». Si quieres subrayarlo, el número también cambia: jedną kawę.",
    ),
    sec("sound", "La ł y la ę en la cafetería"),
    ex(
      "En la cafetería oirás los sonidos del día 1: złoty [zuoty] con ł como u; kawę [kave] con la ę final casi como una e; herbata con h como j española suave; piwo [pivo] con w como v. Trzydzieści empieza por trz: una t seguida de sh [tshe-].",
    ),
    sec("culture", "Cafeterías y pagos en Polonia"),
    cul([
      "En Polonia se paga casi todo con tarjeta o con el móvil, incluso cantidades muy pequeñas; muchos polacos usan BLIK, un sistema de pago por código desde la app del banco. La moneda es el złoty (zł), dividido en 100 groszy.",
      "En las cafeterías es normal pedir en la barra y llevarte tú mismo la bandeja. En los restaurantes con servicio de mesa se suele dejar alrededor de un 10 % de propina. Y antes de comer se dice Smacznego!",
    ]),
    sec("express", "Misión del día: pide en una cafetería"),
    mis("Representa la visita a la cafetería", [
      "Saluda adecuadamente.",
      "Pide dos cosas con poproszę, cuidando la -ę: kawę, herbatę…",
      "Contesta: na miejscu o na wynos.",
      "Pregunta el precio: Ile płacę?",
      "Pregunta si puedes pagar con tarjeta y da las gracias.",
      "Pide tres cosas más de la tabla, una de cada género.",
    ]),
    sum(
      [
        ["Poproszę kawę z mlekiem.", "Un café con leche, por favor."],
        ["Poproszę sernik i wodę.", "Una tarta de queso y un agua, por favor."],
        ["Na miejscu czy na wynos?", "¿Para tomar aquí o para llevar?"],
        ["Ile płacę?", "¿Cuánto es?"],
        ["Mogę zapłacić kartą?", "¿Puedo pagar con tarjeta?"],
        ["Smacznego!", "¡Que aproveche!"],
      ],
      [
        "pedir en una cafetería con poproszę",
        "preguntar el precio y pagar",
        "reconocer el género por la terminación",
        "poner en acusativo las palabras femeninas en -a",
        "entender los precios en złotys",
      ],
    ),
  ],
);

// ── DAY 5 ───────────────────────────────────────────────────────────────────────────────────────
const L5 = lesson(
  5,
  "about-me",
  "O mnie — la familia, el trabajo, los gustos y el día",
  "Cuentas quién eres, a qué te dedicas, qué te gusta y cómo es tu día: mam brata, pracuję w biurze, lubię czytać, lubię kawę, wstaję o siódmej.",
  [
    sec("perceive", "Un intercambio por videollamada"),
    ex(
      "Javier practica polaco por videollamada con Ola, una profesora de Poznań. Primera escucha: ¿a qué se dedica cada uno? Segunda: ¿qué les gusta hacer y qué familia tienen? Tercera: busca las formas pracuję, lubię y wstaję.",
    ),
    img(
      5,
      "Un hombre joven habla por videollamada desde su portátil con una mujer sonriente que aparece en la pantalla.",
    ),
    dlg([
      ["Ola", "Cześć, Javier! Gdzie pracujesz?", "¡Hola, Javier! ¿Dónde trabajas?"],
      [
        "Javier",
        "Pracuję w biurze w Krakowie. Jestem programistą.",
        "Trabajo en una oficina en Cracovia. Soy programador.",
      ],
      [
        "Ola",
        "A ja pracuję w szkole. Jestem nauczycielką.",
        "Y yo trabajo en un colegio. Soy profesora.",
      ],
      ["Javier", "Co lubisz robić w wolnym czasie?", "¿Qué te gusta hacer en tu tiempo libre?"],
      [
        "Ola",
        "Lubię czytać i lubię hiszpańskie filmy.",
        "Me gusta leer y me gustan las películas españolas.",
      ],
      ["Javier", "Masz rodzeństwo?", "¿Tienes hermanos?"],
      ["Ola", "Tak, mam brata i siostrę. A ty?", "Sí, tengo un hermano y una hermana. ¿Y tú?"],
      ["Javier", "Mam jedną siostrę. Mieszka w Madrycie.", "Tengo una hermana. Vive en Madrid."],
      ["Ola", "O której wstajesz?", "¿A qué hora te levantas?"],
      [
        "Javier",
        "Wstaję o siódmej, piję kawę i idę do pracy.",
        "Me levanto a las siete, tomo un café y voy al trabajo.",
      ],
    ]),
    sec("connect", "Familia, trabajo y día"),
    tbl(
      "La familia",
      ["Polaco", "Español", "Polaco", "Español"],
      [
        ["mama / matka", "la madre", "tata / ojciec", "el padre"],
        ["brat", "el hermano", "siostra", "la hermana"],
        ["syn", "el hijo", "córka", "la hija"],
        ["mąż", "el marido", "żona", "la mujer"],
        ["rodzice", "los padres", "rodzeństwo", "los hermanos (en general)"],
      ],
    ),
    tbl(
      "Trabajo y rutina",
      ["Polaco", "Español", "Polaco", "Español"],
      [
        ["pracuję w biurze", "trabajo en una oficina", "pracuję w szkole", "trabajo en un colegio"],
        ["pracuję w hotelu", "trabajo en un hotel", "pracuję z domu", "trabajo desde casa"],
        ["wstaję", "me levanto", "jem śniadanie", "desayuno"],
        ["idę do pracy", "voy al trabajo", "jem obiad", "como"],
        ["wracam do domu", "vuelvo a casa", "idę spać", "me voy a dormir"],
      ],
    ),
    ex(
      "Une y memoriza — LUBIĘ suena a «lubricar»: lo que te gusta hace que el día vaya suave. PRACA (trabajo) suena a «práctica»: practicas tu profesión. CÓRKA (hija) se pronuncia «tsurka», y RODZEŃSTWO viene de rodzić (dar a luz): los nacidos de los mismos padres.",
    ),
    sec("structure", "Lubię, el trabajo y la rutina"),
    ex(
      "Lubię (me gusta) funciona como un verbo normal, no como «gustar»: concuerda con la persona que gusta, no con la cosa. Lubię czytać (me gusta leer, con infinitivo) y lubię kawę (me gusta el café, con acusativo, como poproszę: -a → -ę). Con varias cosas: lubię hiszpańskie filmy. Negación: nie lubię.",
    ),
    {
      type: "comparison",
      source: "Me gusta el café. Me gustan las películas.",
      target: "Lubię kawę. Lubię filmy.",
      note: "En español la cosa es el sujeto (gusta / gustan); en polaco el sujeto eres tú (lubię) y la cosa es el objeto, en acusativo. Por eso el verbo no cambia: lubię kawę, lubię filmy.",
    },
    ex(
      "Para el trabajo, lo más fácil es pracuję w + lugar (pracuję w biurze, w szkole, w hotelu). Para decir tu profesión con jestem, la palabra cambia de forma (es el instrumental, unidad 2): jestem programistą, jestem nauczycielką. Apréndela como bloque. La rutina se cuenta en presente: wstaję o siódmej, jem śniadanie, idę do pracy.",
    ),
    pit(
      "Lubię kawa. / Mi gusta kawa.",
      "Lubię kawę.",
      "Con lubię, el objeto va en acusativo, como con poproszę: kawa → kawę, herbata → herbatę.",
    ),
    pit(
      "Jestem programista. / Jestem nauczycielka.",
      "Jestem programistą. / Jestem nauczycielką.",
      "Después de jestem, la profesión toma la terminación -ą (o -em / -iem en muchas masculinas: jestem lekarzem). Si dudas, usa pracuję jako… o pracuję w…",
    ),
    sec("sound", "Mismos sonidos, letras distintas: ó y u, rz y ż"),
    ex(
      "Algunas letras distintas suenan igual: ó y u son la misma u (córka [tsurka], ogórek); rz y ż son el mismo sonido, parecido a la «y» rioplatense de «yo» (rzeka, żona). Ch y h también suenan igual, como una j española suave (herbata, chleb). Así que para escribir bien hay que memorizar la ortografía de cada palabra.",
    ),
    sec("culture", "Familia y trabajo en Polonia"),
    cul([
      "La familia es muy importante en Polonia y las comidas del domingo con los padres o los abuelos son una tradición. Muchos jóvenes viven en la gran ciudad (Varsovia, Cracovia, Breslavia) y vuelven a su pueblo en las fiestas.",
      "La jornada laboral polaca suele empezar pronto, hacia las 8:00, y terminar a las 16:00 o 17:00. Por eso el obiad (la comida principal) se toma a menudo por la tarde, después del trabajo.",
    ]),
    sec("express", "Misión del día: tu presentación"),
    mis("Preséntate en seis frases", [
      "Di cómo te llamas y de dónde eres.",
      "Di dónde trabajas: Pracuję w…",
      "Presenta a tu familia: Mam brata, siostrę… / Moi rodzice mieszkają w…",
      "Di dos cosas que te gustan y una que no: lubię…, nie lubię…",
      "Cuenta tu mañana: wstaję o…, jem śniadanie, idę do pracy.",
      "Grábate y fíjate en la ó, la rz y la ż.",
    ]),
    sum(
      [
        ["Pracuję w biurze.", "Trabajo en una oficina."],
        ["Jestem programistą.", "Soy programador."],
        ["Mam brata i siostrę.", "Tengo un hermano y una hermana."],
        ["Lubię czytać.", "Me gusta leer."],
        ["Lubię kawę, ale nie lubię herbaty.", "Me gusta el café, pero no me gusta el té."],
        ["Wstaję o siódmej.", "Me levanto a las siete."],
      ],
      [
        "decir dónde trabajas y a qué te dedicas",
        "presentar a tu familia",
        "decir qué te gusta con lubię",
        "contar tu mañana en presente",
        "saber que ó / u y rz / ż suenan igual",
      ],
    ),
  ],
);

// ── DAY 6 ───────────────────────────────────────────────────────────────────────────────────────
const L6 = lesson(
  6,
  "listening",
  "Słuchanie — entender polaco de oído",
  "Estrategias para escuchar: captas palabras clave, entiendes números y precios y sigues el sentido con palabras guía como ale, bo, też, więc.",
  [
    sec("perceive", "En la recepción del albergue"),
    ex(
      "Lucía llega de noche a un albergue de Breslavia. La recepcionista habla deprisa. Hoy practicas la técnica de las tres escuchas. 1) Escuchas sin texto y te dices de qué va la conversación. 2) Escuchas otra vez y apuntas las palabras clave: números, horas, lugares. 3) Escuchas con el texto y compruebas qué se te escapó. Si un fragmento es difícil, ralentiza el audio y luego vuelve a la velocidad normal.",
    ),
    img(
      6,
      "Una joven con una maleta en el mostrador de recepción de un albergue mientras la recepcionista le entrega una llave.",
    ),
    dlg([
      ["Recepcjonistka", "Dobry wieczór. Ma pani rezerwację?", "Buenas noches. ¿Tiene reserva?"],
      ["Lucía", "Tak, na nazwisko García.", "Sí, a nombre de García."],
      [
        "Recepcjonistka",
        "Jest. Pokój jednoosobowy na trzy noce, tak?",
        "Aquí está. Una habitación individual para tres noches, ¿verdad?",
      ],
      ["Lucía", "Tak. Kiedy jest śniadanie?", "Sí. ¿Cuándo es el desayuno?"],
      [
        "Recepcjonistka",
        "Od siódmej do dziesiątej. Pokój numer dwanaście, na pierwszym piętrze.",
        "De siete a diez. Habitación número doce, en el primer piso.",
      ],
      ["Lucía", "Czy jest wi-fi?", "¿Hay wifi?"],
      [
        "Recepcjonistka",
        "Jest, hasło jest na karcie. Ale winda dzisiaj nie działa, przepraszam.",
        "Sí, la contraseña está en la tarjeta. Pero el ascensor hoy no funciona, lo siento.",
      ],
      ["Lucía", "Nic nie szkodzi. Dziękuję, dobranoc!", "No pasa nada. ¡Gracias, buenas noches!"],
    ]),
    sec("connect", "Números y palabras guía"),
    tbl(
      "Números del 1 al 12",
      ["Número", "Polaco", "Número", "Polaco"],
      [
        ["1", "jeden", "7", "siedem"],
        ["2", "dwa", "8", "osiem"],
        ["3", "trzy", "9", "dziewięć"],
        ["4", "cztery", "10", "dziesięć"],
        ["5", "pięć", "11", "jedenaście"],
        ["6", "sześć", "12", "dwanaście"],
      ],
    ),
    tbl(
      "Palabras guía",
      ["Polaco", "Español", "Polaco", "Español"],
      [
        ["ale", "pero", "bo", "porque"],
        ["więc", "así que", "też", "también"],
        ["już", "ya", "jeszcze", "todavía"],
        ["tak?", "¿verdad?", "nic nie szkodzi", "no pasa nada"],
      ],
    ),
    ex(
      "Une y memoriza — ALE es como un «¡ale!» que cambia de dirección: después viene lo contrario. BO es corto como una explicación rápida: porque. DWANAŚCIE (12) y DWADZIEŚCIA (20) se parecen mucho: el 12 termina en -naście (como todos los del 11 al 19) y el 20, en -dzieścia. Escucha bien el final.",
    ),
    sec("structure", "Entender el sentido sin entenderlo todo"),
    ex(
      "No intentes entender cada palabra. Busca las palabras clave: quién, qué, dónde, cuándo, cuánto. El resto lo completa el contexto. En el diálogo de la recepción lo importante son los números (trzy noce, numer dwanaście), las horas (od siódmej do dziesiątej) y un ale: el ascensor no funciona.",
    ),
    ex(
      "Los números del 11 al 19 terminan en -naście (jedenaście, dwanaście, trzynaście…). Las decenas del 20 al 40 terminan en -dzieści (dwadzieścia, trzydzieści, czterdzieści) y del 50 en adelante en -dziesiąt (pięćdziesiąt). En los precios oirás złoty, złote o złotych según el número: lo verás en la unidad 2.",
    ),
    pit(
      "dwanaście = 20",
      "dwanaście = 12; dwadzieścia = 20",
      "Escucha el final: -naście son los del 11 al 19; -dzieścia / -dzieści, las decenas.",
    ),
    pit(
      "Hay que entender todas las palabras.",
      "Busca las palabras clave y usa el contexto.",
      "Los nativos hablan deprisa y unen las palabras. Con dos o tres palabras clave ya sabes de qué va la conversación.",
    ),
    sec("sound", "Consonantes que pierden la voz"),
    ex(
      "Al final de palabra, las consonantes sonoras polacas suenan sordas: chleb suena [chlep], obiad [obiat], Kraków [krakuf]. Lo mismo pasa delante de una consonante sorda: w suena f en wtorek [ftorek]. Por eso a veces oyes una cosa y se escribe otra. En la frase winda nie działa oirás todas las letras, pero rápidas y unidas: [vindańedźawa].",
    ),
    sec("culture", "El ritmo del día en Polonia"),
    cul([
      "Los polacos comen antes que los españoles: el desayuno es contundente, el obiad (comida principal) se toma entre las 13:00 y las 17:00 y la kolacja (cena), ligera, hacia las 19:00. Muchos restaurantes cierran la cocina a las 21:00 o 22:00.",
      "En Polonia el primer piso (pierwsze piętro) es el que está encima de la planta baja (parter), igual que en España. Y en los albergues y hoteles es normal que la contraseña del wifi venga escrita en la tarjeta de la habitación.",
    ]),
    sec("express", "Misión del día: tres escuchas"),
    mis("Entiende el diálogo sin leerlo", [
      "Escucha el diálogo de la recepción sin texto y di en español de qué trata.",
      "Escúchalo otra vez y apunta: cuántas noches, el horario del desayuno y el número de la habitación.",
      "Descubre qué no funciona (ale…).",
      "Escúchalo una tercera vez con el texto y subraya los números.",
      "Di en voz alta los números del 1 al 12 y luego 20, 30 y 40.",
      "Busca un audio corto en polaco para principiantes y apunta cinco palabras clave.",
    ]),
    sum(
      [
        ["Kiedy jest śniadanie?", "¿Cuándo es el desayuno?"],
        ["Od siódmej do dziesiątej.", "De siete a diez."],
        ["Pokój numer dwanaście.", "La habitación número doce."],
        ["Ale winda nie działa.", "Pero el ascensor no funciona."],
        ["Nic nie szkodzi.", "No pasa nada."],
        ["Dziękuję, dobranoc!", "¡Gracias, buenas noches!"],
      ],
      [
        "escuchar con la técnica de las tres escuchas",
        "captar números, horas y lugares",
        "decir los números del 1 al 12 y las decenas",
        "reconocer las palabras guía: ale, bo, więc, też",
        "saber que las consonantes finales se ensordecen",
      ],
    ),
  ],
);

// ── DAY 7 ───────────────────────────────────────────────────────────────────────────────────────
const L7 = lesson(
  7,
  "first-conversation",
  "Pierwsza rozmowa — tu primera conversación",
  "Juntas toda la semana en una conversación guiada —saludo, presentación, preguntas, pedir algo y despedida— y repasas los cinco errores más típicos.",
  [
    sec("perceive", "En una terraza de Cracovia"),
    ex(
      "Hoy juntas toda la semana en una conversación. Lucía está tomando algo en una terraza del Rynek de Cracovia cuando se acerca Ola. Primera escucha: ¿de qué hablan? Segunda: marca todo lo que ya conoces de la semana: saludos, jestem, mam, chcę, preguntas, poproszę. Tercera: lee en voz alta las frases de Lucía.",
    ),
    img(
      7,
      "Una joven sentada en la terraza soleada de una cafetería y otra joven que le pregunta si puede sentarse.",
    ),
    dlg([
      ["Ola", "Cześć! Czy to miejsce jest wolne?", "¡Hola! ¿Está libre este sitio?"],
      ["Lucía", "Tak, proszę. Siadaj!", "Sí, claro. ¡Siéntate!"],
      ["Ola", "Dzięki. Jestem Ola. A ty?", "Gracias. Soy Ola. ¿Y tú?"],
      [
        "Lucía",
        "Mam na imię Lucía. Jestem z Hiszpanii, z Sewilli.",
        "Me llamo Lucía. Soy de España, de Sevilla.",
      ],
      ["Ola", "Super! Jesteś na wakacjach?", "¡Genial! ¿Estás de vacaciones?"],
      [
        "Lucía",
        "Tak, jestem tu tydzień. Chcę uczyć się polskiego.",
        "Sí, estoy aquí una semana. Quiero aprender polaco.",
      ],
      ["Ola", "Mówisz bardzo dobrze! Gdzie pracujesz?", "¡Hablas muy bien! ¿Dónde trabajas?"],
      ["Lucía", "Pracuję w biurze w Sewilli. A ty?", "Trabajo en una oficina en Sevilla. ¿Y tú?"],
      [
        "Ola",
        "Pracuję w szkole. Chcesz coś do picia?",
        "Trabajo en un colegio. ¿Quieres algo de beber?",
      ],
      ["Lucía", "Tak, poproszę herbatę z cytryną.", "Sí, un té con limón, por favor."],
      ["Ola", "Miło mi, Lucía!", "¡Encantada, Lucía!"],
      ["Lucía", "Mnie też miło. Na razie!", "Igualmente. ¡Hasta luego!"],
    ]),
    sec("connect", "Frases que salvan la conversación"),
    tbl(
      "Cuando no entiendes algo",
      ["Polaco", "Español"],
      [
        ["Przepraszam, nie rozumiem.", "Perdón, no entiendo."],
        ["Możesz powtórzyć?", "¿Puedes repetir?"],
        ["Wolniej, proszę.", "Más despacio, por favor."],
        ["Jak jest … po polsku?", "¿Cómo se dice … en polaco?"],
        ["Co znaczy…?", "¿Qué significa…?"],
        ["Mówię trochę po polsku.", "Hablo un poco de polaco."],
      ],
    ),
    ex(
      "Une y memoriza — estas seis frases son tu salvavidas: apréndelas enteras, como canciones. WOLNIEJ suena a «volniey»: imagina a alguien que vuela despacio. ROZUMIEM tiene dentro rozum, la razón: entiendo, me entra en la cabeza. Con ellas, ninguna conversación se queda parada.",
    ),
    sec("structure", "Los cinco errores típicos de la semana"),
    ex(
      "El objetivo no es la fluidez, sino mantener una conversación sencilla y guiada. Los errores están bien: lo importante es entenderse. Pero estos cinco conviene corregirlos ya, porque los polacos los oyen mucho a los hispanohablantes.",
    ),
    tbl(
      "Corrígelos ya",
      ["Mal", "Bien", "Por qué"],
      [
        ["Jestem trzydzieści lat.", "Mam trzydzieści lat.", "la edad se «tiene» (día 2)"],
        ["Jestem Hiszpania.", "Jestem z Hiszpanii.", "el origen con z (día 1)"],
        ["Poproszę kawa.", "Poproszę kawę.", "acusativo -a → -ę (día 4)"],
        ["Lubię herbata.", "Lubię herbatę.", "lubię + acusativo (día 5)"],
        ["¿Gdzie jest…?", "Gdzie jest…?", "sin signo ¿ (día 3)"],
      ],
    ),
    pit(
      "Ja jestem Lucía, ja jestem z Hiszpanii, ja chcę herbatę.",
      "Jestem Lucía, jestem z Hiszpanii i chcę herbatę.",
      "Repetir ja en cada frase suena poco natural, como «yo soy…, yo quiero…» en español. Úsalo solo para contrastar: Ja jestem z Hiszpanii, a ty?",
    ),
    sec("sound", "El ritmo de la conversación"),
    ex(
      "En polaco el acento cae casi siempre en la penúltima sílaba, y las palabras se unen al hablar. Lee las frases de Lucía marcando con el dedo cada sílaba y el acento: Mam na i-MIĘ Lu-CÍ-a. Jes-tem z His-ZPA-nii. Después dilas seguidas, sin pausas entre las palabras, como en el día 6.",
    ),
    sec("culture", "Hablar con desconocidos"),
    cul([
      "Los polacos pueden parecer serios con los desconocidos, pero en cuanto oyen que intentas hablar polaco se vuelven muy cálidos y curiosos. Mówisz bardzo dobrze! es un piropo que vas a oír a menudo, aunque solo digas tres frases.",
      "Entre jóvenes el tuteo es inmediato; con personas mayores, en tiendas y oficinas, se usa pan / pani. Si no entiendes algo, di Wolniej, proszę: la gente suele repetir con paciencia y una sonrisa.",
    ]),
    sec("express", "Misión del día: tu primera conversación"),
    mis("Mantén una conversación del saludo a la despedida", [
      "Preparación (dos minutos): imagina un lugar concreto, por ejemplo una terraza del Rynek, y di mentalmente tu primera frase. A muchas personas les ayuda a reducir los nervios, aunque no es un método con eficacia demostrada.",
      "Lee el diálogo en voz alta como Lucía.",
      "Repítelo con tus propias respuestas: nombre, ciudad, trabajo y lo que pides.",
      "Mete una frase salvavidas: Możesz powtórzyć?",
      "Grábate, compáralo con el modelo y revisa los cinco errores típicos.",
      "¿Y ahora? El curso A1 desarrolla cada uno de estos temas, empezando por la unidad 1.",
    ]),
    sum(
      [
        ["Czy to miejsce jest wolne?", "¿Está libre este sitio?"],
        ["Jesteś na wakacjach?", "¿Estás de vacaciones?"],
        ["Chcę uczyć się polskiego.", "Quiero aprender polaco."],
        ["Chcesz coś do picia?", "¿Quieres algo de beber?"],
        [
          "Przepraszam, nie rozumiem. Wolniej, proszę.",
          "Perdón, no entiendo. Más despacio, por favor.",
        ],
        ["Jak jest … po polsku?", "¿Cómo se dice … en polaco?"],
      ],
      [
        "mantener una conversación sencilla del saludo a la despedida",
        "preguntar y responder por el nombre, el origen y el trabajo",
        "ofrecer algo de beber y pedir",
        "pedir que te repitan o que hablen más despacio",
        "evitar los cinco errores más típicos de los hispanohablantes",
      ],
    ),
  ],
);

// ── EXERCISES ───────────────────────────────────────────────────────────────────────────────────
const [k1, k2, k3, k4, k5, k6, k7] = [L1, L2, L3, L4, L5, L6, L7].map((id) =>
  kit(0, id, 100, COURSE),
);

// Day 1
k1.mc(
  "pl-es-day-1-listen-from",
  "perceive",
  "Diálogo: ¿de dónde es Lucía?",
  "Jestem z Hiszpanii, z Sewilli.",
  ["De Sevilla.", "De Madrid.", "De Cracovia."],
);
k1.tf(
  "pl-es-day-1-listen-tomek",
  "perceive",
  "Diálogo: Tomek es de Varsovia.",
  "Tomek: Jestem z Krakowa.",
  false,
);
k1.mc(
  "pl-es-day-1-evening",
  "connect",
  "Son las nueve de la noche y entras en un restaurante. ¿Cómo saludas?",
  "Al llegar por la noche: dobry wieczór.",
  ["Dobry wieczór.", "Dobranoc.", "Dzień dobry."],
);
k1.match(
  "pl-es-day-1-match",
  "connect",
  "Une cada palabra con su traducción.",
  "Proszę sirve para por favor y para de nada.",
  [
    ["Dziękuję.", "Gracias."],
    ["Przepraszam.", "Perdón."],
    ["Do widzenia.", "Adiós (formal)."],
    ["Na razie!", "¡Hasta luego!"],
  ],
);
k1.mc(
  "pl-es-day-1-imie",
  "structure",
  "¿Cómo dices «me llamo Ana»?",
  "Literalmente «tengo de nombre Ana».",
  ["Mam na imię Ana.", "Jestem na imię Ana.", "Ja imię Ana."],
);
k1.mc(
  "pl-es-day-1-z",
  "structure",
  "¿Cómo dices «soy de España»?",
  "Origen: z + país (cambia de forma).",
  ["Jestem z Hiszpanii.", "Jestem Hiszpania.", "Jestem de Hiszpanii."],
);
k1.mc(
  "pl-es-day-1-pani",
  "structure",
  "¿Cómo te diriges con educación a una señora desconocida?",
  "Trato formal: pani (señora), con el verbo en tercera persona.",
  ["Pani", "Ty", "Wy"],
);
k1.tf(
  "pl-es-day-1-pronoun",
  "structure",
  "En polaco el pronombre ja suele omitirse: Jestem Tomek.",
  "Como en español, la forma del verbo ya dice quién es.",
  true,
);
k1.mc(
  "pl-es-day-1-sound-l",
  "sound",
  "¿Cómo suena la ł de miło?",
  "Ł suena como la u de «huevo»: [miwo].",
  ["Como la u de «huevo».", "Como la l española.", "Como la ll de «llave»."],
);
k1.mc(
  "pl-es-day-1-culture",
  "culture",
  "Cultura: ¿cómo se saluda normalmente a alguien a quien acabas de conocer en Polonia?",
  "Con un apretón de manos; los besos, para familia y amigos.",
  ["Con un apretón de manos.", "Con dos besos.", "Con una reverencia."],
);
k1.ta(
  "pl-es-day-1-translate",
  "transform",
  "Escribe en polaco: Soy de España.",
  "Jestem z Hiszpanii.",
  ["Jestem z Hiszpanii."],
);
k1.write(
  "pl-es-day-1-write",
  "express",
  "Escribe tres o cuatro frases: saluda, preséntate, di de dónde eres y pregunta el nombre a tu interlocutor.",
  "Cześć! / Dzień dobry, mam na imię…, jestem z…, jak masz na imię?",
  "Dzień dobry! Mam na imię Carlos. Jestem z Hiszpanii, z Walencji. Jak masz na imię?",
  ["saludo", "nombre", "origen", "pregunta"],
  8,
  40,
  4,
);

// Day 2
k2.mc(
  "pl-es-day-2-listen-tired",
  "perceive",
  "Diálogo: ¿cómo está Kasia?",
  "Jestem trochę zmęczona.",
  ["Un poco cansada.", "Enferma.", "Muy contenta."],
);
k2.mc(
  "pl-es-day-2-listen-sister",
  "perceive",
  "Diálogo: ¿dónde está la hermana de Kasia?",
  "Jest w Gdańsku.",
  ["En Gdańsk.", "En Madrid.", "En Cracovia."],
);
k2.match(
  "pl-es-day-2-match",
  "connect",
  "Une cada forma con su traducción.",
  "Jestem = soy / estoy; mam = tengo; chcę = quiero.",
  [
    ["jestem", "soy / estoy"],
    ["mam", "tengo"],
    ["chcę", "quiero"],
    ["są", "son / están"],
  ],
);
k2.mc("pl-es-day-2-jestes", "connect", "¿Cuál es la forma de być para ty?", "Ty jesteś.", [
  "jesteś",
  "jest",
  "jestem",
]);
k2.mc(
  "pl-es-day-2-age",
  "structure",
  "¿Cómo dices «tengo treinta años»?",
  "La edad se tiene: mieć.",
  ["Mam trzydzieści lat.", "Jestem trzydzieści lat.", "Mam trzydzieści."],
);
k2.mc(
  "pl-es-day-2-zmeczona",
  "structure",
  "Una mujer dice que está cansada. ¿Qué dice?",
  "El adjetivo concuerda: zmęczona.",
  ["Jestem zmęczona.", "Jestem zmęczony.", "Mam zmęczona."],
);
k2.gap(
  "pl-es-day-2-gap",
  "structure",
  "Completa con jestem, mam o chcę.",
  "Ser / estar → jestem; tener → mam; querer → chcę.",
  "___ w Krakowie, ___ dużo pracy i ___ kawę.",
  [["jestem"], ["mam"], ["chcę"]],
);
k2.tf(
  "pl-es-day-2-byc",
  "structure",
  "En polaco hay que elegir entre dos verbos para «ser» y «estar», como en español.",
  "No: być sirve para los dos.",
  false,
);
k2.mc(
  "pl-es-day-2-sound",
  "sound",
  "¿Dónde va el acento en jesteśmy?",
  "Regla general: penúltima sílaba.",
  ["jes-TEŚ-my", "JES-teś-my", "jes-teś-MY"],
);
k2.mc(
  "pl-es-day-2-culture",
  "culture",
  "Cultura: ¿qué bebida es muy habitual en las oficinas polacas, además del café?",
  "El té (herbata), a menudo con limón.",
  ["El té.", "El mate.", "La horchata."],
);
k2.ta(
  "pl-es-day-2-translate",
  "transform",
  "Escribe en polaco: No tengo tiempo.",
  "Nie mam czasu.",
  ["Nie mam czasu."],
);
k2.write(
  "pl-es-day-2-write",
  "express",
  "Escribe cuatro frases sobre ti con jestem, mam y chcę (una de ellas con nie).",
  "Jestem z…, jestem w…, mam… lat, chcę…, nie…",
  "Jestem z Meksyku. Teraz jestem w Warszawie. Mam dwadzieścia pięć lat. Chcę mieszkać w Polsce, ale nie mam dużo czasu.",
  ["jestem", "mam", "chcę", "nie"],
  12,
  45,
  4,
);

// Day 3
k3.mc(
  "pl-es-day-3-listen-where",
  "perceive",
  "Diálogo: ¿dónde está la estación?",
  "Tam, na prawo.",
  ["Allí, a la derecha.", "Aquí, a la izquierda.", "Muy lejos."],
);
k3.mc(
  "pl-es-day-3-listen-price",
  "perceive",
  "Diálogo: ¿cuánto cuesta más o menos el billete?",
  "Chyba trzydzieści złotych.",
  ["Unos 30 złotys.", "Unos 13 złotys.", "Unos 300 złotys."],
);
k3.match(
  "pl-es-day-3-match",
  "connect",
  "Une cada palabra interrogativa con su traducción.",
  "Gdzie = dónde; kiedy = cuándo; ile = cuánto.",
  [
    ["gdzie?", "¿dónde?"],
    ["kiedy?", "¿cuándo?"],
    ["ile?", "¿cuánto?"],
    ["kto?", "¿quién?"],
  ],
);
k3.mc("pl-es-day-3-jutro", "connect", "¿Qué significa jutro?", "Jutro = mañana; dzisiaj = hoy.", [
  "Mañana.",
  "Hoy.",
  "Ahora.",
]);
k3.mc(
  "pl-es-day-3-czy",
  "structure",
  "¿Cómo conviertes «Masz czas» en una pregunta clara?",
  "Czy al principio convierte la frase en pregunta de sí / no.",
  ["Czy masz czas?", "Co masz czas?", "Gdzie masz czas?"],
);
k3.mc(
  "pl-es-day-3-sign",
  "structure",
  "¿Qué frase está bien escrita?",
  "En polaco no hay signo ¿ al principio.",
  ["Gdzie jest dworzec?", "¿Gdzie jest dworzec?", "¿Gdzie jest dworzec"],
);
k3.mc(
  "pl-es-day-3-prosze",
  "structure",
  "Alguien te dice Dziękuję! ¿Qué respondes?",
  "La respuesta a dziękuję es proszę.",
  ["Proszę.", "Przepraszam.", "Do widzenia."],
);
k3.mc(
  "pl-es-day-3-ile",
  "structure",
  "Quieres saber el precio. ¿Qué preguntas?",
  "Precio: ile kosztuje?",
  ["Ile kosztuje?", "Kiedy kosztuje?", "Gdzie kosztuje?"],
);
k3.tf(
  "pl-es-day-3-sound",
  "sound",
  "Las preguntas con czy suben al final, como en español.",
  "Sí: Czy masz czas? ↗",
  true,
);
k3.mc(
  "pl-es-day-3-culture",
  "culture",
  "Cultura: ¿qué NO significa proszę?",
  "Proszę: por favor, de nada, aquí tiene, ¿perdón?… pero no «adiós».",
  ["Adiós.", "Por favor.", "Aquí tiene."],
);
k3.ta(
  "pl-es-day-3-translate",
  "transform",
  "Escribe en polaco: ¿Dónde está la estación?",
  "Gdzie jest dworzec?",
  ["Gdzie jest dworzec?"],
);
k3.write(
  "pl-es-day-3-write",
  "express",
  "Escribe cinco preguntas con palabras interrogativas distintas (sin el signo ¿) y respuestas cortas.",
  "Co…?, kto…?, gdzie…?, kiedy…?, ile…?",
  "Gdzie jest hotel? — Tam. Kiedy jest pociąg? — Jutro. Ile kosztuje kawa? — Dziesięć złotych. Kto to jest? — To jest Tomek. Co to jest? — To jest sernik.",
  ["cinco preguntas distintas", "sin ¿", "respuestas cortas"],
  15,
  60,
  5,
);

// Day 4
k4.mc(
  "pl-es-day-4-listen-order",
  "perceive",
  "Diálogo: ¿qué pide Lucía?",
  "Kawę z mlekiem, sernik i wodę niegazowaną.",
  [
    "Café con leche, tarta de queso y agua sin gas.",
    "Té, cerveza y un pastel.",
    "Café solo y agua con gas.",
  ],
);
k4.mc(
  "pl-es-day-4-listen-price",
  "perceive",
  "Diálogo: ¿cuánto paga Lucía?",
  "Razem trzydzieści dwa złote.",
  ["32 zł", "23 zł", "12 zł"],
);
k4.match(
  "pl-es-day-4-match",
  "connect",
  "Une cada palabra con su traducción.",
  "Piwo = cerveza; sok = zumo; sernik = tarta de queso.",
  [
    ["piwo", "la cerveza"],
    ["sok", "el zumo"],
    ["sernik", "la tarta de queso"],
    ["herbata", "el té"],
  ],
);
k4.mc(
  "pl-es-day-4-wynos",
  "connect",
  "La camarera pregunta Na miejscu czy na wynos? ¿Qué te pregunta?",
  "Na miejscu = aquí; na wynos = para llevar.",
  ["Si es para tomar aquí o para llevar.", "Si pagas con tarjeta.", "Si quieres azúcar."],
);
k4.mc(
  "pl-es-day-4-kawe",
  "structure",
  "Completa: Poproszę ___ z mlekiem.",
  "Femenino en -a → -ę después de poproszę.",
  ["kawę", "kawa", "kawy"],
);
k4.mc(
  "pl-es-day-4-sok",
  "structure",
  "Completa: Poproszę ___ pomarańczowy.",
  "Sok es masculino y de cosa: no cambia.",
  ["sok", "soka", "sokę"],
);
k4.mc("pl-es-day-4-gender", "structure", "¿De qué género es ciastko?", "Termina en -o: neutro.", [
  "Neutro.",
  "Femenino.",
  "Masculino.",
]);
k4.tf(
  "pl-es-day-4-articles",
  "structure",
  "En polaco hay artículos como «el» y «una».",
  "No: kawa es «café», «un café» y «el café».",
  false,
);
k4.mc("pl-es-day-4-sound", "sound", "¿Cómo suena złoty?", "Ł como u: [zuoty].", [
  "[zuoty]",
  "[zloty]",
  "[slo-ti]",
]);
k4.mc(
  "pl-es-day-4-culture",
  "culture",
  "Cultura: ¿qué es BLIK?",
  "Un sistema polaco de pago con código desde la app del banco.",
  ["Un sistema de pago por móvil.", "Un tipo de café.", "Una moneda."],
);
k4.ta(
  "pl-es-day-4-translate",
  "transform",
  "Escribe en polaco: ¿Puedo pagar con tarjeta?",
  "Mogę zapłacić kartą?",
  ["Mogę zapłacić kartą?", "Czy mogę zapłacić kartą?"],
);
k4.write(
  "pl-es-day-4-write",
  "express",
  "Escribe un diálogo corto en una cafetería (4–6 réplicas): pides dos cosas, contestas si es para llevar, preguntas el precio y pagas con tarjeta.",
  "Co dla pani / pana?, poproszę… (-ę), na miejscu / na wynos, ile płacę?, mogę zapłacić kartą?",
  "—Dzień dobry, co dla pana? —Poproszę herbatę i ciastko. —Na miejscu czy na wynos? —Na wynos. Ile płacę? —Dwadzieścia złotych. —Mogę zapłacić kartą? —Tak, oczywiście.",
  ["pedido con acusativo", "para llevar o aquí", "precio y pago"],
  15,
  60,
  5,
);

// Day 5
k5.mc(
  "pl-es-day-5-listen-job",
  "perceive",
  "Diálogo: ¿dónde trabaja Ola?",
  "Pracuję w szkole. Jestem nauczycielką.",
  ["En un colegio.", "En una oficina.", "En un hotel."],
);
k5.mc(
  "pl-es-day-5-listen-morning",
  "perceive",
  "Diálogo: ¿a qué hora se levanta Javier?",
  "Wstaję o siódmej.",
  ["A las siete.", "A las seis.", "A las ocho."],
);
k5.match(
  "pl-es-day-5-match",
  "connect",
  "Une cada palabra con su traducción.",
  "Córka = hija; mąż = marido; rodzice = padres.",
  [
    ["córka", "la hija"],
    ["mąż", "el marido"],
    ["rodzice", "los padres"],
    ["brat", "el hermano"],
  ],
);
k5.mc(
  "pl-es-day-5-rodzenstwo",
  "connect",
  "¿Qué significa Masz rodzeństwo?",
  "Rodzeństwo = hermanos y hermanas en general.",
  ["¿Tienes hermanos?", "¿Tienes hijos?", "¿Tienes padres?"],
);
k5.mc(
  "pl-es-day-5-lubie",
  "structure",
  "Completa: Lubię ___.",
  "Lubię + acusativo: herbata → herbatę.",
  ["herbatę", "herbata", "herbaty"],
);
k5.mc("pl-es-day-5-lubie-inf", "structure", "¿Cómo dices «me gusta leer»?", "Lubię + infinitivo.", [
  "Lubię czytać.",
  "Mi lubi czytać.",
  "Lubię czytam.",
]);
k5.mc(
  "pl-es-day-5-pracuje",
  "structure",
  "¿Cómo dices «trabajo en un hotel»?",
  "Pracuję w + lugar.",
  ["Pracuję w hotelu.", "Pracuję hotel.", "Jestem w hotel pracuję."],
);
k5.tf(
  "pl-es-day-5-gustar",
  "structure",
  "Lubię funciona como «gustar»: cambia según la cosa que gusta (lubię / lubią).",
  "No: lubię concuerda contigo; la cosa es el objeto.",
  false,
);
k5.tf(
  "pl-es-day-5-sound",
  "sound",
  "En polaco ó y u suenan igual.",
  "Sí: córka se pronuncia [tsurka].",
  true,
);
k5.mc(
  "pl-es-day-5-culture",
  "culture",
  "Cultura: ¿cuándo se toma a menudo el obiad, la comida principal, en Polonia?",
  "Por la tarde, después del trabajo, porque la jornada empieza pronto.",
  ["Por la tarde, después del trabajo.", "A medianoche.", "A las diez de la mañana."],
);
k5.ta("pl-es-day-5-translate", "transform", "Escribe en polaco: Me gusta el café.", "Lubię kawę.", [
  "Lubię kawę.",
]);
k5.write(
  "pl-es-day-5-write",
  "express",
  "Escribe una presentación corta (5–6 frases): trabajo, familia, dos cosas que te gustan y tu mañana.",
  "Pracuję w…, mam…, lubię…, nie lubię…, wstaję o…",
  "Mam na imię Sara i jestem z Hiszpanii. Pracuję w hotelu w Madrycie. Mam męża i córkę. Lubię czytać i lubię polskie filmy. Wstaję o siódmej, piję kawę i idę do pracy.",
  ["trabajo", "familia", "gustos", "mañana"],
  25,
  80,
  6,
);

// Day 6
k6.mc(
  "pl-es-day-6-listen-nights",
  "perceive",
  "Diálogo: ¿para cuántas noches es la reserva?",
  "Pokój jednoosobowy na trzy noce.",
  ["Tres.", "Dos.", "Doce."],
);
k6.mc(
  "pl-es-day-6-listen-room",
  "perceive",
  "Diálogo: ¿qué número tiene la habitación?",
  "Pokój numer dwanaście.",
  ["12", "20", "2"],
);
k6.tf(
  "pl-es-day-6-listen-lift",
  "perceive",
  "Diálogo: el ascensor funciona hoy.",
  "Ale winda dzisiaj nie działa.",
  false,
);
k6.match(
  "pl-es-day-6-match-numbers",
  "connect",
  "Une cada número con su nombre.",
  "Del 11 al 19, -naście; las decenas, -dzieścia / -dzieści.",
  [
    ["5", "pięć"],
    ["8", "osiem"],
    ["12", "dwanaście"],
    ["20", "dwadzieścia"],
  ],
);
k6.mc(
  "pl-es-day-6-ale",
  "connect",
  "¿Qué indica la palabra ale?",
  "Ale = pero: después viene un contraste.",
  ["Un contraste (pero).", "Una causa (porque).", "Una suma (también)."],
);
k6.mc("pl-es-day-6-bo", "structure", "¿Qué significa bo?", "Bo = porque.", [
  "Porque.",
  "Pero.",
  "Así que.",
]);
k6.mc(
  "pl-es-day-6-strategy",
  "structure",
  "¿Qué haces en la primera de las tres escuchas?",
  "Escuchas sin texto y te dices de qué va la conversación.",
  [
    "Escucho sin texto y pienso de qué trata.",
    "Leo la transcripción palabra por palabra.",
    "Traduzco cada palabra.",
  ],
);
k6.mc(
  "pl-es-day-6-teen",
  "structure",
  "¿En qué terminan los números del 11 al 19?",
  "Jedenaście, dwanaście, trzynaście…",
  ["En -naście.", "En -dzieści.", "En -set."],
);
k6.mc("pl-es-day-6-sound", "sound", "¿Cómo suena chleb?", "Al final la b se ensordece: [chlep].", [
  "[chlep]",
  "[chleb] con b sonora",
  "[kleb]",
]);
k6.mc(
  "pl-es-day-6-culture",
  "culture",
  "Cultura: ¿a qué hora suelen cenar los polacos?",
  "La kolacja, ligera, hacia las 19:00.",
  ["Hacia las 19:00.", "Hacia las 23:00.", "Hacia las 16:00."],
);
k6.ta(
  "pl-es-day-6-translate",
  "transform",
  "Escribe en polaco: No pasa nada.",
  "Nic nie szkodzi.",
  ["Nic nie szkodzi."],
);
k6.write(
  "pl-es-day-6-write",
  "express",
  "Escribe en polaco los números del 1 al 12 y después tu número de teléfono inventado, cifra a cifra.",
  "jeden, dwa, trzy… dwanaście; el teléfono cifra a cifra.",
  "jeden, dwa, trzy, cztery, pięć, sześć, siedem, osiem, dziewięć, dziesięć, jedenaście, dwanaście. Mój numer: sześć, zero, zero, jeden, dwa, trzy, cztery, pięć, sześć.",
  ["del 1 al 12", "un número de teléfono"],
  12,
  60,
  4,
);

// Day 7
k7.mc(
  "pl-es-day-7-listen-week",
  "perceive",
  "Diálogo: ¿cuánto tiempo está Lucía en Cracovia?",
  "Jestem tu tydzień.",
  ["Una semana.", "Un mes.", "Dos días."],
);
k7.mc(
  "pl-es-day-7-listen-order",
  "perceive",
  "Diálogo: ¿qué pide Lucía?",
  "Poproszę herbatę z cytryną.",
  ["Té con limón.", "Café con leche.", "Una cerveza."],
);
k7.mc(
  "pl-es-day-7-wolniej",
  "connect",
  "Te hablan demasiado rápido. ¿Qué dices?",
  "Wolniej = más despacio.",
  ["Wolniej, proszę.", "Szybciej, proszę.", "Na razie, proszę."],
);
k7.match(
  "pl-es-day-7-match",
  "connect",
  "Une cada frase con su traducción.",
  "Nie rozumiem = no entiendo; możesz powtórzyć? = ¿puedes repetir?",
  [
    ["Nie rozumiem.", "No entiendo."],
    ["Możesz powtórzyć?", "¿Puedes repetir?"],
    ["Co znaczy…?", "¿Qué significa…?"],
    ["Mówię trochę po polsku.", "Hablo un poco de polaco."],
  ],
);
k7.mc(
  "pl-es-day-7-fix-age",
  "structure",
  "Corrige: Jestem dwadzieścia lat.",
  "La edad: mam … lat.",
  ["Mam dwadzieścia lat.", "Jestem dwadzieścia lata.", "Mam dwadzieścia roku."],
);
k7.mc(
  "pl-es-day-7-fix-kawe",
  "structure",
  "Corrige: Poproszę herbata.",
  "Acusativo: herbata → herbatę.",
  ["Poproszę herbatę.", "Poproszę herbaty.", "Poproszę herbato."],
);
k7.mc("pl-es-day-7-fix-z", "structure", "Corrige: Jestem Meksyk.", "Origen: z + país.", [
  "Jestem z Meksyku.",
  "Jestem w Meksyk.",
  "Jestem de Meksyk.",
]);
k7.mc("pl-es-day-7-fix-lubie", "structure", "Corrige: Lubię kawa.", "Lubię + acusativo.", [
  "Lubię kawę.",
  "Lubię kawy.",
  "Lubi mi kawa.",
]);
k7.mc(
  "pl-es-day-7-sound",
  "sound",
  "¿Dónde va el acento en rozumiem?",
  "Penúltima sílaba: ro-ZU-miem.",
  ["ro-ZU-miem", "RO-zu-miem", "ro-zu-MIEM"],
);
k7.tf(
  "pl-es-day-7-culture",
  "culture",
  "Cultura: la técnica de imaginar el lugar antes de hablar tiene eficacia científica demostrada.",
  "No: a muchas personas les ayuda, pero no está demostrada científicamente.",
  false,
);
k7.ta(
  "pl-es-day-7-translate",
  "transform",
  "Escribe en polaco: Perdón, no entiendo.",
  "Przepraszam, nie rozumiem.",
  ["Przepraszam, nie rozumiem."],
);
k7.write(
  "pl-es-day-7-write",
  "express",
  "Escribe tu propia versión de la conversación con Ola (8–10 réplicas): saludo, nombre, origen, trabajo, qué pides y despedida.",
  "Czy to miejsce jest wolne?, mam na imię…, jestem z…, pracuję w…, poproszę…, miło mi, na razie",
  "—Cześć! Czy to miejsce jest wolne? —Tak, proszę. —Jestem Ola. A ty? —Mam na imię Pablo. Jestem z Hiszpanii. —Gdzie pracujesz? —Pracuję w szkole. A ty? —W biurze. Chcesz coś do picia? —Tak, poproszę kawę. —Miło mi, Pablo! —Mnie też miło. Na razie!",
  ["saludo", "nombre y origen", "trabajo", "pedido", "despedida"],
  30,
  100,
  8,
);

console.log(
  "unit 0",
  [k1, k2, k3, k4, k5, k6, k7].reduce((n, k) => n + k.save(), 0),
  "total",
  renumber(0, COURSE),
);

planImages(
  [
    "a young woman and a young man shake hands next to a small café table",
    "a tired young woman at an office desk with a laptop while a male colleague offers her a cup of coffee",
    "a young woman with a backpack and a folded paper map asks an elderly woman for directions on a street with old townhouses",
    "a young woman at a café counter while a waitress serves her a coffee and a slice of cheesecake",
    "a young man talks on a video call from his laptop with a smiling woman on the screen",
    "a young woman with a suitcase at a hostel reception desk while the receptionist hands her a key",
    "a young woman sitting at a table on a sunny café terrace in an old market square while another young woman asks if she can sit down",
  ].map((scene, i) => ({
    asset: `a1-pl-u0-day${String(i + 1)}.png`,
    prompt: `${scene}, warm friendly mood, no text, no letters, no numbers, no signs, no logos`,
  })),
);
