// Polish for Spanish speakers — C2 unit 6B (Pani Zofio, może byśmy…: the ladder of address forms, third-person
// address, proszę pani / panią, przejście na ty, condolences) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-6b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u6-flowers-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(6, "pl-es-c2-unit-6-courtesy", 400, PL);
// PERCIBIR
b.mc("pl-es-c2-u6b-listen-propose", "perceive", "Diálogo: ¿qué propone Zbyszek?", "Nie rura.", [
  "Que se tuteen",
  "Que se casen",
  "Que arreglen el grifo",
]);
b.mc(
  "pl-es-c2-u6b-listen-who",
  "perceive",
  "Diálogo: ¿por qué debería proponerlo Zofia?",
  "Kasia lo explica.",
  ["Porque es mujer y mayor que él", "Porque es la dueña del piso", "Porque es viuda"],
);
b.mc(
  "pl-es-c2-u6b-listen-warm",
  "perceive",
  "Diálogo: ¿qué expresa Pani Zofio, según Kasia?",
  "Nie dystans.",
  ["Elegancia y cariño", "Frialdad", "Miedo"],
);
b.mc(
  "pl-es-c2-u6b-listen-misunderstanding",
  "perceive",
  "Diálogo: ¿qué malentendido duró décadas?",
  "Człowiek z zasadami.",
  [
    "Cada uno creía que el otro no quería tutearse.",
    "Zofia creía que Zbyszek era fontanero.",
    "Zbyszek creía que Zofia estaba enfadada.",
  ],
);
b.mc(
  "pl-es-c2-u6b-listen-slip",
  "perceive",
  "Diálogo: ¿en qué tropieza Zbyszek al ofrecer té?",
  "Napije się pani…",
  ["Vuelve al usted por costumbre", "Olvida el nombre de Zofia", "Confunde té con café"],
);
b.tf(
  "pl-es-c2-u6b-listen-staszek",
  "perceive",
  "Diálogo: el difunto Staszek era muy estricto con el tratamiento.",
  "Nawet do biskupa.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u6b-match-words",
  "connect",
  "Une la expresión con la situación.",
  "Con reverencia o sin ella.",
  [
    ["przejść na ty", "acordar el tuteo"],
    ["spoufalać się", "tomarse confianzas"],
    ["złożyć kondolencje", "dar el pésame"],
    ["popełnić nietakt", "decir algo inoportuno"],
  ],
);
b.mc("pl-es-c2-u6b-sp", "connect", "Śp. Stanisław Lis. ¿Qué indica śp.?", "Świętej pamięci.", [
  "Que ha fallecido",
  "Que es sacerdote",
  "Que está ausente",
]);
b.mc("pl-es-c2-u6b-byc-na-pan", "connect", "Jesteśmy na pan. ¿Cómo se tratan?", "Preposición na.", [
  "De usted",
  "De tú",
  "No se hablan",
]);
b.mc(
  "pl-es-c2-u6b-back",
  "connect",
  "Tras una pelea, tu amigo te dice „Dziękuję panu”. ¿Qué ha hecho?",
  "No hay vuelta atrás.",
  ["Romper la confianza a propósito", "Mostrarte más cariño", "Equivocarse de persona"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u6b-prosze-1",
  "structure",
  "Llamas a una desconocida que ha perdido un guante: ___, rękawiczka!",
  "Llamada, no ruego.",
  ["Proszę pani", "Proszę panią", "Proszę paniom"],
);
b.mc(
  "pl-es-c2-u6b-prosze-2",
  "structure",
  "Chciałem prosić ___ o radę. (a una mujer)",
  "Pedir a alguien algo.",
  ["panią", "pani", "paniami"],
);
b.mc(
  "pl-es-c2-u6b-panstwo",
  "structure",
  "Opción cuidada: Czy państwo ___ zamówić?",
  "Tercera persona.",
  ["chcą", "chcecie", "chcemy"],
);
b.mc(
  "pl-es-c2-u6b-niech",
  "structure",
  "Invitas a pasar a un señor mayor: ___",
  "Pan no admite el imperativo de ty.",
  ["Niech pan wejdzie.", "Pan, wejdź.", "Wejdźcie, pan."],
);
b.mc(
  "pl-es-c2-u6b-title",
  "structure",
  "¿Cómo te diriges a un subdirector?",
  "El título sube un grado.",
  ["Panie dyrektorze", "Panie wicedyrektorze Nowak", "Dyrektorze"],
);
b.mc(
  "pl-es-c2-u6b-ladder",
  "structure",
  "¿Qué forma es más ceremoniosa hablando?",
  "Diminutivo o nombre completo.",
  ["pani Katarzyno", "pani Kasiu", "Kasiu"],
);
b.mc(
  "pl-es-c2-u6b-dodge",
  "structure",
  "No sabes si tutear. ¿Qué frase esquiva la elección?",
  "Sin sujeto.",
  ["Czy to miejsce jest wolne?", "Siedzisz tu?", "Czy pan tu siedzi?"],
);
b.mc(
  "pl-es-c2-u6b-possessive",
  "structure",
  "Encuentras unas llaves tras irse una pareja: Czy to ___ klucze?",
  "Posesivo cortés.",
  ["państwa", "państwo", "wasze pana"],
);
b.match(
  "pl-es-c2-u6b-match-ladder",
  "structure",
  "Une la persona con el tratamiento oral.",
  "Cada uno en su peldaño.",
  [
    ["un médico", "panie doktorze"],
    ["una profesora de instituto", "pani profesor"],
    ["una compañera de años, de usted", "pani Aniu"],
    ["una amiga", "Aniu"],
  ],
);
b.gap(
  "pl-es-c2-u6b-gap-zechciec",
  "structure",
  "Completa con zechcieć en futuro: a una mujer, a un grupo.",
  "Tercera persona.",
  "___ pani podpisać tutaj? A ___ państwo chwilę zaczekać?",
  [["Zechce"], ["zechcą"]],
);
b.gap(
  "pl-es-c2-u6b-gap-vocative",
  "structure",
  "Completa con el vocativo: Zofia, Zbyszek, doktor.",
  "Tras pani y panie.",
  "Pani ___, dzwonił lekarz. Panie ___, proszę odebrać. Halo, panie ___?",
  [["Zofio"], ["Zbyszku"], ["doktorze"]],
);
b.tf(
  "pl-es-c2-u6b-surname",
  "structure",
  "Llamar a una compañera Pani Nowak! en voz alta es la forma más amable.",
  "Sala de espera.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u6b-to-pan",
  "transform",
  "Pasa a pan, con niech: Usiądź, Marku. (panie Marku)",
  "Tercera persona.",
  ["Niech pan usiądzie, panie Marku."],
);
b.ta("pl-es-c2-u6b-to-ty", "transform", "Pasa a ty: Napije się pani herbaty?", "Segunda persona.", [
  "Napijesz się herbaty?",
]);
b.ta(
  "pl-es-c2-u6b-to-panstwo",
  "transform",
  "Hazlo cuidado, con państwo: Czy wiecie, gdzie jest wyjście?",
  "Tercera del plural.",
  ["Czy państwo wiedzą, gdzie jest wyjście?"],
);
b.ta(
  "pl-es-c2-u6b-to-dodge",
  "transform",
  "Esquiva el tratamiento, con Można prosić o…?: Podasz mi sól?",
  "Acusativo.",
  ["Można prosić o sól?"],
);
b.ta(
  "pl-es-c2-u6b-to-high",
  "transform",
  "Eleva con zechcieć (a un hombre, futuro): Proszę wejść.",
  "Pregunta con infinitivo.",
  ["Zechce pan wejść?"],
);
b.ta(
  "pl-es-c2-u6b-to-condolence",
  "transform",
  "Dilo a una vecina, de usted, con współczuć: Bardzo ci współczuję.",
  "Dativo.",
  ["Bardzo pani współczuję."],
);
// SONAR
b.mc(
  "pl-es-c2-u6b-sound-stress",
  "sound",
  "En pani Zofio, ¿dónde va el golpe principal?",
  "El tratamiento es débil.",
  ["En ZO", "En PA", "En fio"],
);
b.mc("pl-es-c2-u6b-sound-cold", "sound", "¿Cómo suena un pani helado?", "Un muro.", [
  "Marcando cada sílaba",
  "Alargado y descendente",
  "Entre risas",
]);
b.tf(
  "pl-es-c2-u6b-sound-reduced",
  "sound",
  "Que proszę pani suene casi [pshpañi] en el habla rápida es normal.",
  "Economía.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u6b-culture-hinge",
  "culture",
  "Nota: ¿con qué compara Zbyszek el usted?",
  "Trzymało drzwi.",
  ["Con una bisagra", "Con una tubería", "Con un espejo"],
);
b.mc(
  "pl-es-c2-u6b-culture-soup",
  "culture",
  "Nota: ¿qué ocurrió con sus condolencias?",
  "Dwa talerze zupy.",
  ["Las guardó en el bolsillo y nunca las leyó", "Las leyó en el funeral", "Las envió por correo"],
);
b.tf(
  "pl-es-c2-u6b-culture-capital",
  "culture",
  "En una carta, Ty y Twój dirigidos al destinatario se escriben con mayúscula.",
  "Cortesía gráfica.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u6b-write-condolence",
  "express",
  "Escribe en polaco una carta de pésame a una vecina mayor que ha perdido a su hermana. Un recuerdo concreto, una oferta discreta y ningún consejo.",
  "Comprueba: Pani y sus formas con mayúscula, recuerdo, tono sobrio, despedida adecuada.",
  "Szanowna Pani Heleno, z wielkim smutkiem przyjęłam wiadomość o śmierci Pani Siostry. Proszę przyjąć wyrazy głębokiego współczucia. Poznałam Panią Irenę tylko raz, na schodach, kiedy niosła ciasto i nie mogła otworzyć drzwi. Zamiast podziękować, ukroiła mi kawałek, taki na dwie osoby. Zapamiętałam jej śmiech. Nie chciałabym przeszkadzać, ale jeśli będzie Pani potrzebowała zakupów albo po prostu towarzystwa, mieszkam piętro niżej. Nie trzeba dzwonić, wystarczy zapukać. Z wyrazami szacunku, Lucía",
  ["registro", "concreción", "tacto"],
  45,
  140,
  9,
);
b.write(
  "pl-es-c2-u6b-write-ladder",
  "express",
  "Escribe en polaco la misma petición, que bajen la música, en cuatro versiones: a tu hermano, a una vecina de confianza, a un director de hotel y en un aviso para todo el edificio.",
  "Comprueba: cuatro peldaños claros, persona verbal correcta, vocativos.",
  "Paweł, ścisz to, bo zwariuję! // Pani Aniu, przepraszam, że przeszkadzam. Czy mogłaby pani troszkę ściszyć muzykę? Mała właśnie zasnęła. // Panie dyrektorze, będę zobowiązana, jeśli zechce pan poprosić gości z sali balowej o ściszenie muzyki. Jest druga w nocy, a ja o szóstej mam samolot. // Szanowni Państwo! Uprzejmie prosimy o niesłuchanie głośnej muzyki po godzinie dwudziestej drugiej. Dziękujemy za wyrozumiałość. Zarząd",
  ["escala de cortesía", "gramática", "naturalidad"],
  40,
  130,
  10,
);
planImages([
  {
    asset: "c2-u6-flowers-pl.webp",
    prompt:
      "Old Warsaw flat, afternoon light: a nervous elderly gentleman of about 78 in a slightly old-fashioned suit and tie holds a small bunch of flowers in front of an elegant grandmother of about 80 who raises an amused eyebrow, a table with a tea set between them, a dark-haired young woman peeks from the kitchen door with a half-peeled potato, tender comic mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 6B", b.save(), "unit 6 total", renumber(6, PL));
