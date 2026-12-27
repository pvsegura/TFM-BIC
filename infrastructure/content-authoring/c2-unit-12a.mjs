// Spanish for Polish speakers — C2 unit 12A (Final project: an audio documentary; reporting verbs such as zanjar,
// matizar, apostillar, a medida que / en la medida en que, editing other people's voices) exercises.
//   node infrastructure/content-authoring/c2-unit-12a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u12-recording.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(12, "es-c2-unit-12-project", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u12a-listen-what",
  "perceive",
  "Dialog: nad czym pracuje Ola?",
  "Cuatro horas de voces.",
  ["Nad dźwiękowym dokumentem o ulicy", "Nad książką kucharską", "Nad reklamą piekarni"],
);
b.mc("es-c2-u12a-listen-problem", "perceive", "Dialog: jaki ma kłopot?", "Doce minutos.", [
  "Za dużo nagrań na dwanaście minut",
  "Nikt nie chciał mówić",
  "Zepsuł się mikrofon",
]);
b.mc(
  "es-c2-u12a-listen-amparo",
  "perceive",
  "Dialog: co Ola chciała zrobić z „ehhh” Amparo?",
  "Limpiar.",
  ["Wyciąć je, żeby brzmiało gładko", "Podgłośnić je", "Przetłumaczyć je"],
);
b.mc(
  "es-c2-u12a-listen-silence",
  "perceive",
  "Dialog: dlaczego Yoel broni ciszy?",
  "Ahí es donde lo dice.",
  ["Bo cisza mówi więcej niż zdanie", "Bo jest tańsza", "Bo sam nic nie powiedział"],
);
b.mc(
  "es-c2-u12a-listen-permission",
  "perceive",
  "Dialog: o co Ola musi jeszcze zapytać?",
  "Antes de publicar.",
  ["Czy bohaterowie zgadzają się na publikację", "Ile kosztuje chleb", "Kto zaprojektuje okładkę"],
);
b.tf(
  "es-c2-u12a-listen-narrator",
  "perceive",
  "Dialog: Ola rezygnuje z własnego głosu w nagraniu.",
  "Tres frases.",
  false,
);
// CONECTAR
b.match("es-c2-u12a-match-words", "connect", "Połącz słowo z definicją.", "Stół montażowy.", [
  ["montaje", "układanie nagrań w całość"],
  ["guion", "plan odcinka na papierze"],
  ["muletilla", "słowo, które ktoś wciąż powtarza"],
  ["testimonio", "relacja świadka"],
]);
b.mc("es-c2-u12a-zanjar", "connect", "«No y no», zanja Amparo. Co robi?", "Koniec tematu.", [
  "Ucina dyskusję",
  "Zaczyna opowieść",
  "Prosi o radę",
]);
b.mc("es-c2-u12a-matizar", "connect", "«Bueno, no siempre», matiza Nuria. Co robi?", "Odcień.", [
  "Dodaje zastrzeżenie",
  "Krzyczy",
  "Kłamie",
]);
b.mc("es-c2-u12a-sincerarse", "connect", "Quien se sincera, ___.", "Szczerze.", [
  "cuenta lo que callaba",
  "se enfada con todos",
  "repite lo que oyó",
]);
// ESTRUCTURAR
b.mc(
  "es-c2-u12a-medida",
  "structure",
  "___ avanza la noche, el horno se calienta.",
  "Dwa procesy równolegle.",
  ["A medida que", "En la medida en que", "De medida que"],
);
b.mc("es-c2-u12a-medida-limit", "structure", "Os ayudaré ___ pueda.", "Stopień, granica.", [
  "en la medida en que",
  "a medida que",
  "a la medida de",
]);
b.mc("es-c2-u12a-order", "structure", "«Aquí nací», ___.", "Szyk po cytacie.", [
  "recuerda Amparo",
  "Amparo que recuerda",
  "recordando de Amparo",
]);
b.mc(
  "es-c2-u12a-verb",
  "structure",
  "«¿La verdad? Tuve miedo», ___ Nuria en voz baja.",
  "Wyznanie.",
  ["admite", "ordena", "bromea"],
);
b.mc(
  "es-c2-u12a-irony",
  "structure",
  "«Mi cuñado, siempre tan fino», ___ Carlos.",
  "Odwrotny sens.",
  ["ironiza", "suplica", "calcula"],
);
b.mc(
  "es-c2-u12a-gerund",
  "structure",
  "«Ya no queda nadie», dice ___ la persiana.",
  "Jednoczesny gest.",
  ["bajando", "bajado", "de bajar"],
);
b.mc("es-c2-u12a-cut", "structure", "Które cięcie jest nieuczciwe?", "Sens bohatera.", [
  "Wyciąć „no” ze zdania „no estoy de acuerdo”",
  "Wyciąć kaszel",
  "Skrócić pauzę o sekundę",
]);
b.mc(
  "es-c2-u12a-open",
  "structure",
  "Które otwarcie odcinka wciąga najbardziej?",
  "Dźwięk, nie wstęp.",
  [
    "Persiana, cinco de la mañana, y una voz: «Buenos días, tarde».",
    "Hola, en este episodio hablaremos de una calle.",
    "La historia de la calle es larga y compleja.",
  ],
);
b.match(
  "es-c2-u12a-match-verb",
  "structure",
  "Połącz cytat z czasownikiem.",
  "Jak to powiedziano?",
  [
    ["«Y punto».", "zanja"],
    ["«…y con dos hijos, además».", "añade"],
    ["«Vale, lo rompí yo».", "confiesa"],
    ["«Era bueno. En lo suyo».", "matiza"],
  ],
);
b.gap(
  "es-c2-u12a-gap-medida",
  "structure",
  "Uzupełnij: a, en, que.",
  "Dwie miary.",
  "___ medida que hablaba, bajaba la voz. Publicaré ___ la medida en ___ me den permiso.",
  [["A"], ["en"], ["que"]],
);
b.gap(
  "es-c2-u12a-gap-edit",
  "structure",
  "Uzupełnij: sobran, corta, guion.",
  "Przy stole montażowym.",
  "Según el ___, aquí ___ dos minutos. ___ la anécdota del gato.",
  [["guion"], ["sobran"], ["Corta"]],
);
b.tf(
  "es-c2-u12a-dice",
  "structure",
  "Dice jest błędem i zawsze trzeba je zastąpić ciekawszym czasownikiem.",
  "Niewidzialne słowo.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u12a-to-medida",
  "transform",
  "Zacznij od A medida que i zakończ entiendo más: Cuanto más escucho, más entiendo.",
  "Proces.",
  ["A medida que escucho, entiendo más.", "A medida que escucho entiendo más."],
);
b.ta(
  "es-c2-u12a-to-inversion",
  "transform",
  "Zacznij od cytatu, z przecinkiem i odwróconym szykiem: Nuria recuerda: «Hacía frío».",
  "Czasownik przed imieniem.",
  ["«Hacía frío», recuerda Nuria."],
);
b.ta(
  "es-c2-u12a-to-gerund",
  "transform",
  "Połącz gerundio: Lo dice y sonríe.",
  "Dwa słowa po lo.",
  ["Lo dice sonriendo."],
);
b.ta(
  "es-c2-u12a-to-written",
  "transform",
  "Oczyść transkrypcję, zachowując głos: «Pues, eh, yo es que nací, eh, nací aquí». (zacznij od Yo)",
  "Bez wahań i powtórzeń.",
  ["Yo nací aquí.", "Yo es que nací aquí."],
);
b.ta(
  "es-c2-u12a-to-indirect",
  "transform",
  "Streść w mowie zależnej z Admite que: «Sí, tuve miedo».",
  "Trzecia osoba.",
  ["Admite que tuvo miedo."],
);
b.ta(
  "es-c2-u12a-fix-medida",
  "transform",
  "Popraw: A medida de que crece, se parece más a su padre.",
  "Jedno słowo za dużo.",
  ["A medida que crece, se parece más a su padre."],
);
// SONAR
b.mc(
  "es-c2-u12a-sound-narrator",
  "sound",
  "Jak czytać narrację w dokumencie?",
  "Nie konkuruj z bohaterami.",
  ["Spokojnie, jakby jednej osobie", "Głośno, jak na placu", "Tak szybko, jak się da"],
);
b.mc("es-c2-u12a-sound-room", "sound", "Po co nagrać minutę ciszy w pustej piekarni?", "Tło.", [
  "Żeby łączyć cięcia bez słyszalnych dziur",
  "Żeby sprawdzić baterię",
  "Żeby wydłużyć odcinek",
]);
b.tf(
  "es-c2-u12a-sound-accent",
  "sound",
  "Akcent bohatera należy poprawić przy montażu.",
  "To jego głos.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u12a-culture-secret",
  "culture",
  "Lektura: czego nikt nie chciał powiedzieć do mikrofonu?",
  "Apagado.",
  ["Że piekarnia prawie została zamknięta", "Że chleb jest z mrożonki", "Że Ola fałszuje"],
);
b.mc(
  "es-c2-u12a-culture-off",
  "culture",
  "Lektura: co Ola robi z tym, co usłyszała po wyłączeniu nagrania?",
  "Permiso.",
  ["Pyta o zgodę, zanim to wykorzysta", "Publikuje bez pytania", "Udaje, że nie słyszała"],
);
b.tf(
  "es-c2-u12a-culture-last",
  "culture",
  "Lektura: odcinek kończy się głosem Oli podsumowującej historię.",
  "Persiana.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u12a-write-script",
  "express",
  "Napisz scenariusz pierwszych dwóch minut swojego dokumentu: dźwięk, dwa głosy z różnych światów (inny wiek, region lub rejestr), trzy krótkie zdania narratora i pytanie, które zatrzyma słuchacza. Oznacz: SONIDO, VOZ, NARRADORA.",
  "Sprawdź: scena zamiast wstępu, każdy głos inny, a medida que lub en la medida en que.",
  "SONIDO: una persiana que sube a golpes. Pasos. // VOZ (Amparo): Llega usted tarde, que son las seis y dos. // NARRADORA: Amparo tiene setenta años menos dos y lleva sesenta viniendo a por el mismo pan. // VOZ (Yoel): Yo aquí vine por tres días, mi amor. Por tres días. Y mire, ya me sé el nombre de todos los perros. // SONIDO: masa contra la mesa. // NARRADORA: A medida que se calienta el horno, entra gente. Nadie pide el pan: Nuria lo va dejando en el mostrador antes de que abran la boca. // VOZ (Nuria): Es que ya sé quién es por cómo empuja la puerta. // SONIDO: la puerta. Silencio. // NARRADORA: Pero esta mañana hay una barra que nadie recoge. ¿De quién es?",
  ["dźwięk i scena", "różne głosy", "narracja"],
  90,
  220,
  16,
);
b.write(
  "es-c2-u12a-write-note",
  "express",
  "Oceń swój projekt w liście do nauczyciela: co wyrzuciłeś i dlaczego bolało, jaki dylemat miałeś z cudzym głosem, z których trzech lekcji C2 skorzystałeś, co jeszcze ci nie wychodzi po hiszpańsku.",
  "Sprawdź: konkrety zamiast „dużo się nauczyłem”, jedno uczciwe „jeszcze nie”.",
  "Querida profesora Vidal: he tirado tres horas y cuarenta y ocho minutos de voces. Lo que más me dolió fue la historia del loro, que era graciosísima y no tenía nada que ver. También dudé con Amparo: sin sus «ehhh» parecía una locutora y dejaba de ser ella, así que los he devuelto a su sitio. Me han servido la unidad de los acentos, para no corregir a nadie; la de los registros, para la narración; y la mediación, para saber qué se puede peinar y qué no. ¿Lo que aún no me sale? Callarme a tiempo. En español hago frases más largas que en polaco, supongo que porque me gusta estar dentro. Un abrazo, Ola",
  ["konkret", "refleksja", "styl"],
  80,
  190,
  13,
);
planImages([
  {
    asset: "c2-u12-recording.webp",
    prompt:
      "Before dawn in a small old bakery in Valencia: a young blonde woman with headphones holds a small audio recorder towards an energetic woman in her late sixties who talks with floury gestures, behind them a baker in a white apron takes loaves out of the oven, a young Cuban man smiles while kneading dough, steam in the warm light, blue early morning in the street, intimate documentary mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 12A", b.save(), "unit 12 total", renumber(12, C2));
