// Polish for Spanish speakers — A1 unit 12 (Weekend w Gdańsku) exercises, explained in Spanish,
// plus the cumulative review of units 10–12 (phase "review").
//   node infrastructure/content-authoring/pl-es-a1-unit-12.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const k = kit(12, "pl-es-unit-12-weekend", 12100, COURSE);
// PERCIBIR
k.mc(
  "pl-es-u12-listen-rooms",
  "perceive",
  "Diálogo: ¿qué reserva Javier?",
  "Dwa pokoje jednoosobowe na weekend.",
  ["Dos habitaciones individuales.", "Una habitación doble.", "Un apartamento."],
);
k.mc(
  "pl-es-u12-listen-price",
  "perceive",
  "Diálogo: ¿cuánto cuesta cada habitación?",
  "Trzysta złotych za dobę za pokój.",
  ["300 złotys por noche.", "130 złotys por noche.", "300 złotys por todo el fin de semana."],
);
k.tf(
  "pl-es-u12-listen-parking",
  "perceive",
  "Diálogo: el hotel tiene aparcamiento.",
  "Nie ma parkingu, ale dworzec jest bardzo blisko.",
  false,
);
k.mc(
  "pl-es-u12-listen-saturday",
  "perceive",
  "Diálogo: ¿qué harán el sábado por la mañana?",
  "Pójdziemy na Długi Targ i zobaczymy fontannę Neptuna.",
  [
    "Irán al Długi Targ a ver la fuente de Neptuno.",
    "Irán a la playa de Sopot.",
    "Visitarán un museo.",
  ],
);
k.mc(
  "pl-es-u12-listen-weather",
  "perceive",
  "Diálogo: ¿qué tiempo hará?",
  "Będzie słonecznie, ale tylko osiem stopni i będzie wiało.",
  ["Sol, ocho grados y viento.", "Lluvia y doce grados.", "Nieve y dos bajo cero."],
);
k.mc(
  "pl-es-u12-listen-sunday",
  "perceive",
  "Diálogo: ¿qué harán el domingo?",
  "Chodźmy do Europejskiego Centrum Solidarności, a potem kupimy bursztyn.",
  ["Museo de Solidaridad y comprar ámbar.", "Ir en barco a Gdynia.", "Esquiar."],
);
// CONECTAR
k.match(
  "pl-es-u12-match-hotel",
  "connect",
  "Une cada palabra con su traducción.",
  "Za dobę = por noche (día de hotel); zameldowanie = la entrada (check-in).",
  [
    ["pokój dwuosobowy", "la habitación doble"],
    ["zameldowanie", "la entrada (check-in)"],
    ["wymeldowanie", "la salida (check-out)"],
    ["winda", "el ascensor"],
    ["z widokiem na morze", "con vistas al mar"],
    ["za dobę", "por noche"],
  ],
);
k.match(
  "pl-es-u12-match-plans",
  "connect",
  "Une cada expresión con su traducción.",
  "Masz ochotę na…? = ¿te apetece…?; Brzmi świetnie! = ¡suena genial!",
  [
    ["Masz ochotę na…?", "¿Te apetece…?"],
    ["Co powiesz na…?", "¿Qué te parece…?"],
    ["Brzmi świetnie!", "¡Suena genial!"],
    ["kupić pamiątkę", "comprar un recuerdo"],
    ["zrobić zdjęcia", "hacer fotos"],
  ],
);
k.mc(
  "pl-es-u12-bursztyn",
  "connect",
  "¿Qué es el bursztyn?",
  "El ámbar del Báltico, recuerdo típico de Gdańsk.",
  ["El ámbar.", "Un dulce típico.", "Un tren de cercanías."],
);
// ESTRUCTURAR
k.mc(
  "pl-es-u12-ochote-na",
  "structure",
  "¿Cómo le preguntas a un amigo si le apetece un café?",
  "Masz ochotę na + acusativo: na kawę.",
  ["Masz ochotę na kawę?", "Masz ochotę kawa?", "Masz ochotę na kawa?"],
);
k.mc("pl-es-u12-ochote-inf", "structure", "¿Qué frase es correcta?", "Con infinitivo, sin na.", [
  "Masz ochotę iść na spacer?",
  "Masz ochotę na iść na spacer?",
  "Masz ochotę na idziesz na spacer?",
]);
k.mc(
  "pl-es-u12-chodzmy",
  "structure",
  "Propón a tus amigos ir andando al museo: «¡Vamos al museo!»",
  "Imperativo de «nosotros»: chodź + -my.",
  ["Chodźmy do muzeum!", "Jedźmy do muzeum!", "Chodzimy do muzeum?"],
);
k.mc(
  "pl-es-u12-moze",
  "structure",
  "Completa: Może ___ pociągiem do Sopotu?",
  "Może + futuro perfectivo (nosotros): pojedziemy.",
  ["pojedziemy", "pójdziemy", "jechać"],
);
k.gap(
  "pl-es-u12-gap-cases",
  "structure",
  "Completa con el caso correcto.",
  "Nie ma + genitivo; w + locativo; jechać + instrumental.",
  "W hotelu nie ma ___ (parking). Jesteśmy w ___ (Gdańsk). Jedziemy ___ (pociąg).",
  [["parkingu"], ["Gdańsku"], ["pociągiem"]],
);
k.gap(
  "pl-es-u12-gap-do-acc",
  "structure",
  "Completa: genitivo después de do; acusativo después de lubię.",
  "Do Sopotu (genitivo); lubię rybę (acusativo).",
  "Jutro jedziemy do ___ (Sopot). Lubię ___ (ryba) i pierogi.",
  [["Sopotu"], ["rybę"]],
);
k.mc(
  "pl-es-u12-mam-lat",
  "structure",
  "¿Cómo se dice «tengo treinta años»?",
  "La edad va con mieć.",
  ["Mam trzydzieści lat.", "Jestem trzydzieści lat.", "Mam trzydzieści roku."],
);
k.mc("pl-es-u12-isc-jechac", "structure", "¿Qué frase es correcta?", "En vehículo, jechać.", [
  "Jadę do Gdańska pociągiem.",
  "Idę do Gdańska pociągiem.",
  "Chodzę do Gdańska pociąg.",
]);
k.mc(
  "pl-es-u12-future",
  "structure",
  "¿Qué frase es correcta?",
  "Będę + infinitivo imperfectivo; con perfectivo, su propio futuro.",
  [
    "Zobaczymy fontannę Neptuna.",
    "Będziemy zobaczyć fontannę Neptuna.",
    "Będziemy zobaczymy fontannę Neptuna.",
  ],
);
k.mc(
  "pl-es-u12-wezcie",
  "structure",
  "Kasia a Javier y Lucía (wy): «¡Coged chaquetas de abrigo!»",
  "Imperativo de wy: weź + -cie.",
  ["Weźcie ciepłe kurtki!", "Weź ciepłe kurtki!", "Bierzecie ciepłe kurtki!"],
);
k.order(
  "pl-es-u12-order-booking",
  "structure",
  "Ordena: Quería reservar una habitación doble.",
  "Chciałbym + zarezerwować + pokój dwuosobowy.",
  ["Chciałbym", "zarezerwować", "pokój", "dwuosobowy."],
);
k.order(
  "pl-es-u12-order-proposal",
  "structure",
  "Ordena: ¿Y si el domingo vamos a Sopot?",
  "Może + w niedzielę + pojedziemy + do Sopotu?",
  ["Może", "w niedzielę", "pojedziemy", "do Sopotu?"],
);
// SONAR
k.mc(
  "pl-es-u12-sound-dlugi",
  "sound",
  "¿Cómo suena aproximadamente Długi Targ?",
  "Ł suena como una u breve.",
  ["[DWU-gi targ]", "[DLU-gi targ]", "[du-GI targ]"],
);
k.mc(
  "pl-es-u12-sound-stress",
  "sound",
  "¿Dónde va el acento en Solidarność?",
  "Regla general: penúltima sílaba.",
  ["so-li-DAR-ność", "so-LI-dar-ność", "so-li-dar-NOŚĆ"],
);
k.tf(
  "pl-es-u12-sound-kasia",
  "sound",
  "Kasza y Kasia se pronuncian igual.",
  "Sz es dura; si (ś) es suave, con la lengua en el paladar.",
  false,
);
// CULTURA
k.mc(
  "pl-es-u12-reading-trojmiasto",
  "culture",
  "Lectura: ¿qué ciudades forman el Trójmiasto?",
  "Gdańsk, Sopot i Gdynia.",
  ["Gdańsk, Sopot y Gdynia.", "Gdańsk, Cracovia y Varsovia.", "Sopot, Poznań y Toruń."],
);
k.mc(
  "pl-es-u12-reading-zuraw",
  "culture",
  "Lectura: ¿qué es el Żuraw?",
  "Dawny dźwig portowy nad Motławą.",
  ["Una antigua grúa del puerto.", "Una iglesia.", "Un museo de ámbar."],
);
k.mc(
  "pl-es-u12-reading-westerplatte",
  "culture",
  "Lectura: ¿qué empezó en Westerplatte?",
  "Tam zaczęła się druga wojna światowa.",
  ["La Segunda Guerra Mundial.", "El sindicato Solidaridad.", "La Liga Hanseática."],
);
k.tf(
  "pl-es-u12-culture-doba",
  "culture",
  "Cultura: en los hoteles polacos se paga za dobę, por un «día de hotel» de 24 horas.",
  "Doba hotelowa: suele empezar por la tarde y terminar a mediodía.",
  true,
);
// TRANSFORMAR
k.ta(
  "pl-es-u12-translate-breakfast",
  "transform",
  "Escribe en polaco: ¿El desayuno está incluido en el precio?",
  "Czy śniadanie jest wliczone w cenę?",
  ["Czy śniadanie jest wliczone w cenę?", "Śniadanie jest wliczone w cenę?"],
);
k.ta(
  "pl-es-u12-translate-fancy",
  "transform",
  "Escribe en polaco a un amigo: ¿Te apetece ir a la playa?",
  "Masz ochotę iść na plażę?",
  ["Masz ochotę iść na plażę?", "Masz ochotę pójść na plażę?", "Masz ochotę na plażę?"],
);
k.ta(
  "pl-es-u12-translate-lets-go",
  "transform",
  "Escribe en polaco: ¡Vamos a dar un paseo!",
  "Chodźmy na spacer!",
  ["Chodźmy na spacer!"],
);
k.ta(
  "pl-es-u12-translate-plan",
  "transform",
  "Escribe en polaco: El sábado iremos en tren a Sopot.",
  "W sobotę pojedziemy pociągiem do Sopotu.",
  [
    "W sobotę pojedziemy pociągiem do Sopotu.",
    "W sobotę pojedziemy do Sopotu pociągiem.",
    "W sobotę jedziemy pociągiem do Sopotu.",
  ],
);
// EXPRESAR
k.write(
  "pl-es-u12-write-programme",
  "express",
  "Tarea final: escribe en polaco el programa de un fin de semana en una ciudad polaca para un amigo español: hotel (habitación, precio), tiempo, plan del sábado y del domingo (horas, lugares, transporte, comida) y qué tiene que llevar.",
  "Revisa: hotel jest…, pokój…, będzie słonecznie…, w sobotę pójdziemy / pojedziemy…, o…, pociągiem, zjemy…, weź…",
  "Cześć, Pablo! Mam plan na weekend w Krakowie. Hotel jest w centrum, blisko dworca: pokój dwuosobowy ze śniadaniem, dwieście pięćdziesiąt złotych za dobę. Będzie zimno, tylko pięć stopni. W sobotę o dziesiątej pójdziemy na Rynek i na Wawel, a potem zjemy pierogi. Po południu pojedziemy tramwajem na Kazimierz. W niedzielę zwiedzimy muzeum. Weź ciepłą kurtkę i czapkę!",
  ["hotel", "tiempo", "sábado", "domingo", "qué llevar"],
  45,
  140,
  10,
);
k.write(
  "pl-es-u12-write-about-me",
  "express",
  "Escribe en polaco un texto sobre ti para despedir el A1 (para grabarlo): quién eres, de dónde eres, dónde vives, cómo es tu día normal, qué te gusta y qué no, y qué planes tienes para las próximas vacaciones.",
  "Być / mieć, presente con się, lubić / podobać się, będę + infinitivo o futuro perfectivo.",
  "Mam na imię Carmen, jestem z Hiszpanii i mam dwadzieścia dziewięć lat. Mieszkam w Walencji i pracuję w biurze. Zwykle wstaję o siódmej, piję kawę i jadę do pracy metrem. Lubię gotować i czytać, ale nie lubię sportu. W lecie pojadę do Polski: zobaczę Kraków i Gdańsk i będę jeść pierogi codziennie!",
  ["quién eres", "tu día", "gustos", "planes"],
  45,
  140,
  10,
);
console.log("12", k.save());

// Cumulative review of units 10–12 (printed at the end of unit 12).
const r = kit(12, "pl-es-unit-12-weekend", 12900, COURSE);
const R = "Repaso 10–12. ";
r.gap(
  "pl-es-r1012-transport",
  "review",
  `${R}Completa con la preposición.`,
  "Wsiąść do + genitivo; wysiąść przy + locativo; przesiąść się na + acusativo.",
  "Wsiadam ___ tramwaju, wysiadam ___ teatrze i przesiadam się ___ autobus.",
  [["do"], ["przy"], ["na"]],
);
r.mc(
  "pl-es-r1012-wysiadz",
  "review",
  `${R}Dile a un amigo: «Bájate en la siguiente parada».`,
  "Imperativo perfectivo: wysiądź.",
  [
    "Wysiądź na następnym przystanku.",
    "Wysiadasz na następnym przystanku.",
    "Wysiąść na następnym przystanku.",
  ],
);
r.mc(
  "pl-es-r1012-niech",
  "review",
  `${R}A una señora, de usted: «Suba al cuatro».`,
  "Niech pani + futuro perfectivo.",
  [
    "Niech pani wsiądzie do czwórki.",
    "Niech pani wsiąść do czwórki.",
    "Proszę pani wsiądź do czwórki.",
  ],
);
r.mc(
  "pl-es-r1012-brac",
  "review",
  `${R}¿Qué frase es natural en polaco?`,
  "El tranvía no se «coge»: jechać + instrumental.",
  ["Jadę tramwajem do pracy.", "Biorę tramwaj do pracy.", "Łapię tramwaj do pracy codziennie."],
);
r.mc(
  "pl-es-r1012-time",
  "review",
  `${R}¿Cómo se dice en un horario «a las 9:05»?`,
  "O + locativo femenino; zero delante de los minutos menores de diez.",
  ["o dziewiątej zero pięć", "o dziewięć pięć", "o dziewiąta zero pięć"],
);
r.mc(
  "pl-es-r1012-peron",
  "review",
  `${R}Completa: Pociąg odjeżdża z peronu ___.`,
  "Z + genitivo del ordinal.",
  ["drugiego", "dwa", "drugim"],
);
r.mc("pl-es-r1012-delay", "review", `${R}¿Qué frase es correcta?`, "Opóźniony o + acusativo.", [
  "Pociąg jest opóźniony o kwadrans.",
  "Pociąg jest opóźniony kwadrans.",
  "Pociąg jest opóźniony na kwadrans.",
]);
r.gap(
  "pl-es-r1012-numbers",
  "review",
  `${R}Completa con la forma correcta.`,
  "2–4: godziny, bilety; 5+: minut, biletów.",
  "Podróż trwa dwie ___ (godzina) i dziesięć ___ (minuta).",
  [["godziny"], ["minut"]],
);
r.gap(
  "pl-es-r1012-boli",
  "review",
  `${R}Completa con boli o bolą.`,
  "Concuerda con lo que duele: plecy es plural.",
  "___ mnie gardło i ___ mnie plecy.",
  [["boli"], ["bolą"]],
);
r.mc(
  "pl-es-r1012-mam-jestem",
  "review",
  `${R}¿Qué frase es correcta?`,
  "Mieć + acusativo (gorączkę); być + adjetivo (chory).",
  ["Mam gorączkę i jestem chory.", "Jestem gorączka i mam chory.", "Mam gorączka i jestem chory."],
);
r.mc(
  "pl-es-r1012-od",
  "review",
  `${R}¿Cómo se dice «desde hace dos días»?`,
  "Od + genitivo: od dwóch dni.",
  ["od dwóch dni", "od dwa dni", "dwa dni temu od"],
);
r.mc(
  "pl-es-r1012-powinna",
  "review",
  `${R}La médica a una paciente: «Debería descansar».`,
  "Powinna pani (mujer).",
  ["Powinna pani odpoczywać.", "Powinien pani odpoczywać.", "Powinnam pani odpoczywać."],
);
r.mc(
  "pl-es-r1012-cos-na",
  "review",
  `${R}En la farmacia: «¿Hay algo para el dolor de cabeza?»`,
  "Coś na + acusativo.",
  ["Czy jest coś na ból głowy?", "Czy jest coś dla bólu głowy?", "Czy jest coś od ból głowy?"],
);
r.mc(
  "pl-es-r1012-bierze-sie",
  "review",
  `${R}¿Qué frase es correcta?`,
  "Bierze się (singular) + acusativo.",
  [
    "Bierze się jedną tabletkę rano.",
    "Bierze się jedna tabletka rano.",
    "Biorą się jedną tabletkę rano.",
  ],
);
r.mc(
  "pl-es-r1012-zaczne",
  "review",
  `${R}¿Cómo se dice «empezaré a nadar»?`,
  "Zacząć + infinitivo imperfectivo.",
  ["Zacznę pływać.", "Zacznę popływać.", "Zacznę pływam."],
);
r.mc(
  "pl-es-r1012-radze",
  "review",
  `${R}Completa: Radzę ___ więcej spać. (a ti)`,
  "Radzić + dativo: ci.",
  ["ci", "cię", "ty"],
);
r.mc(
  "pl-es-r1012-ochota",
  "review",
  `${R}¿Cómo propones un museo a un amigo?`,
  "Masz ochotę na + acusativo.",
  ["Masz ochotę na muzeum?", "Masz ochotę muzeum?", "Masz ochotę do muzeum?"],
);
r.mc(
  "pl-es-r1012-chodzmy",
  "review",
  `${R}«¡Vamos (en coche) a la playa!»`,
  "En vehículo: jedź → jedźmy.",
  ["Jedźmy na plażę!", "Chodźmy na plażę samochodem!", "Jedziemy na plaża!"],
);
r.mc(
  "pl-es-r1012-hotel",
  "review",
  `${R}¿Cómo reservas una habitación individual?`,
  "Chciałbym / chciałabym + infinitivo.",
  [
    "Chciałbym zarezerwować pokój jednoosobowy.",
    "Chcę rezerwuję pokój jednoosobowy.",
    "Chciałbym rezerwacja pokój jednoosobowy.",
  ],
);
r.ta(
  "pl-es-r1012-translate-platform",
  "review",
  `${R}Escribe en polaco: ¿De qué andén sale el tren?`,
  "Z którego peronu odjeżdża pociąg?",
  ["Z którego peronu odjeżdża pociąg?"],
);
r.ta(
  "pl-es-r1012-translate-validate",
  "review",
  `${R}Escribe en polaco: Hay que validar el billete.`,
  "Trzeba skasować bilet.",
  ["Trzeba skasować bilet."],
);
r.ta(
  "pl-es-r1012-translate-sick",
  "review",
  `${R}Escribe en polaco (eres un hombre): Estoy enfermo desde el lunes.`,
  "Jestem chory od poniedziałku.",
  ["Jestem chory od poniedziałku.", "Od poniedziałku jestem chory."],
);
r.ta(
  "pl-es-r1012-translate-quit",
  "review",
  `${R}Escribe en polaco: Dejaré de fumar.`,
  "Przestanę palić.",
  ["Przestanę palić."],
);
r.write(
  "pl-es-r1012-write-route",
  "review",
  `${R}Escribe en polaco a un amigo cómo llegar desde la estación a tu hotel (billete, línea, parada, cuánto se tarda, camino a pie) y proponle un plan para la noche.`,
  "Kup…, wsiądź do…, wysiądź przy / na…, jedzie się…, przejdź…, skręć…; masz ochotę na…?, chodźmy…",
  "Cześć, Diego! Kup bilet na dwadzieścia minut w biletomacie i wsiądź do tramwaju numer osiem. Skasuj bilet! Wysiądź na trzecim przystanku, przy teatrze. Jedzie się dziesięć minut. Potem przejdź przez ulicę i skręć w pierwszą w lewo: hotel jest na rogu. Wieczorem masz ochotę na pierogi? Chodźmy o ósmej!",
  ["billete y línea", "tiempo", "camino a pie", "propuesta"],
  35,
  110,
  8,
);
console.log("review 10–12", r.save(), "unit 12 total", renumber(12, COURSE));

planImages([
  {
    asset: "a1-pl-u12-gdansk.webp",
    prompt:
      "three young friends walk along a pedestrian street of an old Baltic port city with tall narrow colourful merchant houses with decorated gables, a huge medieval red brick church tower in the background, autumn sunshine, scarves and warm jackets, no text, no letters, no numbers, no signs, no logos",
  },
]);
