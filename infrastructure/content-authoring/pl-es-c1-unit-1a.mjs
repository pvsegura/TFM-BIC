// Polish for Spanish speakers — C1 unit 1A (No i wtedy… telling an anecdote: aspect in the past, the narrative present
// with imperfective verbs only, narrative markers, po + locative) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-1a.mjs
// Images are supplied by the owner (no paid API) and asked for at the end of C1: no image block until
// c1-u1-tram-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(1, "pl-es-c1-unit-1-anecdotes", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u1a-listen-from",
  "perceive",
  "Diálogo: ¿de dónde volvía Lucía el viernes?",
  "Z urodzin…",
  ["Del cumpleaños de Ewa.", "De la oficina, muy tarde.", "De una cena en casa de Kasia."],
);
b.mc(
  "pl-es-c1-u1a-listen-why",
  "perceive",
  "Diálogo: ¿por qué se durmió Lucía?",
  "Było ciepło i cicho.",
  [
    "Estaba cansada y en el tranvía hacía calorcito y había silencio.",
    "Había bebido demasiado en la fiesta.",
    "El viaje era muy largo, de dos horas.",
  ],
);
b.mc(
  "pl-es-c1-u1a-listen-woke",
  "perceive",
  "Diálogo: ¿dónde se despertó Lucía?",
  "Same tramwaje.",
  [
    "En la cochera de los tranvías.",
    "En la última parada, en un barrio desconocido.",
    "En el mismo sitio donde había subido.",
  ],
);
b.tf(
  "pl-es-c1-u1a-listen-scared",
  "perceive",
  "Diálogo: el conductor se asustó mucho al ver a Lucía.",
  "Gdzie tam!",
  false,
);
b.mc(
  "pl-es-c1-u1a-listen-driver",
  "perceive",
  "Diálogo: ¿qué hizo el conductor al final?",
  "Taksówka.",
  [
    "Le pidió un taxi y esperó con ella hasta que llegó.",
    "La llevó a casa en su coche.",
    "Llamó a Kasia para que fuera a buscarla.",
  ],
);
b.mc("pl-es-c1-u1a-listen-monday", "perceive", "Diálogo: ¿qué pasó el lunes?", "W poniedziałek…", [
  "Toda la empresa ya conocía la historia.",
  "Lucía llegó tarde al trabajo.",
  "Lucía se compró un coche.",
]);
// CONECTAR
b.match(
  "pl-es-c1-u1a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["zajezdnia", "cochera de tranvías"],
    ["motorniczy", "conductor de tranvía"],
    ["westchnąć", "suspirar"],
    ["płakać ze śmiechu", "llorar de risa"],
  ],
);
b.mc(
  "pl-es-c1-u1a-gdzie-tam",
  "connect",
  "¿Qué significa Gdzie tam! como respuesta a I co, wystraszył się??",
  "No pregunta por un lugar.",
  ["¡Qué va!", "¿Dónde estaba?", "¡Por ahí!"],
);
b.tf(
  "pl-es-c1-u1a-nie-mow",
  "connect",
  "Nie mów! significa que el oyente quiere que dejes de hablar.",
  "Reacción del oyente.",
  false,
);
b.mc(
  "pl-es-c1-u1a-historia-z",
  "connect",
  "¿Cómo se dice «lo del tranvía» en polaco?",
  "Historia z + instrumental.",
  ["historia z tramwajem", "historia o tramwaj", "historia od tramwaju"],
);
// ESTRUCTURAR
b.match(
  "pl-es-c1-u1a-match-forms",
  "structure",
  "Une cada forma con su papel en la anécdota.",
  "Las herramientas del narrador.",
  [
    ["wracałam", "fondo"],
    ["popatrzył", "hecho terminado"],
    ["budzę się", "clímax en presente"],
    ["już wysiedli", "lo que ya había pasado"],
  ],
);
b.mc(
  "pl-es-c1-u1a-which-present",
  "structure",
  "¿Qué frase está en presente narrativo?",
  "Presente sobre el pasado.",
  ["Wyglądam przez okno: wszędzie tramwaje.", "Byłam zmęczona.", "Popatrzył na mnie i westchnął."],
);
b.mc(
  "pl-es-c1-u1a-zasne",
  "structure",
  "¿Qué significa zasnę?",
  "Verbo perfectivo en forma de presente.",
  ["Me dormiré.", "Me duermo.", "Me dormía."],
);
b.mc(
  "pl-es-c1-u1a-narrative-aspect",
  "structure",
  "Elige la frase correcta en un relato en presente.",
  "Solo imperfectivos.",
  [
    "Nagle zasypiam i budzę się w zajezdni.",
    "Nagle zasnę i obudzę się w zajezdni.",
    "Nagle zasnę i budzę się w zajezdni.",
  ],
);
b.mc(
  "pl-es-c1-u1a-nagle",
  "structure",
  "¿Qué frase suena natural en una anécdota?",
  "Tras nagle: un hecho.",
  ["Nagle zadzwonił telefon.", "Nagle dzwonił telefon.", "Nagle zadzwoni telefon."],
);
b.gap(
  "pl-es-c1-u1a-gap-background",
  "structure",
  "Completa el fondo con verbos imperfectivos en pasado: być (ono), padać (on, el deszcz), siedzieć (ja, mujer).",
  "Descripción.",
  "___ późno, ___ deszcz, a ja ___ sama na przystanku.",
  [["Było"], ["padał"], ["siedziałam"]],
);
b.gap(
  "pl-es-c1-u1a-gap-events",
  "structure",
  "Completa los hechos con verbos perfectivos en pasado: wysiąść (ja, mujer), zobaczyć (ja, mujer), zadzwonić (ja, mujer).",
  "Uno tras otro.",
  "W końcu ___ z autobusu, ___, że nie mam kluczy, i ___ do Kasi.",
  [["wysiadłam"], ["zobaczyłam"], ["zadzwoniłam"]],
);
b.gap(
  "pl-es-c1-u1a-gap-present",
  "structure",
  "Completa el clímax en presente narrativo: otwierać (ja), słyszeć (ja), widzieć (ja).",
  "Solo imperfectivos.",
  "___ drzwi, ___ dziwny hałas i ___ kota na stole.",
  [["Otwieram"], ["słyszę"], ["widzę"]],
);
b.mc(
  "pl-es-c1-u1a-po-chwili",
  "structure",
  "«A los diez minutos llegó el taxi.» ¿Qué eliges?",
  "Po + locativo.",
  [
    "Po dziesięciu minutach przyjechała taksówka.",
    "Za dziesięć minut przyjechała taksówka.",
    "Po dziesięć minut przyjechała taksówka.",
  ],
);
b.tf(
  "pl-es-c1-u1a-za",
  "structure",
  "Będę za dziesięć minut significa «estaré dentro de diez minutos».",
  "Za + acusativo, desde ahora.",
  true,
);
b.mc(
  "pl-es-c1-u1a-krotko",
  "structure",
  "¿Para qué sirve krótko mówiąc…?",
  "Final de la historia.",
  [
    "Anuncia el final: «total, que…».",
    "Pide al oyente que hable menos.",
    "Introduce un detalle nuevo: «además…».",
  ],
);
b.order(
  "pl-es-c1-u1a-order-start",
  "structure",
  "Ordena: Pues nada, volvía tarde del trabajo.",
  "Marcador + fondo.",
  ["No więc", "wracałam późno", "z pracy."],
);
b.order(
  "pl-es-c1-u1a-order-climax",
  "structure",
  "Ordena: Y de pronto oigo pasos.",
  "A tu nagle + presente.",
  ["A tu nagle", "słyszę", "kroki."],
);
b.tf(
  "pl-es-c1-u1a-pluperfect",
  "structure",
  "El polaco moderno usa un pluscuamperfecto como el español había salido.",
  "Już, wcześniej.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u1a-to-present",
  "transform",
  "Cuenta el clímax en presente narrativo: Nagle wstałam, otworzyłam okno i zawołałam o pomoc.",
  "Wstaję, otwieram…",
  ["Nagle wstaję, otwieram okno i wołam o pomoc.", "Nagle wstaję, otwieram okno i wzywam pomocy."],
);
b.ta(
  "pl-es-c1-u1a-to-past",
  "transform",
  "Cuéntalo en pasado (con verbos perfectivos): Budzę się i wyglądam przez okno.",
  "Obudzić się, wyjrzeć.",
  ["Obudziłam się i wyjrzałam przez okno.", "Obudziłem się i wyjrzałem przez okno."],
);
b.ta(
  "pl-es-c1-u1a-translate-before",
  "transform",
  "Di en polaco: Cuando me desperté, todos ya se habían bajado.",
  "Już + pasado perfectivo.",
  ["Kiedy się obudziłam, wszyscy już wysiedli.", "Kiedy się obudziłem, wszyscy już wysiedli."],
);
b.ta(
  "pl-es-c1-u1a-translate-after",
  "transform",
  "Di en polaco: Al rato llega el conductor.",
  "Po chwili + presente.",
  ["Po chwili przychodzi motorniczy.", "Po chwili przychodzi kierowca."],
);
b.ta(
  "pl-es-c1-u1a-fix-error",
  "transform",
  "Corrige el error: Nagle zasnę i budzę się w zajezdni.",
  "Presente narrativo: solo imperfectivos.",
  ["Nagle zasypiam i budzę się w zajezdni."],
);
b.ta(
  "pl-es-c1-u1a-react",
  "transform",
  "Reacciona en polaco a la historia de un amigo: «¡No me digas! ¿Y luego qué?»",
  "Reacción del oyente.",
  ["Nie mów! I co dalej?", "Nie mów! A co dalej?"],
);
// SONAR
b.mc("pl-es-c1-u1a-sound-niemow", "sound", "¿Cómo suena Nie mów!?", "La w final.", [
  "[ñe muf]",
  "[ñe mob]",
  "[nie mou]",
]);
b.mc(
  "pl-es-c1-u1a-sound-stress",
  "sound",
  "¿Dónde va el acento en zajezdnia?",
  "Penúltima sílaba.",
  ["za-JEZD-nia", "ZA-jezd-nia", "za-jezd-NIA"],
);
b.tf(
  "pl-es-c1-u1a-sound-pause",
  "sound",
  "Antes del clímax de una anécdota se suele hacer una pausa breve con la voz suspendida.",
  "I nagle… (pausa)",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u1a-culture-1945",
  "culture",
  "Texto: ¿cómo estaba Varsovia en enero de 1945?",
  "W gruzach.",
  [
    "En ruinas: la mayoría de los edificios de la orilla izquierda había desaparecido.",
    "Casi intacta: solo había daños en el casco antiguo.",
    "Vacía, pero sin grandes daños.",
  ],
);
b.mc(
  "pl-es-c1-u1a-culture-bellotto",
  "culture",
  "Texto: ¿qué ayudó a reconstruir el casco antiguo?",
  "Canaletto.",
  [
    "Planos, fotos, dibujos y cuadros de Bernardo Bellotto del siglo XVIII.",
    "Solo la memoria de los vecinos.",
    "Un modelo de madera guardado en Cracovia.",
  ],
);
b.tf(
  "pl-es-c1-u1a-culture-unesco",
  "culture",
  "Texto: el casco antiguo de Varsovia está en la lista del patrimonio mundial de la UNESCO desde 1980.",
  "W 1980 roku…",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u1a-write-anecdote",
  "express",
  "Escribe en polaco una anécdota que te pasó (o invéntala): fondo con verbos imperfectivos en pasado, hechos con perfectivos, clímax en presente narrativo y final con krótko mówiąc…",
  "Comprueba: fondo imperfectivo (było, wracałam), hechos perfectivos (zadzwonił, przyjechała), presente solo con imperfectivos tras nagle, po + locativo, krótko mówiąc.",
  "No więc w zeszłą sobotę jechałam pociągiem do Krakowa. Było pełno ludzi, a ja stałam przy drzwiach z wielką walizką. Po godzinie zwolniło się miejsce i usiadłam. A tu nagle pociąg staje w polu, gaśnie światło i nikt nic nie wie. Po dwudziestu minutach przychodzi konduktor i mówi, że na torach jest krowa. Wszyscy się śmieją, ktoś wyjmuje ciasto i zaczyna się impreza. Krótko mówiąc, przyjechałam dwie godziny później, ale z trzema nowymi znajomymi.",
  [
    "fondo imperfectivo",
    "hechos perfectivos",
    "presente narrativo",
    "po + locativo",
    "krótko mówiąc",
  ],
  70,
  140,
  9,
);
b.write(
  "pl-es-c1-u1a-write-reactions",
  "express",
  "Un amigo te escribe: «Nie uwierzysz: wczoraj utknąłem w windzie na dwie godziny». Contesta en polaco con tres o cuatro mensajes: reacciona, pregunta y comenta.",
  "Comprueba: Nie mów! / No coś ty!, al menos dos preguntas (I co zrobiłeś? Jak wyszedłeś?), un comentario final.",
  "Nie mów! Dwie godziny? No coś ty! I co zrobiłeś przez ten czas? Byłeś sam? A jak w końcu wyszedłeś, ktoś przyjechał? Ja bym chyba zaczęła krzyczeć. Następnym razem idź schodami!",
  ["reacción", "dos preguntas", "comentario"],
  30,
  80,
  9,
);
planImages([
  {
    asset: "c1-u1-tram-pl.webp",
    prompt:
      "Night inside a dark empty Warsaw tram parked in a tram depot among rows of other trams: a young dark-haired Spanish woman in a winter coat wakes up confused on a window seat, an older Polish tram driver in a uniform jacket stands in the aisle holding a torch and smiling patiently, soft blue light through the windows, photorealistic colour photograph, no text, no letters, no logos, no readable signs",
  },
]);
console.log("C1 1A", b.save(), "unit 1 total", renumber(1, PL));
