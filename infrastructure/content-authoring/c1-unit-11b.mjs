// Spanish for Polish speakers — C1 unit 11B (¡Todo lo contrario!: rebutting — reconozco que… pero, no por ello,
// lejos de + infinitive, una cosa es que… y otra que… + subjunctive, al / por el contrario, mientras que, con todo).
//   node infrastructure/content-authoring/c1-unit-11b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u11-tortilla.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(11, "es-c1-unit-11-tortilla", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u11b-listen-teams",
  "perceive",
  "Dialog: kto broni tortilli bez cebuli?",
  "Dwie drużyny.",
  ["Carlos", "Amparo", "Rosa"],
);
b.mc(
  "es-c1-u11b-listen-argument",
  "perceive",
  "Dialog: jaki jest główny argument Carlosa?",
  "La disfraza.",
  ["Cebula ukrywa smak.", "Cebula jest droga.", "Cebula długo się smaży."],
);
b.mc("es-c1-u11b-listen-juicy", "perceive", "Dialog: co, zdaniem Amparo, daje cebula?", "Jugosa.", [
  "Soczystość",
  "Kolor",
  "Zapach domu",
]);
b.mc("es-c1-u11b-listen-call", "perceive", "Dialog: co wyznaje Rosa?", "Veinticinco años.", [
  "Od lat dodaje cebulę do tortilli Carlosa.",
  "Nie umie robić tortilli.",
  "Kupuje tortillę w sklepie.",
]);
b.tf(
  "es-c1-u11b-listen-change",
  "perceive",
  "Dialog: po telefonie Rosy Carlos oficjalnie zmienia zdanie.",
  "Con todo…",
  false,
);
b.mc(
  "es-c1-u11b-listen-judge",
  "perceive",
  "Dialog: kogo naśladuje Amparo, mówiąc „Señoría, no tengo más preguntas”?",
  "Znane z filmów.",
  ["Adwokata w sądzie", "Kelnera w restauracji", "Lekarza w szpitalu"],
);
// CONECTAR
b.match(
  "es-c1-u11b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Kuchnia i debata.",
  [
    ["dar la razón", "przyznać rację"],
    ["llevar la contraria", "sprzeciwiać się"],
    ["jugoso", "soczysty"],
    ["picar", "siekać"],
  ],
);
b.mc("es-c1-u11b-sobrar", "connect", "„Zostały trzy kawałki.” Co wybierasz?", "Jak gustar.", [
  "Han sobrado tres trozos.",
  "Ha sobrado tres trozos.",
  "Hemos sobrado tres trozos.",
]);
b.mc("es-c1-u11b-toca", "connect", "Grasz w karty i czekasz na kolegę. Co mu mówisz?", "Kolej.", [
  "Te toca.",
  "Te sobra.",
  "Te da la razón.",
]);
b.tf(
  "es-c1-u11b-razon",
  "connect",
  "Tener razón i dar la razón znaczą to samo.",
  "Mieć i przyznać.",
  false,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u11b-contrario",
  "structure",
  "—¿Te molesto? —___, me ayudas mucho.",
  "Samodzielne zaprzeczenie.",
  ["Al contrario", "Por el contrario", "Mientras que"],
);
b.mc(
  "es-c1-u11b-por-contrario",
  "structure",
  "El norte es verde; el sur, ___, es seco.",
  "Dwa różne tematy.",
  ["por el contrario", "al contrario que", "lejos de"],
);
b.mc(
  "es-c1-u11b-una-cosa",
  "structure",
  "Una cosa es que lo ___ y otra que lo hagas.",
  "Subjuntivo w obu częściach.",
  ["digas", "dices", "dijiste"],
);
b.mc("es-c1-u11b-lejos", "structure", "„Zamiast się obrazić, zaczęła się śmiać.”", "Lejos de…", [
  "Lejos de enfadarse, se echó a reír.",
  "Lejos de que se enfada, se echó a reír.",
  "Lejos a enfadarse, se echó a reír.",
]);
b.mc(
  "es-c1-u11b-no-por-ello",
  "structure",
  "Es un hotel barato, pero ___ malo.",
  "To nie znaczy, że…",
  ["no por ello", "con todo", "al contrario"],
);
b.mc(
  "es-c1-u11b-mientras",
  "structure",
  "W którym zdaniu mientras mówi o czasie?",
  "Z que czy bez?",
  [
    "Mientras cocino, escucho la radio.",
    "Yo cocino, mientras que tú descansas.",
    "Ella es alta, mientras que él es bajo.",
  ],
);
b.mc(
  "es-c1-u11b-reconozco",
  "structure",
  "Reconozco que ___ razón en parte, pero falta un dato.",
  "Przyznajesz fakt.",
  ["tienes", "tengas", "tuvieras"],
);
b.match(
  "es-c1-u11b-match-moves",
  "structure",
  "Połącz ruch w debacie z wyrażeniem.",
  "Co robisz?",
  [
    ["przyznaję rację", "Reconozco que…"],
    ["zaprzeczam", "¡Todo lo contrario!"],
    ["rozdzielam dwie sprawy", "Una cosa es que… y otra que…"],
    ["zamykam", "Con todo, …"],
  ],
);
b.gap(
  "es-c1-u11b-gap-subj",
  "structure",
  "Uzupełnij: poder, deber, ser (właściwy tryb).",
  "Dwa razy subjuntivo, raz indicativo.",
  "Una cosa es que ___ hacerlo y otra que ___ hacerlo, amigo. Reconozco que la idea ___ buena.",
  [["puedas"], ["debas"], ["es"]],
);
b.gap(
  "es-c1-u11b-gap-moves",
  "structure",
  "Uzupełnij: lejos, ello, todo.",
  "Trzy stałe wyrażenia.",
  "___ de rendirse, volvió a intentarlo. Es mayor, pero no por ___ débil. Perdimos el partido; con ___, fue un gran día.",
  [["Lejos"], ["ello"], ["todo"]],
);
b.tf(
  "es-c1-u11b-mood-mientras-que",
  "structure",
  "Mientras que w znaczeniu „podczas gdy” łączy się z indicativo.",
  "Zestawiasz fakty.",
  true,
);
b.order(
  "es-c1-u11b-order-things",
  "structure",
  "Ułóż: Co innego, że ci się podoba, a co innego, że jest zdrowe.",
  "Dwa razy que + subjuntivo.",
  ["Una cosa es", "que te guste", "y otra", "que sea sano."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u11b-to-lejos",
  "transform",
  "Przepisz z lejos de: No me ayudó, sino que me molestó. (zacznij od Lejos)",
  "Zaimek po bezokoliczniku.",
  ["Lejos de ayudarme, me molestó."],
);
b.ta(
  "es-c1-u11b-to-reconozco",
  "transform",
  "Połącz z reconozco que i pero: Es caro. Merece la pena.",
  "Dwa razy indicativo.",
  ["Reconozco que es caro, pero merece la pena."],
);
b.ta(
  "es-c1-u11b-to-no-por-ello",
  "transform",
  "Dokończ z no por ello i przymiotnikiem interesante: El libro es largo, pero eso no significa que no sea interesante. (El libro es largo, pero… menos interesante)",
  "No por ello + menos.",
  [
    "El libro es largo, pero no por ello menos interesante.",
    "El libro es largo, pero no por ello es menos interesante.",
  ],
);
b.ta(
  "es-c1-u11b-to-mientras-que",
  "transform",
  "Połącz z mientras que: Yo madrugo. Tú te levantas tarde.",
  "Przecinek przed spójnikiem.",
  ["Yo madrugo, mientras que tú te levantas tarde."],
);
b.ta(
  "es-c1-u11b-fix-mood",
  "transform",
  "Popraw błędy: Una cosa es que es barato y otra que es bueno.",
  "Dwa razy ser.",
  ["Una cosa es que sea barato y otra que sea bueno."],
);
b.ta(
  "es-c1-u11b-translate-right",
  "transform",
  "Powiedz po hiszpańsku do koleżanki: W tym przyznaję ci rację.",
  "Dar la razón + en.",
  [
    "Te doy la razón en eso.",
    "En eso te doy la razón.",
    "Te doy la razón en esto.",
    "En esto te doy la razón.",
  ],
);
// SONAR
b.mc(
  "es-c1-u11b-sound-concede",
  "sound",
  "Jak brzmi część Reconozco que está rica przed pero?",
  "Zapowiadasz kontrę.",
  ["Głos wznosi się i zawisa.", "Głos opada jak na końcu zdania.", "Mówisz szeptem."],
);
b.mc(
  "es-c1-u11b-sound-contrario",
  "sound",
  "Gdzie jest szczyt w ¡Todo lo contrario!?",
  "Jeden akcent zdaniowy.",
  ["con-TRA-rio", "TO-do", "lo"],
);
b.tf(
  "es-c1-u11b-sound-contrast",
  "sound",
  "W una cosa es que puedas y otra que debas podkreślasz puedas i debas.",
  "Para kontrastowa.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u11b-culture-use",
  "culture",
  "Blog: do czego, według Oli, przydaje się spór o cebulę?",
  "Nadie pregunta por el sueldo.",
  ["Pozwala uniknąć niewygodnych pytań.", "Pomaga nauczyć się gotować.", "Uczy matematyki."],
);
b.mc(
  "es-c1-u11b-culture-answer",
  "culture",
  "Blog: jaka odpowiedź jest zawsze bezpieczna?",
  "La mejor es…",
  [
    "Że najlepsza jest tortilla twojej mamy.",
    "Że najlepsza jest tortilla z baru.",
    "Że tortilla jest niezdrowa.",
  ],
);
b.tf(
  "es-c1-u11b-culture-play",
  "culture",
  "Llevar la contraria bywa w Hiszpanii formą zabawy.",
  "Atakuje się pomysł, nie osobę.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u11b-write-debate",
  "express",
  "Ktoś twierdzi: „Uczenie się języków nie ma już sensu, bo są tłumacze automatyczne”. Odpowiedz: przyznaj część racji i odeprzyj resztę. Użyj reconozco que, una cosa es que… y otra que…, lejos de i con todo.",
  "Sprawdź: najpierw przyznanie, potem kontra, subjuntivo w obu częściach, spokojny ton.",
  "Reconozco que los traductores son rápidos y que me han salvado en más de una farmacia. Ahora bien, una cosa es que una máquina traduzca un menú y otra muy distinta que entienda un chiste de tu suegra. Lejos de hacer inútil el estudio, estos programas nos dejan tiempo para lo importante: hablar. Aprender una lengua es lento, pero no por ello absurdo. Con todo, si solo quieres pedir un café, usa el móvil. Yo prefiero que el camarero me conozca.",
  ["przyznanie i kontra", "struktury", "przekonywanie"],
  50,
  120,
  9,
);
b.write(
  "es-c1-u11b-write-trivial",
  "express",
  "Napisz krótką wymianę zdań (cztery kwestie) między dwiema osobami, które kłócą się śmiertelnie poważnie o drobiazg. Każda kwestia ma zawierać inne wyrażenie z lekcji.",
  "Sprawdź: al contrario tylko jako odpowiedź, logiczny przebieg, zabawne zakończenie.",
  "—La ventana, cerrada. Con el frío que hace, dormir con ella abierta es una locura. —Al contrario: el aire fresco es salud. —Reconozco que ventilar es sano, pero una cosa es que ventiles y otra que nieve sobre la almohada. —Lejos de quejarte, deberías darme las gracias: ya no necesitamos nevera. Con todo, si me traes otra manta, podemos negociar.",
  ["wyrażenia", "logika", "humor"],
  35,
  110,
  9,
);
planImages([
  {
    asset: "c1-u11-tortilla.webp",
    prompt:
      "Small neighbourhood radio studio in Valencia: an energetic woman in her late sixties and a man in his late forties face each other across a table with microphones, each defending a potato omelette on a plate in front of them, a young blonde presenter with headphones between them tries not to laugh, one cut onion under a glass bell in the middle like evidence, warm light, comic dramatic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 11B", b.save(), "unit 11 total", renumber(11, C1));
