// Polish for Spanish speakers — C2 unit 2A (Jeden z lepszych: -awy / przy- / prze-, jak na + accusative, tyle że,
// o tyle…, że, "one of the better") exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-2a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u2-umbrella-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(2, "pl-es-c2-unit-2-review", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u2a-listen-role",
  "perceive",
  "Diálogo: ¿qué papel hace el señor Zbyszek?",
  "Parasol.",
  ["Un transeúnte que cruza la imagen", "El comisario", "El conductor del tranvía"],
);
b.mc(
  "pl-es-c2-u2a-listen-rest",
  "perceive",
  "Diálogo: ¿por qué es cómica la crítica de Tomek al «resto»?",
  "Dwie godziny i dziesięć minut.",
  [
    "Porque el resto es casi toda la película.",
    "Porque no ha visto el final.",
    "Porque habla de otra película.",
  ],
);
b.mc(
  "pl-es-c2-u2a-listen-dialogue",
  "perceive",
  "Diálogo: ¿qué reprocha Lucía a los diálogos?",
  "Myszka.",
  ["Que suenan anticuados", "Que son vulgares", "Que no se oyen"],
);
b.mc(
  "pl-es-c2-u2a-listen-medal",
  "perceive",
  "Diálogo: ¿qué diferencia ve Lucía entre najlepszych y lepszych?",
  "Medal i uścisk dłoni.",
  [
    "El segundo es un elogio más modesto.",
    "El segundo es más entusiasta.",
    "Ninguna, solo cambia el estilo.",
  ],
);
b.mc(
  "pl-es-c2-u2a-listen-kasia",
  "perceive",
  "Diálogo: ¿qué salva Kasia de la película?",
  "Deszcz na torach.",
  ["La fotografía", "La música", "El guion"],
);
b.tf(
  "pl-es-c2-u2a-listen-end",
  "perceive",
  "Diálogo: la última frase de Lucía elogia al vecino y, de paso, critica la película.",
  "Nie mówi ani słowa.",
  true,
);
// CONECTAR
b.match(
  "pl-es-c2-u2a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Oficio de cine.",
  [
    ["statysta", "figurante"],
    ["scenariusz", "guion"],
    ["reżyser", "director de cine"],
    ["scena", "escenario; escena"],
  ],
);
b.mc(
  "pl-es-c2-u2a-photos",
  "connect",
  "Aktor jest teraz na zdjęciach w Gdańsku. ¿Dónde está?",
  "Otro sentido de la palabra.",
  ["En un rodaje", "En un álbum", "En una exposición"],
);
b.mc(
  "pl-es-c2-u2a-mouse",
  "connect",
  "Ten dowcip trochę trąci myszką. ¿Cómo es el chiste?",
  "Olor a tiempo pasado.",
  ["Está pasado de moda.", "Trata de animales.", "Es de mal gusto."],
);
b.mc(
  "pl-es-c2-u2a-few",
  "connect",
  "To przyjaciel, jakich mało. ¿Qué dices de él?",
  "Una rareza buena.",
  ["Que es excepcional", "Que tiene pocos amigos", "Que es bajito"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u2a-standard",
  "structure",
  "«Para su edad, corre muy rápido»: ___ swój wiek biega bardzo szybko.",
  "Fija el listón.",
  ["Jak na", "Dla", "Żeby być"],
);
b.mc(
  "pl-es-c2-u2a-awy",
  "structure",
  "La película aburre un poco: Film jest ___.",
  "Rebaja con un sufijo.",
  ["nudnawy", "przenudny", "nudniejszy"],
);
b.mc(
  "pl-es-c2-u2a-przy",
  "structure",
  "Rękawy są ___: brakuje dwóch centymetrów.",
  "Exceso leve.",
  ["przykrótkie", "przekrótkie", "krótsze"],
);
b.mc(
  "pl-es-c2-u2a-prze",
  "structure",
  "¿Cuál es el grado más alto?",
  "El prefijo que sube al máximo.",
  ["przepiękny", "dość piękny", "ładnawy"],
);
b.mc(
  "pl-es-c2-u2a-oneof",
  "structure",
  "¿Qué frase es la más elogiosa?",
  "Medalla o apretón de manos.",
  [
    "To jeden z najlepszych koncertów roku.",
    "To jeden z lepszych koncertów roku.",
    "To co najwyżej niezły koncert.",
  ],
);
b.mc(
  "pl-es-c2-u2a-otyle",
  "structure",
  "Ta książka jest o tyle ważna, ___ napisał ją świadek.",
  "Da la razón del mérito.",
  ["że", "ile", "jak"],
);
b.mc(
  "pl-es-c2-u2a-tylezhe",
  "structure",
  "Mieszkanie jest idealne, ___ na siódmym piętrze bez windy.",
  "Primero el elogio, después la pega.",
  ["tyle że", "jak na", "o tyle"],
);
b.mc(
  "pl-es-c2-u2a-anyway",
  "structure",
  "Nie krzycz na niego. ___ to twój brat.",
  "Al fin y al cabo.",
  ["Bądź co bądź", "Co najwyżej", "Ledwie"],
);
b.match(
  "pl-es-c2-u2a-match-reading",
  "structure",
  "Une lo que dice el crítico con lo que se entiende.",
  "Leer entre líneas.",
  [
    ["Film, jakich mało.", "Ve a verla hoy."],
    ["Da się obejrzeć.", "Para una noche de sofá."],
    ["Co najwyżej poprawny.", "Ni un paso más allá de lo correcto."],
    ["Przyciężki.", "Un pelín denso."],
  ],
);
b.gap(
  "pl-es-c2-u2a-gap-review",
  "structure",
  "Completa: jak na, tyle że, o tyle.",
  "Listón, pega y mérito delimitado.",
  "___ pierwszą powieść to duży sukces, ___ zakończenie jest słabe. Książka jest ___ cenna, że opisuje zwykłych ludzi.",
  [["Jak na"], ["tyle że"], ["o tyle"]],
);
b.gap(
  "pl-es-c2-u2a-gap-adj",
  "structure",
  "Forma el adjetivo matizado (masculino): długi con przy-, słodki con -awy, śmieszny con prze-.",
  "Prefijo, sufijo, prefijo.",
  "Wykład był ___, deser ___, a kelner ___.",
  [["przydługi"], ["słodkawy"], ["prześmieszny"]],
);
b.tf(
  "pl-es-c2-u2a-dla",
  "structure",
  "Dla debiutu to dobry film es la forma normal de decir «para ser un debut».",
  "Destinatario o listón.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u2a-to-standard",
  "transform",
  "Traduce: Para ser un debut, es una buena película. (usa to)",
  "Sin verbo ser.",
  ["Jak na debiut to dobry film.", "Jak na debiut, to dobry film."],
);
b.ta(
  "pl-es-c2-u2a-to-prefix",
  "transform",
  "Mete el matiz en el adjetivo: Film jest trochę za długi.",
  "Un prefijo basta.",
  ["Film jest przydługi."],
);
b.ta(
  "pl-es-c2-u2a-to-suffix",
  "transform",
  "Mete el matiz en el adjetivo: Rozmowa była trochę nudna.",
  "Un sufijo basta.",
  ["Rozmowa była nudnawa."],
);
b.ta(
  "pl-es-c2-u2a-to-modest",
  "transform",
  "Rebaja el elogio un escalón: To jeden z najlepszych hoteli w mieście.",
  "Del superlativo al comparativo.",
  ["To jeden z lepszych hoteli w mieście."],
);
b.ta(
  "pl-es-c2-u2a-to-butfor",
  "transform",
  "Une con tyle że: Aktor jest zdolny. Mówi za cicho.",
  "Coma delante.",
  ["Aktor jest zdolny, tyle że mówi za cicho."],
);
b.ta(
  "pl-es-c2-u2a-fix-otyle",
  "transform",
  "Corrige: Wystawa jest o tyle ciekawa, ile pokazuje prywatne listy.",
  "Una sola palabra.",
  ["Wystawa jest o tyle ciekawa, że pokazuje prywatne listy."],
);
// SONAR
b.mc(
  "pl-es-c2-u2a-sound-no",
  "sound",
  "Tomek empieza: No… środek jest nudnawy. ¿Qué es ese No?",
  "No es español.",
  ["Un «bueno…» que prepara la crítica", "Una negación", "Una pregunta"],
);
b.mc("pl-es-c2-u2a-sound-prz", "sound", "¿Cómo suena prz en przydługi?", "P sorda contagia a rz.", [
  "Como psh",
  "Como pr",
  "Como bzh",
]);
b.tf(
  "pl-es-c2-u2a-sound-scena",
  "sound",
  "En scena, sc se lee como s seguida de ts.",
  "No como en «escena».",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u2a-culture-window",
  "culture",
  "Reseña: ¿qué insinúa Lucía con okno partneruje mu bez zarzutu?",
  "Ironía.",
  [
    "Que el actor es tan expresivo como una ventana.",
    "Que el decorado costó mucho.",
    "Que la ventana estaba rota.",
  ],
);
b.mc(
  "pl-es-c2-u2a-culture-lektor",
  "culture",
  "¿Qué hace el lektor en la televisión polaca?",
  "Una sola voz.",
  [
    "Lee la traducción sobre el sonido original.",
    "Presenta las noticias.",
    "Dobla solo a los niños.",
  ],
);
b.tf(
  "pl-es-c2-u2a-culture-ida",
  "culture",
  "«Ida», de Pawlikowski, ganó un Óscar.",
  "En 2015.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u2a-write-review",
  "express",
  "Escribe en polaco una reseña breve de una película que te gustó en parte. Usa jak na, tyle że, un adjetivo en -awy o con przy- y jeden z lepszych (o z najlepszych).",
  "Comprueba: imagen inicial, un acierto concreto, dos pegas suaves, final con detalle.",
  "Kobieta podlewa plastikowe kwiaty i nikt w kinie nie kaszle. Tak zaczyna się „Nocna zmiana”, historia strażniczki muzeum, która wymyśla sobie gości. Jak na film prawie bez dialogów mija zaskakująco szybko. Główna aktorka jedną brwią mówi więcej niż inni całym monologiem. Owszem, symbolika bywa przyciężka, zwłaszcza ptaki, a zakończenie jest niezłe, tyle że widać je z daleka. Mimo to dla mnie to jeden z lepszych debiutów ostatnich lat. Po seansie ludzie w szatni mówili szeptem.",
  ["matices", "estructura", "corrección"],
  50,
  150,
  10,
);
b.write(
  "pl-es-c2-u2a-write-friend",
  "express",
  "Un amigo polaco te ha mandado su primer cortometraje y te pide tu opinión. No te ha convencido. Contéstale en polaco con sinceridad y cariño.",
  "Comprueba: la verdad está dicha, hay un acierto concreto, la crítica propone una solución, tono de amigo.",
  "Cześć, Olek! Obejrzałam twój film dwa razy, bo za pierwszym byłam głodna. Prosiłeś o szczerość, więc proszę: nie do końca mnie wciągnął. Dom jest przepiękny, a twoja babcia gra tak naturalnie, że powinna mieć agenta. Tyle że głos zza kadru jest trochę przegadany: opowiada mi to, co właśnie widzę. Spróbuj go wyciąć, choćby na jeden wieczór, i zobacz, co zostanie. Jak na pierwszy raz masz świetne oko. Pogadamy przy kawie?",
  ["sinceridad", "tacto", "registro"],
  50,
  140,
  10,
);
planImages([
  {
    asset: "c2-u2-umbrella-pl.webp",
    prompt:
      "Foyer of a small old cinema in Poland after a screening on a rainy evening: an elderly dignified man in a coat proudly holds up his own long black umbrella like a trophy, around him a young dark-haired Spanish woman with a notebook, a young woman trying not to laugh and a young man scratching his head politely, wet coats, warm light, popcorn stand blurred behind, comic warm mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 2A", b.save(), "unit 2 total", renumber(2, PL));
