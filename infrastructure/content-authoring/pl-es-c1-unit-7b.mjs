// Polish for Spanish speakers — C1 unit 7B (Znaleziony w tramwaju saksofon: press noun phrases with a
// participle and its complements before the noun — -ący, -ny / -ty, -ły — case agreement at a distance and
// verbless headlines) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-7b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u7-tram-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(7, "pl-es-c1-unit-7-saxophone", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u7b-listen-lost",
  "perceive",
  "Diálogo: ¿qué perdió Marek y dónde?",
  "Linia numer siedem.",
  ["El saxofón, en el tranvía.", "La cartera, en un ensayo.", "El teléfono, en las cocheras."],
);
b.mc(
  "pl-es-c1-u7b-listen-nurse",
  "perceive",
  "Diálogo: ¿quién vio primero el instrumento?",
  "Jechała do pracy.",
  ["Una enfermera", "El conductor", "Un policía"],
);
b.mc(
  "pl-es-c1-u7b-listen-note",
  "perceive",
  "Diálogo: ¿qué ponía en la nota?",
  "La firmaban sus hijos.",
  ["«¡Papá, no lo pierdas!»", "«Se vende saxofón»", "«Ensayo a las siete»"],
);
b.tf(
  "pl-es-c1-u7b-listen-name",
  "perceive",
  "Diálogo: el periódico publica el apellido de Marek.",
  "Es solo «un músico».",
  false,
);
b.mc(
  "pl-es-c1-u7b-listen-driver",
  "perceive",
  "Diálogo: ¿qué sorpresa daba el conductor?",
  "Zagrał do słuchawki.",
  [
    "Tocaba el saxofón mejor que Marek.",
    "Era primo de Agnieszka.",
    "Quería quedarse con el instrumento.",
  ],
);
b.mc(
  "pl-es-c1-u7b-listen-trick",
  "perceive",
  "Diálogo: ¿qué consejo da Marek para leer esas frases?",
  "Rzeczownik na końcu.",
  [
    "Buscar el sustantivo y volver al principio.",
    "Leer solo los verbos.",
    "Traducir palabra por palabra.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u7b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["właściciel", "dueño"],
    ["futerał", "estuche"],
    ["próba", "ensayo"],
    ["zajezdnia", "cocheras"],
  ],
);
b.mc(
  "pl-es-c1-u7b-perder",
  "connect",
  "«He perdido el paraguas.» ¿Qué eliges?",
  "Perder un objeto.",
  ["Zgubiłam parasol.", "Przegrałam parasol.", "Spóźniłam się na parasol."],
);
b.mc(
  "pl-es-c1-u7b-nadazac",
  "connect",
  "Un amigo habla demasiado deprisa. ¿Qué le dices?",
  "No seguir el ritmo.",
  ["Czekaj, nie nadążam.", "Czekaj, nie zgubiłem.", "Czekaj, nie zdążę na próbę."],
);
b.tf(
  "pl-es-c1-u7b-motorniczy",
  "connect",
  "El conductor de un autobús se llama motorniczy.",
  "Autobús y tranvía, dos palabras.",
  false,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u7b-order",
  "structure",
  "«La carta encontrada en el armario» ¿Qué orden usa la prensa?",
  "El complemento va dentro.",
  ["znaleziony w szafie list", "w szafie list znaleziony", "znaleziony list w szafie"],
);
b.mc(
  "pl-es-c1-u7b-active",
  "structure",
  "«Los niños que juegan en el patio» ¿Qué eliges?",
  "Acción en curso.",
  [
    "bawiące się na podwórku dzieci",
    "bawione na podwórku dzieci",
    "bawiący się na podwórku dzieci",
  ],
);
b.mc(
  "pl-es-c1-u7b-passive",
  "structure",
  "«El puente construido por los alumnos» ¿Qué eliges?",
  "Pasivo + przez.",
  ["zbudowany przez uczniów most", "budujący przez uczniów most", "zbudowany uczniami most"],
);
b.mc(
  "pl-es-c1-u7b-ly",
  "structure",
  "«El mono que se ha escapado del zoo» ¿Qué eliges?",
  "Acción terminada, sin objeto directo.",
  ["zbiegła z zoo małpa", "zbiegająca z zoo małpa", "zbiegana z zoo małpa"],
);
b.mc(
  "pl-es-c1-u7b-case",
  "structure",
  "Policja szuka właściciela… ¿Cómo sigue?",
  "Genitivo a distancia.",
  ["…zostawionego w parku roweru.", "…zostawiony w parku roweru.", "…zostawionym w parku rowerem."],
);
b.mc(
  "pl-es-c1-u7b-who",
  "structure",
  "Czekającą na pociąg kobietę zapytał o drogę turysta. ¿Quién pregunta?",
  "Mira los casos.",
  ["El turista", "La mujer", "No se sabe"],
);
b.mc(
  "pl-es-c1-u7b-headline",
  "structure",
  "¿Qué titular está bien construido?",
  "Los titulares prescinden de być y zostać.",
  ["Kot uratowany z dachu", "Kot uratowano z dachu", "Kota uratowany z dachu"],
);
b.match(
  "pl-es-c1-u7b-match-nouns",
  "structure",
  "Une cada participio con el nombre que concuerda.",
  "Género, número y caso.",
  [
    ["śpiąca na kanapie", "babcia"],
    ["napisany po polsku", "wiersz"],
    ["przybyli na miejsce", "lekarze"],
    ["zamknięte od roku", "kino"],
  ],
);
b.gap(
  "pl-es-c1-u7b-gap-participles",
  "structure",
  "Completa con el participio: stać (-ący), napisać (-ny), przybyć (-ły).",
  "Concuerda con el nombre del final.",
  "___ na rogu dziewczyna czekała na taksówkę. ___ ręcznie list leżał na stole. ___ z Krakowa goście byli zmęczeni.",
  [["Stojąca"], ["Napisany"], ["Przybyli"]],
);
b.gap(
  "pl-es-c1-u7b-gap-cases",
  "structure",
  "Completa con znaleziony en el caso correcto.",
  "Locativo, instrumental, acusativo femenino.",
  "Pisano o ___ na plaży pierścionku. Chłopiec wrócił ze ___ w lesie psem. Oddałam ___ na ulicy torebkę.",
  [["znalezionym"], ["znalezionym"], ["znalezioną"]],
);
b.tf(
  "pl-es-c1-u7b-simultaneous",
  "structure",
  "En Jadąca do pracy pielęgniarka zauważyła futerał, ir al trabajo y ver el estuche ocurren a la vez.",
  "Valor de -ący.",
  true,
);
b.order(
  "pl-es-c1-u7b-order-sax",
  "structure",
  "Ordena como en la prensa: El saxofón encontrado en el tranvía volvió a su dueño.",
  "Participio, complemento, nombre.",
  ["Znaleziony", "w tramwaju", "saksofon", "wrócił do właściciela."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u7b-to-front-car",
  "transform",
  "Pasa a estilo de prensa: samochód, który stoi przed domem",
  "-ący delante del nombre.",
  ["stojący przed domem samochód"],
);
b.ta(
  "pl-es-c1-u7b-to-front-photo",
  "transform",
  "Pasa a estilo de prensa: zdjęcie, które zrobiono w Hiszpanii",
  "Pasivo neutro.",
  ["zrobione w Hiszpanii zdjęcie"],
);
b.ta(
  "pl-es-c1-u7b-to-front-woman",
  "transform",
  "Pasa a estilo de prensa: kobieta, która mieszka na trzecim piętrze",
  "Participio activo femenino.",
  ["mieszkająca na trzecim piętrze kobieta"],
);
b.ta(
  "pl-es-c1-u7b-to-ktory",
  "transform",
  "Dilo como en una conversación, con który y pasado: śpiący na ławce mężczyzna",
  "Imperfectivo pasado.",
  ["mężczyzna, który spał na ławce"],
);
b.ta(
  "pl-es-c1-u7b-fix-case",
  "transform",
  "Corrige el error: Rozmawiali o zamknięty od lat teatrze.",
  "O + locativo.",
  ["Rozmawiali o zamkniętym od lat teatrze."],
);
b.ta(
  "pl-es-c1-u7b-translate-keys",
  "transform",
  "Di en polaco, en estilo de prensa y solo el grupo nominal: las llaves perdidas en el parque",
  "Zgubić → participio, plural.",
  ["zgubione w parku klucze"],
);
// SONAR
b.mc(
  "pl-es-c1-u7b-sound-pause",
  "sound",
  "¿Dónde haces la pausa en Znaleziony w tramwaju saksofon wrócił do właściciela?",
  "El grupo no se rompe.",
  ["Después de saksofon.", "Después de znaleziony.", "Después de w."],
);
b.mc("pl-es-c1-u7b-sound-w", "sound", "¿Cómo suena la w de w tramwaju?", "Ante consonante sorda.", [
  "Como f, pegada a tramwaju.",
  "Como una sílaba propia: «ve».",
  "No se pronuncia.",
]);
b.tf(
  "pl-es-c1-u7b-sound-z-proby",
  "sound",
  "Z próby se pronuncia con s: [spru-by].",
  "Ensordecimiento ante p.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u7b-culture-why",
  "culture",
  "Texto: ¿qué hacía Marek al bajar del tranvía?",
  "Rozmawiając…",
  ["Hablaba por teléfono.", "Tocaba el saxofón.", "Corría hacia su casa."],
);
b.mc(
  "pl-es-c1-u7b-culture-ryszard",
  "culture",
  "Texto: ¿qué pasará en septiembre?",
  "Zaproszony do zespołu.",
  [
    "El conductor dará su primer concierto.",
    "Marek dejará el grupo.",
    "La línea siete cerrará por obras.",
  ],
);
b.tf(
  "pl-es-c1-u7b-culture-reward",
  "culture",
  "Znaleźne es la recompensa que puede pedir quien devuelve un objeto perdido.",
  "Znaleźć → znaleźne.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u7b-write-news",
  "express",
  "Escribe en polaco una noticia breve sobre un animal escapado y recuperado en tu ciudad. Usa al menos cuatro participios con complementos delante del nombre, uno de ellos en -ły, y un titular sin verbo.",
  "Comprueba: complemento dentro del grupo, concordancia de caso, -ący para lo que está en curso, titular sin być ni zostać.",
  "Pingwin odnaleziony w fontannie. Zbiegły z zoo pingwin spędził noc w centrum miasta. Kąpiące się w fontannie zwierzę zauważył wracający z imprezy student. Zaskoczony policjant przez dwie minuty myślał, że to żart. Przybyli na miejsce pracownicy zoo przywieźli przygotowane rano śledzie i pingwin sam wszedł do samochodu. Czekające na przystanku dzieci biły brawo.",
  ["cuatro participios", "casos correctos", "estilo de prensa"],
  40,
  100,
  9,
);
b.write(
  "pl-es-c1-u7b-write-friend",
  "express",
  "Cuenta en polaco la misma historia a una amiga en un mensaje, «po ludzku»: con który, verbos en pasado y emoción.",
  "Comprueba: ningún participio largo delante del nombre, który con el género y caso correctos, primera persona, tono coloquial.",
  "Nie uwierzysz! Wczoraj w nocy z zoo uciekł pingwin. Znalazł go student, który wracał z imprezy, a pingwin siedział sobie w fontannie! Zadzwonił na policję, ale policjant, z którym rozmawiał, myślał, że to żart. Potem przyjechali ludzie z zoo i dali mu śledzie, które bardzo lubi. Widziałam wszystko z przystanku i śmiałam się jak dziecko.",
  ["cambio de registro", "relativas", "tono"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u7-tram-pl.webp",
    prompt:
      "Evening in a Polish tram depot: a cheerful tram driver in his late fifties in a plain uniform plays a saxophone standing on the step of a red and yellow tram, a man in his forties with an open empty saxophone case runs towards him smiling with relief, warm lights on the tracks, humorous and tender mood, photorealistic colour photograph, no text, no letters, no numbers, no logos",
  },
]);
console.log("C1 7B", b.save(), "unit 7 total", renumber(7, PL));
