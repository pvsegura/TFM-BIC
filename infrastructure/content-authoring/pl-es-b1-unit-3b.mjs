// Polish for Spanish speakers — B1 unit 3B (Nie mów nikomu! rules, warnings, aspect in negative imperatives) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-3b.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u3-parrot.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(3, "pl-es-b1-unit-3-rules", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u3b-listen-food",
  "perceive",
  "Diálogo: ¿qué no hay que darle al loro?",
  "Nie dawajcie mu czekolady ani awokado.",
  ["Chocolate y aguacate.", "Pan y queso.", "Fruta y nueces."],
);
b.mc(
  "pl-es-b1-u3b-listen-earrings",
  "perceive",
  "Diálogo: ¿por qué es mejor que Kasia no se ponga pendientes?",
  "Uważaj na kolczyki: on je uwielbia.",
  [
    "Porque al loro le encantan.",
    "Porque puede perderlos en el balcón.",
    "Porque al loro le da miedo lo que brilla.",
  ],
);
b.mc(
  "pl-es-b1-u3b-listen-secrets",
  "perceive",
  "Diálogo: ¿cuál es la norma más importante?",
  "Nie opowiadajcie przy nim sekretów. Wszystko powtarza.",
  [
    "No contar secretos delante del loro.",
    "No poner la jaula al sol.",
    "No dejar la ventana abierta.",
  ],
);
b.mc(
  "pl-es-b1-u3b-listen-antoni",
  "perceive",
  "Diálogo: ¿quién es Antoni?",
  "Przewodniczący naszej wspólnoty.",
  ["El presidente de la comunidad.", "El cartero.", "El marido de Halina."],
);
b.mc(
  "pl-es-b1-u3b-listen-pot",
  "perceive",
  "Diálogo: ¿quién rompió de verdad la maceta?",
  "Halina stłukła doniczkę!",
  ["La vecina.", "El cartero.", "El loro."],
);
b.tf(
  "pl-es-b1-u3b-listen-door",
  "perceive",
  "Diálogo: Halina pide que abran a Antoni si viene.",
  "Jeśli przyjdzie Antoni, nie otwierajcie drzwi.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b1-u3b-match-signs",
  "connect",
  "Relaciona cada cartel con su lugar.",
  "Piensa dónde tiene sentido esa prohibición.",
  [
    ["Nie dotykać", "museo"],
    ["Nie deptać trawników", "parque"],
    ["Uwaga, zły pies", "verja de una casa"],
    ["Zakaz wstępu", "obra"],
  ],
);
b.match(
  "pl-es-b1-u3b-match-vocab",
  "connect",
  "Relaciona las palabras con su traducción.",
  "Son cosas del piso de la señora Halina.",
  [
    ["papuga", "loro"],
    ["klatka", "jaula"],
    ["doniczka", "maceta"],
    ["kolczyki", "pendientes"],
    ["zasada", "norma"],
  ],
);
b.mc(
  "pl-es-b1-u3b-klatka",
  "connect",
  "Un vecino dice: Zgubiłem klucze na klatce. ¿Dónde los ha perdido?",
  "Klatka tiene dos significados; aquí no hay ningún animal.",
  ["En la escalera del edificio.", "En la jaula del loro.", "En el ascensor."],
);
b.gap(
  "pl-es-b1-u3b-gap-vocab",
  "connect",
  "Completa con: uważaj, zakaz, zasady, stłukła.",
  "Cuidado, prohibición, normas y algo roto.",
  "___ na zupę, jest bardzo gorąca! W tym parku obowiązuje ___ jazdy na rowerze. W naszym domu są trzy proste ___. Ania ___ mój ulubiony kubek.",
  [["Uważaj"], ["zakaz"], ["zasady"], ["stłukła"]],
);
// ESTRUCTURAR
b.match(
  "pl-es-b1-u3b-match-pairs",
  "structure",
  "Relaciona la petición con su prohibición.",
  "Al prohibir cambia el aspecto y, a veces, toda la raíz.",
  [
    ["Powiedz mu.", "Nie mów mu."],
    ["Weź to.", "Nie bierz tego."],
    ["Połóż to tutaj.", "Nie kładź tego tutaj."],
    ["Usiądź.", "Nie siadaj."],
    ["Otwórz.", "Nie otwieraj."],
  ],
);
b.gap(
  "pl-es-b1-u3b-gap-ty",
  "structure",
  "Prohíbe (ty): otworzyć, kupić, dać, zamknąć.",
  "Busca la pareja imperfectiva: otwierać, kupować, dawać, zamykać.",
  "Nie ___ okna, jest zimno. Nie ___ tego chleba, jest stary. Nie ___ psu czekolady. Nie ___ drzwi, zaraz wracam.",
  [["otwieraj"], ["kupuj"], ["dawaj"], ["zamykaj"]],
);
b.gap(
  "pl-es-b1-u3b-gap-wy",
  "structure",
  "Prohíbe a varias personas (wy): mówić, dotykać, brać, siadać.",
  "Forma de ty + -cie.",
  "Nie ___ tak głośno. Nie ___ obrazów. Nie ___ moich rzeczy. Nie ___ na tej ławce, jest mokra.",
  [["mówcie"], ["dotykajcie"], ["bierzcie"], ["siadajcie"]],
);
b.gap(
  "pl-es-b1-u3b-gap-genitive",
  "structure",
  "Completa en genitivo: okno, kawa, ten list, te drzwi.",
  "Tras la negación, el objeto va en genitivo.",
  "Nie otwieraj ___. Nie pij tej ___. Nie czytaj ___. Nie zamykaj ___.",
  [["okna"], ["kawy"], ["tego listu"], ["tych drzwi"]],
);
b.mc(
  "pl-es-b1-u3b-tell-him",
  "structure",
  "«No se lo digas (a él).» ¿Qué eliges?",
  "Imperfectivo, dativo de persona y genitivo de cosa.",
  ["Nie mów mu tego.", "Nie powiedz mu to.", "Nie mów go temu."],
);
b.mc(
  "pl-es-b1-u3b-warning-keys",
  "structure",
  "Un amigo sale de casa con prisa: «¡No te olvides de las llaves!» ¿Qué eliges?",
  "Es un descuido posible, no una prohibición.",
  ["Nie zapomnij kluczy!", "Nie zapominaj kluczy!", "Nie zapomnieć kluczy!"],
);
b.mc(
  "pl-es-b1-u3b-warning-fall",
  "structure",
  "Tu hermano está subido a una escalera. ¿Qué le dices?",
  "Nadie quiere caerse: avisa en perfectivo.",
  ["Nie spadnij!", "Nie spadaj nigdy!", "Zakaz spadania!"],
);
b.match(
  "pl-es-b1-u3b-match-type",
  "structure",
  "¿Prohibición, aviso, cartel o petición?",
  "Mira el aspecto y la forma del verbo.",
  [
    ["Nie dotykaj wazonu.", "prohibición a una persona"],
    ["Nie stłucz wazonu!", "aviso: puede pasar sin querer"],
    ["Nie dotykać.", "cartel para todo el mundo"],
    ["Postaw wazon na stole.", "petición"],
  ],
);
b.mc(
  "pl-es-b1-u3b-polite",
  "structure",
  "Tranquilizas a una señora mayor: «No se preocupe». ¿Qué eliges?",
  "Proszę + nie + infinitivo.",
  ["Proszę się nie martwić.", "Nie martw się.", "Proszę się nie martw."],
);
b.gap(
  "pl-es-b1-u3b-gap-forbidden",
  "structure",
  "Completa con: nie wolno, zakaz, proszę nie.",
  "Infinitivo sin persona, sustantivo en genitivo, petición educada.",
  "W szpitalu ___ palić. ___ dotykać obrazów, dziękuję. Na drzwiach wisi kartka: „___ wstępu”.",
  [["nie wolno"], ["Proszę nie"], ["Zakaz"]],
);
b.order(
  "pl-es-b1-u3b-order-nobody",
  "structure",
  "Ordena: No se lo digas a nadie, por favor.",
  "Doble negación: nie… nikomu.",
  ["Proszę,", "nie", "mów", "tego", "nikomu."],
);
b.mc(
  "pl-es-b1-u3b-dative",
  "structure",
  "«No puedes entrar ahí (te está prohibido).» ¿Qué eliges?",
  "Nie wolno es impersonal; la persona va en dativo.",
  ["Nie wolno ci tam wchodzić.", "Nie wolnosz tam wchodzić.", "Nie wolno cię tam wejdziesz."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u3b-to-wy",
  "transform",
  "Dirige el aviso a varias personas (wy): Nie spóźnij się!",
  "Forma de ty + -cie; się se queda.",
  ["Nie spóźnijcie się!", "Nie spóźnijcie się."],
);
b.ta(
  "pl-es-b1-u3b-to-negative-window",
  "transform",
  "Conviértelo en prohibición: Zamknij okno.",
  "Imperfectivo y genitivo.",
  ["Nie zamykaj okna."],
);
b.ta(
  "pl-es-b1-u3b-to-negative-take",
  "transform",
  "Conviértelo en prohibición: Weź ten parasol.",
  "Weź cambia de raíz; el objeto pasa a genitivo.",
  ["Nie bierz tego parasola."],
);
b.ta(
  "pl-es-b1-u3b-to-affirmative",
  "transform",
  "Conviértelo en petición: Nie kupuj mleka.",
  "Perfectivo y acusativo.",
  ["Kup mleko."],
);
b.ta(
  "pl-es-b1-u3b-translate-lose",
  "transform",
  "Escribe en polaco (a un amigo): ¡No pierdas el billete!",
  "Aviso: zgubić en perfectivo; bilet en genitivo.",
  ["Nie zgub biletu!", "Nie zgub biletu."],
);
b.ta(
  "pl-es-b1-u3b-translate-touch",
  "transform",
  "Escribe en polaco (a varios amigos): ¡No toquéis nada!",
  "Nada es aquí genitivo: niczego.",
  [
    "Nie dotykajcie niczego!",
    "Nie dotykajcie niczego.",
    "Niczego nie dotykajcie!",
    "Niczego nie dotykajcie.",
  ],
);
// SONAR
b.mc(
  "pl-es-b1-u3b-sound-one",
  "sound",
  "¿Dónde cae el acento en nie rób?",
  "El verbo tiene una sola sílaba.",
  ["En nie.", "En rób.", "En ninguna de las dos."],
);
b.mc(
  "pl-es-b1-u3b-sound-longer",
  "sound",
  "¿En cuál de estas formas nie es débil?",
  "Cuenta las sílabas del verbo.",
  ["nie dotykaj", "nie mów", "nie wiem"],
);
b.tf(
  "pl-es-b1-u3b-sound-always",
  "sound",
  "En polaco, nie lleva siempre el acento de la frase.",
  "Solo lo lleva ante verbos de una sílaba.",
  false,
);
// CULTURA
b.match(
  "pl-es-b1-u3b-culture-proverbs",
  "culture",
  "Relaciona el refrán con su idea.",
  "Los dos primeros frenan a los optimistas.",
  [
    ["Nie chwal dnia przed zachodem słońca.", "No cantes victoria antes de que acabe el día."],
    ["Nie mów hop, póki nie przeskoczysz.", "No celebres un salto que no has dado."],
    ["Darowanemu koniowi w zęby się nie zagląda.", "No critiques un regalo."],
  ],
);
b.mc(
  "pl-es-b1-u3b-read-dishes",
  "culture",
  "Texto Dziennik tygodnia z Guciem: ¿qué aprende el loro de Kasia?",
  "„Javier, pozmywaj naczynia!” Mówi to dokładnie moim głosem.",
  [
    "A recordarle a Javier que friegue los platos.",
    "A cantar una canción española.",
    "A preguntar quién llama.",
  ],
);
b.tf(
  "pl-es-b1-u3b-read-knew",
  "culture",
  "Texto Dziennik tygodnia z Guciem: Antoni se entera de lo de la maceta esta misma semana.",
  "Antoni już dawno wszystko wiedział: w zeszłym roku papuga mieszkała tydzień u niego.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u3b-write-rules",
  "express",
  "Dos amigos pasarán una semana en tu piso. Escríbeles una lista de normas (wy).",
  "Comprueba: cinco prohibiciones en imperfectivo con genitivo, dos peticiones en perfectivo, dos avisos en perfectivo y una frase para tranquilizar.",
  "Cześć! Oto zasady domowe. Nie martwcie się, jest ich mało. Nie otwierajcie okna w łazience, bo nie da się go zamknąć. Nie podlewajcie kaktusa. Nie palcie na balkonie. Jeśli zadzwoni sąsiad z trzeciego piętra, nie otwierajcie mu drzwi, bo zawsze chce coś sprzedać. Nie siadajcie na zielonym krześle, jest bardzo stare. Uważajcie na czajnik! Wyrzućcie śmieci w piątek i zostawcie klucze w skrzynce. Nie zgubcie ich i nie zapomnijcie zgasić światła. I zjedzcie wszystko z lodówki! Pozdrawiam, Elena.",
  ["cinco prohibiciones", "dos peticiones", "dos avisos", "frase para tranquilizar"],
  50,
  130,
  10,
);
b.write(
  "pl-es-b1-u3b-write-parrot",
  "express",
  "Un loro pasó una semana con tu familia. Cuenta qué aprendió y qué secreto descubrió.",
  "Comprueba: las palabras del loro entre comillas, el aspecto en el relato (unidad 1) y un final inesperado.",
  "Papuga mojej cioci mieszkała u nas tydzień i bardzo dużo się nauczyła. Już pierwszego dnia mówiła „Nie kładź nóg na stole!” głosem mojej mamy. W środę przy kolacji krzyknęła: „Nie mów mamie!”. Tata zrobił się czerwony. Okazało się, że kupił motor i schował go w garażu wujka. Mama spojrzała na niego i powiedziała: „Nie martw się, wiem od poniedziałku. Papuga mi powiedziała”.",
  ["palabras del loro", "aspecto en el relato", "el secreto", "final"],
  40,
  120,
  10,
);
console.log("B1 3B", b.save(), "unit 3 total", renumber(3, PL));
