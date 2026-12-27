// Spanish for Polish speakers — B2 unit 4A (Llevo meses buscando: process periphrases; llevar + gerundio, llevar sin +
// infinitivo, llevar + participio, ir / andar / acabar + gerundio) exercises.
//   node infrastructure/content-authoring/b2-unit-4a.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u4-terrace.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(4, "es-b2-unit-4-processes", 0, B2);
// PERCIBIR
b.mc(
  "es-b2-u4a-listen-search",
  "perceive",
  "Dialog: od kiedy Marta szuka pracy?",
  "Llevo cuatro meses…",
  ["Od czterech miesięcy.", "Od dwóch tygodni.", "Od roku."],
);
b.mc("es-b2-u4a-listen-cvs", "perceive", "Dialog: ile CV wysłała Marta?", "Llevo enviados…", [
  "Ponad pięćdziesiąt.",
  "Dwa.",
  "Około dwudziestu.",
]);
b.mc(
  "es-b2-u4a-listen-interview",
  "perceive",
  "Dialog: co się stało na drugiej rozmowie?",
  "Acabamos hablando…",
  [
    "Skończyło się na rozmowie o piłce przez pół godziny.",
    "Zaproponowano jej bezpłatny staż.",
    "Nie przyszedł nikt z firmy.",
  ],
);
b.mc(
  "es-b2-u4a-listen-meanwhile",
  "perceive",
  "Dialog: z czego Marta teraz żyje?",
  "Ando haciendo…",
  ["Robi tu i tam tłumaczenia dla agencji.", "Pracuje jako kelnerka.", "Dostaje zasiłek."],
);
b.tf(
  "es-b2-u4a-listen-ola-madrid",
  "perceive",
  "Dialog: po przyjeździe do Madrytu Ola przez trzy miesiące pracowała jako kelnerka.",
  "Acabé trabajando…",
  true,
);
b.mc(
  "es-b2-u4a-listen-offer",
  "perceive",
  "Dialog: jaką wiadomość ma Ola dla Marty?",
  "Mi empresa lleva semanas…",
  [
    "Jej firma od tygodni szuka tłumaczy.",
    "Jej firma zamyka biuro.",
    "Jej sąsiad wynajmuje mieszkanie.",
  ],
);
// CONECTAR
b.match(
  "es-b2-u4a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["la solicitud", "podanie"],
    ["las prácticas", "staż"],
    ["mientras tanto", "tymczasem"],
    ["estrenar", "użyć po raz pierwszy"],
  ],
);
b.mc(
  "es-b2-u4a-caer-bien",
  "connect",
  "„Spodobałam się szefowi (jako osoba).” Co wybierasz?",
  "Caer bien: jak gustar.",
  ["Le caí bien al jefe.", "El jefe me cayó bien a mí.", "Caí bien el jefe."],
);
b.mc("es-b2-u4a-enchufe", "connect", "Co znaczy Consiguió el puesto por enchufe?", "Gniazdko.", [
  "Dostał posadę po znajomości.",
  "Dostał posadę dzięki dobremu CV.",
  "Dostał posadę elektryka.",
]);
b.tf(
  "es-b2-u4a-paro",
  "connect",
  "Cobrar el paro znaczy pobierać zasiłek dla bezrobotnych.",
  "SEPE.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u4a-llevar-ger",
  "structure",
  "„Od trzech lat uczę się hiszpańskiego.” Co wybierasz?",
  "Llevar + czas + gerundio.",
  [
    "Llevo tres años estudiando español.",
    "Llevo estudiar español tres años.",
    "Estoy estudiando español desde tres años.",
  ],
);
b.mc(
  "es-b2-u4a-llevar-sin",
  "structure",
  "„Od miesiąca nie palę.” Co wybierasz?",
  "Llevar + sin + bezokolicznik.",
  ["Llevo un mes sin fumar.", "No llevo un mes fumando.", "Llevo un mes no fumando."],
);
b.mc(
  "es-b2-u4a-llevar-part",
  "structure",
  "„Zrobiłam już trzy rozmowy kwalifikacyjne.” Co wybierasz?",
  "Llevar + participio z uzgodnieniem.",
  [
    "Llevo hechas tres entrevistas.",
    "Llevo hecho tres entrevistas.",
    "Llevo haciendo tres entrevistas.",
  ],
);
b.gap(
  "es-b2-u4a-gap-llevar",
  "structure",
  "Uzupełnij: vivir (gerundio), sin + ver, leer (participio, libros).",
  "Gerundio, sin + bezokolicznik, participio.",
  "Llevo dos años ___ en Valencia. Llevo un mes sin ___ a mi familia. Este año llevo ___ veinte libros.",
  [["viviendo"], ["ver"], ["leídos"]],
);
b.match(
  "es-b2-u4a-match-meaning",
  "structure",
  "Połącz peryfrazę ze znaczeniem.",
  "Odcienie procesu.",
  [
    ["Voy entendiendo.", "Rozumiem coraz więcej."],
    ["Ando buscando piso.", "Szukam mieszkania tu i tam."],
    ["Acabé aceptando.", "W końcu się zgodziłam."],
    ["Llevo un año aquí.", "Jestem tu od roku."],
  ],
);
b.mc(
  "es-b2-u4a-acabar",
  "structure",
  "„Nie chciałem iść, ale skończyło się na tym, że poszedłem.” Co wybierasz?",
  "Acabar + gerundio.",
  [
    "No quería ir, pero acabé yendo.",
    "No quería ir, pero acabé de ir.",
    "No quería ir, pero acabé ir.",
  ],
);
b.mc(
  "es-b2-u4a-acabar-de",
  "structure",
  "Które zdanie znaczy „Właśnie wróciłem”?",
  "Acabar de + bezokolicznik (B1).",
  ["Acabo de volver.", "Acabo volviendo.", "Llevo volviendo."],
);
b.gap(
  "es-b2-u4a-gap-gerunds",
  "structure",
  "Uzupełnij gerundio: mejorar, decir, ir.",
  "Uwaga na nieregularne gerundio.",
  "Poco a poco voy ___. Mi madre lleva años ___ que me vuelva. Al final acabé ___ a la fiesta.",
  [["mejorando"], ["diciendo"], ["yendo"]],
);
b.tf(
  "es-b2-u4a-no-llevar",
  "structure",
  "Llevo tres días no comiendo carne to naturalne zdanie.",
  "Przeczenie: sin + bezokolicznik.",
  false,
);
b.tf(
  "es-b2-u4a-desde-hace",
  "structure",
  "Estoy aquí desde hace un mes znaczy to samo co Llevo un mes aquí.",
  "Desde hace + okres.",
  true,
);
b.order(
  "es-b2-u4a-order-sin",
  "structure",
  "Ułóż: Od dwóch tygodni nie śpię dobrze.",
  "Llevar + sin…",
  ["Llevo", "dos semanas", "sin dormir", "bien."],
);
b.order(
  "es-b2-u4a-order-part",
  "structure",
  "Ułóż: Wysłałam już ponad pięćdziesiąt CV.",
  "Llevar + participio.",
  ["Llevo enviados", "más de", "cincuenta", "currículos."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u4a-to-llevar",
  "transform",
  "Zamień na llevar + gerundio: Trabajo en esta empresa desde hace seis años.",
  "Llevo…",
  ["Llevo seis años trabajando en esta empresa.", "Llevo seis años trabajando aquí."],
);
b.ta(
  "es-b2-u4a-to-llevar-sin",
  "transform",
  "Zamień na llevar sin: No veo a mis abuelos desde hace tres meses.",
  "Llevo… sin…",
  ["Llevo tres meses sin ver a mis abuelos."],
);
b.ta(
  "es-b2-u4a-to-llevar-part",
  "transform",
  "Zamień na llevar + participio: Ya he escrito cuatro capítulos del libro.",
  "Uzgodnienie: capítulos.",
  ["Llevo escritos cuatro capítulos del libro.", "Llevo cuatro capítulos escritos del libro."],
);
b.ta(
  "es-b2-u4a-translate-ir",
  "transform",
  "Powiedz po hiszpańsku: Krok po kroku przyzwyczajam się do nowego miasta.",
  "Ir + gerundio.",
  [
    "Poco a poco me voy acostumbrando a la nueva ciudad.",
    "Poco a poco voy acostumbrándome a la nueva ciudad.",
    "Poco a poco me voy acostumbrando a la ciudad nueva.",
  ],
);
b.ta(
  "es-b2-u4a-translate-acabar",
  "transform",
  "Powiedz po hiszpańsku: Skończyło się na tym, że studiowałam medycynę.",
  "Acabar + gerundio.",
  ["Acabé estudiando medicina.", "Al final acabé estudiando medicina."],
);
b.ta(
  "es-b2-u4a-fix-error",
  "transform",
  "Popraw błąd: Estoy en Valencia desde un mes.",
  "Desde hace + okres.",
  ["Estoy en Valencia desde hace un mes.", "Llevo un mes en Valencia."],
);
// SONAR
b.mc("es-b2-u4a-sound-gerund", "sound", "Gdzie jest akcent w entendiendo?", "-ien-.", [
  "en-ten-DIEN-do",
  "EN-ten-dien-do",
  "en-ten-dien-DO",
]);
b.mc("es-b2-u4a-sound-ll", "sound", "Jak w większości Hiszpanii brzmi ll w llevo?", "Ll.", [
  "Jak polskie j: [JE-bo].",
  "Jak polskie l: [LE-bo].",
  "Jak polskie ł: [ŁE-bo].",
]);
b.tf(
  "es-b2-u4a-sound-j",
  "sound",
  "W trabajando j brzmi jak polskie ch.",
  "[tra-ba-CHAN-do].",
  true,
);
// CULTURA
b.mc(
  "es-b2-u4a-culture-first",
  "culture",
  "Tekst: jak Marta zdobyła pierwszą rozmowę?",
  "Gracias a…",
  ["Dzięki przyjacielowi kuzyna.", "Przez portal z ofertami.", "Przez urząd pracy."],
);
b.mc(
  "es-b2-u4a-culture-learned",
  "culture",
  "Tekst: czego Marta się nauczyła o CV?",
  "Cada empresa…",
  [
    "Że każda firma chce innego CV.",
    "Że CV nie jest ważne.",
    "Że trzeba wysyłać to samo CV wszędzie.",
  ],
);
b.tf(
  "es-b2-u4a-culture-enchufe",
  "culture",
  "Słowo enchufe ma wydźwięk pozytywny, jak recomendación.",
  "Mieć plecy.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u4a-write-process",
  "express",
  "Opowiedz o procesie, który trwa w twoim życiu (nauka, szukanie pracy, trening, projekt): od kiedy, co już zrobiłeś, co się zmienia i czego od dawna nie robisz.",
  "Sprawdź: llevar + gerundio, llevar sin + bezokolicznik, llevar + participio z uzgodnieniem, ir / andar + gerundio, acabar + gerundio.",
  "Llevo dos años aprendiendo a tocar el piano. Empecé por casualidad: quería regalarle clases a mi hermana y acabé apuntándome yo. Llevo aprendidas unas diez canciones y poco a poco voy leyendo mejor las partituras. Ahora ando buscando un profesor nuevo, porque el mío se ha mudado. Lo peor es que llevo tres semanas sin practicar por el trabajo, pero este fin de semana pienso recuperar el tiempo perdido.",
  [
    "llevar + gerundio",
    "llevar sin + bezokolicznik",
    "llevar + participio",
    "ir / andar / acabar + gerundio",
  ],
  50,
  110,
  9,
);
b.write(
  "es-b2-u4a-write-cover",
  "express",
  "Napisz krótki e-mail z podaniem o pracę: od kiedy pracujesz w branży, co już osiągnąłeś i dlaczego chcesz zmienić pracę.",
  "Sprawdź: llevo… trabajando, llevo + participio (gestionados, hechos), voy + gerundio; ton formalny: Estimados señores, Un saludo cordial.",
  "Estimados señores: Les escribo para solicitar el puesto de traductora que han publicado. Llevo seis años trabajando como traductora de polaco y español y llevo traducidos más de cien documentos legales. En mi trabajo actual voy asumiendo cada vez más responsabilidades, pero busco un proyecto nuevo cerca del mar. Tengo disponibilidad inmediata. Adjunto mi currículo y quedo a la espera de su respuesta. Un saludo cordial, Marta Nowak",
  ["llevo… -ando / -iendo", "llevo + participio", "voy + gerundio", "rejestr formalny"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u4-terrace.webp",
    prompt:
      "Evening on a small rooftop terrace in Valencia, two young women in their late twenties sit on folding chairs with glasses of horchata and a laptop on a little table: a blonde woman points at the screen enthusiastically while a dark-haired Spanish woman in a sweatshirt looks surprised and hopeful, terracotta pots with plants, orange sunset sky over rooftops and a distant glimpse of the sea, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
]);
console.log("B2 4A", b.save(), "unit 4 total", renumber(4, B2));
