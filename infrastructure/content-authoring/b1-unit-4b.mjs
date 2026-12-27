// Spanish for Polish speakers — B1 unit 4B (Nos llevamos bien: character, ser/estar, caer bien, reciprocal se) exercises.
//   node infrastructure/content-authoring/b1-unit-4b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u4-flatmates.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(4, "es-b1-unit-4-relationships", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u4b-listen-javier",
  "perceive",
  "Dialog: co Javier myśli o Kubie?",
  "Me cae genial. Nos llevamos como hermanos.",
  ["Bardzo go lubi i świetnie się dogadują.", "Nie może się z nim dogadać.", "Prawie go nie zna."],
);
b.mc(
  "es-b1-u4b-listen-socks",
  "perceive",
  "Dialog: co przeszkadza Javierowi?",
  "Es un poco desordenado. Deja los calcetines en la cocina.",
  ["Kuba zostawia skarpetki w kuchni.", "Kuba głośno śpiewa.", "Kuba za dużo gotuje."],
);
b.tf(
  "es-b1-u4b-listen-shy",
  "perceive",
  "Dialog: Ola uważa, że Kuba jest z natury nieśmiały.",
  "¡Si Kuba es la persona más abierta del mundo!",
  false,
);
b.mc(
  "es-b1-u4b-listen-labels",
  "perceive",
  "Dialog: dlaczego Kuba mówi, że Javier jest „za bardzo” porządny?",
  "Ha puesto etiquetas en todos los cajones.",
  ["Ponaklejał etykiety na szuflady.", "Codziennie myje okna.", "Nie pozwala gotować."],
);
b.mc(
  "es-b1-u4b-listen-topic",
  "perceive",
  "Dialog: o czym najczęściej rozmawiają?",
  "Sobre todo de Sofía. Está enamoradísimo.",
  ["O Sofíi.", "O piłce nożnej.", "O pracy."],
);
b.mc(
  "es-b1-u4b-listen-alike",
  "perceive",
  "Dialog: w czym Javier i Kuba są do siebie podobni?",
  "Los dos somos muy cabezotas.",
  ["Obaj są uparci.", "Obaj są nieśmiali.", "Obaj są leniwi."],
);
// CONECTAR
b.match(
  "es-b1-u4b-match-opposites",
  "connect",
  "Połącz przeciwieństwa.",
  "To pary cech charakteru.",
  [
    ["generoso", "tacaño"],
    ["ordenado", "desordenado"],
    ["trabajador", "vago"],
    ["abierto", "tímido"],
    ["tranquilo", "nervioso"],
  ],
);
b.match(
  "es-b1-u4b-match-meaning",
  "connect",
  "Połącz przymiotnik z tłumaczeniem.",
  "Uważaj na fałszywych przyjaciół.",
  [
    ["vago", "leniwy"],
    ["cabezota", "uparty"],
    ["majo", "sympatyczny"],
    ["pesado", "męczący"],
  ],
);
b.mc(
  "es-b1-u4b-cae-bien",
  "connect",
  "Hiszpanka mówi o nowym koledze z pracy: Me cae muy bien. Co ma na myśli?",
  "To ocena człowieka, nie zakochanie.",
  ["Bardzo go lubi.", "Jest w nim zakochana.", "Często się przewraca."],
);
b.gap(
  "es-b1-u4b-gap-vocab",
  "connect",
  "Uzupełnij: tacaño, cabezota, vaga, sincera.",
  "Skąpstwo, upór, lenistwo i szczerość.",
  "Nunca paga un café, es muy ___. Mi hermana no hace nada en casa, es un poco ___. Es muy ___: nunca cambia de opinión. Siempre dice la verdad, es muy ___.",
  [["tacaño"], ["vaga"], ["cabezota"], ["sincera"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u4b-gap-ser-estar",
  "structure",
  "Uzupełnij formą ser albo estar w czasie teraźniejszym.",
  "Charakter czy stan w tej chwili?",
  "Javier ___ muy ordenado. Hoy ___ nervioso porque viene Sofía. Mi abuela ___ muy generosa. ¿Por qué ___ tan callado hoy, Kuba?",
  [["es"], ["está"], ["es"], ["estás"]],
);
b.match(
  "es-b1-u4b-match-ser-estar",
  "structure",
  "Połącz zdanie z jego znaczeniem.",
  "Ser i estar zmieniają tu sens przymiotnika.",
  [
    ["Es listo.", "Jest bystry."],
    ["Está listo.", "Jest gotowy."],
    ["Es aburrido.", "Jest nudny."],
    ["Está aburrido.", "Nudzi się."],
    ["Está malo.", "Jest chory."],
  ],
);
b.mc(
  "es-b1-u4b-tortilla",
  "structure",
  "Próbujesz tortilli i chcesz pochwalić jej smak. Co mówisz?",
  "Oceniasz smak w tej chwili.",
  ["¡Está riquísima!", "¡Es riquísima!", "¡Es muy rica persona!"],
);
b.mc(
  "es-b1-u4b-film",
  "structure",
  "„Ten film jest nudny.” Co wybierasz?",
  "Cecha filmu, nie jego nastrój.",
  ["Esta película es aburrida.", "Esta película está aburrida.", "Esta película se aburre."],
);
b.gap(
  "es-b1-u4b-gap-caer",
  "structure",
  "Uzupełnij caer w czasie teraźniejszym i zaimek: (a mí) Kuba, (a ella) tus amigos, (a nosotros) los vecinos.",
  "Jak gustar: zaimek + czasownik zgodny z oceniana osobą.",
  "A mí Kuba ___ ___ genial. A Sofía ___ ___ bien tus amigos. A nosotros los vecinos ___ ___ fatal.",
  [["me"], ["cae"], ["le"], ["caen"], ["nos"], ["caen"]],
);
b.mc(
  "es-b1-u4b-caer-wrong",
  "structure",
  "„Lubię twoich rodziców.” (oceniasz ludzi) Co wybierasz?",
  "Czasownik zgadza się z rodzicami.",
  ["Me caen muy bien tus padres.", "Me cae muy bien tus padres.", "Caigo muy bien tus padres."],
);
b.gap(
  "es-b1-u4b-gap-reciprocal",
  "structure",
  "Uzupełnij formą czasownika we wzajemnym znaczeniu: llevarse (nosotros), conocerse (ellos, indefinido), entenderse (vosotros), quererse (ellos).",
  "Się w liczbie mnogiej: nos, os, se.",
  "Mi hermana y yo ___ muy bien. Mis padres ___ en un tren. Vosotros dos ___ sin hablar. Se ve que ___ mucho.",
  [["nos llevamos"], ["se conocieron"], ["os entendéis"], ["se quieren"]],
);
b.mc(
  "es-b1-u4b-parecerse",
  "structure",
  "„Jestem podobna do taty.” Co wybierasz?",
  "Parecerse a + osoba.",
  ["Me parezco a mi padre.", "Parezco mi padre.", "Me parezco con mi padre."],
);
b.gap(
  "es-b1-u4b-gap-prepositions",
  "structure",
  "Uzupełnij przyimkiem: con, a, en.",
  "Llevarse con, parecerse a (osoba) i en (cecha).",
  "Me llevo genial ___ mi cuñado. Ana se parece mucho ___ su abuela. Nos parecemos ___ que los dos somos tímidos.",
  [["con"], ["a"], ["en"]],
);
b.mc(
  "es-b1-u4b-soften",
  "structure",
  "Które zdanie brzmi naturalnie?",
  "Un poco łagodzi tylko krytykę.",
  ["Es un poco desordenado.", "Es un poco simpático.", "Es un poco generoso."],
);
b.order(
  "es-b1-u4b-order-meet",
  "structure",
  "Ułóż: Poznali się na weselu.",
  "Se + czasownik w indefinido.",
  ["Se", "conocieron", "en", "una boda."],
);
b.mc(
  "es-b1-u4b-gustar-person",
  "structure",
  "Koleżanka mówi o twoim kuzynie: Me gusta tu primo. Co to zwykle sugeruje?",
  "O ludziach me gusta często oznacza zauroczenie.",
  ["Że jej się podoba jako mężczyzna.", "Że po prostu go lubi jako kolegę.", "Że go nie zna."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u4b-to-soften",
  "transform",
  "Złagodź krytykę słowami un poco: Mi jefe es exigente.",
  "Un poco stoi przed przymiotnikiem.",
  ["Mi jefe es un poco exigente."],
);
b.ta(
  "es-b1-u4b-to-reciprocal",
  "transform",
  "Połącz w jedno zdanie z nos: Yo entiendo a Kuba. Kuba me entiende a mí.",
  "Wzajemność wyraża się przez nos.",
  ["Nos entendemos.", "Kuba y yo nos entendemos.", "Nos entendemos muy bien."],
);
b.ta(
  "es-b1-u4b-to-caer",
  "transform",
  "Powiedz to samo z caer bien: Me gusta mucho tu hermana (jako osoba).",
  "Me cae + bien.",
  ["Me cae muy bien tu hermana.", "Tu hermana me cae muy bien."],
);
b.ta(
  "es-b1-u4b-translate-ready",
  "transform",
  "Napisz po hiszpańsku: Kolacja jest gotowa.",
  "Gotowość to stan: estar + listo.",
  ["La cena está lista."],
);
b.ta(
  "es-b1-u4b-translate-sister",
  "transform",
  "Napisz po hiszpańsku: Dobrze dogaduję się z siostrą.",
  "Llevarse bien con.",
  ["Me llevo bien con mi hermana."],
);
b.ta(
  "es-b1-u4b-translate-bored",
  "transform",
  "Napisz po hiszpańsku: Dzieci się nudzą.",
  "Stan w tej chwili.",
  ["Los niños están aburridos.", "Los niños se aburren."],
);
// SONAR
b.mc("es-b1-u4b-sound-x", "sound", "Jak brzmi x w exigente?", "X stoi między samogłoskami.", [
  "Jak ks.",
  "Jak ch.",
  "Jak s.",
]);
b.mc(
  "es-b1-u4b-sound-cc",
  "sound",
  "Co słychać w cc w słowie reacción (w Hiszpanii)?",
  "Dwie litery to dwa dźwięki.",
  ["k, a potem θ.", "Jedno długie k.", "Samo s."],
);
b.tf(
  "es-b1-u4b-sound-ext",
  "sound",
  "W swobodnej mowie extrovertido często brzmi z samym s: [estroβerTIðo].",
  "Przed spółgłoską x bywa uproszczone do s.",
  true,
);
// CULTURA
b.mc("es-b1-u4b-culture-pandilla", "culture", "Co to jest pandilla?", "To słowo o przyjaciołach.", [
  "Paczka przyjaciół.",
  "Rodzaj tapas.",
  "Zebranie wspólnoty mieszkańców.",
]);
b.mc(
  "es-b1-u4b-read-c",
  "culture",
  "Test o współlokatorze: jaki jest ktoś, kto wybiera głównie c)?",
  "Mayoría de c): eres un poco cabezota y algo exigente.",
  [
    "Trochę uparty i wymagający, ale ma czysto w domu.",
    "Bardzo hojny i spokojny.",
    "Szczery i dyplomatyczny.",
  ],
);
b.tf(
  "es-b1-u4b-culture-majo",
  "culture",
  "Słowo majo na sympatyczną osobę jest typowe dla Hiszpanii.",
  "W innych krajach hiszpańskojęzycznych brzmi obco.",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u4b-write-portrait",
  "express",
  "Opisz osobę, z którą mieszkasz albo pracujesz: jej charakter, jedną sytuację, w której zachowała się inaczej niż zwykle, i to, jak się dogadujecie.",
  "Sprawdź: trzy przymiotniki z ser, jedna złagodzona krytyka, estar w opisie sytuacji, caer bien albo llevarse, jedno zdanie z parecerse.",
  "Mi compañera de piso se llama Lucía. Es muy trabajadora, sincera y bastante divertida, aunque es un poco desordenada: su ropa está siempre en el sofá. Normalmente es muy tranquila, pero el día de su examen de conducir estaba nerviosísima y no comió nada. Me cae genial y nos llevamos muy bien. Nos parecemos en que las dos somos cabezotas, así que a veces discutimos por tonterías, pero siempre hacemos las paces con un café.",
  ["charakter z ser", "złagodzona krytyka", "sytuacja z estar", "relacja"],
  60,
  140,
  10,
);
b.write(
  "es-b1-u4b-write-ad",
  "express",
  "Szukasz współlokatora. Napisz ogłoszenie: jaki jesteś ty i jakiej osoby szukasz.",
  "Sprawdź: przymiotniki z ser, jedna szczera wada, busco a alguien que… albo me llevo bien con…, kontakt.",
  "Busco compañero o compañera de piso en Ruzafa. Yo soy polaca, tengo veintiocho años y trabajo en una oficina. Soy ordenada y tranquila, pero un poco cabezota con la limpieza de la cocina. Me llevo bien con la gente abierta y sincera. Me caen fatal las personas que dejan los platos sin fregar. Si te gusta cocinar y no eres muy pesado, escríbeme. ¡Seguro que nos entendemos!",
  ["opis siebie", "jedna wada", "jakiej osoby szukasz", "zakończenie"],
  45,
  120,
  9,
);
console.log("B1 4B", b.save(), "unit 4 total", renumber(4, B1));

planImages([
  {
    asset: "b1-u4-flatmates.webp",
    prompt:
      "Two young men laughing in a small apartment kitchen, one tidy one wearing an apron and holding a plate of Spanish potato omelette, the other with messy hair pointing at a pair of socks left on the kitchen counter, labelled storage jars on the shelves with blank labels, warm evening light, friendly humorous mood, photorealistic colour photograph, no text, no letters, no numbers, no writing on the labels, no logos",
  },
]);
