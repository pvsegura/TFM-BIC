// Polish for Spanish speakers — B1 unit 6A (Co byś zrobił?: conditional, gdyby, mobile by, advice) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-6a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u6-lottery.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(6, "pl-es-b1-unit-6-imagine", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u6a-listen-jackpot",
  "perceive",
  "Diálogo: ¿qué noticia da Tomek?",
  "W Lotto jest kumulacja: czterdzieści milionów złotych.",
  [
    "Que hay un bote de cuarenta millones en el Lotto.",
    "Que le ha tocado la lotería.",
    "Que el Lotto ya no existe.",
  ],
);
b.mc(
  "pl-es-b1-u6a-listen-javier",
  "perceive",
  "Diálogo: ¿qué haría Javier con diez millones?",
  "Gdybym miał dziesięć milionów, rzuciłbym pracę od razu.",
  ["Dejaría el trabajo.", "Se compraría un piso.", "Pagaría la hipoteca de sus padres."],
);
b.tf(
  "pl-es-b1-u6a-listen-magda",
  "perceive",
  "Diálogo: Magda dejaría el trabajo enseguida.",
  "Ja bym nie rzucała. Nudziłabym się po tygodniu.",
  false,
);
b.mc(
  "pl-es-b1-u6a-listen-kasia",
  "perceive",
  "Diálogo: ¿qué se compraría Kasia?",
  "Kupiłabym małe mieszkanie na Kazimierzu.",
  ["Un piso pequeño en Kazimierz.", "Un coche nuevo.", "Un viaje a Bali."],
);
b.mc(
  "pl-es-b1-u6a-listen-result",
  "perceive",
  "Diálogo: ¿cuántos números aciertan?",
  "Trafiliśmy… dwie liczby.",
  ["Dos, y no ganan nada.", "Tres, y ganan un premio pequeño.", "Seis."],
);
b.mc(
  "pl-es-b1-u6a-listen-end",
  "perceive",
  "Diálogo: ¿qué habría comprado Javier si lo hubiera sabido?",
  "Gdybym wiedział, kupiłbym pierogi zamiast kuponu.",
  ["Pierogi.", "Otro cupón.", "Un billete a Bali."],
);
// CONECTAR
b.match(
  "pl-es-b1-u6a-match-dreams",
  "connect",
  "Une cada frase con su traducción.",
  "Sueños en condicional.",
  [
    ["Rzuciłbym pracę.", "Dejaría el trabajo."],
    ["Kupiłabym sobie dom.", "Me compraría una casa."],
    ["Odłożyłbym to w banku.", "Lo guardaría en el banco."],
    ["Nie wiedziałabym, co robić.", "No sabría qué hacer."],
  ],
);
b.match(
  "pl-es-b1-u6a-match-lottery",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la lotería.",
  [
    ["kumulacja", "bote"],
    ["trafić", "acertar"],
    ["kupon", "boleto"],
    ["totek", "Lotto (coloquial)"],
  ],
);
b.mc(
  "pl-es-b1-u6a-nudy",
  "connect",
  "Javier dice Ale nudy! ¿Qué significa?",
  "Viene de nuda, aburrimiento.",
  ["¡Qué aburrido!", "¡Qué suerte!", "¡Qué caro!"],
);
b.mc(
  "pl-es-b1-u6a-babcia",
  "connect",
  "¿Cuándo dice un polaco Gdyby babcia miała wąsy…?",
  "Es un refrán.",
  [
    "Para cortar suposiciones que no llevan a nada.",
    "Para felicitar a una abuela.",
    "Para pedir un favor.",
  ],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u6a-gap-forms",
  "structure",
  "Completa con el condicional: kupić (ja, mujer), zrobić (ty, hombre), pojechać (my, grupo mixto), wiedzieć (ona).",
  "Pasado + by + terminación de persona.",
  "___ sobie mieszkanie. Co ___ z milionem? ___ na Bali. Ona nie ___, co robić.",
  [
    ["Kupiłabym", "kupiłabym"],
    ["zrobiłbyś"],
    ["Pojechalibyśmy", "pojechalibyśmy"],
    ["wiedziałaby"],
  ],
);
b.mc(
  "pl-es-b1-u6a-woman",
  "structure",
  "Una mujer dice «Me aburriría». ¿Qué elige?",
  "En femenino: -łabym.",
  ["Nudziłabym się.", "Nudziłbym się.", "Nudziłam się."],
);
b.mc(
  "pl-es-b1-u6a-women-plural",
  "structure",
  "Kasia y Magda: «Lo guardaríamos en el banco.» ¿Qué eligen?",
  "Solo mujeres: -łybyśmy.",
  ["Odłożyłybyśmy to w banku.", "Odłożylibyśmy to w banku.", "Odłożyłabyśmy to w banku."],
);
b.gap(
  "pl-es-b1-u6a-gap-gdyby",
  "structure",
  "Completa con la forma correcta de gdyby: ja, ty, my.",
  "Gdyby lleva la terminación de persona.",
  "___ miał pieniądze, kupiłbym dom. Co byś zrobił, ___ wygrał? ___ wygrali, zrobilibyśmy imprezę.",
  [["Gdybym", "gdybym"], ["gdybyś"], ["Gdybyśmy", "gdybyśmy"]],
);
b.mc(
  "pl-es-b1-u6a-no-double",
  "structure",
  "«Si tuviera tiempo, te ayudaría.» ¿Qué eliges?",
  "Bym va una sola vez en cada parte.",
  [
    "Gdybym miał czas, pomógłbym ci.",
    "Gdybym miałbym czas, pomógłbym ci.",
    "Gdyby ja miałem czas, pomógłbym ci.",
  ],
);
b.mc(
  "pl-es-b1-u6a-mobile-by",
  "structure",
  "¿Cuál es la pregunta más natural para «¿Qué harías?» (a un hombre)?",
  "By se pega a la primera palabra: co.",
  ["Co byś zrobił?", "Co zrobiłbyś byś?", "Co zrobił byś?"],
);
b.tf(
  "pl-es-b1-u6a-same-meaning",
  "structure",
  "Ja bym nie rzucała y Ja nie rzuciłabym significan lo mismo.",
  "By móvil: el sentido no cambia.",
  true,
);
b.mc(
  "pl-es-b1-u6a-advice",
  "structure",
  "«Yo que tú, aceptaría el trabajo.» (habla un hombre) ¿Qué eliges?",
  "En tu lugar: condicional.",
  [
    "Na twoim miejscu przyjąłbym tę pracę.",
    "Na twoim miejscu przyjmę tę pracę.",
    "Na twoje miejsce przyjąłem tę pracę.",
  ],
);
b.order(
  "pl-es-b1-u6a-order-gdyby",
  "structure",
  "Ordena: Si ganáramos, haríamos una fiesta.",
  "Gdyby + pasado; luego to + condicional.",
  ["Gdybyśmy wygrali,", "to", "zrobilibyśmy", "imprezę."],
);
b.mc(
  "pl-es-b1-u6a-past-unreal",
  "structure",
  "Gdybym wiedział, nie przyszedłbym. ¿Cómo se puede traducir?",
  "La misma forma polaca sirve para presente y pasado.",
  [
    "Si lo hubiera sabido, no habría venido.",
    "Si lo sé, no vengo nunca.",
    "Cuando lo supe, no vine.",
  ],
);
b.mc(
  "pl-es-b1-u6a-propose",
  "structure",
  "Propones al grupo: «Podríamos hacer una fiesta.» ¿Qué eliges?",
  "Móc en condicional, grupo mixto.",
  ["Moglibyśmy zrobić imprezę.", "Możemy byśmy zrobić imprezę.", "Mogliśmy zrobić imprezę."],
);
b.gap(
  "pl-es-b1-u6a-gap-dialogue",
  "structure",
  "Completa: zrobić (wy, grupo mixto), rzucić (ja, hombre), wrócić (ty, hombre).",
  "Sueños y una respuesta irónica.",
  "Co ___ z pieniędzmi? Ja ___ pracę. A ty ___ z Bali bez grosza.",
  [["zrobilibyście"], ["rzuciłbym"], ["wróciłbyś"]],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u6a-translate-no-idea",
  "transform",
  "Escribe en polaco (habla una mujer): No sabría qué hacer.",
  "Wiedzieć → wiedziałabym.",
  ["Nie wiedziałabym, co robić.", "Nie wiedziałabym co robić."],
);
b.ta(
  "pl-es-b1-u6a-to-advice",
  "transform",
  "Convierte en consejo con Na twoim miejscu (habla un hombre): Musisz do niej zadzwonić.",
  "Na twoim miejscu + condicional, persona ja.",
  ["Na twoim miejscu zadzwoniłbym do niej.", "Na twoim miejscu zadzwoniłbym do niej"],
);
b.ta(
  "pl-es-b1-u6a-translate-if",
  "transform",
  "Escribe en polaco (habla un hombre): Si tuviera un millón, viajaría por el mundo.",
  "Gdybym miał…, podróżowałbym…",
  [
    "Gdybym miał milion, podróżowałbym po świecie.",
    "Gdybym miał milion, to podróżowałbym po świecie.",
    "Gdybym miał milion, podróżowałbym po całym świecie.",
  ],
);
b.ta(
  "pl-es-b1-u6a-to-feminine",
  "transform",
  "Pasa al femenino: Kupiłbym sobie dom.",
  "-łbym → -łabym.",
  ["Kupiłabym sobie dom."],
);
b.ta(
  "pl-es-b1-u6a-move-by",
  "transform",
  "Reescribe con by pegado a co: Co zrobiłabyś?",
  "Byś pasa a co; el verbo queda en pasado.",
  ["Co byś zrobiła?"],
);
b.ta(
  "pl-es-b1-u6a-translate-island",
  "transform",
  "Escribe en polaco (habla una mujer): En una isla desierta me aburriría.",
  "Nudzić się → nudziłabym się.",
  ["Na bezludnej wyspie nudziłabym się.", "Na bezludnej wyspie bym się nudziła."],
);
// SONAR
b.mc(
  "pl-es-b1-u6a-sound-wygralibysmy",
  "sound",
  "¿Dónde cae el acento en wygralibyśmy?",
  "Cuarta sílaba desde el final, como en wygrali.",
  ["wy-GRA-li-by-śmy", "wy-gra-li-BY-śmy", "WY-gra-li-by-śmy"],
);
b.mc(
  "pl-es-b1-u6a-sound-kupilibyscie",
  "sound",
  "¿Dónde cae el acento en kupilibyście?",
  "El mismo sitio que en kupili.",
  ["ku-PI-li-by-ście", "ku-pi-li-BY-ście", "ku-pi-LI-by-ście"],
);
b.tf(
  "pl-es-b1-u6a-sound-penultimate",
  "sound",
  "En zrobilibyśmy el acento cae en la penúltima sílaba, como casi siempre.",
  "Excepción: zro-BI-li-by-śmy.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u6a-culture-days",
  "culture",
  "¿Qué días se sortea el Lotto en Polonia?",
  "Tres veces por semana, a las diez de la noche.",
  ["Martes, jueves y sábado.", "Solo el domingo.", "Todos los días a mediodía."],
);
b.mc(
  "pl-es-b1-u6a-culture-totek",
  "culture",
  "¿Qué significa grać w totka?",
  "Totek es el nombre coloquial del Lotto.",
  ["Jugar a la lotería.", "Jugar a las cartas.", "Jugar al fútbol."],
);
b.tf(
  "pl-es-b1-u6a-read-krystyna",
  "culture",
  "Texto Co byś zrobił z rokiem wolnego?: la señora Krystyna cambiaría toda su vida.",
  "Ja bym robiła to samo co teraz.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u6a-write-year",
  "express",
  "Contesta a la encuesta: ¿qué harías con un año libre?",
  "Comprueba: seis formas de condicional con el género correcto, una frase con gdyby y una con by móvil.",
  "Gdybym miał rok wolnego, najpierw pojechałbym nad morze, bo nie byłem tam od dziecka. Potem poleciałbym do Hiszpanii i nauczyłbym się dobrze mówić po hiszpańsku. Mógłbym też wreszcie przeczytać wszystkie książki, które mam w domu. Bez pracy i bez budzika spałbym osiem godzin. Co byś powiedział na taki plan? Myślę, że na koniec wróciłbym do pracy bardzo wypoczęty.",
  ["seis formas de condicional", "gdyby", "by móvil", "final"],
  45,
  120,
  9,
);
b.write(
  "pl-es-b1-u6a-write-advice",
  "express",
  "Tu amiga ha recibido una oferta de trabajo en otra ciudad, pero no quiere dejar a sus amigos. Escríbele un mensaje con consejos.",
  "Comprueba: na twoim miejscu, powinnaś / mogłabyś, una frase con gdyby y lo que harías tú.",
  "Gratulacje! Na twoim miejscu przyjęłabym tę pracę. To bardzo dobra okazja i taka szansa może się nie powtórzyć. Powinnaś najpierw porozmawiać z przyjaciółmi, na pewno się ucieszą. Mogłabyś przyjeżdżać do nas w weekendy, a my moglibyśmy cię odwiedzać. Gdybym ja dostała taką ofertę, nie zastanawiałabym się ani chwili.",
  ["na twoim miejscu", "powinnaś / mogłabyś", "gdyby", "tu opinión"],
  40,
  110,
  9,
);
console.log("B1 6A", b.save(), "unit 6 total", renumber(6, PL));
