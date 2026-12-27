// Spanish for Polish speakers — B2 unit 2B (Quería que me entendieran: past feelings, expectations, doubt, purpose +
// imperfecto de subjuntivo; creía que vs no creía que) exercises.
//   node infrastructure/content-authoring/b2-unit-2b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u2-boxes.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(2, "es-b2-unit-2-frustrations", 400, B2);
// PERCIBIR
b.mc(
  "es-b2-u2b-listen-notebook",
  "perceive",
  "Dialog: co Javier znajduje w kartonach?",
  "«Palabras que no entiendo».",
  ["Zeszyt Oli z pierwszego miesiąca w Madrycie.", "Stare zdjęcia z Krakowa.", "Umowę z Walencji."],
);
b.mc(
  "es-b2-u2b-listen-agobio",
  "perceive",
  "Dialog: co na początku przytłaczało Olę?",
  "Me agobiaba que…",
  ["Że ludzie mówili tak szybko.", "Że było za gorąco.", "Że musiała dużo pracować."],
);
b.mc(
  "es-b2-u2b-listen-expected",
  "perceive",
  "Dialog: czego spodziewała się Ola?",
  "Esperaba que fuera…",
  [
    "Że będzie jak na zajęciach: jasno i powoli.",
    "Że wszyscy będą mówić po angielsku.",
    "Że nikt nie będzie z nią rozmawiał.",
  ],
);
b.mc("es-b2-u2b-listen-english", "perceive", "Dialog: co zdziwiło Olę?", "Me sorprendió que…", [
  "Że odpowiadano jej po angielsku.",
  "Że nikt nie przerywał.",
  "Że zebrania były krótkie.",
]);
b.tf(
  "es-b2-u2b-listen-now",
  "perceive",
  "Dialog: teraz te wspomnienia nadal złoszczą Olę.",
  "Ahora me hace gracia.",
  false,
);
b.mc(
  "es-b2-u2b-listen-valencia",
  "perceive",
  "Dialog: dlaczego Ola nie jest pewna, że w Walencji nie będzie potrzebowała zeszytu?",
  "Allí hablan…",
  ["Bo tam mówią też po walencku.", "Bo w Walencji mówi się szybciej.", "Bo zgubiła słownik."],
);
// CONECTAR
b.match(
  "es-b2-u2b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["hablar a la vez", "mówić naraz"],
    ["hacer gracia", "śmieszyć"],
    ["sentirse en casa", "czuć się jak w domu"],
    ["te toca", "twoja kolej"],
  ],
);
b.mc(
  "es-b2-u2b-agobio",
  "connect",
  "Masz trzy egzaminy w jednym tygodniu. Co mówisz?",
  "Stres z nadmiaru.",
  ["¡Qué agobio!", "¡Qué gracia!", "¡Qué educación!"],
);
b.mc(
  "es-b2-u2b-mala-educacion",
  "connect",
  "Co znaczy Interrumpir no es de mala educación?",
  "Ser de mala educación.",
  [
    "Przerywanie nie jest niegrzeczne.",
    "Przerywanie jest zabronione w szkole.",
    "Przerywanie to zła edukacja.",
  ],
);
b.tf(
  "es-b2-u2b-llegar-a",
  "connect",
  "No creía que llegara a sentirme en casa znaczy, że Ola nie wierzyła, że w końcu poczuje się jak w domu.",
  "Llegar a + bezokolicznik.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u2b-molestaba",
  "structure",
  "„Złościło mnie, że ludzie mówili tak szybko.” Co wybierasz?",
  "Uczucie w przeszłości + imperfecto de subjuntivo.",
  [
    "Me molestaba que la gente hablara tan rápido.",
    "Me molestaba que la gente hablaba tan rápido.",
    "Me molestaba que la gente hable tan rápido.",
  ],
);
b.mc(
  "es-b2-u2b-sorprendio",
  "structure",
  "„Zdziwiło mnie, że nikt się nie złościł.” Co wybierasz?",
  "Me sorprendió que…",
  [
    "Me sorprendió que nadie se enfadara.",
    "Me sorprendió que nadie se enfadó.",
    "Me sorprendió que nadie se enfadaría.",
  ],
);
b.match(
  "es-b2-u2b-match-now-then",
  "structure",
  "Połącz teraźniejszość z przeszłością.",
  "Teraz → wtedy.",
  [
    ["Espero que sea fácil.", "Esperaba que fuera fácil."],
    ["No creo que venga.", "No creía que viniera."],
    ["Me alegra que estés aquí.", "Me alegró que estuvieras aquí."],
    ["Lo digo para que lo sepas.", "Lo dije para que lo supieras."],
  ],
);
b.gap(
  "es-b2-u2b-gap-feelings",
  "structure",
  "Uzupełnij imperfecto de subjuntivo: dar (ellos), llamar (ellos), ser (eso).",
  "Uczucia z przeszłości.",
  "Me extrañaba que me ___ dos besos. Me daba pánico que me ___ del banco. Me encantaba que todo ___ tan nuevo.",
  [["dieran"], ["llamaran"], ["fuera"]],
);
b.mc("es-b2-u2b-creia", "structure", "Które zdanie jest poprawne?", "Creía que = twierdzenie.", [
  "Creía que era fácil.",
  "Creía que fuera fácil.",
  "No creía que era fácil.",
]);
b.mc(
  "es-b2-u2b-no-creia",
  "structure",
  "„Nie wierzyłam, że to zdam.” Co wybierasz?",
  "No creía que + subjuntivo.",
  ["No creía que lo aprobara.", "No creía que lo aprobé.", "No creía que lo aprobaré."],
);
b.gap(
  "es-b2-u2b-gap-purpose",
  "structure",
  "Uzupełnij: entender (ellos), hablar (ella), ver (nadie).",
  "Para que / sin que + imperfecto de subjuntivo.",
  "Hablaba despacio para que me ___. Llamaba a Marta para que ___ por mí. Salí sin que nadie me ___.",
  [["entendieran"], ["hablara"], ["viera"]],
);
b.mc(
  "es-b2-u2b-era-hora",
  "structure",
  "„Najwyższy czas, żebyś to zrobiła sama” (mówione o przeszłości). Co wybierasz?",
  "Era hora de que…",
  [
    "Ya era hora de que lo hicieras tú sola.",
    "Ya era hora de que lo hacías tú sola.",
    "Ya era hora de que lo harías tú sola.",
  ],
);
b.tf(
  "es-b2-u2b-hace-gracia-present",
  "structure",
  "Ahora me hace gracia que me contestaran en inglés to poprawne zdanie: uczucie teraz, wydarzenie wtedy.",
  "Me hace gracia + przeszłe wydarzenie.",
  true,
);
b.tf(
  "es-b2-u2b-polish-ze",
  "structure",
  "Polskie „złościło mnie, że…” tłumaczymy jako me molestaba que + indicativo.",
  "Uczucie = subjuntivo.",
  false,
);
b.order(
  "es-b2-u2b-order-dejara",
  "structure",
  "Ułóż: Złościło mnie, że nikt nie dawał mi skończyć zdania.",
  "Me molestaba que…",
  ["Me molestaba", "que nadie", "me dejara", "terminar una frase."],
);
b.order(
  "es-b2-u2b-order-para-que",
  "structure",
  "Ułóż: Mówiłam powoli, żeby mnie rozumieli.",
  "Para que…",
  ["Hablaba", "despacio", "para que", "me entendieran."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u2b-to-past",
  "transform",
  "Przenieś do przeszłości: Me molesta que mis vecinos hagan ruido. → Antes…",
  "Me molestaba que…",
  [
    "Antes me molestaba que mis vecinos hicieran ruido.",
    "Antes me molestaba que mis vecinos hiciesen ruido.",
  ],
);
b.ta(
  "es-b2-u2b-to-past-hope",
  "transform",
  "Przenieś do przeszłości: Espero que el piso tenga balcón. → Esperaba…",
  "Esperaba que…",
  ["Esperaba que el piso tuviera balcón.", "Esperaba que el piso tuviese balcón."],
);
b.ta(
  "es-b2-u2b-to-negative",
  "transform",
  "Zamień na przeczenie: Creía que el examen era fácil. → No creía…",
  "No creía que + subjuntivo.",
  ["No creía que el examen fuera fácil.", "No creía que el examen fuese fácil."],
);
b.ta(
  "es-b2-u2b-translate-surprised",
  "transform",
  "Powiedz po hiszpańsku: Zdziwiło mnie, że sklepy były otwarte w niedzielę.",
  "Me sorprendió que…",
  [
    "Me sorprendió que las tiendas estuvieran abiertas el domingo.",
    "Me sorprendió que las tiendas estuviesen abiertas el domingo.",
    "Me sorprendió que las tiendas abrieran el domingo.",
  ],
);
b.ta(
  "es-b2-u2b-fix-error",
  "transform",
  "Popraw błąd: Me daba miedo que mi jefe me llamaba por teléfono.",
  "Me daba miedo que + subjuntivo.",
  [
    "Me daba miedo que mi jefe me llamara por teléfono.",
    "Me daba miedo que mi jefe me llamase por teléfono.",
  ],
);
b.ta(
  "es-b2-u2b-fix-purpose",
  "transform",
  "Popraw błąd: Te lo expliqué para que lo entiendes.",
  "Para que + imperfecto de subjuntivo.",
  ["Te lo expliqué para que lo entendieras.", "Te lo expliqué para que lo entendieses."],
);
// SONAR
b.mc(
  "es-b2-u2b-sound-stress",
  "sound",
  "Gdzie są mocne sylaby w me molestaba que hablaran?",
  "Dwie sylaby.",
  ["-TA- i -BLA-", "ME i QUE", "-les- i -ran"],
);
b.mc(
  "es-b2-u2b-sound-hold",
  "sound",
  "Co robią Hiszpanie, żeby nie dać sobie przerwać?",
  "Utrzymać głos.",
  ["Przeciągają ostatnie słowo albo mówią „es que…”.", "Mówią coraz ciszej.", "Robią długą pauzę."],
);
b.tf(
  "es-b2-u2b-sound-linking",
  "sound",
  "Para que me entendieran wymawia się płynnie, prawie jak jedno słowo.",
  "Słowa się zlewają.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u2b-culture-phone",
  "culture",
  "Tekst: co było najtrudniejsze dla autorki?",
  "Lo que más me costó…",
  ["Rozmowy przez telefon.", "Jedzenie.", "Pogoda."],
);
b.mc(
  "es-b2-u2b-culture-marta",
  "culture",
  "Tekst: co pewnego dnia powiedziała Marta?",
  "Ya era hora de que…",
  [
    "Że najwyższy czas, żeby autorka dzwoniła sama.",
    "Że nie ma czasu na rozmowy.",
    "Że autorka powinna wrócić do Polski.",
  ],
);
b.tf(
  "es-b2-u2b-culture-solapamiento",
  "culture",
  "W hiszpańskiej rozmowie mówienie jednocześnie zwykle oznacza zaangażowanie.",
  "El solapamiento.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u2b-write-shock",
  "express",
  "Opowiedz o swoich pierwszych tygodniach w nowym miejscu (mieście, kraju, pracy): co cię złościło, dziwiło i czego się spodziewałeś.",
  "Sprawdź: me molestaba / me sorprendió que + imperfecto de subjuntivo, esperaba que, no creía que, para que; na końcu ahora me hace gracia.",
  "Cuando empecé a trabajar en Barcelona, todo me parecía difícil. Me sorprendió que la gente comiera a las dos y media y me molestaba que las reuniones empezaran tarde. Esperaba que mis compañeros me hablaran en castellano, pero muchos hablaban catalán entre ellos. No creía que llegara a entenderlo, pero me apunté a un curso para que no me pasara lo mismo en las reuniones. Ahora me hace gracia acordarme de esos primeros días.",
  ["me molestaba / me sorprendió que", "esperaba que", "no creía que", "para que"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u2b-write-email",
  "express",
  "Napisz e-mail do przyjaciela o rozczarowującej podróży: czego się spodziewałeś, co cię zdenerwowało i co zrobiłeś, żeby to naprawić.",
  "Sprawdź: esperaba que + imperfecto de subjuntivo, me molestó que, no creía que, para que / sin que; ton nieformalny.",
  "¡Hola, Marta! Ya he vuelto de Lisboa. Esperaba que hiciera sol, pero llovió los cuatro días. Me molestó mucho que el hotel no tuviera la habitación lista y que nadie nos pidiera perdón. Hablé con el director para que nos dieran otra habitación, y al final nos la cambiaron sin que tuviéramos que pagar más. No creía que fuera posible, pero la cena en Alfama lo arregló todo. ¡Te llamo el domingo! Un beso, Ola",
  ["esperaba que", "me molestó que", "para que / sin que", "no creía que"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u2-boxes.webp",
    prompt:
      "A sunny flat in Madrid full of half-packed cardboard moving boxes, a young blonde woman and a dark-haired Spanish man in his thirties sit on the floor laughing while he holds up an old small spiral notebook he has just found, books and a rolled rug around them, warm afternoon light through the balcony door, photorealistic colour photograph, no text, no letters, no readable writing on boxes or notebook, no logos",
  },
]);
console.log("B2 2B", b.save(), "unit 2 total", renumber(2, B2));
