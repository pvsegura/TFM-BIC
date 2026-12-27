// Polish for Spanish speakers — C2 unit 10B (Karp jedzie windą: one event in five registers, official style with
// dokonać / udać się / stwierdzono, colloquial a ten + verb, hiding or showing the agent) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-10b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u10-carp-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(10, "pl-es-c2-unit-10-registers", 400, PL);
// PERCIBIR
b.mc("pl-es-c2-u10b-listen-what", "perceive", "Diálogo: ¿qué ocurrió?", "Winda.", [
  "Una carpa subió sola en el ascensor.",
  "Alguien robó una carpa.",
  "El ascensor se quedó parado.",
]);
b.mc("pl-es-c2-u10b-listen-why", "perceive", "Diálogo: ¿por qué dejó Zbyszek el cubo?", "Damie…", [
  "Para sujetarle la puerta a una señora",
  "Porque pesaba demasiado",
  "Para buscar las llaves",
]);
b.mc("pl-es-c2-u10b-listen-who", "perceive", "Diálogo: ¿quién encontró al pez?", "Siódme piętro.", [
  "Una vecina del séptimo",
  "El guardia",
  "Lucía",
]);
b.mc(
  "pl-es-c2-u10b-listen-object",
  "perceive",
  "Diálogo: ¿cómo llama el guardia a la carpa en su nota?",
  "Sin nombre.",
  ["Animal acuático", "Pasajero", "Cena"],
);
b.mc(
  "pl-es-c2-u10b-listen-same",
  "perceive",
  "Diálogo: ¿qué aconseja Lucía al final?",
  "Każdemu inaczej.",
  ["Contar los mismos hechos de distinta manera", "Mentir a la abuela", "No contar nada"],
);
b.tf("pl-es-c2-u10b-listen-hurt", "perceive", "Diálogo: hubo heridos.", "Nikt.", false);
// CONECTAR
b.match("pl-es-c2-u10b-match-words", "connect", "Une la palabra con su definición.", "Notatka.", [
  ["zgłaszająca", "la que da el aviso"],
  ["zdarzenie", "suceso"],
  ["wiadro", "recipiente con asa"],
  ["poszkodowany", "persona perjudicada"],
]);
b.mc(
  "pl-es-c2-u10b-dokonac",
  "connect",
  "Dokonano zakupu ryby. ¿Cómo se dice en la calle?",
  "Un verbo basta.",
  ["Kupili rybę.", "Ryba się skończyła.", "Sprzedali rybę."],
);
b.mc("pl-es-c2-u10b-zwial", "connect", "Kot mi zwiał. ¿Qué registro es?", "Sinónimo de uciekł.", [
  "Coloquial",
  "Oficial",
  "Poético",
]);
b.mc(
  "pl-es-c2-u10b-udac",
  "connect",
  "Patrol udał się na miejsce. ¿Qué hizo?",
  "Falso amigo con udać się de éxito.",
  ["Se dirigió allí", "Tuvo suerte", "Fingió ir"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u10b-gen", "structure", "Strażnik dokonał ___ mieszkania.", "Régimen de dokonać.", [
  "oględzin",
  "oględziny",
  "oględzinami",
]);
b.mc("pl-es-c2-u10b-stwierdzono", "structure", "Na miejscu ___ obecność ryby.", "Sin agente.", [
  "stwierdzono",
  "stwierdził",
  "stwierdzona",
]);
b.mc(
  "pl-es-c2-u10b-object",
  "structure",
  "W windzie znaleziono ___.",
  "Con -no, el objeto va en…",
  ["wiadro z rybą", "wiadrem z rybą", "wiadru z rybą"],
);
b.mc("pl-es-c2-u10b-wskutek", "structure", "Wskutek ___ drzwi ryba odjechała.", "Caso.", [
  "zamknięcia",
  "zamknięcie",
  "zamknięciem",
]);
b.mc(
  "pl-es-c2-u10b-aten",
  "structure",
  "Ja go wołam, a ten ___ w długą!",
  "Presente narrativo coloquial.",
  ["ucieka", "uciekać", "uciekłby"],
);
b.mc(
  "pl-es-c2-u10b-agent",
  "structure",
  "¿Qué frase esconde por completo al responsable?",
  "Busca la persona.",
  ["Doszło do pozostawienia wiadra.", "Zostawiłem wiadro.", "Wiadro mi zostało w windzie."],
);
b.mc("pl-es-c2-u10b-apology", "structure", "¿Qué disculpa aceptará la vecina?", "¿Quién fue?", [
  "Zalałem Pani łazienkę i jutro ją pomaluję.",
  "Doszło do zalania łazienki.",
  "Łazienki czasem przeciekają, wiadomo.",
]);
b.mc(
  "pl-es-c2-u10b-intruder",
  "structure",
  "¿Qué palabra desentona? „Patrol udał się na miejsce i pogadał ze zgłaszającą”.",
  "De otro mundo.",
  ["pogadał", "patrol", "zgłaszającą"],
);
b.match(
  "pl-es-c2-u10b-match-register",
  "structure",
  "Une la frase con el registro.",
  "Cinco voces.",
  [
    ["Stary, pies mi wciągnął cały tort!", "charla entre amigos"],
    ["Stwierdzono spożycie tortu przez psa.", "nota oficial"],
    ["Pies zjadł tort weselny. Goście w szoku", "titular"],
    ["Był sobie piesek, który marzył o kremie.", "cuento"],
  ],
);
b.gap(
  "pl-es-c2-u10b-gap-report",
  "structure",
  "Completa: dniu, udał, stwierdzono.",
  "Nota de servicio.",
  "W ___ 22 grudnia patrol ___ się pod wskazany adres, gdzie ___ obecność karpia.",
  [["dniu"], ["udał"], ["stwierdzono"]],
);
b.gap(
  "pl-es-c2-u10b-gap-story",
  "structure",
  "Completa: temu, sobie.",
  "Cuento.",
  "Dawno, dawno ___ żył ___ karp, który nie lubił barszczu.",
  [["temu"], ["sobie"]],
);
b.tf(
  "pl-es-c2-u10b-levers",
  "structure",
  "Para cambiar de registro basta con sustituir una palabra por otra más culta.",
  "Cuatro palancas a la vez.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u10b-to-plain",
  "transform",
  "A lenguaje llano (my, pasado, masculino personal, kupić): Dokonaliśmy zakupu choinki.",
  "Un solo verbo.",
  ["Kupiliśmy choinkę."],
);
b.ta(
  "pl-es-c2-u10b-to-official",
  "transform",
  "A nota oficial, con stwierdzić en -no y brak: Nie było świateł.",
  "Brak pide genitivo.",
  ["Stwierdzono brak świateł."],
);
b.ta(
  "pl-es-c2-u10b-to-udac",
  "transform",
  "A registro oficial, con udać się: Patrol pojechał na miejsce.",
  "Pasado.",
  ["Patrol udał się na miejsce."],
);
b.ta(
  "pl-es-c2-u10b-to-colloquial",
  "transform",
  "A coloquial, con mi y zwiać: Straciłem kontrolę nad psem.",
  "El sujeto es el perro.",
  ["Pies mi zwiał.", "Zwiał mi pies."],
);
b.ta(
  "pl-es-c2-u10b-to-agent",
  "transform",
  "Da la cara (ja, hombre, zbić, wazon): Doszło do zbicia wazonu.",
  "Primera persona.",
  ["Zbiłem wazon."],
);
b.ta(
  "pl-es-c2-u10b-fix-case",
  "transform",
  "Corrige: Sąsiad dokonał otwarcie drzwi.",
  "Genitivo.",
  ["Sąsiad dokonał otwarcia drzwi."],
);
// SONAR
b.mc(
  "pl-es-c2-u10b-sound-report",
  "sound",
  "¿Qué melodía pide una nota de servicio?",
  "Sin emoción.",
  ["Llana, con finales que caen", "A saltos, con vocales largas", "Mecida, con repeticiones"],
);
b.mc("pl-es-c2-u10b-sound-dawno", "sound", "¿Cómo se lee Dawno, dawno temu?", "Nana.", [
  "Despacio y meciendo la repetición",
  "Deprisa y en seco",
  "Con tono de pregunta",
]);
b.tf(
  "pl-es-c2-u10b-sound-sorry",
  "sound",
  "Una disculpa gana con una pausa después de przepraszam.",
  "Deja que cale.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u10b-culture-blame",
  "culture",
  "Lectura: en el cuento, ¿quién decide subir en ascensor?",
  "Chciał zobaczyć…",
  ["La propia carpa", "Zbyszek", "La vecina"],
);
b.mc("pl-es-c2-u10b-culture-queneau", "culture", "¿Qué hizo Raymond Queneau en 1947?", "Autobús.", [
  "Contar una misma escena de 99 maneras",
  "Escribir 99 recetas de carpa",
  "Reunir partes policiales",
]);
b.tf(
  "pl-es-c2-u10b-culture-bath",
  "culture",
  "En muchas casas polacas la carpa de Nochebuena pasaba unos días en la bañera.",
  "Wanna.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u10b-write-three",
  "express",
  "Hechos: martes, 8:40, ascensor, el perro del vecino, tu almuerzo, ningún herido. Cuéntalo en polaco tres veces: mensaje a una amiga, nota de la administración y comienzo de un cuento.",
  "Comprueba: los mismos hechos, tres verbos principales distintos, ninguna palabra intrusa.",
  "Nie uwierzysz. Wsiadam do windy z kanapką, wchodzi pies z piątego, patrzy na mnie, ja na niego, a ten cap i po kanapce. Z papierem! A pan stoi i mówi, że on nic nie robi. // We wtorek około godziny 8:40 w windzie budynku doszło do spożycia posiłku jednej z lokatorek przez psa sąsiada. Osób poszkodowanych nie stwierdzono. Przypomina się o obowiązku prowadzenia zwierząt na smyczy. // Dawno, dawno temu, na piątym piętrze wysokiej wieży, mieszkał sobie piesek, który nigdy nie próbował szynki. Pewnego ranka wrota się otworzyły i stanęła w nich zaspana królewna ze skarbem owiniętym w srebrny papier.",
  ["tres registros", "hechos constantes", "coherencia"],
  60,
  170,
  15,
);
b.write(
  "pl-es-c2-u10b-write-sorry",
  "express",
  "Has inundado el baño de una vecina mayor. La administración escribió: „Doszło do zalania lokalu”. Escríbele tú, en polaco, una nota: quién fue, qué harás y cuándo, y una frase cálida.",
  "Comprueba: primera persona desde el principio, plazo concreto, sin excusas.",
  "Szanowna Pani Zofio, to ja. Zostawiłam odkręcony kran i wyszłam po chleb. Wiem, że w nocy podstawiała Pani miski i że sufit wygląda jak mapa Mazur. W czwartek o dziewiątej przyjdzie malarz, płacę ja. Do tego czasu proszę korzystać z mojej łazienki, klucz zostawiam w kopercie. Bardzo Panią przepraszam. I dziękuję, że zadzwoniła Pani najpierw do mnie, a dopiero potem po hydraulika. Lucía spod siódemki",
  ["responsable", "concreción", "tono"],
  35,
  120,
  9,
);
planImages([
  {
    asset: "c2-u10-carp-pl.webp",
    prompt:
      "Old Warsaw apartment block lift just before Christmas: the lift doors open on an upper floor and a surprised woman in a dressing gown finds a large live carp looking out of a blue bucket of water standing alone on the lift floor, behind her on the stairs an elderly man with a moustache arrives out of breath holding his cap, a young dark-haired woman laughs beside him, a small Christmas wreath on a door, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 10B", b.save(), "unit 10 total", renumber(10, PL));
