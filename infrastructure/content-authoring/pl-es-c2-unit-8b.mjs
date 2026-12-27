// Polish for Spanish speakers — C2 unit 8B (Garnki, które leczą: naming fallacies, to że… nie znaczy że…, rzekomo,
// jakoby, wmawiać / wmówić, questions that disarm) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-8b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u8-pots-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(8, "pl-es-c2-unit-8-fallacies", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u8b-listen-who",
  "perceive",
  "Diálogo: ¿qué pide Zofia al oír „naukowcy udowodnili”?",
  "Z nazwiska.",
  ["Que diga quiénes son", "Que enseñe la olla", "Que baje el precio"],
);
b.mc(
  "pl-es-c2-u8b-listen-cane",
  "perceive",
  "Diálogo: ¿qué objeta Lucía al caso de Jadzia?",
  "Po zakupie, nie dzięki.",
  ["Que después no significa a causa de", "Que Jadzia no existe", "Que Radom está lejos"],
);
b.mc(
  "pl-es-c2-u8b-listen-from",
  "perceive",
  "Diálogo: ¿cómo responde el vendedor a Lucía?",
  "A pani skąd jest?",
  ["Atacando su origen", "Mostrando un estudio", "Ofreciéndole un descuento"],
);
b.mc(
  "pl-es-c2-u8b-listen-potato",
  "perceive",
  "Diálogo: ¿qué hace el vendedor con la frase de las patatas?",
  "Tego nie powiedziała.",
  ["La tergiversa", "La apunta", "La acepta"],
);
b.mc(
  "pl-es-c2-u8b-listen-break",
  "perceive",
  "Diálogo: ¿qué provoca la pausa para el café?",
  "Na piśmie…",
  ["Que Zofia pida la promesa por escrito", "Que se acabe la leche", "Que Zbyszek se maree"],
);
b.tf(
  "pl-es-c2-u8b-listen-signed",
  "perceive",
  "Diálogo: Zbyszek se marcha sin haber firmado nada.",
  "Na dwa.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u8b-match-names",
  "connect",
  "Une cada truco con su descripción.",
  "Słownik podejrzliwych.",
  [
    ["chochoł", "rebatir lo que nadie ha dicho"],
    ["fałszywa alternatywa", "fingir que solo hay dos salidas"],
    ["równia pochyła", "un paso y llega la catástrofe"],
    ["atak osobisty", "ir contra quien habla"],
  ],
);
b.mc("pl-es-c2-u8b-kit", "connect", "Nie wciskaj mi kitu! ¿Qué te están pidiendo?", "Masilla.", [
  "Que no cuentes cuentos",
  "Que no empujes",
  "Que no pintes la ventana",
]);
b.mc(
  "pl-es-c2-u8b-dorzeczy",
  "connect",
  "Ona zawsze mówi do rzeczy. ¿Qué se dice de ella?",
  "Es un elogio.",
  ["Que habla con sentido", "Que habla sola", "Que habla de cosas materiales"],
);
b.mc(
  "pl-es-c2-u8b-wmowic",
  "connect",
  "Wmówił jej, że jest chora. ¿Lo consiguió?",
  "Aspecto perfectivo.",
  ["Sí, ella se lo creyó", "No, solo lo intentó", "No se sabe"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-c2-u8b-jakoby",
  "structure",
  "Twierdzi, jakoby ___ o niczym nie wiedział.",
  "Forma en -ł.",
  ["sam", "samemu", "samego"],
);
b.mc(
  "pl-es-c2-u8b-jakoby-verb",
  "structure",
  "Rozpowiada, jakoby sklep ___ zamknięty.",
  "By escondido.",
  ["był", "jest", "być"],
);
b.mc(
  "pl-es-c2-u8b-rzekomo",
  "structure",
  "¿Qué frase muestra más incredulidad?",
  "De la certeza a la sospecha.",
  ["On rzekomo jest lekarzem.", "On podobno jest lekarzem.", "On jest lekarzem."],
);
b.mc(
  "pl-es-c2-u8b-toze",
  "structure",
  "___ milczy, nie znaczy, że się zgadza.",
  "Sujeto en forma de frase.",
  ["To, że", "Od tego", "Jakoby"],
);
b.mc("pl-es-c2-u8b-od", "structure", "Od ___ zdrowia nie przybywa.", "Genitivo.", [
  "narzekania",
  "narzekanie",
  "narzekaniu",
]);
b.mc("pl-es-c2-u8b-loaded", "structure", "¿Qué pregunta lleva trampa?", "Ya da algo por hecho.", [
  "Dlaczego przestał pan mówić prawdę?",
  "Czy mówi pan prawdę?",
  "Komu pan to powiedział?",
]);
b.mc("pl-es-c2-u8b-agent", "structure", "¿Qué frase esconde al responsable?", "Kto?", [
  "Zgubiono dokumenty.",
  "Zgubiłam dokumenty.",
  "Dyrektor zgubił dokumenty.",
]);
b.mc("pl-es-c2-u8b-error", "structure", "Ta reklama ___ błąd logiczny.", "Colocación.", [
  "zawiera",
  "robi się",
  "mówi",
]);
b.match("pl-es-c2-u8b-match-example", "structure", "Une la frase con el truco.", "Detector.", [
  ["Mówi to ktoś, kto nie umie gotować?", "atak osobisty"],
  ["Czyli chcesz, żebyśmy głodowali!", "chochoł"],
  ["Albo dziś, albo nigdy.", "fałszywa alternatywa"],
  ["Kogut zapiał i wzeszło słońce. Dziękujmy kogutowi!", "po tym, więc przez to"],
]);
b.gap(
  "pl-es-c2-u8b-gap-tools",
  "structure",
  "Completa: według, w porównaniu, na piśmie.",
  "Preguntas que desarman.",
  "___ kogo? ___ z czym? Ma pani to ___?",
  [["Według"], ["W porównaniu"], ["na piśmie"]],
);
b.gap(
  "pl-es-c2-u8b-gap-doubt",
  "structure",
  "Completa con dos marcas de duda: rzekomo, jakoby.",
  "Una va ante el adjetivo.",
  "Krem ___ naturalny kosztuje fortunę. Firma twierdzi, ___ działał po jednym dniu.",
  [["rzekomo"], ["jakoby"]],
);
b.tf(
  "pl-es-c2-u8b-conclusion",
  "structure",
  "Un mal argumento demuestra que la conclusión es falsa.",
  "Czy ma pan inny?",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u8b-to-toze",
  "transform",
  "Escríbelo con To, że…, nie znaczy, że…: Film jest nowy, ale nie musi być dobry.",
  "El sujeto es una frase.",
  ["To, że film jest nowy, nie znaczy, że jest dobry."],
);
b.ta(
  "pl-es-c2-u8b-to-jakoby",
  "transform",
  "Toma distancia con jakoby: Twierdzi, że garnek leczy.",
  "Cambia también el verbo.",
  ["Twierdzi, jakoby garnek leczył."],
);
b.ta(
  "pl-es-c2-u8b-to-rzekomo",
  "transform",
  "Añade rzekomo ante el adjetivo: To jest darmowa kawa.",
  "Gratis, dicen.",
  ["To jest rzekomo darmowa kawa."],
);
b.ta(
  "pl-es-c2-u8b-to-agent",
  "transform",
  "Descubre al responsable (firma): Popełniono błąd.",
  "Verbo en pasado femenino.",
  ["Firma popełniła błąd."],
);
b.ta(
  "pl-es-c2-u8b-to-straw",
  "transform",
  "Responde al chochoł: niega haberlo dicho (mujer, empezando por Tego).",
  "Genitivo y pasado.",
  ["Tego nie powiedziałam.", "Tego nie mówiłam."],
);
b.ta(
  "pl-es-c2-u8b-to-withdraw",
  "transform",
  "Comunica por escrito que desistes del contrato (yo, presente).",
  "Verbo con od.",
  ["Odstępuję od umowy.", "Niniejszym odstępuję od umowy."],
);
// SONAR
b.mc(
  "pl-es-c2-u8b-sound-who",
  "sound",
  "¿Cómo se pregunta Którzy naukowcy? para desarmar?",
  "Tono de Zofia.",
  ["Con curiosidad y un silencio después", "Con una carcajada", "Gritando la última sílaba"],
);
b.mc("pl-es-c2-u8b-sound-l", "sound", "¿Cómo suena la ł final de chochoł?", "Funda de paja.", [
  "Como la u de «causa»",
  "Como la l de «sol»",
  "No suena nunca",
]);
b.tf(
  "pl-es-c2-u8b-sound-slow",
  "sound",
  "Decir rzekomo un poco más despacio refuerza la duda.",
  "La lentitud ya es duda.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u8b-culture-hay",
  "culture",
  "Carta: „nie znaczy, że mamy siano w głowie”. ¿Qué quiere decir?",
  "Siwe włosy.",
  ["Que ser mayores no los hace tontos", "Que no viven en el campo", "Que se tiñen el pelo"],
);
b.mc(
  "pl-es-c2-u8b-culture-eyes",
  "culture",
  "Carta: ¿cómo trata Zofia al vendedor al final?",
  "Oczy uczciwe.",
  ["Con humor y cierta ternura", "Con amenazas legales", "Con absoluta indiferencia"],
);
b.tf(
  "pl-es-c2-u8b-culture-reason",
  "culture",
  "Para desistir de una compra hecha en un pokaz hay que justificar el motivo.",
  "Zofia los da porque quiere.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u8b-write-ad",
  "express",
  "Escribe en polaco un anuncio exagerado de un objeto inútil con al menos cinco trucos y, debajo, la letra pequeña (drobny druk) que lo aclara todo.",
  "Comprueba: científicos sin nombre, prisa, falsa alternativa, porcentaje sin referencia, pregunta cargada.",
  "Dlaczego wciąż śpi Pani źle? Naukowcy nie mają wątpliwości: winna jest zwykła poduszka! Poduszka Luna daje o 80% więcej snu. Pan Henryk kupił ją w środę, a w czwartek wygrał w karty. Każdy rozsądny człowiek już ją ma. Albo Luna, albo bezsenność. Tylko dziś, tylko tutaj, ostatnie trzy sztuki! // Drobny druk: to zwykła poduszka w innym kolorze. O 80% więcej snu niż na krześle. Naukowcy nie mają wątpliwości, ponieważ nikt ich nie pytał. Pan Henryk zawsze wygrywa, bo oszukuje. Ostatnie trzy sztuki w tym pudełku. Pudełek mamy dwieście.",
  ["variedad de trucos", "humor", "letra pequeña"],
  50,
  160,
  12,
);
b.write(
  "pl-es-c2-u8b-write-kind",
  "express",
  "Un familiar ha comprado un producto milagroso. Escríbele en polaco: sin etiquetas ni vergüenza, con to, że…, nie znaczy, że…, un rzekomo y una ayuda concreta para devolverlo.",
  "Comprueba: tono cariñoso, una pregunta, plazo y siguiente paso.",
  "Wujku, dzwoniła mama i mówiła o kołdrze. Ładna, naprawdę. Tylko ta rzekomo lecznicza wełna trochę mnie zastanawia. To, że w sobotę lepiej spałeś, nie znaczy, że to przez kołdrę. W sobotę sąsiad wyjechał razem z perkusją. Powiedz mi, czy dali ci coś na piśmie? Jeśli kupiłeś ją na pokazie, prawdopodobnie możesz jeszcze odstąpić od umowy, i to bez podawania przyczyny. Przyjadę jutro po pracy, przywiozę druk i sernik. Mnie kiedyś wmówiono, że potrzebuję elektrycznej szczotki dla kota. Nie mam kota. Ściskam, Asia",
  ["tono", "gramática", "ayuda concreta"],
  45,
  140,
  11,
);
planImages([
  {
    asset: "c2-u8-pots-pl.webp",
    prompt:
      "Sales demonstration in a modest Polish community centre: a young salesman in a shiny suit holds up a gleaming cooking pot like a trophy but is starting to blush and sweat, in the front row an elegant woman of about eighty with a handbag on her knees calmly raises a pen, beside her an elderly man guiltily hides a signed paper and a dark-haired young Spanish woman suppresses a smile, rows of pensioners with coffee cups, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 8B", b.save(), "unit 8 total", renumber(8, PL));
