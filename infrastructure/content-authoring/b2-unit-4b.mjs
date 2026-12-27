// Spanish for Polish speakers — B2 unit 4B (Me eché a reír: reactions; echarse a, romper a, estar a punto de, darle a
// alguien por, tener + participio, dejar + participio) exercises.
//   node infrastructure/content-authoring/b2-unit-4b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u4-cafe-news.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(4, "es-b2-unit-4-reactions", 400, B2);
// PERCIBIR
b.mc(
  "es-b2-u4b-listen-bus",
  "perceive",
  "Dialog: dlaczego Marta o mało się nie spóźniła?",
  "El autobús…",
  ["Autobus zepsuł się w połowie alei.", "Zaspała.", "Pomyliła adres."],
);
b.mc("es-b2-u4b-listen-ran", "perceive", "Dialog: co zrobiła Marta?", "Me eché a…", [
  "Rzuciła się biegiem i dotarła na czas.",
  "Wzięła taksówkę.",
  "Zadzwoniła, żeby przełożyć rozmowę.",
]);
b.mc(
  "es-b2-u4b-listen-english",
  "perceive",
  "Dialog: co się stało na początku rozmowy?",
  "Me puse a hablar…",
  ["Ze zdenerwowania zaczęła mówić po angielsku.", "Zapomniała CV.", "Pomyliła imię dyrektorki."],
);
b.mc("es-b2-u4b-listen-andres", "perceive", "Dialog: jak zareagował Andrés?", "Se echó a reír…", [
  "Wybuchnął śmiechem i ją uspokoił.",
  "Zdenerwował się.",
  "Zakończył rozmowę.",
]);
b.tf(
  "es-b2-u4b-listen-paella",
  "perceive",
  "Dialog: Marta powiedziała, że przyjeżdża do Walencji dla morza i paelli.",
  "Estuve a punto de decir…",
  false,
);
b.mc(
  "es-b2-u4b-listen-flats",
  "perceive",
  "Dialog: co Marta zaczęła robić po rozmowie?",
  "Me ha dado por…",
  ["Oglądać mieszkania na Ruzafie.", "Uczyć się walenckiego.", "Szukać innej pracy."],
);
// CONECTAR
b.match(
  "es-b2-u4b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["averiarse", "zepsuć się"],
    ["darse cuenta", "zorientować się"],
    ["majo", "miły"],
    ["el montón", "stos"],
  ],
);
b.mc(
  "es-b2-u4b-menos-mal",
  "connect",
  "Zapomniałaś parasola, ale deszcz przestał padać. Co mówisz?",
  "Ulga.",
  ["¡Menos mal!", "¡No me digas!", "¡Qué va!"],
);
b.mc("es-b2-u4b-no-me-digas", "connect", "Co wyraża ¡No me digas!?", "Reakcja.", [
  "Zdziwienie: „Nie mów!”, „Niemożliwe!”.",
  "Prośbę, żeby ktoś milczał.",
  "Złość.",
]);
b.tf(
  "es-b2-u4b-fastidiarla",
  "connect",
  "La he fastidiado znaczy „nawaliłam, zepsułam sprawę”.",
  "Fastidiarla.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u4b-echarse",
  "structure",
  "„Wybuchnęła śmiechem.” Co wybierasz?",
  "Echarse a + bezokolicznik.",
  ["Se echó a reír.", "Se echó de reír.", "Echó a reírse."],
);
b.mc(
  "es-b2-u4b-romper",
  "structure",
  "„Dziecko wybuchnęło płaczem.” Co wybierasz?",
  "Romper a + bezokolicznik.",
  ["El niño rompió a llorar.", "El niño rompió llorando.", "El niño se rompió a llorar."],
);
b.mc(
  "es-b2-u4b-a-punto",
  "structure",
  "„O mało nie zgubiłam paszportu.” Co wybierasz?",
  "Bez przeczenia.",
  [
    "Estuve a punto de perder el pasaporte.",
    "Estuve a punto de no perder el pasaporte.",
    "Estuve a punto perder el pasaporte.",
  ],
);
b.match(
  "es-b2-u4b-match-periphrases",
  "structure",
  "Połącz peryfrazę ze znaczeniem.",
  "Nagły początek, prawie, mania.",
  [
    ["Se puso a trabajar.", "Zabrał się do pracy."],
    ["Se echó a correr.", "Rzucił się biegiem."],
    ["Estuvo a punto de caerse.", "O mało nie upadł."],
    ["Le ha dado por correr.", "Wziął się za bieganie."],
  ],
);
b.mc(
  "es-b2-u4b-ponerse-echarse",
  "structure",
  "„Zabrałam się do nauki.” Co wybierasz?",
  "Zwykła czynność: ponerse a.",
  ["Me puse a estudiar.", "Me eché a estudiar.", "Rompí a estudiar."],
);
b.gap(
  "es-b2-u4b-gap-reactions",
  "structure",
  "Uzupełnij: echarse a (él), romper a (ella), estar a punto de (yo).",
  "Indefinido.",
  "Cuando lo vio, se ___ a reír. Al oír la noticia, ___ a llorar. ___ a punto de irme, pero al final me quedé.",
  [["echó"], ["rompió"], ["Estuve"]],
);
b.mc(
  "es-b2-u4b-tener-part",
  "structure",
  "„Mam napisane wszystkie maile.” Co wybierasz?",
  "Tener + participio z uzgodnieniem.",
  [
    "Tengo escritos todos los correos.",
    "Tengo escrito todos los correos.",
    "Tengo escribiendo todos los correos.",
  ],
);
b.gap(
  "es-b2-u4b-gap-tener",
  "structure",
  "Uzupełnij participio z uzgodnieniem: preparar (las preguntas), hacer (la maleta), pensar (+ bezokolicznik).",
  "Tener + participio.",
  "Tengo ___ las preguntas. Tengo ___ la maleta desde ayer. Tengo ___ ir a Sevilla en mayo.",
  [["preparadas"], ["hecha"], ["pensado"]],
);
b.mc(
  "es-b2-u4b-tengo-entendido",
  "structure",
  "Co znaczy Tengo entendido que la tienda cierra a las ocho?",
  "Tengo entendido.",
  [
    "Z tego, co wiem, sklep zamykają o ósmej.",
    "Rozumiem, że sklep zamykają o ósmej, i się zgadzam.",
    "Muszę zrozumieć, kiedy zamykają sklep.",
  ],
);
b.tf(
  "es-b2-u4b-dejar",
  "structure",
  "Dejé la cena hecha znaczy, że ugotowałam kolację i zostawiłam ją gotową dla innych.",
  "Dejar + participio.",
  true,
);
b.order(
  "es-b2-u4b-order-punto",
  "structure",
  "Ułóż: O mało się nie spóźniłam na rozmowę.",
  "Estar a punto de…",
  ["Estuve", "a punto de", "llegar tarde", "a la entrevista."],
);
b.order(
  "es-b2-u4b-order-tener",
  "structure",
  "Ułóż: Dobrze, że miałam przygotowane odpowiedzi.",
  "Menos mal que + tener + participio.",
  ["Menos mal que", "tenía preparadas", "las respuestas."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u4b-to-echarse",
  "transform",
  "Zamień na echarse a: De repente empezó a llorar.",
  "Se echó a…",
  ["De repente se echó a llorar.", "Se echó a llorar de repente."],
);
b.ta(
  "es-b2-u4b-to-punto",
  "transform",
  "Zamień na estar a punto de: Casi me caigo en la escalera.",
  "Estuve a punto de…",
  ["Estuve a punto de caerme en la escalera.", "Estuve a punto de caer en la escalera."],
);
b.ta(
  "es-b2-u4b-to-tener",
  "transform",
  "Zamień na tener + participio: Ya he reservado las entradas.",
  "Uzgodnienie: las entradas.",
  [
    "Ya tengo reservadas las entradas.",
    "Tengo reservadas las entradas.",
    "Ya tengo las entradas reservadas.",
  ],
);
b.ta(
  "es-b2-u4b-translate-mania",
  "transform",
  "Powiedz po hiszpańsku: Mojego tatę ostatnio naszło na gotowanie.",
  "Darle a alguien por…",
  [
    "A mi padre últimamente le ha dado por cocinar.",
    "Últimamente a mi padre le ha dado por cocinar.",
    "A mi padre le ha dado por cocinar.",
  ],
);
b.ta(
  "es-b2-u4b-translate-left",
  "transform",
  "Powiedz po hiszpańsku: Zostawiłam informację w recepcji.",
  "Dejar + participio.",
  ["Lo dejé dicho en recepción.", "Lo dejé dicho en la recepción.", "Dejé dicho en recepción."],
);
b.ta(
  "es-b2-u4b-fix-error",
  "transform",
  "Popraw błąd: Tengo hecho todas las tareas.",
  "Uzgodnienie.",
  ["Tengo hechas todas las tareas."],
);
// SONAR
b.mc(
  "es-b2-u4b-sound-digas",
  "sound",
  "Gdzie jest akcent w ¡No me digas!?",
  "Jedno mocne miejsce.",
  ["[no-me-DI-gas]", "[NO-me-di-gas]", "[no-ME-di-gas]"],
);
b.mc("es-b2-u4b-sound-reir", "sound", "Ile sylab ma reír?", "Í z akcentem.", [
  "Dwie: [re-IR]",
  "Jedną: [REIR]",
  "Trzy: [re-i-IR]",
]);
b.tf("es-b2-u4b-sound-ch", "sound", "W echarse ch brzmi jak polskie cz.", "[e-CZAR-se].", true);
// CULTURA
b.mc(
  "es-b2-u4b-culture-informal",
  "culture",
  "Tekst: co zaskoczyło Martę w hiszpańskiej rozmowie kwalifikacyjnej?",
  "Más informales…",
  [
    "Że była bardziej nieformalna, z mówieniem na ty od pierwszej minuty.",
    "Że trwała trzy godziny.",
    "Że była tylko po angielsku.",
  ],
);
b.mc(
  "es-b2-u4b-culture-question",
  "culture",
  "Tekst: na jakie pytanie Marta nie miała przygotowanej odpowiedzi?",
  "La pregunta más sencilla.",
  ["Dlaczego tutaj?", "Jaka jest twoja największa wada?", "Ile chcesz zarabiać?"],
);
b.tf(
  "es-b2-u4b-culture-salary",
  "culture",
  "W Hiszpanii pytanie o oczekiwania finansowe na rozmowie jest czymś niezwykłym.",
  "Expectativas salariales.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u4b-write-day",
  "express",
  "Opowiedz o dniu pełnym emocji (egzamin, podróż, rozmowa): co prawie się stało, jak reagowali ludzie i co miałeś przygotowane.",
  "Sprawdź: estar a punto de, echarse a / romper a / ponerse a, tener + participio z uzgodnieniem, dejar + participio, menos mal que.",
  "El día de mi examen de conducir fue un desastre al principio. Estuve a punto de quedarme dormida y salí de casa sin desayunar. Tenía preparados todos los papeles, menos mal, pero en el coche me puse a temblar. El examinador se echó a reír y me dijo que respirara. Al final aprobé y, cuando se lo conté a mi madre, rompió a llorar de alegría. Ahora me ha dado por conducir a todas partes.",
  ["estar a punto de", "echarse a / romper a", "tener + participio", "darle a alguien por"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u4b-write-message",
  "express",
  "Napisz wiadomość do przyjaciela po rozmowie kwalifikacyjnej: opowiedz, jak poszło, co prawie zepsułeś i co zostawiłeś ustalone.",
  "Sprawdź: estuve a punto de…, me puse / se echó a…, tengo entendido que…, lo dejé dicho, ton nieformalny.",
  "¡Hola, Ola! Acabo de salir de la entrevista. Estuve a punto de equivocarme de edificio, pero llegué a tiempo. Al principio me puse muy nerviosa y hablé demasiado rápido, pero Andrés se echó a reír y me relajé. Tengo entendido que hay tres candidatos más, así que no quiero hacerme ilusiones. Les dejé dicho que puedo empezar en dos semanas. ¡Esta noche te invito a una horchata y te lo cuento todo! Marta",
  ["estuve a punto de", "me puse / se echó a", "tengo entendido que", "lo dejé dicho"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u4-cafe-news.webp",
    prompt:
      "A sunny café terrace on a Valencia avenue, two young women at a small round table: a dark-haired Spanish woman in smart interview clothes, slightly flushed, tells a story with expressive hands while a blonde friend laughs with her hand over her mouth; two coffees and a croissant on the table, palm trees and a city bus in the soft-focus background, photorealistic colour photograph, no text, no letters, no readable signs, no logos",
  },
]);
console.log("B2 4B", b.save(), "unit 4 total", renumber(4, B2));
