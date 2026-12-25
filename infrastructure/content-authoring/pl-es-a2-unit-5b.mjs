// Polish for Spanish speakers — A2 unit 5B (I co się stało?) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-5b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u5-lost-wallet.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(5, "pl-es-a2-unit-5-what-happened", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u5b-listen-weather",
  "perceive",
  "Diálogo: ¿qué tiempo hacía en el Wawel?",
  "Było bardzo zimno, padał śnieg, ale wszystko wyglądało pięknie.",
  ["Mucho frío y nevaba.", "Llovía y hacía viento.", "Hacía calor y sol."],
);
b.mc(
  "pl-es-a2-u5b-listen-mother",
  "perceive",
  "Diálogo: ¿qué hacía la madre de Javier mientras su padre descansaba?",
  "Kiedy mama robiła zdjęcia na dziedzińcu…",
  ["Hacía fotos en el patio.", "Compraba las entradas.", "Tomaba un café."],
);
b.mc(
  "pl-es-a2-u5b-listen-where",
  "perceive",
  "Diálogo: ¿dónde estaban cuando el padre buscó la cartera?",
  "Byliśmy w katedrze, kiedy tata zaczął szukać portfela.",
  ["En la catedral.", "En el patio.", "En una cafetería."],
);
b.mc(
  "pl-es-a2-u5b-listen-inside",
  "perceive",
  "Diálogo: ¿qué había en la cartera?",
  "W środku miał pieniądze, karty i dowód.",
  ["Dinero, tarjetas y el carné.", "Entradas y fotos.", "Solo dinero."],
);
b.tf(
  "pl-es-a2-u5b-listen-bench",
  "perceive",
  "Diálogo: cuando volvieron al patio, la cartera estaba en el banco.",
  "Pobiegliśmy z powrotem na dziedziniec, ale ławka była pusta.",
  false,
);
b.mc(
  "pl-es-a2-u5b-listen-who",
  "perceive",
  "Diálogo: ¿quién encontró la cartera?",
  "Znalazła go turystka z Japonii i zaniosła do kasy.",
  ["Una turista japonesa.", "El vigilante.", "La madre de Javier."],
);
b.mc(
  "pl-es-a2-u5b-listen-celebrate",
  "perceive",
  "Diálogo: ¿cómo lo celebró el padre de Javier?",
  "Zaprosił nas wszystkich na gorącą czekoladę, żeby to uczcić!",
  ["Les invitó a un chocolate caliente.", "Compró flores al vigilante.", "Fue a cenar pierogi."],
);
// CONECTAR
b.match(
  "pl-es-a2-u5b-match-adventure",
  "connect",
  "Une cada expresión con su traducción.",
  "Zauważyć = darse cuenta; podejść = acercarse.",
  [
    ["zauważyć", "darse cuenta"],
    ["podejść", "acercarse"],
    ["przestraszyć się", "asustarse"],
    ["zblednąć", "ponerse blanco"],
    ["podziękować", "dar las gracias"],
  ],
);
b.match(
  "pl-es-a2-u5b-match-reactions",
  "connect",
  "Une cada reacción con su traducción.",
  "Reacciones de quien escucha una historia.",
  [
    ["Ale strach!", "¡Qué susto!"],
    ["Ale szczęście!", "¡Qué suerte!"],
    ["I co wtedy?", "¿Y entonces?"],
    ["Co za historia!", "¡Qué historia!"],
  ],
);
b.mc(
  "pl-es-a2-u5b-mc-biuro",
  "connect",
  "¿Dónde buscas una cartera perdida en una ciudad polaca?",
  "En el biuro rzeczy znalezionych o en la policía.",
  ["W biurze rzeczy znalezionych.", "W informacji turystycznej.", "Na poczcie."],
);
b.mc(
  "pl-es-a2-u5b-mc-straz",
  "connect",
  "Strażnik viene de straż. ¿Qué otra palabra tiene la misma raíz?",
  "Straż pożarna (los bomberos): alguien que vigila y protege.",
  ["straż pożarna", "strach", "stragan"],
);
b.ta(
  "pl-es-a2-u5b-ta-word-wallet",
  "connect",
  "Escribe en polaco: la cartera (para el dinero).",
  "Portfel.",
  ["portfel"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u5b-gap-background",
  "structure",
  "Completa el fondo con imperfectivos.",
  "Tiempo, lugar, estado → imperfectivo.",
  "Tego dnia ___ (być) bardzo zimno, ___ (padać) śnieg i wszystko ___ (wyglądać) pięknie.",
  [["było"], ["padał"], ["wyglądało"]],
);
b.gap(
  "pl-es-a2-u5b-gap-events",
  "structure",
  "Completa los hechos con perfectivos.",
  "Hechos que hacen avanzar la historia → perfectivo.",
  "Tata ___ (usiąść) na ławce, ___ (zostawić) portfel, a potem strażnik nam go ___ (oddać).",
  [["usiadł"], ["zostawił"], ["oddał"]],
);
b.mc(
  "pl-es-a2-u5b-mc-kiedy",
  "structure",
  "«Mientras mi madre hacía fotos, mi padre perdió la cartera.» ¿Qué eliges?",
  "Acción en curso → imperfectivo (robiła); hecho → perfectivo (zgubił).",
  [
    "Kiedy mama robiła zdjęcia, tata zgubił portfel.",
    "Kiedy mama zrobiła zdjęcia, tata gubił portfel.",
    "Kiedy mama robi zdjęcia, tata zgubił portfel.",
  ],
);
b.mc(
  "pl-es-a2-u5b-mc-nagle",
  "structure",
  "¿Qué frase es correcta?",
  "Nagle introduce un hecho repentino: perfectivo.",
  ["Nagle zadzwonił telefon.", "Nagle dzwonił telefon.", "Nagle dzwoni telefon wczoraj."],
);
b.gap(
  "pl-es-a2-u5b-gap-interrupted",
  "structure",
  "Completa: acción en curso interrumpida por un hecho.",
  "Imperfectivo (fondo) + kiedy + perfectivo (hecho).",
  "___ (my, być) w katedrze, kiedy tata ___ (zacząć) szukać portfela.",
  [["Byliśmy"], ["zaczął"]],
);
b.mc(
  "pl-es-a2-u5b-mc-state",
  "structure",
  "«Mi padre se puso blanco» (en un momento concreto). ¿Qué eliges?",
  "Cambio repentino de estado → perfectivo: zbladł.",
  ["Tata zbladł.", "Tata bladł.", "Tata był blady codziennie."],
);
b.mc(
  "pl-es-a2-u5b-mc-feelings",
  "structure",
  "«Mi madre estaba muy nerviosa» (durante un rato). ¿Qué eliges?",
  "Estado de fondo → imperfectivo: denerwowała się.",
  [
    "Mama bardzo się denerwowała.",
    "Mama bardzo się zdenerwowała przez godzinę.",
    "Mama bardzo się denerwuje wczoraj.",
  ],
);
b.gap(
  "pl-es-a2-u5b-gap-podejsc",
  "structure",
  "Completa con el pasado de podejść.",
  "Como iść: podszedł (él), podeszła (ella), podeszli (ellos).",
  "Nagle ___ do nas strażnik, a potem ___ też turystka.",
  [["podszedł"], ["podeszła"]],
);
b.order(
  "pl-es-a2-u5b-order-while",
  "structure",
  "Ordena: Mientras hablábamos, empezó a nevar.",
  "Kiedy + imperfectivo, luego perfectivo.",
  ["Kiedy", "rozmawialiśmy,", "zaczął", "padać śnieg."],
);
b.order(
  "pl-es-a2-u5b-order-suddenly",
  "structure",
  "Ordena: De repente se nos acercó un vigilante.",
  "Nagle + podszedł + do nas + strażnik.",
  ["Nagle", "podszedł", "do nas", "strażnik."],
);
// SONAR
b.mc(
  "pl-es-a2-u5b-sound-brat",
  "sound",
  "En Cracovia, ¿cómo suena «brat ojca»?",
  "La t final se vuelve sonora delante de vocal: [brad ojca].",
  ["[brad ojca]", "[brat ojca]", "[bra ojca]"],
);
b.tf(
  "pl-es-a2-u5b-sound-warsaw",
  "sound",
  "En Varsovia también se dice [brad ojca].",
  "No: en Varsovia se mantiene la sorda, [brat ojca].",
  false,
);
b.mc(
  "pl-es-a2-u5b-sound-las",
  "sound",
  "En Poznań, «las i rzeka» suena…",
  "S final + vocal → z: [laz i rzeka].",
  ["[laz i rzeka]", "[las i rzeka]", "[lasz i rzeka]"],
);
// CULTURA
b.mc(
  "pl-es-a2-u5b-culture-zima",
  "culture",
  "Cultura: ¿cuándo empezó la «zima stulecia»?",
  "La Nochevieja de 1978.",
  ["En la Nochevieja de 1978.", "En la Navidad de 1989.", "En enero de 2004."],
);
b.tf(
  "pl-es-a2-u5b-culture-wawel",
  "culture",
  "Cultura: el Wawel fue durante siglos la residencia de los reyes polacos.",
  "Sí, y en su catedral están enterrados muchos reyes.",
  true,
);
b.mc(
  "pl-es-a2-u5b-reading-night",
  "culture",
  "Lectura: ¿qué pasó en la noche de Nochevieja de 1978?",
  "W nocy nagle zrobiło się bardzo zimno i zaczął padać śnieg.",
  [
    "De repente hizo mucho frío y empezó a nevar.",
    "Hubo una tormenta de verano.",
    "Se fue la luz por un incendio.",
  ],
);
b.mc(
  "pl-es-a2-u5b-reading-heating",
  "culture",
  "Lectura: ¿cómo durmieron en el bloque?",
  "W naszym bloku nie działało ogrzewanie i spaliśmy w kurtkach.",
  [
    "Con chaquetas, porque no funcionaba la calefacción.",
    "En casa de los abuelos.",
    "En el colegio.",
  ],
);
b.tf(
  "pl-es-a2-u5b-reading-school",
  "culture",
  "Lectura: los niños estaban tristes porque cerraron los colegios.",
  "Szkoły były zamknięte, więc my, dzieci, byliśmy szczęśliwi.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u5b-translate-weather",
  "transform",
  "Escribe en polaco: Hacía mucho frío y nevaba.",
  "Było bardzo zimno i padał śnieg.",
  ["Było bardzo zimno i padał śnieg."],
);
b.ta(
  "pl-es-a2-u5b-translate-while",
  "transform",
  "Escribe en polaco (habla una mujer): Mientras hacía fotos, mi padre perdió la cartera.",
  "Kiedy robiłam zdjęcia, tata zgubił portfel.",
  [
    "Kiedy robiłam zdjęcia, tata zgubił portfel.",
    "Kiedy robiłam zdjęcia, mój tata zgubił portfel.",
  ],
);
b.ta(
  "pl-es-a2-u5b-translate-suddenly",
  "transform",
  "Escribe en polaco: De repente sonó el teléfono.",
  "Nagle zadzwonił telefon.",
  ["Nagle zadzwonił telefon."],
);
b.ta(
  "pl-es-a2-u5b-translate-were",
  "transform",
  "Escribe en polaco (grupo con hombres): Estábamos en el museo cuando empezó a llover.",
  "Byliśmy w muzeum, kiedy zaczął padać deszcz.",
  ["Byliśmy w muzeum, kiedy zaczął padać deszcz.", "Byliśmy w muzeum, kiedy zaczęło padać."],
);
b.ta(
  "pl-es-a2-u5b-translate-scare",
  "transform",
  "Escribe en polaco: ¡Qué susto! ¿Y qué pasó?",
  "Ale strach! I co się stało?",
  ["Ale strach! I co się stało?"],
);
// EXPRESAR
b.write(
  "pl-es-a2-u5b-write-story",
  "express",
  "Cuenta una aventura de viaje (real o inventada): primero el fondo, luego los hechos en orden y el final.",
  "Comprueba: fondo con imperfectivos (było, padał, byliśmy…); hechos con perfectivos; kiedy…, nagle…, w końcu…",
  "Zeszłego lata byłam z chłopakiem w Rzymie. Było bardzo gorąco i wszędzie było pełno turystów. Kiedy oglądaliśmy fontannę di Trevi, jakiś mężczyzna poprosił mnie o zdjęcie. Nagle zauważyłam, że moja torebka jest otwarta. Szukałam telefonu, ale go nie było. Poszliśmy na policję. W końcu hotel bardzo nam pomógł i wyjazd i tak był udany.",
  ["fondo con imperfectivos", "hechos con perfectivos", "kiedy / nagle", "final"],
  45,
  130,
  10,
);
b.write(
  "pl-es-a2-u5b-write-blackout",
  "express",
  "Imagina que de repente se va la luz en toda la ciudad. Cuenta dónde estabas, qué hacías y qué pasó después.",
  "Byłem / byłam w… i… (imperfectivo); nagle zgasło światło…; potem…, w końcu… (perfectivo).",
  "Był wtorek po południu. Byłem w supermarkecie i robiłem zakupy. Nagle zgasło światło i zrobiło się ciemno. Dzieci zaczęły płakać, a ludzie wyszli na ulicę. Wróciłem do domu pieszo. Wieczorem zjedliśmy kolację przy świecach i graliśmy w karty. Prąd wrócił o dziesiątej.",
  ["qué hacías (imperfectivo)", "hechos (perfectivo)", "nagle"],
  35,
  110,
  8,
);
console.log("5B", b.save(), "unit 5 total", renumber(5, PL));
