// Spanish for Polish speakers — A2 unit 12A (final task: organising a stay in Spain) exercises.
//   node infrastructure/content-authoring/a2-unit-12a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u12-plan.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const b = kit(12, "es-a2-unit-12-stay", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u12a-listen-arrival",
  "perceive",
  "Dialog: kiedy przyjeżdżają rodzice Piotra i na jak długo?",
  "El tres de octubre. Se quedarán diez días.",
  [
    "Trzeciego października, na dziesięć dni.",
    "Dziesiątego października, na trzy dni.",
    "W sierpniu, na tydzień.",
  ],
);
b.tf(
  "es-a2-u12a-listen-first",
  "perceive",
  "Dialog: rodzice Piotra byli już kiedyś w Hiszpanii.",
  "Es la primera vez que vienen a España.",
  false,
);
b.mc(
  "es-a2-u12a-listen-flat",
  "perceive",
  "Dialog: dlaczego rodzice nie będą spać u Piotra?",
  "No, es demasiado pequeño.",
  [
    "Jego mieszkanie jest za małe.",
    "Piotr ma współlokatora.",
    "Mieszkanie jest za daleko od centrum.",
  ],
);
b.mc(
  "es-a2-u12a-listen-advice",
  "perceive",
  "Dialog: co radzi Marta w sprawie noclegu?",
  "Yo que tú alquilaría un apartamento. Es más barato que un hotel y tiene cocina.",
  [
    "Wynająć mieszkanie, bo jest tańsze i ma kuchnię.",
    "Zarezerwować hotel w centrum.",
    "Spać u niej w domu.",
  ],
);
b.mc(
  "es-a2-u12a-listen-hurry",
  "perceive",
  "Dialog: dlaczego trzeba szybko zarezerwować mieszkanie?",
  "El nueve es fiesta aquí y el doce en toda España.",
  ["W październiku są dwa dni świąteczne.", "Mieszkanie jest w promocji.", "Właściciel wyjeżdża."],
);
b.tf(
  "es-a2-u12a-listen-granada",
  "perceive",
  "Dialog: Piotr był w Granadzie i było tam bardzo gorąco.",
  "Fui el año pasado con Ola. Me encantó, pero hacía un calor horrible.",
  true,
);
b.mc(
  "es-a2-u12a-listen-dinner",
  "perceive",
  "Dialog: co Marta zrobi dla rodziców Piotra?",
  "Les haré una paella de verdad.",
  ["Ugotuje im paellę.", "Pokaże im Granadę.", "Zarezerwuje im bilety."],
);
// CONECTAR
b.match(
  "es-a2-u12a-match-travel",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "El alojamiento = nocleg.",
  [
    ["el alojamiento", "nocleg"],
    ["la entrada", "bilet wstępu"],
    ["el itinerario", "plan podróży"],
    ["la temporada alta", "wysoki sezon"],
    ["un puente", "długi weekend"],
  ],
);
b.match(
  "es-a2-u12a-match-advice",
  "connect",
  "Połącz rady z tłumaczeniem.",
  "Yo que tú… = na twoim miejscu…",
  [
    ["Yo que tú reservaría.", "Na twoim miejscu zarezerwowałbym."],
    ["Deberías reservar.", "Powinieneś zarezerwować."],
    ["Podríais reservar.", "Moglibyście zarezerwować."],
    ["¿Por qué no reservas?", "Może zarezerwujesz?"],
    ["Reserva ya.", "Zarezerwuj od razu."],
  ],
);
b.mc(
  "es-a2-u12a-ilusion",
  "connect",
  "Co znaczy ¡Qué ilusión!?",
  "Ilusión to radosne oczekiwanie, a nie złudzenie.",
  ["Ale fajnie, nie mogę się doczekać!", "Co za złudzenie!", "Co za rozczarowanie!"],
);
b.mc(
  "es-a2-u12a-con-tiempo",
  "connect",
  "„Kup bilety z wyprzedzeniem.” Co wybierasz?",
  "Con tiempo = wcześniej, zawczasu.",
  [
    "Compra las entradas con tiempo.",
    "Compra las entradas a tiempo libre.",
    "Compra las entradas en el tiempo.",
  ],
);
b.gap(
  "es-a2-u12a-gap-vocab",
  "connect",
  "Uzupełnij: alojamiento, ida y vuelta, temporada alta.",
  "Każde słowo pasuje tylko do jednego zdania.",
  "En agosto es ___ y todo es más caro. Ya tengo el billete de ___. Todavía no he encontrado ___.",
  [["temporada alta"], ["ida y vuelta"], ["alojamiento"]],
);
// ESTRUCTURAR
b.mc(
  "es-a2-u12a-tense-experience",
  "structure",
  "„Byłeś kiedyś w Sewilli?” Co wybierasz?",
  "Doświadczenie bez daty z alguna vez: pretérito perfecto.",
  [
    "¿Has estado alguna vez en Sevilla?",
    "¿Estabas alguna vez en Sevilla?",
    "¿Estarás alguna vez en Sevilla?",
  ],
);
b.mc(
  "es-a2-u12a-tense-lastyear",
  "structure",
  "„W zeszłym roku pojechaliśmy do Kadyksu.” Co wybierasz?",
  "Z el año pasado: indefinido.",
  [
    "El año pasado fuimos a Cádiz.",
    "El año pasado hemos ido a Cádiz.",
    "El año pasado íbamos a Cádiz.",
  ],
);
b.mc(
  "es-a2-u12a-tense-background",
  "structure",
  "„Było gorąco i było dużo ludzi.” (opis wycieczki) Co wybierasz?",
  "Opis tła w przeszłości: imperfecto.",
  [
    "Hacía calor y había mucha gente.",
    "Hará calor y habrá mucha gente.",
    "Ha hecho calor y habrá mucha gente.",
  ],
);
b.gap(
  "es-a2-u12a-gap-past",
  "structure",
  "Uzupełnij czasownikami w odpowiednim czasie: ir (indefinido), hacer (imperfecto), encantar (indefinido).",
  "Wydarzenie → indefinido; tło → imperfecto.",
  "El verano pasado ___ a Granada. ___ mucho calor, pero la Alhambra me ___.",
  [["fui", "fuimos"], ["Hacía"], ["encantó"]],
);
b.gap(
  "es-a2-u12a-gap-future",
  "structure",
  "Uzupełnij w futuro: llegar (ellos), quedarse (ellos), hacer (yo).",
  "Futuro: bezokolicznik + końcówka; hacer → har-.",
  "Mis padres ___ el día tres y ___ diez días. Yo les ___ una paella.",
  [["llegarán"], ["se quedarán"], ["haré"]],
);
b.mc(
  "es-a2-u12a-yo-que-tu",
  "structure",
  "„Na twoim miejscu poszedłbym na plażę.” Co wybierasz?",
  "Yo que tú + condicional.",
  ["Yo que tú iría a la playa.", "Si yo sería tú, iría a la playa.", "Yo que tú iré a la playa."],
);
b.gap(
  "es-a2-u12a-gap-advice",
  "structure",
  "Uzupełnij condicional: deber (tú), poder (vosotros), alquilar (yo).",
  "Condicional: bezokolicznik + -ía…; poder → podr-.",
  "___ reservar ya. ___ ir a Granada en coche. Yo que tú ___ un apartamento.",
  [["Deberías"], ["Podríais"], ["alquilaría"]],
);
b.mc(
  "es-a2-u12a-pron-imperative",
  "structure",
  "„Bilety? Kup je przez internet.” Co wybierasz?",
  "Zaimek dokleja się do imperativo: compra + las.",
  [
    "¿Las entradas? Cómpralas por internet.",
    "¿Las entradas? Las compra por internet tú.",
    "¿Las entradas? Compra las por internet.",
  ],
);
b.gap(
  "es-a2-u12a-gap-pronouns",
  "structure",
  "Uzupełnij zaimkiem: lo, los albo se lo.",
  "El apartamento → lo; mis padres → los; le + lo → se lo.",
  "¿El apartamento? ___ reservo esta noche. ¿Mis padres? ___ llevo a Granada. ¿La noticia a mi madre? ___ digo hoy.",
  [["Lo"], ["Los"], ["Se lo"]],
);
b.order(
  "es-a2-u12a-order-advice",
  "structure",
  "Ułóż: Powinieneś kupić bilety wcześniej.",
  "Deberías + comprar + las entradas + antes.",
  ["Deberías", "comprar", "las entradas", "antes."],
);
// TRANSFORMAR
b.ta(
  "es-a2-u12a-transform-advice",
  "transform",
  "Zamień na radę z yo que tú: Reserva el hotel ya.",
  "Yo que tú + condicional: reservaría.",
  [
    "Yo que tú reservaría el hotel ya.",
    "Yo que tú, reservaría el hotel ya.",
    "Yo que tú ya reservaría el hotel.",
  ],
);
b.ta(
  "es-a2-u12a-transform-should",
  "transform",
  "Zamień na radę z deber (tú): Compra las entradas con tiempo.",
  "Deberías + bezokolicznik.",
  ["Deberías comprar las entradas con tiempo.", "Tendrías que comprar las entradas con tiempo."],
);
b.ta(
  "es-a2-u12a-transform-future",
  "transform",
  "Zamień ir a na futuro: Vamos a visitar la Alhambra.",
  "Ir a visitar → visitaremos.",
  ["Visitaremos la Alhambra."],
);
b.ta(
  "es-a2-u12a-translate-stay",
  "transform",
  "Napisz po hiszpańsku: Zostaną tydzień.",
  "Quedarse w futuro: se quedarán.",
  ["Se quedarán una semana.", "Van a quedarse una semana.", "Se van a quedar una semana."],
);
b.ta(
  "es-a2-u12a-translate-been",
  "transform",
  "Napisz po hiszpańsku: Byłaś kiedyś w Maladze? (do koleżanki)",
  "Doświadczenie: ¿has estado alguna vez…?",
  [
    "¿Has estado alguna vez en Málaga?",
    "¿Has estado en Málaga alguna vez?",
    "¿Alguna vez has estado en Málaga?",
  ],
);
b.ta(
  "es-a2-u12a-translate-possible",
  "transform",
  "Napisz po hiszpańsku (mail): Czy byłoby możliwe odebrać klucze o jedenastej?",
  "¿Sería posible + bezokolicznik?",
  ["¿Sería posible recoger las llaves a las once?", "¿Sería posible recoger las llaves a las 11?"],
);
// SONAR
b.mc("es-a2-u12a-sound-jerez", "sound", "Jak brzmi j w Jerez?", "J brzmi jak polskie ch.", [
  "Jak polskie ch.",
  "Jak polskie j.",
  "Jak polskie dż.",
]);
b.tf(
  "es-a2-u12a-sound-alhambra",
  "sound",
  "W słowie Alhambra wymawiamy h.",
  "H jest w hiszpańskim nieme: [a-LAM-bra].",
  false,
);
b.mc(
  "es-a2-u12a-sound-stress",
  "sound",
  "Gdzie pada akcent w słowie Málaga?",
  "Tylda pokazuje akcent: MÁ-la-ga.",
  ["Na pierwszej sylabie.", "Na drugiej sylabie.", "Na ostatniej sylabie."],
);
// CULTURA
b.mc(
  "es-a2-u12a-culture-puente",
  "culture",
  "Co to jest un puente w kalendarzu?",
  "Święto we wtorek albo w czwartek łączy się z weekendem.",
  ["Długi weekend wokół święta.", "Bilet na pociąg.", "Nocleg w schronisku."],
);
b.mc(
  "es-a2-u12a-culture-october",
  "culture",
  "Co świętuje się w całej Hiszpanii 12 października?",
  "To Fiesta Nacional de España.",
  ["Święto narodowe Hiszpanii.", "Dzień Wspólnoty Walenckiej.", "Wielki Tydzień."],
);
b.tf(
  "es-a2-u12a-culture-alhambra",
  "culture",
  "Bilety do Alhambry najlepiej kupić przez internet z wyprzedzeniem.",
  "W sezonie na miejscu często już ich nie ma.",
  true,
);
// EXPRESAR
b.write(
  "es-a2-u12a-write-email",
  "express",
  "Napisz maila z rezerwacją mieszkania dla gości: przedstaw się, podaj daty i liczbę osób, zadaj dwa grzeczne pytania.",
  "Sprawdź: me llamo…; me gustaría reservar… del… al…; ¿sería posible…?; ¿podría decirme si…?; un saludo.",
  "Hola, Carmen: me llamo Anna y vivo en Sevilla. Mis amigos vienen de Polonia en mayo y me gustaría reservar su apartamento para tres personas, del 10 al 17. ¿Sería posible llegar a las diez de la noche? ¿Podría decirme también si hay aparcamiento cerca? Muchas gracias. Un saludo, Anna.",
  ["przedstawienie się i daty", "me gustaría + bezokolicznik", "dwa pytania w condicional"],
  40,
  110,
  8,
);
b.write(
  "es-a2-u12a-write-plan",
  "express",
  "Zaplanuj trzy dni dla gości w swoim mieście albo regionie. Opowiedz, gdzie już byłeś, i daj dwie rady.",
  "Futuro w planie (el lunes iremos…), perfecto/indefinido/imperfecto w opowieści, condicional w radach.",
  "El lunes llegaréis por la tarde y cenaremos en Ruzafa. El martes iremos a la playa de la Malvarrosa y por la noche veremos la Ciudad de las Artes. El miércoles podríais ir a la Albufera: yo fui en junio, hacía muy buen tiempo y comimos una paella buenísima. Yo que tú llevaría crema solar. Y deberíais probar la horchata.",
  ["plan w futuro", "opowieść w czasach przeszłych", "dwie rady w condicional"],
  50,
  130,
  9,
);
console.log("12A", b.save(), "unit 12 total", renumber(12, A2));

planImages([
  {
    asset: "a2-u12-plan.png",
    prompt:
      "Two young friends, a woman and a man, sitting at a kitchen table planning a trip together, a laptop, an unfolded paper map and a travel guidebook on the table, the woman pointing at the map, both smiling, warm daylight, photorealistic colour photograph, no text, no letters, no numbers, no readable map labels, no screen content, no logos",
  },
]);
