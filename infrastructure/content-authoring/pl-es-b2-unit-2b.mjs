// Polish for Spanish speakers — B2 unit 2B (Chciałam, żeby mnie rozumieli: past feelings with że, żeby for wish / purpose /
// doubt, nie sądziłam, żeby) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-2b.mjs
// No image block until b2-u2-boxes.webp (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(2, "pl-es-b2-unit-2-frustrations", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u2b-listen-notebook",
  "perceive",
  "Diálogo: ¿qué encuentra Tomek en las cajas?",
  "„Słowa, których nie rozumiem”.",
  ["El cuaderno de Lucía de su primer mes.", "Fotos de Valencia.", "El contrato de Varsovia."],
);
b.mc(
  "pl-es-b2-u2b-listen-endings",
  "perceive",
  "Diálogo: ¿qué agobiaba a Lucía al principio?",
  "Przerażało mnie, że…",
  [
    "Que el polaco tuviera tantas terminaciones.",
    "Que hiciera tanto frío.",
    "Que tuviera mucho trabajo.",
  ],
);
b.mc(
  "pl-es-b2-u2b-listen-tram",
  "perceive",
  "Diálogo: ¿qué descubrió Lucía en el tranvía?",
  "Zupełnie inaczej niż w podręczniku.",
  [
    "Que la gente hablaba muy distinto al libro.",
    "Que nadie hablaba.",
    "Que todos hablaban español.",
  ],
);
b.mc(
  "pl-es-b2-u2b-listen-smile",
  "perceive",
  "Diálogo: ¿qué le molestaba a Lucía?",
  "Denerwowało mnie, że…",
  ["Que nadie sonriera.", "Que todos la miraran.", "Que el tranvía llegara tarde."],
);
b.tf(
  "pl-es-b2-u2b-listen-now",
  "perceive",
  "Diálogo: ahora esos recuerdos todavía le molestan a Lucía.",
  "Teraz mnie to śmieszy.",
  false,
);
b.mc(
  "pl-es-b2-u2b-listen-warsaw",
  "perceive",
  "Diálogo: ¿por qué Lucía no está segura de que no necesitará el cuaderno?",
  "Słyszałam, że…",
  [
    "Porque ha oído que en Varsovia hablan aún más rápido.",
    "Porque allí hablan otro idioma.",
    "Porque ha perdido el diccionario.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b2-u2b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["dziwi mnie", "me extraña"],
    ["śmieszy mnie", "me hace gracia"],
    ["obcy", "desconocido"],
    ["przydać się", "servir, ser útil"],
  ],
);
b.mc(
  "pl-es-b2-u2b-case",
  "connect",
  "«Me molesta el ruido.» ¿Qué eliges?",
  "La persona en acusativo.",
  ["Denerwuje mnie hałas.", "Denerwuje mi hałas.", "Denerwuję się hałas."],
);
b.mc(
  "pl-es-b2-u2b-stara-bieda",
  "connect",
  "Te preguntan Co słychać? y respondes Stara bieda. ¿Qué quieres decir?",
  "Una broma.",
  ["«Lo de siempre», en broma.", "«Soy muy pobre», en serio.", "«Estoy enfermo»."],
);
b.tf(
  "pl-es-b2-u2b-przyda",
  "connect",
  "Zeszyt już ci się nie przyda significa «el cuaderno ya no te servirá».",
  "Przydać się + dativo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u2b-feeling-ze",
  "structure",
  "«Me molestaba que nadie sonriera.» ¿Qué eliges?",
  "Sentimiento: że + indicativo.",
  [
    "Denerwowało mnie, że nikt się nie uśmiechał.",
    "Denerwowało mnie, żeby nikt się nie uśmiechał.",
    "Denerwowało mnie, że nikt by się nie uśmiechał.",
  ],
);
b.mc(
  "pl-es-b2-u2b-wish-zeby",
  "structure",
  "«Quería que me hablarais en polaco» (mujer). ¿Qué eliges?",
  "Deseo sobre otros: żeby.",
  [
    "Chciałam, żebyście mówili do mnie po polsku.",
    "Chciałam, że mówicie do mnie po polsku.",
    "Chciałam, żebyście mówicie do mnie po polsku.",
  ],
);
b.match(
  "pl-es-b2-u2b-match-ze-zeby",
  "structure",
  "Une cada principio con su continuación.",
  "Że o żeby.",
  [
    ["Zdziwiło mnie,", "że sklepy są zamknięte."],
    ["Mówiłam wolno,", "żeby mnie zrozumieli."],
    ["Chciałam,", "żeby mama przyjechała."],
    ["Cieszyłam się,", "że mama przyjechała."],
  ],
);
b.gap(
  "pl-es-b2-u2b-gap-ze-zeby",
  "structure",
  "Completa con że o żeby.",
  "Hecho o deseo / fin.",
  "Dziwiło mnie, ___ nikt nie mówi po hiszpańsku. Prosiłam, ___ mówili wolniej. Kupiłam słownik, ___ wszystko sprawdzać.",
  [["że"], ["żeby"], ["żeby"]],
);
b.mc(
  "pl-es-b2-u2b-purpose",
  "structure",
  "«Hablaba despacio para que me entendieran.» ¿Qué eliges?",
  "Fin con otro sujeto.",
  [
    "Mówiłam wolno, żeby mnie zrozumieli.",
    "Mówiłam wolno, że mnie zrozumieli.",
    "Mówiłam wolno, żeby mnie zrozumieją.",
  ],
);
b.mc(
  "pl-es-b2-u2b-same-subject",
  "structure",
  "«Lo hacíamos para ayudarte.» ¿Qué eliges?",
  "Mismo sujeto: żeby + infinitivo.",
  [
    "Robiliśmy to, żeby ci pomóc.",
    "Robiliśmy to, żebyśmy ci pomogli.",
    "Robiliśmy to, że ci pomożemy.",
  ],
);
b.gap(
  "pl-es-b2-u2b-gap-doubt",
  "structure",
  "Completa con żeby + pasado: yo (mujer) poczuć się, to być, ty (hombre) zdać.",
  "Nie sądziłam, żeby…",
  "Nie sądziłam, ___ się tu jak w domu. Nie wierzyłam, ___ możliwe. Wątpiłam, ___ ten egzamin.",
  [["żebym poczuła"], ["żeby to było"], ["żebyś zdał"]],
);
b.mc(
  "pl-es-b2-u2b-doubt",
  "structure",
  "«No creía que fuera tan difícil» (mujer). ¿Qué frase es correcta?",
  "Opinión negada + żeby.",
  [
    "Nie sądziłam, żeby to było takie trudne.",
    "Nie sądziłam, żebym to było takie trudne.",
    "Nie sądziłam, żeby to jest takie trudne.",
  ],
);
b.tf(
  "pl-es-b2-u2b-doubt-ze",
  "structure",
  "Tras nie sądziłam también es correcto że: Nie sądziłam, że to będzie takie trudne.",
  "Las dos formas.",
  true,
);
b.tf(
  "pl-es-b2-u2b-every-subj",
  "structure",
  "Cada subjuntivo español se traduce al polaco con żeby.",
  "Sentimientos: że.",
  false,
);
b.order(
  "pl-es-b2-u2b-order-feeling",
  "structure",
  "Ordena: Me sorprendió que contestaran en inglés.",
  "Zdziwiło mnie, że…",
  ["Zdziwiło mnie,", "że odpowiadali", "po angielsku."],
);
b.order(
  "pl-es-b2-u2b-order-wish",
  "structure",
  "Ordena: Le pedía a mi amiga que llamara por mí.",
  "Prosić + acusativo + żeby.",
  ["Prosiłam koleżankę,", "żeby dzwoniła", "za mnie."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u2b-to-past",
  "transform",
  "Pasa al pasado: Denerwuje mnie, że sąsiedzi hałasują. → Kiedyś…",
  "Denerwowało mnie, że…",
  ["Kiedyś denerwowało mnie, że sąsiedzi hałasowali."],
);
b.ta(
  "pl-es-b2-u2b-to-zeby",
  "transform",
  "Une con żeby (mujer que habla): Chciałam czegoś. Przyjaciele mnie odwiedzali.",
  "Chciałam, żeby…",
  ["Chciałam, żeby przyjaciele mnie odwiedzali."],
);
b.ta(
  "pl-es-b2-u2b-to-doubt",
  "transform",
  "Niega la opinión con żeby (hombre que habla): Sądziłem, że to jest możliwe. → Nie sądziłem…",
  "Nie sądziłem, żeby…",
  ["Nie sądziłem, żeby to było możliwe."],
);
b.ta(
  "pl-es-b2-u2b-translate-surprised",
  "transform",
  "Dilo en polaco: Me sorprendió que las tiendas estuvieran cerradas el domingo.",
  "Zdziwiło mnie, że…",
  [
    "Zdziwiło mnie, że sklepy były zamknięte w niedzielę.",
    "Zdziwiło mnie, że w niedzielę sklepy były zamknięte.",
  ],
);
b.ta(
  "pl-es-b2-u2b-fix-zeby",
  "transform",
  "Corrige el error: Martwiło mnie, żeby szef był zły.",
  "Sentimiento: że.",
  ["Martwiło mnie, że szef był zły."],
);
b.ta(
  "pl-es-b2-u2b-fix-purpose",
  "transform",
  "Corrige el error: Wytłumaczyłem ci to, że zrozumiałeś.",
  "Fin: żeby + pasado.",
  ["Wytłumaczyłem ci to, żebyś zrozumiał."],
);
// SONAR
b.mc(
  "pl-es-b2-u2b-sound-stress",
  "sound",
  "¿Dónde va el acento en denerwowało?",
  "Penúltima sílaba.",
  ["de-ner-wo-WA-ło", "DE-ner-wo-wa-ło", "de-ner-wo-wa-ŁO"],
);
b.mc(
  "pl-es-b2-u2b-sound-complaint",
  "sound",
  "Al contar una queja, ¿qué hace la voz?",
  "La palabra clave.",
  [
    "Sube en la palabra clave y baja al final.",
    "Sube al final, como una pregunta.",
    "Se queda plana.",
  ],
);
b.tf(
  "pl-es-b2-u2b-sound-przeciez",
  "sound",
  "Partículas como no tak… o przecież… al principio suavizan la queja.",
  "Partículas.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u2b-culture-co-slychac",
  "culture",
  "Texto: ¿qué le sorprendió a la autora de la pregunta Co słychać?",
  "Naprawdę opowiadają…",
  [
    "Que la gente cuente de verdad sus problemas.",
    "Que nadie la haga nunca.",
    "Que se conteste siempre «bien».",
  ],
);
b.mc(
  "pl-es-b2-u2b-culture-mother",
  "culture",
  "Texto: ¿qué le pasa a la autora cuando va a Valencia?",
  "Za mało się uśmiecham.",
  [
    "Su madre cree que le pasa algo porque sonríe poco.",
    "Ya no entiende el español.",
    "Se queja del calor.",
  ],
);
b.tf(
  "pl-es-b2-u2b-culture-narzekanie",
  "culture",
  "Para los polacos, quejarse en una charla es señal de que alguien es muy infeliz.",
  "Un ritual social.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b2-u2b-write-shock",
  "express",
  "Cuenta en polaco tus primeras semanas en un lugar nuevo: qué te molestaba, qué te sorprendía y qué querías de los demás.",
  "Comprueba: denerwowało / zdziwiło mnie, że + indicativo; chciałem / chciałam, żeby + pasado; żeby para un fin; nie sądziłem, żeby…",
  "Kiedy zaczęłam pracować w Gdańsku, wszystko było dla mnie trudne. Zdziwiło mnie, że ludzie jedzą obiad o piętnastej, i denerwowało mnie, że w grudniu tak wcześnie robi się ciemno. Chciałam, żeby koledzy mówili do mnie po polsku, ale często przechodzili na angielski. Zapisałam się na kurs, żeby lepiej rozumieć zebrania. Nie sądziłam, żebym szybko się przyzwyczaiła, a jednak teraz mnie to śmieszy.",
  ["denerwowało / zdziwiło mnie, że", "chciałam, żeby", "żeby (fin)", "nie sądziłam, żeby"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u2b-write-email",
  "express",
  "Escribe a un amigo sobre un viaje decepcionante: qué esperabas, qué te molestó y qué hiciste para arreglarlo.",
  "Comprueba: myślałem / myślałam, że…; zdenerwowało mnie, że…; poprosiłem, żeby…; tono informal.",
  "Cześć, Kasiu! Wróciłam już z Lizbony. Myślałam, że będzie słońce, a padało przez cztery dni. Bardzo zdenerwowało mnie, że pokój w hotelu nie był gotowy i nikt nas nie przeprosił. Poprosiłam dyrektora, żeby dał nam inny pokój, i w końcu go zmienili bez dopłaty. Nie sądziłam, żeby to było możliwe, ale kolacja w Alfamie wszystko naprawiła. Zadzwonię w niedzielę! Buziaki, Lucía",
  ["myślałam, że", "zdenerwowało mnie, że", "poprosiłam, żeby", "nie sądziłam, żeby"],
  50,
  110,
  9,
);
console.log("B2 2B", b.save(), "unit 2 total", renumber(2, PL));
