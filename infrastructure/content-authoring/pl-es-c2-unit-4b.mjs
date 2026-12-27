// Polish for Spanish speakers — C2 unit 4B (Sforwarduj mi to na wczoraj: two norms, common errors, loanword declension
// and apostrophe, feminine job titles) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-4b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u4-office-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(4, "pl-es-c2-unit-4-norm", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u4b-listen-boss",
  "perceive",
  "Diálogo: ¿qué pide el jefe en su correo?",
  "Uwagi klienta.",
  [
    "Que le reenvíe los comentarios del cliente",
    "Que llame ayer al cliente",
    "Que despida al cliente",
  ],
);
b.mc(
  "pl-es-c2-u4b-listen-flight",
  "perceive",
  "Diálogo: ¿qué insinúa la profesora con los vuelos baratos?",
  "Reszta przyleciała.",
  [
    "Que casi todas las palabras son importadas",
    "Que el jefe viaja demasiado",
    "Que Lucía debería irse de vacaciones",
  ],
);
b.mc(
  "pl-es-c2-u4b-listen-near",
  "perceive",
  "Diálogo: ¿cuándo se dice poszłem, según el chiste de la abuela?",
  "Forma más corta.",
  ["Cuando el sitio estaba cerca", "Cuando ibas en tranvía", "Cuando no llegaste"],
);
b.mc(
  "pl-es-c2-u4b-listen-book",
  "perceive",
  "Diálogo: ¿dónde admite la profesora tą książkę?",
  "Dwie normy.",
  ["Tomando un café", "En una tesina", "En ningún sitio"],
);
b.mc(
  "pl-es-c2-u4b-listen-reply",
  "perceive",
  "Diálogo: ¿qué respuesta recomienda enviar?",
  "Wszyscy odetchną.",
  ["Una breve y en polaco claro", "Una en inglés", "Una larga y con disculpas"],
);
b.tf(
  "pl-es-c2-u4b-listen-title",
  "perceive",
  "Diálogo: la profesora se ofende porque Tomek la llama dyrektorką.",
  "Byle z podwyżką.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u4b-match-office",
  "connect",
  "Une la jerga con el polaco cuidado.",
  "De la oficina a la calle.",
  [
    ["zapdejtować", "zaktualizować"],
    ["deadline", "ostateczny termin"],
    ["feedback", "uwagi"],
    ["ASAP", "jak najszybciej"],
  ],
);
b.mc(
  "pl-es-c2-u4b-yesterday",
  "connect",
  "To jest na wczoraj! ¿Qué te dicen?",
  "Un plazo imposible.",
  ["Que es urgentísimo", "Que ya está hecho", "Que es de ayer"],
);
b.mc(
  "pl-es-c2-u4b-dedicated",
  "connect",
  "¿Qué uso de dedykować es el tradicional en polaco?",
  "Con cariño, el autor.",
  [
    "Autor dedykuje książkę żonie.",
    "Serwer jest dedykowany firmom.",
    "Oferta dedykowana klientom.",
  ],
);
b.mc(
  "pl-es-c2-u4b-anyway",
  "connect",
  "Bądź co bądź to mój brat. ¿Qué significa Bądź co bądź?",
  "Fórmula fija.",
  ["Al fin y al cabo", "Pase lo que pase con él", "Sea quien sea"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u4b-went", "structure", "Marek: Wczoraj ___ na koncert.", "Masculino singular.", [
  "poszedłem",
  "poszłem",
  "poszłam",
]);
b.mc("pl-es-c2-u4b-take", "structure", "Zapomniałem ___ parasol.", "Infinitivo.", [
  "wziąć",
  "wziąść",
  "wzionć",
]);
b.mc(
  "pl-es-c2-u4b-this",
  "structure",
  "En una carta formal: Proszę odesłać ___ umowę.",
  "Acusativo, norma cuidada.",
  ["tę", "tą", "ta"],
);
b.mc("pl-es-c2-u4b-this-instr", "structure", "Co zrobić z ___ umową?", "Instrumental.", [
  "tą",
  "tę",
  "tej",
]);
b.mc("pl-es-c2-u4b-apostrophe-1", "structure", "Zostały dwa dni do ___.", "La e final es muda.", [
  "deadline'u",
  "deadlinu",
  "deadlineu",
]);
b.mc("pl-es-c2-u4b-apostrophe-2", "structure", "Znalazłam to na ___.", "La k se pronuncia.", [
  "Facebooku",
  "Facebook'u",
  "Facebook-u",
]);
b.mc(
  "pl-es-c2-u4b-shoes",
  "structure",
  "Polaco general cuidado: Zimno, ___ kurtkę.",
  "Prenda sola.",
  ["włóż", "ubierz", "przebierz"],
);
b.mc(
  "pl-es-c2-u4b-aspect",
  "structure",
  "Jutro ___ ci ten plik. (una vez, resultado; jerga)",
  "Prefijo perfectivo.",
  ["sforwarduję", "forwarduję", "będę sforwardować"],
);
b.match(
  "pl-es-c2-u4b-match-drawers",
  "structure",
  "Une la forma con su cajón.",
  "Tres etiquetas.",
  [
    ["Włancz radio.", "error"],
    ["Widzisz tą górę?", "norma de diario"],
    ["Proszę o tę teczkę.", "norma cuidada"],
  ],
);
b.gap(
  "pl-es-c2-u4b-gap-decline",
  "structure",
  "Declina: weekend (genitivo), mejl (acusativo, forma coloquial), Joyce (genitivo).",
  "¿Se pronuncia la última letra?",
  "Po powrocie z ___ napisałam ___ do znawcy ___.",
  [["weekendu"], ["mejla"], ["Joyce'a", "Joyce’a"]],
);
b.gap(
  "pl-es-c2-u4b-gap-fix",
  "structure",
  "Completa con la forma correcta: iść (yo, hombre, pasado perfectivo), włączać (él, presente).",
  "Dos clásicos.",
  "Kiedy ___ do kuchni, brat jak zwykle ___ telewizor.",
  [["poszedłem"], ["włączał", "włącza"]],
);
b.tf(
  "pl-es-c2-u4b-rjp",
  "structure",
  "En 2019, la RJP prohibió formas como socjolożka.",
  "Elegir corresponde a quien habla.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u4b-fix-1",
  "transform",
  "Corrige: W każdym bądź razie dziękuję.",
  "Sobra una palabra.",
  ["W każdym razie dziękuję."],
);
b.ta("pl-es-c2-u4b-fix-2", "transform", "Corrige: Poszłem wziąść dokumenty.", "Dos errores.", [
  "Poszedłem wziąć dokumenty.",
]);
b.ta(
  "pl-es-c2-u4b-to-formal",
  "transform",
  "Pásalo a la norma cuidada: Przeczytałem tą książkę.",
  "Una vocal.",
  ["Przeczytałem tę książkę."],
);
b.ta(
  "pl-es-c2-u4b-to-clear-1",
  "transform",
  "Pásalo a polaco claro con przesłać: Sforwarduj mi ten mejl.",
  "Mismo caso, otro verbo.",
  ["Prześlij mi ten mejl.", "Prześlij mi ten mejl dalej.", "Prześlij mi tego mejla."],
);
b.ta(
  "pl-es-c2-u4b-to-clear-2",
  "transform",
  "Pásalo a polaco claro con termin: Deadline mamy w piątek.",
  "Cambia solo el sustantivo.",
  ["Termin mamy w piątek."],
);
b.ta(
  "pl-es-c2-u4b-to-short",
  "transform",
  "Quita la redundancia y conserva tylko: Mówię tylko i wyłącznie prawdę.",
  "Basta una.",
  ["Mówię tylko prawdę."],
);
// SONAR
b.mc("pl-es-c2-u4b-sound-on", "sound", "¿Qué vocal se oye en włączać?", "La del error es otra.", [
  "o",
  "a",
  "e",
]);
b.mc(
  "pl-es-c2-u4b-sound-deadline",
  "sound",
  "¿Cómo se pronuncia deadline en polaco?",
  "Diccionario: dedlajn.",
  ["[DED-lajn]", "[de-ad-LI-ne]", "[did-LIN]"],
);
b.tf(
  "pl-es-c2-u4b-sound-weekend",
  "sound",
  "Al pasar de weekend a weekendu, el acento avanza una sílaba.",
  "Penúltima.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u4b-culture-coffee",
  "culture",
  "Regulamin: ¿qué le pasa a quien corrige al jefe ante un cliente?",
  "Punkt trzeci.",
  ["Tiene razón y busca otro trabajo.", "Prepara el café.", "Recibe un aumento."],
);
b.mc(
  "pl-es-c2-u4b-culture-five",
  "culture",
  "Regulamin: ¿por qué dicen «Pracujemy nad nim»?",
  "El punto quinto.",
  [
    "Porque el jefe sigue hablando en jerga",
    "Porque el reglamento no está terminado",
    "Porque el cliente se ha quejado",
  ],
);
b.tf(
  "pl-es-c2-u4b-culture-loans",
  "culture",
  "Los préstamos son un fenómeno nuevo en polaco: antes de internet no los había.",
  "Latín, alemán, francés…",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u4b-write-email",
  "express",
  "Reescribe en polaco claro y cortés este correo: «Hej, zrobiłeś research? Potrzebuję feedbacku ASAP, bo o 15 mam calla z klientem i deadline jest na wczoraj». Añade un motivo y un agradecimiento.",
  "Comprueba: ningún anglicismo evitable, toda la información, tono amable.",
  "Cześć, Michale! Czy udało Ci się już zebrać informacje o konkurencji? Bardzo potrzebuję Twoich uwag, najlepiej do godziny czternastej, bo o piętnastej rozmawiam z klientem i chciałabym mu przedstawić konkrety. Wiem, że termin był bardzo krótki, a właściwie minął wczoraj, dlatego tym bardziej dziękuję za pomoc. Jeśli nie zdążysz ze wszystkim, przyślij proszę choć trzy najważniejsze punkty. Resztę uzupełnimy jutro przy kawie, którą stawiam ja. Pozdrawiam, Lucía",
  ["claridad", "información completa", "cortesía"],
  50,
  150,
  10,
);
b.write(
  "pl-es-c2-u4b-write-opinion",
  "express",
  "¿Hay que defender el polaco de las palabras inglesas? Da tu opinión en polaco con dos ejemplos: un préstamo útil y uno superfluo. Declina al menos dos préstamos.",
  "Comprueba: tesis clara, dos ejemplos, declinación y apóstrofo correctos.",
  "Nie boję się obcych słów, boję się lenistwa. Weekendu nikt już nie zamieni na „koniec tygodnia” i bardzo dobrze: słowo jest krótkie, odmienia się i wszyscy je lubią. Ale kiedy słyszę, że ktoś „nie dostał feedbacku przed deadline'em”, mam wrażenie, że sam nie wie, o co prosi. O uwagi? O zgodę? O pochwałę? Język nie jest twierdzą, której trzeba bronić, tylko kuchnią. Można dodać przyprawę z daleka, pod warunkiem że potrafi się ugotować zupę bez niej.",
  ["tesis", "ejemplos", "corrección"],
  50,
  150,
  10,
);
planImages([
  {
    asset: "c2-u4-office-pl.webp",
    prompt:
      "Cosy university cafe in Warsaw on a grey day: an elegant Polish professor in her sixties with short silver hair and a silk scarf holds a phone at arm's length and reads an e-mail with raised eyebrows, a young dark-haired Spanish woman in office clothes waits for the verdict with her chin on her hands, a young man in his late twenties covers his mouth as if he has just said something wrong, coffee cups and cake on the table, comic warm mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 4B", b.save(), "unit 4 total", renumber(4, PL));
