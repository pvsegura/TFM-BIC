// Spanish for Polish speakers — B1 unit 11A (¿Has visto las noticias?: passive with ser + participle in several tenses,
// agreement, por, irregular participles, headlines, ser vs estar + participle) exercises.
//   node infrastructure/content-authoring/b1-unit-11a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u11-news.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(11, "es-b1-unit-11-news", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u11a-listen-painting",
  "perceive",
  "Dialog: gdzie znaleziono skradziony obraz?",
  "Ha sido encontrado esta mañana…",
  ["W taksówce.", "Na przystanku autobusowym.", "W muzeum."],
);
b.mc(
  "es-b1-u11a-listen-thief",
  "perceive",
  "Dialog: gdzie zatrzymano podejrzanego?",
  "Fue detenido dos horas después…",
  ["Na przystanku autobusowym.", "W taksówce.", "W domu."],
);
b.tf(
  "es-b1-u11a-listen-metro",
  "perceive",
  "Dialog: Ola wierzy, że nowa linia metra będzie gotowa w maju.",
  "Eso dijeron el año pasado.",
  false,
);
b.mc(
  "es-b1-u11a-listen-kasia",
  "perceive",
  "Dialog: kim jest kucharka ze zdjęcia?",
  "¡Pero si es Kasia!",
  ["Przyjaciółką Oli z Gdańska.", "Siostrą Javiera.", "Sąsiadką z Madrytu."],
);
b.mc("es-b1-u11a-listen-jury", "perceive", "Dialog: kto wybrał pierogi Kasi?", "Por un jurado…", [
  "Jury złożone z pięciu szefów kuchni.",
  "Czytelnicy gazety.",
  "Burmistrz.",
]);
b.mc(
  "es-b1-u11a-listen-joke",
  "perceive",
  "Dialog: dlaczego Ola śmieje się z ostatniego zdania Javiera?",
  "Nadie habla así en casa.",
  [
    "Bo w domu nikt nie używa strony biernej z ser.",
    "Bo Javier nie umie gotować.",
    "Bo pomylił się w imiesłowie.",
  ],
);
// CONECTAR
b.match("es-b1-u11a-match-news", "connect", "Połącz słowa z tłumaczeniem.", "Wiadomości.", [
  ["el titular", "nagłówek"],
  ["el telediario", "dziennik telewizyjny"],
  ["el sospechoso", "podejrzany"],
  ["el jurado", "jury"],
]);
b.mc(
  "es-b1-u11a-suceso",
  "connect",
  "Co jest w dziale sucesos hiszpańskiej gazety?",
  "Fałszywy przyjaciel.",
  ["Wiadomości kryminalne i wypadki.", "Sukcesy sportowców.", "Ogłoszenia o pracę."],
);
b.mc("es-b1-u11a-detener", "connect", "Co znaczy La policía detuvo al ladrón?", "Detener.", [
  "Policja zatrzymała złodzieja.",
  "Policja przestała szukać złodzieja.",
  "Policja zgubiła złodzieja.",
]);
b.mc("es-b1-u11a-inaugurar", "connect", "Co znaczy inaugurar un hospital?", "Inauguración.", [
  "Uroczyście otworzyć szpital.",
  "Zamknąć szpital.",
  "Wyremontować szpital.",
]);
// ESTRUCTURAR
b.gap(
  "es-b1-u11a-gap-agreement",
  "structure",
  "Uzupełnij imiesłowem w odpowiedniej formie: robar, detener, publicar.",
  "Imiesłów zgadza się z podmiotem.",
  "La bicicleta fue ___. Los ladrones fueron ___. Las fotos han sido ___.",
  [["robada"], ["detenidos"], ["publicadas"]],
);
b.mc(
  "es-b1-u11a-fue",
  "structure",
  "„Muzeum zostało otwarte w 1900 roku.” Co wybierasz?",
  "Ser w indefinido + abierto.",
  [
    "El museo fue abierto en 1900.",
    "El museo fue abrido en 1900.",
    "El museo estuvo abierta en 1900.",
  ],
);
b.mc(
  "es-b1-u11a-sera",
  "structure",
  "„Biblioteka zostanie otwarta w maju.” Co wybierasz?",
  "Ser w futuro.",
  [
    "La biblioteca será inaugurada en mayo.",
    "La biblioteca será inaugurado en mayo.",
    "La biblioteca estará inaugurando en mayo.",
  ],
);
b.gap(
  "es-b1-u11a-gap-ser",
  "structure",
  "Uzupełnij formą ser: indefinido, perfecto, futuro.",
  "Czas z kontekstu.",
  "Ayer el sospechoso ___ detenido. Esta mañana el cuadro ___ encontrado. El mes que viene la receta ___ publicada.",
  [["fue"], ["ha sido"], ["será"]],
);
b.match(
  "es-b1-u11a-match-irregular",
  "structure",
  "Połącz bezokolicznik z imiesłowem.",
  "Nieregularne imiesłowy.",
  [
    ["escribir", "escrito"],
    ["romper", "roto"],
    ["descubrir", "descubierto"],
    ["hacer", "hecho"],
  ],
);
b.mc(
  "es-b1-u11a-por",
  "structure",
  "„Został zatrzymany przez policję.” Co wybierasz?",
  "Wykonawca: por.",
  ["Fue detenido por la policía.", "Fue detenido para la policía.", "Fue detenido de la policía."],
);
b.mc(
  "es-b1-u11a-estar",
  "structure",
  "„Sklep jest zamknięty w niedziele” (stan). Co wybierasz?",
  "Stan: estar.",
  [
    "La tienda está cerrada los domingos.",
    "La tienda es cerrada los domingos.",
    "La tienda fue cerrada los domingos.",
  ],
);
b.mc(
  "es-b1-u11a-headline",
  "structure",
  "Który nagłówek jest w typowym stylu prasowym?",
  "Bez ser, imiesłów na początku.",
  [
    "Detenido un hombre en Sevilla.",
    "Un hombre ha estado detenido Sevilla.",
    "Detener hombre Sevilla.",
  ],
);
b.tf(
  "es-b1-u11a-perfecto-vs-pasiva",
  "structure",
  "W zdaniu La policía ha detenido a los ladrones imiesłów nie zmienia się, a w Los ladrones han sido detenidos zgadza się z podmiotem.",
  "Perfecto vs pasiva.",
  true,
);
b.tf(
  "es-b1-u11a-spoken",
  "structure",
  "W codziennej rozmowie Hiszpanie częściej mówią Han robado un cuadro niż Un cuadro ha sido robado.",
  "Pasywa z ser: wiadomości i teksty.",
  true,
);
b.order(
  "es-b1-u11a-order-fue",
  "structure",
  "Ułóż: Powieść została napisana na Kubie.",
  "Ser + imiesłów zgodny z novela.",
  ["La novela", "fue", "escrita", "en Cuba."],
);
b.order(
  "es-b1-u11a-order-por",
  "structure",
  "Ułóż: Pierogi zostały wybrane przez jury.",
  "Fueron + imiesłów + por.",
  ["Los pierogi", "fueron elegidos", "por", "el jurado."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u11a-to-passive",
  "transform",
  "Zamień na stronę bierną: La policía detuvo al sospechoso.",
  "El sospechoso fue… por…",
  ["El sospechoso fue detenido por la policía."],
);
b.ta(
  "es-b1-u11a-to-passive-fem",
  "transform",
  "Zamień na stronę bierną: La alcaldesa inauguró la biblioteca.",
  "La biblioteca fue… por…",
  ["La biblioteca fue inaugurada por la alcaldesa."],
);
b.ta(
  "es-b1-u11a-to-active",
  "transform",
  "Zamień na stronę czynną, tak jak mówi się w rozmowie (3. osoba liczby mnogiej, perfecto): Un cuadro ha sido robado.",
  "Han…",
  ["Han robado un cuadro."],
);
b.ta(
  "es-b1-u11a-to-headline",
  "transform",
  "Zrób nagłówek bez ser: Una cocinera polaca ha sido premiada.",
  "Imiesłów na początku.",
  ["Premiada una cocinera polaca."],
);
b.ta(
  "es-b1-u11a-translate-will",
  "transform",
  "Powiedz po hiszpańsku w stronie biernej: Przepis zostanie opublikowany jutro.",
  "Será + imiesłów.",
  ["La receta será publicada mañana.", "Mañana la receta será publicada."],
);
b.ta(
  "es-b1-u11a-translate-broken",
  "transform",
  "Powiedz po hiszpańsku (stan): Okno jest rozbite.",
  "Estar + roto.",
  ["La ventana está rota."],
);
// SONAR
b.mc(
  "es-b1-u11a-sound-d",
  "sound",
  "Jak brzmi d w robado w starannej wymowie?",
  "D między samogłoskami.",
  ["Bardzo miękko, prawie jak angielskie th w „the”.", "Twardo, jak polskie d.", "Jak polskie t."],
);
b.mc(
  "es-b1-u11a-sound-colloquial",
  "sound",
  "Co usłyszysz w Hiszpanii w luźnej rozmowie zamiast cansado?",
  "-ado traci d.",
  ["[kan-SA-o]", "[kan-SA-to]", "[KAN-sa]"],
);
b.tf(
  "es-b1-u11a-sound-news",
  "sound",
  "Prezenterzy telewizyjnych wiadomości zwykle mówią [rro-BA-o] zamiast robado.",
  "W wiadomościach starannie.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u11a-culture-telediario",
  "culture",
  "O której zaczynają się główne wydania Telediario?",
  "Pora obiadu i kolacji.",
  ["O 15:00 i o 21:00.", "O 8:00 i o 19:30.", "O 12:00 i o 18:00."],
);
b.mc(
  "es-b1-u11a-culture-present",
  "culture",
  "Nagłówek: El Gobierno aprueba la ley. Kiedy przyjęto ustawę?",
  "Styl telegraficzny.",
  [
    "Już ją przyjęto; nagłówki używają czasu teraźniejszego.",
    "Dopiero ją przyjmą za rok.",
    "Przyjmują ją co roku.",
  ],
);
b.tf(
  "es-b1-u11a-read-chocolate",
  "culture",
  "Tekst Sucesos de la semana: nowa biblioteka jest w dawnej fabryce czekolady.",
  "Una antigua fábrica…",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u11a-write-news",
  "express",
  "Napisz krótką wiadomość do lokalnej gazety o wydarzeniu w twojej dzielnicy (prawdziwym albo wymyślonym).",
  "Sprawdź: nagłówek bez ser, ser + imiesłów zgodny z podmiotem w kilku czasach, por, jeden nieregularny imiesłów.",
  "REABIERTO EL MERCADO DEL BARRIO. El mercado de la plaza Mayor fue reabierto ayer después de seis meses de obras. El edificio ha sido reformado por el ayuntamiento y ahora tiene ascensor y una cafetería. La inauguración fue celebrada con música y degustaciones. Según los vendedores, el mercado es visitado por cientos de vecinos cada día. El próximo mes será instalado un aparcamiento para bicicletas.",
  ["nagłówek bez ser", "fue / ha sido / será + imiesłów", "por", "zgoda imiesłowu"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u11a-write-comment",
  "express",
  "Opowiedz koledze w luźnej rozmowie o wiadomości, którą przeczytałeś(-aś). Nie używaj pasywy z ser tam, gdzie brzmi sztucznie.",
  "Sprawdź: ¿Has visto…?, han + imiesłów, se ha…, lo encontraron, estar + imiesłów dla stanu.",
  "¿Has visto la noticia del museo? Han robado un cuadro el jueves por la noche. Y lo mejor: lo encontraron al día siguiente en un taxi, porque el ladrón se lo olvidó. Lo detuvieron dos horas después en una parada de autobús. Dicen que el cuadro no está dañado y que lo van a exponer otra vez la semana que viene. En el periódico ponía «Robado y encontrado en un taxi». Me encanta.",
  ["¿Has visto…?", "han + imiesłów", "3. osoba l. mnogiej", "estar + imiesłów"],
  50,
  120,
  9,
);
console.log("B1 11A", b.save(), "unit 11 total", renumber(11, B1));

planImages([
  {
    asset: "b1-u11-news.webp",
    prompt:
      "Sunday breakfast in a small bright Madrid kitchen: a young man reading the news on a tablet with a surprised expression, a young woman with long brown hair leaning over his shoulder pointing at the screen with delight, coffee cups and toast on the table, morning light through the window, photorealistic colour photograph, no readable text on the screen, no letters, no logos",
  },
]);
