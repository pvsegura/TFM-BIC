// Spanish for Polish speakers — A2 unit 5B (¿Y qué pasó?) exercises.
//   node infrastructure/content-authoring/a2-unit-5b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u5-lost-wallet.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(5, "es-a2-unit-5-what-happened", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u5b-listen-weather",
  "perceive",
  "Dialog: jaka była pogoda w Alhambrze?",
  "Hacía muchísimo frío, pero el cielo estaba azul y había nieve en Sierra Nevada.",
  ["Bardzo zimno, ale słonecznie.", "Padał deszcz.", "Było gorąco."],
);
b.mc(
  "es-a2-u5b-listen-mother",
  "perceive",
  "Dialog: co robiła mama, kiedy tata odpoczywał?",
  "Mientras mi madre hacía fotos en los jardines…",
  ["Robiła zdjęcia w ogrodach.", "Kupowała bilety.", "Piła kawę."],
);
b.mc(
  "es-a2-u5b-listen-where",
  "perceive",
  "Dialog: gdzie byli, kiedy tata zauważył, że nie ma portfela?",
  "Estábamos en el palacio cuando mi padre buscó la cartera.",
  ["W pałacu.", "W ogrodzie.", "W kawiarni."],
);
b.mc(
  "es-a2-u5b-listen-inside",
  "perceive",
  "Dialog: co było w portfelu?",
  "Tenía dentro el dinero, las tarjetas y el pasaporte.",
  ["Pieniądze, karty i paszport.", "Bilety i zdjęcia.", "Tylko pieniądze."],
);
b.tf(
  "es-a2-u5b-listen-bench",
  "perceive",
  "Dialog: kiedy wrócili do ogrodu, portfel leżał na ławce.",
  "Volvimos corriendo al jardín, pero el banco estaba vacío.",
  false,
);
b.mc(
  "es-a2-u5b-listen-who",
  "perceive",
  "Dialog: kto znalazł portfel?",
  "Una turista japonesa la encontró y la llevó a la entrada.",
  ["Turystka z Japonii.", "Strażnik.", "Mama Oli."],
);
b.mc(
  "es-a2-u5b-listen-celebrate",
  "perceive",
  "Dialog: jak tata uczcił odzyskanie portfela?",
  "Nos invitó a todos a churros con chocolate para celebrarlo.",
  ["Zaprosił wszystkich na churros z czekoladą.", "Kupił strażnikowi kwiaty.", "Zjadł paellę."],
);
// CONECTAR
b.match(
  "es-a2-u5b-match-adventure",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Darse cuenta = zorientować się; acercarse = podejść.",
  [
    ["darse cuenta", "zorientować się"],
    ["acercarse", "podejść"],
    ["asustarse", "przestraszyć się"],
    ["ponerse blanco", "zblednąć"],
    ["dar las gracias", "podziękować"],
  ],
);
b.match(
  "es-a2-u5b-match-reactions",
  "connect",
  "Połącz reakcje z tłumaczeniem.",
  "Reakcje słuchacza na opowieść.",
  [
    ["¡Qué susto!", "Ale strach!"],
    ["¡Qué suerte!", "Ale szczęście!"],
    ["¿Y entonces?", "I co wtedy?"],
    ["¡Qué historia!", "Co za historia!"],
  ],
);
b.mc(
  "es-a2-u5b-mc-objetos",
  "connect",
  "Gdzie w hiszpańskim mieście szukasz zgubionego portfela?",
  "W biurze rzeczy znalezionych: la oficina de objetos perdidos.",
  ["En la oficina de objetos perdidos.", "En la oficina de turismo.", "En correos."],
);
b.mc(
  "es-a2-u5b-mc-vigilante",
  "connect",
  "Z jakim polskim słowem łączy się vigilante?",
  "Z „wigilią”: łacińskie vigilare — czuwać.",
  ["Z wigilią.", "Z wilgocią.", "Z wiolonczelą."],
);
b.ta("es-a2-u5b-ta-word-wallet", "connect", "Napisz po hiszpańsku: portfel.", "La cartera.", [
  "la cartera",
  "cartera",
]);
// ESTRUCTURAR
b.gap(
  "es-a2-u5b-gap-background",
  "structure",
  "Uzupełnij tło w imperfecto.",
  "Pogoda, miejsce, stan → imperfecto.",
  "Aquel día ___ (hacer) mucho frío, el cielo ___ (estar) azul y ___ (haber) nieve en las montañas.",
  [["hacía"], ["estaba"], ["había"]],
);
b.gap(
  "es-a2-u5b-gap-events",
  "structure",
  "Uzupełnij zdarzenia w indefinido.",
  "Zdarzenia, które popychają historię → indefinido.",
  "Mi padre ___ (sentarse) en un banco, ___ (perder) la cartera y un vigilante se la ___ (devolver).",
  [["se sentó"], ["perdió"], ["devolvió"]],
);
b.mc(
  "es-a2-u5b-mc-mientras",
  "structure",
  "Które zdanie jest poprawne?",
  "Po mientras — czynność w toku: imperfecto.",
  [
    "Mientras mi madre hacía fotos, mi padre perdió la cartera.",
    "Mientras mi madre hizo fotos, mi padre perdió la cartera.",
    "Mientras mi madre hacía fotos, mi padre perdía la cartera de repente.",
  ],
);
b.mc(
  "es-a2-u5b-mc-de-repente",
  "structure",
  "Które zdanie jest poprawne?",
  "De repente wprowadza nagłe zdarzenie: indefinido.",
  [
    "De repente sonó el teléfono.",
    "De repente sonaba el teléfono.",
    "De repente ha sonado el teléfono ayer.",
  ],
);
b.gap(
  "es-a2-u5b-gap-interrupted",
  "structure",
  "Uzupełnij: czynność w toku przerwana zdarzeniem.",
  "Imperfecto (tło) + cuando + indefinido (zdarzenie).",
  "___ (nosotros, estar) en el palacio cuando mi padre ___ (buscar) la cartera.",
  [["Estábamos"], ["buscó"]],
);
b.gap(
  "es-a2-u5b-gap-gerund",
  "structure",
  "Uzupełnij estaba + gerundio.",
  "Estaba + gerundio = właśnie coś robiłem, kiedy…",
  "Mi madre ___ ___ (hacer) fotos cuando empezó a nevar.",
  [["estaba"], ["haciendo"]],
);
b.mc(
  "es-a2-u5b-mc-estar",
  "structure",
  "„Ławka była pusta.” Co wybierasz?",
  "Stan → estar: el banco estaba vacío.",
  ["El banco estaba vacío.", "El banco era vacío.", "El banco estuvo vacío siempre."],
);
b.mc(
  "es-a2-u5b-mc-feelings",
  "structure",
  "Nagła zmiana stanu: „Tata zbladł.” Co wybierasz?",
  "Nagła zmiana → indefinido: se puso blanco.",
  [
    "Mi padre se puso blanco.",
    "Mi padre se ponía blanco.",
    "Mi padre estaba poniéndose blanco siempre.",
  ],
);
b.order(
  "es-a2-u5b-order-while",
  "structure",
  "Ułóż: Kiedy rozmawialiśmy, zaczęło padać.",
  "Mientras + imperfecto, potem indefinido.",
  ["Mientras", "hablábamos,", "empezó", "a llover."],
);
b.order(
  "es-a2-u5b-order-suddenly",
  "structure",
  "Ułóż: Nagle podszedł strażnik.",
  "De repente + se acercó + un vigilante.",
  ["De repente", "se acercó", "un vigilante."],
);
// SONAR
b.mc(
  "es-a2-u5b-sound-estas",
  "sound",
  "W Andaluzji słyszysz [kómo ehtá]. Co to znaczy?",
  "To ¿cómo estás? z przydechowym s.",
  ["¿Cómo estás?", "¿Cómo está él?", "¿Cómo te llamas?"],
);
b.tf(
  "es-a2-u5b-sound-seseo",
  "sound",
  "Seseo oznacza wymowę gracias jako [grasias].",
  "Tak: z wymową s zamiast θ.",
  true,
);
b.mc(
  "es-a2-u5b-sound-cansao",
  "sound",
  "Słyszysz [cansao]. Jakie słowo to jest?",
  "Cansado: d między samogłoskami często znika.",
  ["cansado", "casado", "canción"],
);
// CULTURA
b.mc(
  "es-a2-u5b-culture-apagon",
  "culture",
  "Kultura: co wydarzyło się 28 kwietnia 2025 roku?",
  "Niemal cały Półwysep Iberyjski został bez prądu.",
  [
    "Wielka awaria prądu w Hiszpanii i Portugalii.",
    "Trzęsienie ziemi w Granadzie.",
    "Strajk metra w Madrycie.",
  ],
);
b.tf(
  "es-a2-u5b-culture-tapa",
  "culture",
  "Kultura: w Granadzie do napoju w barze tradycyjnie dostaje się darmowe tapa.",
  "Tak, to znana tradycja Granady.",
  true,
);
b.mc(
  "es-a2-u5b-reading-doing",
  "culture",
  "Lectura: co robiła autorka, kiedy zgasło światło?",
  "Yo estaba en la oficina… y escribía un correo importante.",
  ["Pisała ważnego maila w biurze.", "Jechała metrem.", "Jadła obiad w domu."],
);
b.mc(
  "es-a2-u5b-reading-home",
  "culture",
  "Lectura: jak autorka wróciła do domu?",
  "Volví a casa andando, una hora y media.",
  ["Pieszo, półtorej godziny.", "Taksówką.", "Metrem, po godzinie."],
);
b.tf(
  "es-a2-u5b-reading-neighbours",
  "culture",
  "Lectura: wieczorem zjadła kolację przy świecach z sąsiadami.",
  "Por la noche cenamos con velas en el balcón con los vecinos del tercero.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u5b-translate-weather",
  "transform",
  "Napisz po hiszpańsku: Było bardzo zimno i padał śnieg.",
  "Hacía mucho frío y nevaba.",
  ["Hacía mucho frío y nevaba.", "Hacía mucho frío y estaba nevando."],
);
b.ta(
  "es-a2-u5b-translate-while",
  "transform",
  "Napisz po hiszpańsku: Kiedy robiłam zdjęcia, tata zgubił portfel.",
  "Mientras hacía fotos, mi padre perdió la cartera.",
  [
    "Mientras hacía fotos, mi padre perdió la cartera.",
    "Mientras yo hacía fotos, mi padre perdió la cartera.",
    "Mientras estaba haciendo fotos, mi padre perdió la cartera.",
  ],
);
b.ta(
  "es-a2-u5b-translate-suddenly",
  "transform",
  "Napisz po hiszpańsku: Nagle zgasło światło.",
  "De repente se fue la luz.",
  ["De repente se fue la luz.", "De repente la luz se fue."],
);
b.ta(
  "es-a2-u5b-translate-were",
  "transform",
  "Napisz po hiszpańsku: Byliśmy w muzeum, kiedy zadzwonił telefon.",
  "Estábamos en el museo cuando sonó el teléfono.",
  ["Estábamos en el museo cuando sonó el teléfono."],
);
b.ta(
  "es-a2-u5b-translate-scare",
  "transform",
  "Napisz po hiszpańsku: Ale strach! I co się stało?",
  "¡Qué susto! ¿Y qué pasó?",
  ["¡Qué susto! ¿Y qué pasó?"],
);
// EXPRESAR
b.write(
  "es-a2-u5b-write-story",
  "express",
  "Opowiedz przygodę z podróży (prawdziwą albo wymyśloną): najpierw tło, potem zdarzenia po kolei i zakończenie.",
  "Sprawdź: tło w imperfecto (hacía, estábamos, había); zdarzenia w indefinido; mientras…, de repente…, cuando…, al final…",
  "El verano pasado estaba en Roma con mi novio. Hacía mucho calor y había muchísimos turistas. Mientras mirábamos la Fontana di Trevi, un hombre me pidió una foto. De repente me di cuenta de que mi bolso estaba abierto. Busqué el móvil, pero no estaba. Fuimos a la policía y pusimos una denuncia. Al final, el hotel nos ayudó mucho y el viaje fue bonito igualmente.",
  ["tło w imperfecto", "zdarzenia w indefinido", "mientras / de repente", "zakończenie"],
  50,
  140,
  10,
);
b.write(
  "es-a2-u5b-write-apagon",
  "express",
  "Wyobraź sobie, że nagle zgasło światło w całym mieście. Opisz, gdzie byłeś, co robiłeś i co się potem wydarzyło.",
  "Estaba en… y… (imperfecto); de repente se fue la luz…; entonces…, al final… (indefinido).",
  "Era un martes por la tarde. Estaba en el supermercado y hacía la compra. De repente se fue la luz y todo se quedó oscuro. Los niños empezaron a llorar y la gente salió a la calle. Volví a casa andando. Por la noche cenamos con velas y jugamos a las cartas. La luz volvió a las diez.",
  ["co robiłeś (imperfecto)", "zdarzenia (indefinido)", "de repente"],
  35,
  110,
  8,
);
console.log("5B", b.save(), "unit 5 total", renumber(5, A2));

planImages([
  {
    asset: "a2-u5-lost-wallet.png",
    prompt:
      "In the gardens of a historic palace in winter, a friendly security guard hands a brown wallet back to a relieved, smiling older man; his wife and their adult daughter stand next to him laughing with relief, cypress trees and fountains, clear blue sky, photorealistic colour photograph, natural light, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
