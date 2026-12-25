// Polish for Spanish speakers — A1 unit 10A (Którym tramwajem dojadę?) exercises, explained in Spanish.
//   node infrastructure/content-authoring/pl-es-a1-unit-10a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const k = kit(10, "pl-es-unit-10-transport", 10100, COURSE);
// PERCIBIR
k.mc(
  "pl-es-u10a-listen-ticket",
  "perceive",
  "Diálogo: ¿qué billete le recomienda el señor a Lucía?",
  "Proszę wybrać bilet na dwadzieścia minut i zapłacić kartą.",
  ["Uno de veinte minutos, pagado con tarjeta.", "Un abono mensual.", "Uno sencillo en efectivo."],
);
k.mc(
  "pl-es-u10a-listen-line",
  "perceive",
  "Diálogo: ¿en qué tranvía tiene que subir Lucía?",
  "Niech pani wsiądzie do czwórki w kierunku Bronowic.",
  ["En el 4, dirección Bronowice.", "En el 1, dirección centro.", "En el 8, dirección estación."],
);
k.tf(
  "pl-es-u10a-listen-transfer",
  "perceive",
  "Diálogo: Lucía tiene que hacer transbordo.",
  "Nie, czwórka jedzie bezpośrednio.",
  false,
);
k.mc(
  "pl-es-u10a-listen-validate",
  "perceive",
  "Diálogo: ¿qué tiene que hacer Lucía dentro del tranvía?",
  "W tramwaju trzeba skasować bilet w kasowniku.",
  ["Validar el billete.", "Comprar el billete al conductor.", "Enseñar el billete al subir."],
);
k.mc(
  "pl-es-u10a-listen-missed",
  "perceive",
  "Diálogo: ¿qué debe hacer Lucía si se pasa la parada?",
  "Wysiądź na następnym przystanku i wróć pieszo.",
  ["Bajar en la siguiente y volver andando.", "Llamar a un taxi.", "Seguir hasta la parada final."],
);
// CONECTAR
k.match(
  "pl-es-u10a-match-places",
  "connect",
  "Une cada palabra con su traducción.",
  "Kasownik viene de kasować, «anular»; pętla es el «lazo» de la última parada.",
  [
    ["przystanek", "la parada"],
    ["kasownik", "la validadora"],
    ["biletomat", "la máquina de billetes"],
    ["pętla", "la parada final"],
    ["kierunek", "la dirección"],
    ["rozkład jazdy", "el horario"],
  ],
);
k.match(
  "pl-es-u10a-match-verbs",
  "connect",
  "Une cada verbo con su significado.",
  "W- = dentro, wy- = fuera, prze- = de un lado a otro.",
  [
    ["wsiąść", "subir"],
    ["wysiąść", "bajar"],
    ["przesiąść się", "hacer transbordo"],
    ["skasować", "validar"],
    ["zdążyć", "llegar a tiempo"],
  ],
);
k.mc(
  "pl-es-u10a-czworka",
  "connect",
  "¿Cómo se llama coloquialmente la línea 8?",
  "Las líneas tienen nombre: jedynka, dwójka, trójka, czwórka… ósemka.",
  ["ósemka", "ósma", "ósmy"],
);
k.mc(
  "pl-es-u10a-ulgowy",
  "connect",
  "Eres estudiante y tienes carné. ¿Qué billete compras?",
  "Bilet ulgowy = billete con descuento para estudiantes, jubilados…",
  ["Bilet ulgowy.", "Bilet normalny.", "Bilet miesięczny dla firm."],
);
// ESTRUCTURAR
k.gap(
  "pl-es-u10a-gap-cases",
  "structure",
  "Completa con la preposición correcta.",
  "Wsiąść do + genitivo, wysiąść przy / na + locativo, przesiąść się na + acusativo.",
  "Wsiadam ___ tramwaju, wysiadam ___ teatrze i przesiadam się ___ autobus.",
  [["do"], ["przy"], ["na"]],
);
k.mc(
  "pl-es-u10a-brac",
  "structure",
  "¿Cómo se dice «Cojo el tranvía para ir al trabajo»?",
  "El tranvía no se «coge»: jechać + instrumental.",
  ["Jadę tramwajem do pracy.", "Biorę tramwaj do pracy.", "Jadę tramwaj do pracy."],
);
k.mc(
  "pl-es-u10a-third-stop",
  "structure",
  "Completa: Wysiadam na ___ przystanku.",
  "Na + locativo, también el ordinal: na trzecim przystanku.",
  ["trzecim", "trzeci", "trzeciego"],
);
k.mc(
  "pl-es-u10a-czworka-case",
  "structure",
  "Completa: Czekam na ___ już dziesięć minut!",
  "Czekać na + acusativo: czekam na czwórkę.",
  ["czwórkę", "czwórką", "czwórki"],
);
k.match(
  "pl-es-u10a-match-imperative",
  "structure",
  "Une cada infinitivo con su imperativo para ty.",
  "Futuro sin la vocal final: wsiądzie → wsiądź, skasuje → skasuj, zadzwoni → zadzwoń.",
  [
    ["wsiąść", "wsiądź"],
    ["wysiąść", "wysiądź"],
    ["skasować", "skasuj"],
    ["zadzwonić", "zadzwoń"],
    ["kupić", "kup"],
    ["wrócić", "wróć"],
  ],
);
k.gap(
  "pl-es-u10a-gap-imperative",
  "structure",
  "Javier le escribe a Lucía. Completa con el imperativo (ty).",
  "Kupić → kup, skasować → skasuj, wysiąść → wysiądź.",
  "___ (kupić) bilet, ___ (skasować) go w tramwaju i ___ (wysiąść) przy teatrze.",
  [["kup"], ["skasuj"], ["wysiądź"]],
);
k.mc(
  "pl-es-u10a-niech",
  "structure",
  "¿Qué frase es correcta para hablar de usted a un señor?",
  "Niech pan + tercera persona del futuro (wysiądzie); proszę + infinitivo.",
  [
    "Niech pan wysiądzie przy teatrze.",
    "Niech pan wysiąść przy teatrze.",
    "Proszę pan wysiąść przy teatrze.",
  ],
);
k.mc(
  "pl-es-u10a-prosze",
  "structure",
  "Completa de usted: Proszę ___ bilet w kasowniku.",
  "Proszę va siempre con el infinitivo.",
  ["skasować", "skasuj", "skasuje"],
);
k.mc(
  "pl-es-u10a-trzeba",
  "structure",
  "¿Qué significa «Nie wolno jeździć bez biletu»?",
  "Nie wolno + infinitivo = está prohibido.",
  [
    "Está prohibido viajar sin billete.",
    "No hace falta billete.",
    "No se puede comprar el billete aquí.",
  ],
);
k.order(
  "pl-es-u10a-order-ty",
  "structure",
  "Ordena: Sube al cuatro y bájate en el teatro.",
  "Wsiądź do + genitivo; wysiądź przy + locativo.",
  ["Wsiądź", "do czwórki", "i", "wysiądź", "przy teatrze."],
);
k.order(
  "pl-es-u10a-order-pani",
  "structure",
  "Ordena: Haga usted transbordo al autobús en la tercera parada.",
  "Niech pani + przesiądzie się; na + acusativo (vehículo) y na + locativo (parada).",
  ["Niech pani", "przesiądzie się", "na autobus", "na trzecim przystanku."],
);
// SONAR
k.mc(
  "pl-es-u10a-sound-bedzie",
  "sound",
  "¿Cómo suena aproximadamente będzie?",
  "La ę delante de d se convierte en «en».",
  ["[bendźe]", "[bedźe]", "[bemdźe]"],
);
k.mc(
  "pl-es-u10a-sound-dziekuje",
  "sound",
  "En dziękuję, ¿cómo suena la ę delante de k?",
  "Delante de k y g: vocal + la n de «banco».",
  ["Como «en», con la n de «banco».", "Como una e sin nasal.", "Como «em», cerrando los labios."],
);
k.tf(
  "pl-es-u10a-sound-wsiasc",
  "sound",
  "En wsiąść la ą se pronuncia como «on» con una n clara.",
  "Delante de ś la ą sigue nasal, sin cerrar la boca; la w suena [f].",
  false,
);
// CULTURA
k.mc(
  "pl-es-u10a-reading-where",
  "culture",
  "Lectura: ¿dónde se puede comprar el billete?",
  "W biletomacie na przystanku, w tramwaju albo w aplikacji.",
  [
    "En la máquina, en el tranvía o en una app.",
    "Solo en la estación de tren.",
    "Solo al conductor.",
  ],
);
k.tf(
  "pl-es-u10a-reading-app",
  "culture",
  "Lectura: el billete comprado en la aplicación también hay que validarlo en la máquina.",
  "Bilet z aplikacji jest ważny od razu.",
  false,
);
k.mc(
  "pl-es-u10a-reading-request",
  "culture",
  "Lectura: ¿cuándo para el autobús en un «przystanek na żądanie»?",
  "Tylko wtedy, gdy ktoś naciśnie przycisk albo podniesie rękę.",
  [
    "Solo si alguien pulsa el botón o levanta la mano.",
    "Siempre, en todas las horas.",
    "Solo por la noche.",
  ],
);
k.mc(
  "pl-es-u10a-culture-metro",
  "culture",
  "Cultura: ¿qué ciudad polaca tiene metro?",
  "Metro solo hay en Varsovia, con dos líneas; las demás ciudades usan sobre todo el tranvía.",
  ["Varsovia.", "Cracovia.", "Gdańsk."],
);
k.mc(
  "pl-es-u10a-culture-wysiada",
  "culture",
  "Cultura: el tranvía va lleno y quieres bajar. ¿Qué preguntas a la señora que está delante de la puerta?",
  "Pani wysiada? = ¿Se baja usted? Si no se baja, te deja pasar.",
  ["Pani wysiada?", "Pani wsiada?", "Pani się przesiada?"],
);
// TRANSFORMAR
k.ta(
  "pl-es-u10a-translate-which",
  "transform",
  "Escribe en polaco: ¿Qué tranvía me lleva al centro? (dojechać)",
  "Którym tramwajem dojadę do centrum?",
  ["Którym tramwajem dojadę do centrum?"],
);
k.ta(
  "pl-es-u10a-translate-transfer",
  "transform",
  "Escribe en polaco: ¿Tengo que hacer transbordo?",
  "Muszę się przesiadać?",
  ["Muszę się przesiadać?", "Czy muszę się przesiadać?"],
);
k.ta(
  "pl-es-u10a-translate-validate",
  "transform",
  "Escribe en polaco: Hay que validar el billete.",
  "Trzeba skasować bilet.",
  ["Trzeba skasować bilet."],
);
k.ta(
  "pl-es-u10a-translate-how-long",
  "transform",
  "Escribe en polaco (forma impersonal): ¿Cuánto se tarda hasta la estación?",
  "Ile się jedzie do dworca?",
  ["Ile się jedzie do dworca?"],
);
k.ta(
  "pl-es-u10a-translate-get-off",
  "transform",
  "Escribe en polaco a un amigo: Bájate en la siguiente parada.",
  "Wysiądź na następnym przystanku.",
  ["Wysiądź na następnym przystanku."],
);
k.ta(
  "pl-es-u10a-translate-pani",
  "transform",
  "Escribe en polaco con niech: Suba usted (a una señora) al autobús.",
  "Niech pani wsiądzie do autobusu.",
  ["Niech pani wsiądzie do autobusu."],
);
// EXPRESAR
k.write(
  "pl-es-u10a-write-route",
  "express",
  "Una amiga española llega a tu ciudad. Escríbele un mensaje en polaco (de tú): qué billete comprar, a qué tranvía o autobús subir, dónde bajar, cuánto se tarda y cómo llegar andando a tu casa u oficina.",
  "Revisa: kup, skasuj, wsiądź do + genitivo, wysiądź przy / na…, jedzie się…, przejdź, idź, skręć.",
  "Cześć, Marta! Na dworcu kup bilet na sześćdziesiąt minut w biletomacie. Wsiądź do tramwaju numer osiem i skasuj bilet. Wysiądź na piątym przystanku, przy parku. Jedzie się jakieś piętnaście minut. Potem przejdź przez ulicę, idź prosto i skręć w drugą w lewo. Moje biuro jest na rogu. Zadzwoń do mnie, jak wysiądziesz!",
  ["billete", "línea y parada", "tiempo del viaje", "camino a pie", "al menos 4 imperativos"],
  35,
  110,
  8,
);
k.write(
  "pl-es-u10a-write-pani",
  "express",
  "Una señora mayor te pregunta en la parada cómo llegar a la estación de tren. Escribe en polaco lo que le dices, de usted (proszę + infinitivo o niech pani…).",
  "Proszę wsiąść / niech pani wsiądzie, wysiąść, przesiąść się; jedzie się…",
  "Niech pani wsiądzie do autobusu numer dwadzieścia. Proszę wysiąść na czwartym przystanku i przesiąść się na tramwaj numer trzy. Jedzie się jakieś dwadzieścia minut. Dworzec jest naprzeciwko przystanku.",
  ["forma de usted", "dónde subir y bajar", "tiempo"],
  20,
  70,
  6,
);
console.log("10A", k.save(), "unit 10 total", renumber(10, COURSE));

planImages([
  {
    asset: "a1-pl-u10-tram.webp",
    prompt:
      "a young woman with a small suitcase talks to a friendly elderly man at a city tram stop with a glass shelter, a modern tram approaching in the background, old European buildings, autumn day, no text, no letters, no signs, no numbers, no maps, no logos",
  },
]);
