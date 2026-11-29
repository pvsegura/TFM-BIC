// Polish for Spanish speakers — A2 unit 3A (Co się stało? motion verbs in the past) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-3a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(3, "pl-es-a2-unit-3-on-the-way", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u3a-listen-why",
  "perceive",
  "Diálogo: ¿por qué se quedó dormido Javier?",
  "Budzik nie zadzwonił i zaspałem.",
  ["No sonó el despertador.", "Estuvo enfermo.", "Trabajó por la noche."],
);
b.mc(
  "pl-es-a2-u3a-listen-how",
  "perceive",
  "Diálogo: ¿cómo llegó por fin Javier a la oficina?",
  "Autobus nie przyjechał, więc poszedłem pieszo.",
  ["Andando.", "En taxi.", "En el siguiente autobús."],
);
b.mc(
  "pl-es-a2-u3a-listen-minutes",
  "perceive",
  "Diálogo: ¿cuánto tiempo caminó Javier?",
  "Szedłem czterdzieści minut!",
  ["Cuarenta minutos.", "Veinte minutos.", "Una hora y media."],
);
b.mc(
  "pl-es-a2-u3a-listen-anna",
  "perceive",
  "Diálogo: ¿qué le pasó ayer a la señora Anna?",
  "Tramwaj się zepsuł i przyjechałam do pracy o dziesiątej.",
  ["Se estropeó el tranvía y llegó a las diez.", "Se quedó dormida.", "Perdió las llaves."],
);
b.tf(
  "pl-es-a2-u3a-listen-meeting",
  "perceive",
  "Diálogo: la reunión de ayer fue muy larga.",
  "Zaczęli beze mnie i to było najkrótsze zebranie w roku!",
  false,
);
b.mc(
  "pl-es-a2-u3a-listen-valencia",
  "perceive",
  "Diálogo: ¿cuándo fue Javier a Valencia por última vez?",
  "Ostatni raz pojechałem tam w 2022 roku na ślub kolegi.",
  [
    "En 2022, a la boda de un amigo.",
    "El mes pasado, por trabajo.",
    "Hace diez años, de vacaciones.",
  ],
);
b.tf(
  "pl-es-a2-u3a-listen-tomek",
  "perceive",
  "Diálogo: Tomek ha estado en Valencia.",
  "Nie, nigdy. W tym roku prawie nigdzie nie jeździłem.",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u3a-match-problems",
  "connect",
  "Une cada expresión con su traducción.",
  "Zaspać = quedarse dormido; korek = el atasco.",
  [
    ["zaspać", "quedarse dormido"],
    ["spóźnić się", "llegar tarde"],
    ["korek", "el atasco"],
    ["zepsuć się", "estropearse"],
    ["przystanek", "la parada"],
  ],
);
b.match(
  "pl-es-a2-u3a-match-reactions",
  "connect",
  "Une cada reacción con su traducción.",
  "Reacciones típicas a una historia de mala suerte.",
  [
    ["Ojej!", "¡Vaya!"],
    ["Ale pech!", "¡Qué mala suerte!"],
    ["Nie mów!", "¡No me digas!"],
    ["Nic się nie stało.", "No pasa nada."],
  ],
);
b.mc(
  "pl-es-a2-u3a-mc-uciekl",
  "connect",
  "¿Qué significa «Uciekł mi tramwaj»?",
  "Literalmente «se me escapó el tranvía»: lo he perdido.",
  ["He perdido el tranvía.", "El tranvía se ha estropeado.", "He olvidado el billete."],
);
b.mc(
  "pl-es-a2-u3a-mc-reaction",
  "connect",
  "Un compañero dice: Zgubiłem portfel ze wszystkimi dokumentami. ¿Cómo reaccionas?",
  "Ante una mala noticia: Ale pech! / Ojej!",
  ["Ale pech!", "Zazdroszczę!", "Super!"],
);
b.ta(
  "pl-es-a2-u3a-ta-word-stop",
  "connect",
  "Escribe en polaco: la parada (del autobús).",
  "Przystanek.",
  ["przystanek"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-a2-u3a-mc-on-foot",
  "structure",
  "«El fin de semana fui a Gdańsk» (desde Varsovia, hombre). ¿Qué dices?",
  "A otra ciudad se va en vehículo: pojechać.",
  ["Pojechałem do Gdańska.", "Poszedłem do Gdańska.", "Przyszedłem do Gdańska."],
);
b.gap(
  "pl-es-a2-u3a-gap-trip",
  "structure",
  "Completa: un trayecto (iść / jechać) o lo habitual (chodzić / jeździć). Habla un hombre.",
  "Trayecto en curso: szedłem, jechałem. Habitual o repetido: chodziłem, jeździłem.",
  "Wczoraj ___ (iść / chodzić) do pracy czterdzieści minut. Jako dziecko ___ (iść / chodzić) do szkoły pieszo. Do Walencji ___ (jechać / jeździć) wiele razy.",
  [["szedłem"], ["chodziłem"], ["jeździłem"]],
);
b.match(
  "pl-es-a2-u3a-match-prefixes",
  "structure",
  "Une cada verbo con su significado.",
  "Przy- llegar, wy- salir, po- ir a, do- alcanzar.",
  [
    ["przyjść", "llegar (a pie)"],
    ["wyjść", "salir (a pie)"],
    ["przyjechać", "llegar (en vehículo)"],
    ["wyjechać", "salir (en vehículo)"],
    ["dojść", "llegar hasta (a pie)"],
  ],
);
b.gap(
  "pl-es-a2-u3a-gap-prefix",
  "structure",
  "Completa con el pasado (habla una mujer).",
  "A pie: wyszłam, poszłam; en vehículo: przyjechałam.",
  "___ (wyjść) z domu o ósmej, ___ (pójść) na przystanek i ___ (przyjechać) do pracy autobusem.",
  [["Wyszłam"], ["poszłam"], ["przyjechałam"]],
);
b.mc(
  "pl-es-a2-u3a-mc-car",
  "structure",
  "«He llegado al trabajo en coche» (hombre). ¿Qué frase es correcta?",
  "En coche → familia de jechać: przyjechałem.",
  [
    "Przyjechałem do pracy samochodem.",
    "Przyszedłem do pracy samochodem.",
    "Poszedłem do pracy samochodem.",
  ],
);
b.mc(
  "pl-es-a2-u3a-mc-school",
  "structure",
  "«Fui al colegio a pie durante doce años» (mujer). ¿Qué eliges?",
  "Habitual durante años → chodzić: chodziłam.",
  [
    "Chodziłam do szkoły pieszo przez dwanaście lat.",
    "Szłam do szkoły pieszo przez dwanaście lat.",
    "Poszłam do szkoły pieszo przez dwanaście lat.",
  ],
);
b.gap(
  "pl-es-a2-u3a-gap-prepositions",
  "structure",
  "Completa con do, na, z o w.",
  "Do + genitivo (ir a), z + genitivo (salir de), na + acusativo (evento), w + locativo (estar).",
  "Wyszedłem ___ domu, pojechałem ___ Krakowa ___ ślub i byłem tam ___ hotelu dwa dni.",
  [["z"], ["do"], ["na"], ["w"]],
);
b.order(
  "pl-es-a2-u3a-order-last-time",
  "structure",
  "Ordena: La última vez fui allí en 2022 (hombre).",
  "Ostatni raz + pojechałem + tam + w 2022 roku.",
  ["Ostatni raz", "pojechałem", "tam", "w 2022 roku."],
);
b.order(
  "pl-es-a2-u3a-order-bus",
  "structure",
  "Ordena: El autobús no vino, así que fui andando (hombre).",
  "Autobus nie przyjechał, + więc + poszedłem pieszo.",
  ["Autobus nie przyjechał,", "więc", "poszedłem", "pieszo."],
);
// SONAR
b.mc(
  "pl-es-a2-u3a-sound-przy",
  "sound",
  "¿Cómo suena przy- en przyszedłem?",
  "Rz detrás de p sorda se ensordece: [psz].",
  ["[psz]", "[prz] con r española", "[pż]"],
);
b.tf(
  "pl-es-a2-u3a-sound-drzwi",
  "sound",
  "En drzwi la rz también suena sz.",
  "No: detrás de d (sonora) la rz suena ż: [dżwi].",
  false,
);
b.mc("pl-es-a2-u3a-sound-trzy", "sound", "¿Cómo suena trzy?", "T + rz → [tsz]: [tszy].", [
  "[tszy]",
  "[tri]",
  "[tży] con ż sonora",
]);
// CULTURA
b.mc(
  "pl-es-a2-u3a-culture-kwadrans",
  "culture",
  "Cultura: ¿qué es el kwadrans akademicki?",
  "Los quince minutos que los estudiantes esperan si el profesor no llega.",
  [
    "Los quince minutos que se espera al profesor.",
    "Un examen de quince minutos.",
    "La pausa entre dos clases.",
  ],
);
b.tf(
  "pl-es-a2-u3a-culture-punctual",
  "culture",
  "Cultura: en Polonia llegar tarde sin avisar a una reunión de trabajo se considera poco profesional.",
  "Sí; lo normal es avisar: Przepraszam, spóźnię się dziesięć minut.",
  true,
);
b.mc(
  "pl-es-a2-u3a-reading-bus",
  "culture",
  "Lectura: ¿por qué tardó tanto el autobús?",
  "Na moście był ogromny korek.",
  ["Por un atasco enorme en el puente.", "Porque se estropeó.", "Porque nevaba."],
);
b.mc(
  "pl-es-a2-u3a-reading-time",
  "culture",
  "Lectura: ¿a qué hora llegó la autora a la oficina?",
  "Do biura przyszłam o dziewiątej zero dwie.",
  ["A las nueve y dos.", "A las ocho y media.", "A las diez."],
);
b.tf(
  "pl-es-a2-u3a-reading-job",
  "culture",
  "Lectura: al final la autora consiguió el trabajo.",
  "Pani, która prowadziła rozmowę, też się spóźniła… Dostałam tę pracę.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u3a-translate-overslept",
  "transform",
  "Escribe en polaco (habla una mujer): Me he quedado dormida.",
  "Zaspałam.",
  ["Zaspałam."],
);
b.ta(
  "pl-es-a2-u3a-translate-left",
  "transform",
  "Escribe en polaco (habla un hombre): Salí de casa a las nueve.",
  "Wyszedłem z domu o dziewiątej.",
  ["Wyszedłem z domu o dziewiątej."],
);
b.ta(
  "pl-es-a2-u3a-translate-arrived",
  "transform",
  "Escribe en polaco (habla una mujer): Llegué al trabajo en tranvía.",
  "Przyjechałam do pracy tramwajem.",
  ["Przyjechałam do pracy tramwajem.", "Tramwajem przyjechałam do pracy."],
);
b.ta(
  "pl-es-a2-u3a-translate-often",
  "transform",
  "Escribe en polaco (habla un hombre): He ido a Cracovia muchas veces.",
  "Jeździłem do Krakowa wiele razy.",
  [
    "Jeździłem do Krakowa wiele razy.",
    "Wiele razy jeździłem do Krakowa.",
    "Byłem w Krakowie wiele razy.",
  ],
);
b.ta(
  "pl-es-a2-u3a-translate-late",
  "transform",
  "Escribe en polaco (mensaje): Perdón, llegaré diez minutos tarde.",
  "Przepraszam, spóźnię się dziesięć minut.",
  ["Przepraszam, spóźnię się dziesięć minut.", "Przepraszam, spóźnię się 10 minut."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u3a-write-morning",
  "express",
  "Cuenta una mañana desastrosa (real o inventada): qué pasó, cómo fuiste, a qué hora llegaste. Usa al menos cuatro verbos de movimiento.",
  "Comprueba: wyszedłem / wyszłam z domu…, poszedłem / poszłam na przystanek…, autobus nie przyjechał…, szedłem / jechałam… minut, przyszedłem / przyjechałam o…",
  "W poniedziałek zaspałam, bo rozładował mi się telefon. Wyszłam z domu bez śniadania i poszłam na przystanek. Autobus nie przyjechał, więc pojechałam taksówką, ale był straszny korek. Jechałam prawie godzinę! Przyjechałam do biura o dziesiątej. Na szczęście szefowa też się spóźniła.",
  ["al menos cuatro verbos de movimiento", "un trayecto con iść o jechać", "a qué hora llegaste"],
  35,
  110,
  8,
);
b.write(
  "pl-es-a2-u3a-write-travel",
  "express",
  "Un amigo te pregunta: Gdzie jeździsz na wakacje? Cuenta adónde has ido muchas veces (jeździć) y describe la última vez (pojechać / być).",
  "Jeździłem / jeździłam do… wiele razy. Ostatni raz pojechałem / pojechałam tam w… roku z…, byłem / byłam… dni…",
  "Jeździłem do Portugalii wiele razy, bo mam tam przyjaciół. Ostatni raz pojechałem tam w 2023 roku z bratem. Byliśmy dziesięć dni w Lizbonie i w Porto. Codziennie chodziliśmy na plażę i jedliśmy dużo ryb. To były świetne wakacje.",
  ["jeździć para lo repetido", "pojechać o być para la última vez", "fecha"],
  30,
  100,
  8,
);
console.log("3A", b.save(), "unit 3 total", renumber(3, PL));

planImages([
  {
    asset: "a2-pl-u3-late.png",
    prompt:
      "a young man in a winter coat with a backpack walks very fast along a snowy city street in the morning, a tram passing behind him, snowy trees and apartment buildings, no text, no letters, no numbers, no signs, no labels, no logos, no route numbers",
  },
]);
