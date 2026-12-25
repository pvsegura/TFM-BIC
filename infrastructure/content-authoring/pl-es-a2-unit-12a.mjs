// Polish for Spanish speakers — A2 unit 12A (final task: organising a stay in Poland) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-12a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u12-plan.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(12, "pl-es-a2-unit-12-stay", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u12a-listen-arrival",
  "perceive",
  "Diálogo: ¿cuándo llegan los padres de Javier y cuánto tiempo se quedan?",
  "Trzeciego maja. Zostaną dziesięć dni.",
  ["El 3 de mayo, diez días.", "El 10 de mayo, tres días.", "En agosto, una semana."],
);
b.tf(
  "pl-es-a2-u12a-listen-first",
  "perceive",
  "Diálogo: los padres de Javier ya han estado en Polonia.",
  "Pierwszy raz będą w Polsce.",
  false,
);
b.mc(
  "pl-es-a2-u12a-listen-flat",
  "perceive",
  "Diálogo: ¿por qué los padres no dormirán en casa de Javier?",
  "Moje mieszkanie jest za małe.",
  ["Su piso es demasiado pequeño.", "Vive con Tomek.", "Su piso está lejos del centro."],
);
b.mc(
  "pl-es-a2-u12a-listen-advice",
  "perceive",
  "Diálogo: ¿qué le aconseja Kasia sobre el alojamiento?",
  "Na twoim miejscu wynajęłabym mieszkanie. Jest tańsze niż hotel i ma kuchnię.",
  [
    "Alquilar un apartamento, porque es más barato y tiene cocina.",
    "Reservar un hotel en el centro.",
    "Dormir en casa de ella.",
  ],
);
b.mc(
  "pl-es-a2-u12a-listen-hurry",
  "perceive",
  "Diálogo: ¿por qué hay que reservar enseguida?",
  "Bo to majówka i wszyscy podróżują.",
  [
    "Porque es el puente de mayo y todo el mundo viaja.",
    "Porque el piso está de oferta.",
    "Porque el dueño se va de viaje.",
  ],
);
b.tf(
  "pl-es-a2-u12a-listen-krakow",
  "perceive",
  "Diálogo: Javier estuvo en Cracovia y llovió todo el tiempo.",
  "Pojechałem tam w zeszłym roku z Tomkiem. Bardzo mi się podobało, ale cały czas padało.",
  true,
);
b.mc(
  "pl-es-a2-u12a-listen-dinner",
  "perceive",
  "Diálogo: ¿qué hará Kasia para los padres de Javier?",
  "Zrobię im prawdziwe pierogi.",
  ["Les cocinará pierogi.", "Les enseñará Gdańsk.", "Les comprará las entradas."],
);
// CONECTAR
b.match(
  "pl-es-a2-u12a-match-travel",
  "connect",
  "Relaciona las palabras con su traducción.",
  "Nocleg = alojamiento.",
  [
    ["nocleg", "alojamiento"],
    ["bilet wstępu", "entrada"],
    ["plan zwiedzania", "itinerario"],
    ["długi weekend", "puente"],
    ["z wyprzedzeniem", "con tiempo"],
  ],
);
b.match(
  "pl-es-a2-u12a-match-advice",
  "connect",
  "Relaciona los consejos con su traducción.",
  "Na twoim miejscu… = yo que tú…",
  [
    ["Na twoim miejscu zarezerwowałbym.", "Yo que tú reservaría."],
    ["Powinieneś zarezerwować.", "Deberías reservar."],
    ["Moglibyście zarezerwować.", "Podríais reservar."],
    ["Może zarezerwujesz?", "¿Por qué no reservas?"],
    ["Zarezerwuj od razu.", "Reserva ya."],
  ],
);
b.mc(
  "pl-es-a2-u12a-majowka",
  "connect",
  "¿Qué es la majówka?",
  "Maj = mayo: el 1 y el 3 de mayo son festivos.",
  [
    "El puente largo de principios de mayo.",
    "Una fiesta de la cosecha en agosto.",
    "Las vacaciones de invierno.",
  ],
);
b.mc(
  "pl-es-a2-u12a-nocleg",
  "connect",
  "La palabra nocleg viene de…",
  "Nocleg es el sitio donde pasas la noc (noche).",
  ["noc (noche).", "nowy (nuevo).", "noga (pierna)."],
);
b.gap(
  "pl-es-a2-u12a-gap-vocab",
  "connect",
  "Completa con: nocleg, w obie strony, sezon.",
  "Cada palabra encaja en una sola frase. Ojo: tras nie va el genitivo.",
  "W sierpniu jest ___ i wszystko jest droższe. Mam już bilet ___. Jeszcze nie znalazłem ___.",
  [["sezon"], ["w obie strony"], ["noclegu"]],
);
// ESTRUCTURAR
b.mc(
  "pl-es-a2-u12a-tense-experience",
  "structure",
  "«¿Has estado alguna vez en Gdańsk?» (a una mujer). ¿Qué eliges?",
  "Experiencia: być en pasado, femenino: byłaś.",
  ["Byłaś kiedyś w Gdańsku?", "Będziesz kiedyś w Gdańsku?", "Byłabyś kiedyś w Gdańsku?"],
);
b.mc(
  "pl-es-a2-u12a-tense-habit",
  "structure",
  "«Cada verano íbamos a la playa.» ¿Qué eliges?",
  "Costumbre en el pasado: imperfectivo (jeździć).",
  [
    "Co roku latem jeździliśmy nad morze.",
    "Co roku latem pojechaliśmy nad morze.",
    "Co roku latem pojedziemy nad morze.",
  ],
);
b.mc(
  "pl-es-a2-u12a-tense-once",
  "structure",
  "«El año pasado fuimos a Zakopane (un viaje).» ¿Qué eliges?",
  "Un viaje concreto y acabado: perfectivo (pojechać).",
  [
    "W zeszłym roku pojechaliśmy do Zakopanego.",
    "W zeszłym roku jedziemy do Zakopanego.",
    "W zeszłym roku pojedziemy do Zakopanego.",
  ],
);
b.gap(
  "pl-es-a2-u12a-gap-past",
  "structure",
  "Completa en pasado (habla un hombre): pojechać, padać (ono), podobać się (ono).",
  "Un viaje → perfectivo; el tiempo que hacía → imperfectivo.",
  "W zeszłym roku ___ do Krakowa. Cały czas ___, ale bardzo mi się ___.",
  [["pojechałem"], ["padało"], ["podobało"]],
);
b.gap(
  "pl-es-a2-u12a-gap-future",
  "structure",
  "Completa en futuro: przyjechać (oni), zostać (oni), zrobić (ja).",
  "Perfectivo en presente = futuro: przyjadą, zostaną, zrobię.",
  "Moi rodzice ___ trzeciego maja i ___ dziesięć dni. Ja ___ pierogi.",
  [["przyjadą"], ["zostaną"], ["zrobię"]],
);
b.mc(
  "pl-es-a2-u12a-na-twoim",
  "structure",
  "«Yo que tú iría a la montaña» (habla una mujer). ¿Qué eliges?",
  "Na twoim miejscu + condicional femenino: pojechałabym.",
  [
    "Na twoim miejscu pojechałabym w góry.",
    "Jeśli byłabym tobą, pojadę w góry.",
    "Na twoim miejscu pojadę w góry.",
  ],
);
b.gap(
  "pl-es-a2-u12a-gap-advice",
  "structure",
  "Completa: powinien (a un hombre), móc (a vosotros, grupo mixto), wynająć (yo, mujer).",
  "Powinien → forma de ty masculina; móc → condicional wy; wynająć → condicional ja femenino.",
  "___ zarezerwować od razu. ___ pojechać pociągiem. Na twoim miejscu ___ mieszkanie.",
  [["Powinieneś"], ["Moglibyście"], ["wynajęłabym"]],
);
b.gap(
  "pl-es-a2-u12a-gap-cases",
  "structure",
  "Completa: do Gdańska / w Gdańsku, nad morze / nad morzem.",
  "¿Adónde? do + genitivo, nad + acusativo; ¿dónde? w + locativo, nad + instrumental.",
  "Jutro jedziemy ___. ___ jest piękna starówka. Potem pojedziemy ___ i będziemy cały dzień ___.",
  [["do Gdańska"], ["W Gdańsku"], ["nad morze"], ["nad morzem"]],
);
b.mc(
  "pl-es-a2-u12a-pron-imperative",
  "structure",
  "«¿Las entradas? Compradlas por internet.» ¿Qué eliges?",
  "Imperativo (wy) + el pronombre detrás: kupcie je.",
  [
    "Bilety? Kupcie je przez internet.",
    "Bilety? Je kupcie przez internet.",
    "Bilety? Kupcie ich przez internet.",
  ],
);
b.order(
  "pl-es-a2-u12a-order-advice",
  "structure",
  "Ordena: Deberías comprar las entradas antes (a un hombre).",
  "Powinieneś + kupić + bilety + wcześniej.",
  ["Powinieneś", "kupić", "bilety", "wcześniej."],
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u12a-transform-advice",
  "transform",
  "Convierte en consejo con na twoim miejscu (habla un hombre): Zarezerwuj hotel od razu.",
  "Na twoim miejscu + condicional masculino.",
  [
    "Na twoim miejscu zarezerwowałbym hotel od razu.",
    "Na twoim miejscu od razu zarezerwowałbym hotel.",
    "Na twoim miejscu zarezerwowałbym od razu hotel.",
  ],
);
b.ta(
  "pl-es-a2-u12a-transform-should",
  "transform",
  "Convierte en consejo con powinnaś (a una mujer): Kup bilety z wyprzedzeniem.",
  "Powinnaś + infinitivo.",
  ["Powinnaś kupić bilety z wyprzedzeniem.", "Powinnaś z wyprzedzeniem kupić bilety."],
);
b.ta(
  "pl-es-a2-u12a-transform-future",
  "transform",
  "Pon en futuro perfectivo (nosotros): Zwiedzamy Wawel.",
  "Zwiedzać → zwiedzić: zwiedzimy.",
  ["Zwiedzimy Wawel."],
);
b.ta(
  "pl-es-a2-u12a-translate-stay",
  "transform",
  "Escribe en polaco: Se quedarán una semana.",
  "Zostać en futuro: zostaną.",
  ["Zostaną tydzień.", "Zostaną na tydzień."],
);
b.ta(
  "pl-es-a2-u12a-translate-been",
  "transform",
  "Escribe en polaco: ¿Has estado alguna vez en Wrocław? (a un hombre)",
  "Experiencia: byłeś kiedyś… + locativo (we Wrocławiu).",
  ["Byłeś kiedyś we Wrocławiu?", "Czy byłeś kiedyś we Wrocławiu?"],
);
b.ta(
  "pl-es-a2-u12a-translate-possible",
  "transform",
  "Escribe en polaco (correo): ¿Sería posible recoger las llaves a las once?",
  "Czy byłoby możliwe + infinitivo?",
  [
    "Czy byłoby możliwe odebrać klucze o jedenastej?",
    "Czy byłoby możliwe odebranie kluczy o jedenastej?",
    "Czy byłoby możliwe odebrać klucze o 11?",
  ],
);
// SONAR
b.mc(
  "pl-es-a2-u12a-sound-lodz",
  "sound",
  "¿Cómo se pronuncia Łódź?",
  "Ł = w inglesa, ó = u, dź final → ć.",
  ["[wuć]", "[lodz]", "[lots]"],
);
b.tf(
  "pl-es-a2-u12a-sound-krakow",
  "sound",
  "La w final de Kraków suena como una f.",
  "Las consonantes finales se ensordecen: [KRA-kuf].",
  true,
);
b.mc(
  "pl-es-a2-u12a-sound-stress",
  "sound",
  "¿Dónde cae el acento en Zakopane?",
  "En polaco el acento cae casi siempre en la penúltima: za-ko-PA-ne.",
  ["En la penúltima sílaba (pa).", "En la primera sílaba (za).", "En la última sílaba (ne)."],
);
// CULTURA
b.mc(
  "pl-es-a2-u12a-culture-may",
  "culture",
  "¿Qué días de mayo son festivos en Polonia?",
  "Święto Pracy y Święto Konstytucji.",
  ["El 1 y el 3 de mayo.", "El 2 y el 4 de mayo.", "El 15 de mayo."],
);
b.mc(
  "pl-es-a2-u12a-culture-currency",
  "culture",
  "¿Con qué moneda se paga en Polonia?",
  "Polonia no usa el euro.",
  ["Con złoty.", "Con euros.", "Con coronas."],
);
b.tf(
  "pl-es-a2-u12a-culture-dinner",
  "culture",
  "En Polonia se suele cenar más tarde que en España.",
  "La kolacja se toma bastante antes, hacia las siete.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-a2-u12a-write-email",
  "express",
  "Escribe un correo formal para reservar un apartamento para tus invitados: preséntate, da las fechas y el número de personas, y haz dos preguntas educadas.",
  "Comprueba: Szanowny Panie / Szanowna Pani; nazywam się…; chciałbym / chciałabym zarezerwować… od… do…; czy byłoby możliwe…?; czy mógłby pan…?; z poważaniem.",
  "Szanowna Pani, nazywam się Lucía Pérez i mieszkam w Krakowie. Moi przyjaciele przyjeżdżają z Hiszpanii w czerwcu i chciałabym zarezerwować pani mieszkanie dla trzech osób, od dziesiątego do siedemnastego czerwca. Czy byłoby możliwe przyjechać o dziesiątej wieczorem? Czy mogłaby mi pani też powiedzieć, czy blisko jest parking? Z poważaniem, Lucía Pérez.",
  ["presentación y fechas", "chciałbym / chciałabym + infinitivo", "dos preguntas en condicional"],
  40,
  110,
  8,
);
b.write(
  "pl-es-a2-u12a-write-plan",
  "express",
  "Planea tres días para unos invitados en tu ciudad o región. Cuenta dónde has estado y da dos consejos.",
  "Futuro en el plan (w poniedziałek pojedziemy…), aspecto correcto en el pasado, condicional en los consejos.",
  "W poniedziałek przyjedziecie wieczorem i zjemy kolację na Starym Mieście. We wtorek pojedziemy do Wieliczki, a w środę zwiedzimy Wawel. W czwartek moglibyście pojechać w góry: ja byłem w Zakopanem w marcu, było zimno, ale pięknie. Na twoim miejscu wziąłbym ciepłą kurtkę. I powinniście spróbować oscypka.",
  ["plan en futuro", "relato en pasado con el aspecto correcto", "dos consejos en condicional"],
  40,
  130,
  9,
);
console.log("12A", b.save(), "unit 12 total", renumber(12, PL));
