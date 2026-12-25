// Polish for Spanish speakers — B2 unit 3B (Jak gdyby nigdy nic: appearances; jakby / jak gdyby + past with person endings,
// wyglądać na + accusative, sprawiać wrażenie, wydaje mi się, widać, że, niby) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-3b.mjs
// No image block until b2-u3-esmorzaret.webp (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(3, "pl-es-b2-unit-3-appearances", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u3b-listen-marek",
  "perceive",
  "Diálogo: ¿quién es en realidad Marek?",
  "Pracuje tu dwa lata dłużej…",
  [
    "Un compañero que lleva dos años más que Lucía.",
    "El director de la oficina.",
    "Un becario nuevo.",
  ],
);
b.mc(
  "pl-es-b2-u3b-listen-printer",
  "perceive",
  "Diálogo: ¿qué le molestó a Lucía ayer?",
  "Drukarka…",
  [
    "Que Marek le explicara la impresora como si nunca hubiera visto una.",
    "Que la impresora se rompiera.",
    "Que nadie la ayudara.",
  ],
);
b.mc(
  "pl-es-b2-u3b-listen-file",
  "perceive",
  "Diálogo: ¿qué hizo Marek el lunes?",
  "Jak gdyby nigdy nic.",
  [
    "Borró un archivo importante y siguió trabajando como si nada.",
    "Llegó tarde.",
    "Trajo café para todos.",
  ],
);
b.mc(
  "pl-es-b2-u3b-listen-agnieszka",
  "perceive",
  "Diálogo: ¿por qué Agnieszka parece enfadada?",
  "Po prostu jest…",
  ["Porque es muy tímida.", "Porque no le cae bien Lucía.", "Porque tiene mucho trabajo."],
);
b.tf(
  "pl-es-b2-u3b-listen-pani",
  "perceive",
  "Diálogo: a Lucía nadie le había dicho que en la oficina muchos se hablan de usted.",
  "Pani i pan.",
  true,
);
b.mc(
  "pl-es-b2-u3b-listen-plan",
  "perceive",
  "Diálogo: ¿qué decide Lucía al final?",
  "Od jutra mówię…",
  [
    "Saludar a todos con «dzień dobry, pani…».",
    "Hablar con el jefe sobre Marek.",
    "Cambiar de oficina.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b2-u3b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["rządzić", "mandar"],
    ["pewny siebie", "seguro de sí mismo"],
    ["nieśmiały", "tímido"],
    ["być na ty", "tutearse"],
  ],
);
b.mc(
  "pl-es-b2-u3b-skad",
  "connect",
  "—Marek jest kierownikiem? ¿Cómo lo niegas con fuerza y de forma coloquial?",
  "¡Qué va!",
  ["Skąd!", "Dokąd!", "Skądże znowu nie wiem!"],
);
b.mc("pl-es-b2-u3b-porzadny", "connect", "¿Qué significa porządny człowiek?", "Una persona…", [
  "Una persona honrada y fiable.",
  "Una persona muy ordenada en casa.",
  "Una persona muy rica.",
]);
b.tf(
  "pl-es-b2-u3b-przejsc",
  "connect",
  "Przejść na ty significa empezar a tutearse.",
  "Na ty.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u3b-jakby",
  "structure",
  "«Habla como si fuera el director.» ¿Qué eliges?",
  "Jakby + pasado.",
  ["Mówi, jakby był dyrektorem.", "Mówi, jakby byłby dyrektorem.", "Mówi, jakby jest dyrektorem."],
);
b.mc(
  "pl-es-b2-u3b-jakby-before",
  "structure",
  "«Siguió como si no hubiera pasado nada.» ¿Qué eliges?",
  "La misma forma para el pasado.",
  [
    "Pracował dalej, jakby nic się nie stało.",
    "Pracował dalej, jakby nic by się nie stało.",
    "Pracował dalej, że nic się nie stało.",
  ],
);
b.gap(
  "pl-es-b2-u3b-gap-endings",
  "structure",
  "Completa jakby con la persona: yo, tú, nosotros.",
  "La terminación va en jakby.",
  "Patrzył na mnie, ___ zrobiła coś złego. Mówisz, ___ był ekspertem. Rozmawialiśmy, ___ się znali od lat.",
  [["jakbym"], ["jakbyś"], ["jakbyśmy"]],
);
b.gap(
  "pl-es-b2-u3b-gap-past",
  "structure",
  "Completa con el pasado: mieć (ellos), wiedzieć (yo, mujer), być (ella).",
  "Jakby + pasado.",
  "Jedzą, jakby ___ dużo czasu. Tłumaczysz mi, jakbym nic nie ___. Wygląda, jakby ___ zmęczona.",
  [["mieli"], ["wiedziała"], ["była"]],
);
b.match(
  "pl-es-b2-u3b-match-impression",
  "structure",
  "Une cada principio con su continuación.",
  "Cada verbo, su construcción.",
  [
    ["Marek wygląda na", "pewnego siebie."],
    ["Agnieszka sprawia wrażenie", "nieśmiałej."],
    ["Widać,", "że jesteś nowa."],
    ["Mówi,", "jakby był szefem."],
  ],
);
b.mc(
  "pl-es-b2-u3b-wyglada-na",
  "structure",
  "«Ella parece cansada.» ¿Qué eliges?",
  "Wyglądać na + acusativo.",
  ["Wygląda na zmęczoną.", "Wygląda na zmęczona.", "Wygląda na zmęczonej."],
);
b.mc(
  "pl-es-b2-u3b-wyglada-na-m",
  "structure",
  "«Él parece seguro de sí mismo.» ¿Qué eliges?",
  "Masculino: -ego.",
  ["Wygląda na pewnego siebie.", "Wygląda na pewny siebie.", "Wygląda na pewnym siebie."],
);
b.mc(
  "pl-es-b2-u3b-niby",
  "structure",
  "¿Qué frase expresa duda o ironía sobre lo que «en teoría» es así?",
  "Niby.",
  ["Niby jest szefem, a nic nie wie.", "Widać, że jest szefem.", "Na pewno jest szefem."],
);
b.tf(
  "pl-es-b2-u3b-jakby-by",
  "structure",
  "Detrás de jakby se repite by: jakby byłby.",
  "Jakby ya lleva by.",
  false,
);
b.tf(
  "pl-es-b2-u3b-jak-gdyby",
  "structure",
  "Jak gdyby significa lo mismo que jakby, con un tono algo más formal.",
  "Formal.",
  true,
);
b.order(
  "pl-es-b2-u3b-order-impression",
  "structure",
  "Ordena: Da la impresión de que está siempre enfadada.",
  "Sprawia wrażenie, jakby…",
  ["Sprawia wrażenie,", "jakby ciągle", "była zła."],
);
b.order(
  "pl-es-b2-u3b-order-printer",
  "structure",
  "Ordena: Me explicó la impresora como si nunca hubiera visto una (mujer).",
  "Jakbym…",
  ["Tłumaczył mi drukarkę,", "jakbym nigdy", "jej nie widziała."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u3b-to-jakby",
  "transform",
  "Une con jakby: Piotr nie jest właścicielem. Ale tak się zachowuje. → Piotr zachowuje się…",
  "Jakby + pasado.",
  ["Piotr zachowuje się, jakby był właścicielem."],
);
b.ta(
  "pl-es-b2-u3b-to-jakby-past",
  "transform",
  "Une con jakby: Ania weszła uśmiechnięta. Wyglądała, jakby wygrała na loterii, ale nie. → Ania weszła uśmiechnięta…",
  "Jakby + pasado.",
  [
    "Ania weszła uśmiechnięta, jakby wygrała na loterii.",
    "Ania weszła uśmiechnięta, jak gdyby wygrała na loterii.",
  ],
);
b.ta(
  "pl-es-b2-u3b-to-wyglada-na",
  "transform",
  "Transforma con wyglądać na: On wygląda, jakby był zmęczony.",
  "Wygląda na + acusativo.",
  ["On wygląda na zmęczonego.", "Wygląda na zmęczonego."],
);
b.ta(
  "pl-es-b2-u3b-translate-nada",
  "transform",
  "Dilo en polaco: Llegó una hora tarde y entró como si nada.",
  "Jak gdyby nigdy nic.",
  [
    "Spóźnił się godzinę i wszedł, jak gdyby nigdy nic.",
    "Spóźnił się godzinę i wszedł jak gdyby nigdy nic.",
    "Przyszedł godzinę za późno i wszedł, jak gdyby nigdy nic.",
  ],
);
b.ta(
  "pl-es-b2-u3b-translate-notice",
  "transform",
  "Dilo en polaco: Se nota que estás cansado.",
  "Widać, że…",
  ["Widać, że jesteś zmęczony."],
);
b.ta(
  "pl-es-b2-u3b-fix-error",
  "transform",
  "Corrige el error: Patrzy na mnie, jakby mnie nie zna.",
  "Jakby + pasado.",
  ["Patrzy na mnie, jakby mnie nie znał.", "Patrzy na mnie, jakby mnie nie znała."],
);
// SONAR
b.mc("pl-es-b2-u3b-sound-jakby", "sound", "¿Cómo suena jakby?", "La k ante b.", [
  "[YAG-by], con acento en la primera sílaba",
  "[yak-BY], con acento al final",
  "[JAK-bi], con j española",
]);
b.mc("pl-es-b2-u3b-sound-niby", "sound", "¿Con qué tono se dice Niby tak…?", "Escepticismo.", [
  "Escéptico: se alarga la primera sílaba y la frase queda abierta.",
  "Alegre y rápido.",
  "Como una pregunta que sube.",
]);
b.tf(
  "pl-es-b2-u3b-sound-skad",
  "sound",
  "Skąd! como negación se dice corto y alto: [SKONT].",
  "Exclamación.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u3b-culture-paczek",
  "culture",
  "Texto: ¿qué hizo hoy Agnieszka?",
  "Przyniosła mi…",
  [
    "Le trajo a Lucía un pączek porque echa de menos los churros.",
    "Discutió con Marek.",
    "La invitó a cenar.",
  ],
);
b.mc(
  "pl-es-b2-u3b-culture-direct",
  "culture",
  "Texto: ¿por qué pensaban que Lucía era demasiado directa?",
  "Po imieniu…",
  [
    "Porque desde el primer día tuteaba a todos.",
    "Porque no saludaba.",
    "Porque hablaba muy alto.",
  ],
);
b.tf(
  "pl-es-b2-u3b-culture-tluste",
  "culture",
  "El tłusty czwartek se comen pączki, también en la oficina.",
  "El último jueves antes de Cuaresma.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u3b-write-impression",
  "express",
  "Describe en polaco a alguien de quien tuviste una primera impresión equivocada: cómo se comportaba, qué impresión daba y qué descubriste después.",
  "Comprueba: jakby + pasado, wyglądał na + acusativo / sprawiał wrażenie, wydawało mi się, że…, gdybym wiedział / wiedziała…",
  "Kiedy poznałam mojego sąsiada Andrzeja, wydawał mi się bardzo niemiły. Nigdy nie mówił dzień dobry i patrzył na mnie, jakbym zrobiła mu coś złego. Wyglądał na kogoś, kto nie chce z nikim rozmawiać. Pewnego dnia zepsuł mi się zamek i Andrzej pomagał mi przez dwie godziny. Widać było, że lubi naprawiać rzeczy. Teraz wiem, że jest po prostu nieśmiały. Gdybym wiedziała, zaprosiłabym go na kawę dużo wcześniej.",
  ["jakby + pasado", "wyglądał na / sprawiał wrażenie", "widać było, że", "gdybym wiedziała"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u3b-write-colleague",
  "express",
  "Escribe a un amigo sobre un compañero nuevo que se comporta como si fuera el jefe. Añade un niby… escéptico.",
  "Comprueba: jakby + pasado, jak gdyby nigdy nic, niby…, wygląda na…",
  "Cześć, Kasiu! Mam nowego kolegę, Rafała, który mówi, jakby był dyrektorem. Wczoraj tłumaczył nam, jak organizować zebrania, jakbyśmy pracowali w firmie od jednego dnia. Potem zapomniał wysłać ważny raport i pracował dalej, jak gdyby nigdy nic. Niby jest bardzo doświadczony, a myli najprostsze rzeczy. Ale wygląda na porządnego człowieka, więc dam mu szansę. Buziaki, Lucía",
  ["jakby + pasado", "jak gdyby nigdy nic", "niby", "wygląda na"],
  50,
  110,
  9,
);
console.log("B2 3B", b.save(), "unit 3 total", renumber(3, PL));
