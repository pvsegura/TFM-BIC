// Polish for Spanish speakers — A2 unit 6B (Kto mówi? phone and email) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-6b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u6-office.webp.
import { kit, renumber } from "./ex-kit.mjs";
const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(6, "pl-es-a2-unit-6-office", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u6b-listen-caller",
  "perceive",
  "Diálogo: ¿quién llama y a quién?",
  "Anna Wójcik z biura podróży… Czy mogę rozmawiać z panem dyrektorem Nowickim?",
  [
    "Una señora de una agencia de viajes, al director.",
    "Bartek, a Lucía.",
    "Un cliente, a la recepción.",
  ],
);
b.mc(
  "pl-es-a2-u6b-listen-why",
  "perceive",
  "Diálogo: ¿por qué no puede hablar el director?",
  "Pan dyrektor jest na spotkaniu.",
  ["Está en una reunión.", "Está de vacaciones.", "Habla por otra línea."],
);
b.mc(
  "pl-es-a2-u6b-listen-message",
  "perceive",
  "Diálogo: ¿cuál es el mensaje?",
  "Jutrzejsza grupa przyjeżdża o dziesiątej, a nie o dwunastej. To dwadzieścia osób.",
  [
    "El grupo de 20 personas llega mañana a las 10 y no a las 12.",
    "El grupo cancela la reserva.",
    "El grupo llega pasado mañana.",
  ],
);
b.tf(
  "pl-es-a2-u6b-listen-call-back",
  "perceive",
  "Diálogo: el director llamará a la señora por la tarde.",
  "Pan dyrektor zadzwoni do pani po południu.",
  true,
);
b.mc(
  "pl-es-a2-u6b-listen-doing",
  "perceive",
  "Diálogo: ¿qué está haciendo Lucía cuando Bartek le pregunta?",
  "Właśnie piszę maila do biura podróży.",
  ["Escribe un correo a la agencia.", "Habla por teléfono.", "Ordena la recepción."],
);
b.tf(
  "pl-es-a2-u6b-listen-note",
  "perceive",
  "Diálogo: Lucía ya ha hablado con el director.",
  "Jeszcze nie. Od rana jest na spotkaniu. Zostawiłam mu kartkę na biurku.",
  false,
);
b.mc(
  "pl-es-a2-u6b-listen-wrong",
  "perceive",
  "Diálogo: ¿qué pasa en la última llamada?",
  "Przykro mi, to pomyłka. Tu hotel.",
  [
    "Alguien se equivoca de número.",
    "Llama Zbyszek, un compañero nuevo.",
    "Un cliente reserva una habitación.",
  ],
);
// CONECTAR
b.match(
  "pl-es-a2-u6b-match-phone",
  "connect",
  "Une cada frase con su traducción.",
  "Frases típicas al teléfono.",
  [
    ["Z kim rozmawiam?", "¿De parte de quién?"],
    ["Proszę chwileczkę poczekać.", "Un momento, por favor."],
    ["Zajęte.", "Comunica."],
    ["To pomyłka.", "Se ha equivocado."],
    ["Zadzwonię później.", "Llamaré más tarde."],
  ],
);
b.match(
  "pl-es-a2-u6b-match-email",
  "connect",
  "Une cada palabra con su traducción.",
  "Palabras del correo electrónico.",
  [
    ["temat", "el asunto"],
    ["załącznik", "el archivo adjunto"],
    ["przesłać dalej", "reenviar"],
    ["małpa", "la arroba"],
  ],
);
b.mc(
  "pl-es-a2-u6b-mc-slucham",
  "connect",
  "¿Cómo contesta un polaco al teléfono con más frecuencia?",
  "Słucham? — «le escucho».",
  ["Słucham?", "Mówię?", "Kto jesteś?"],
);
b.mc(
  "pl-es-a2-u6b-mc-malpa",
  "connect",
  "¿Por qué los polacos llaman małpa a la @?",
  "Porque el signo les recuerda a un mono con la cola enrollada.",
  [
    "Porque parece un mono con la cola enrollada.",
    "Por una medida de peso antigua.",
    "Por el nombre de un inventor.",
  ],
);
b.ta(
  "pl-es-a2-u6b-ta-word-attachment",
  "connect",
  "Escribe en polaco: el archivo adjunto.",
  "Załącznik.",
  ["załącznik"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-a2-u6b-mc-who",
  "structure",
  "Un cliente pide hablar con el director. ¿Cómo preguntas con educación quién llama?",
  "En el trabajo: Z kim rozmawiam?",
  ["Z kim rozmawiam?", "Kim jesteś?", "Czego pan chce?"],
);
b.mc(
  "pl-es-a2-u6b-mc-present",
  "structure",
  "«Estoy escribiendo un correo (ahora mismo).» ¿Qué eliges?",
  "Presente imperfectivo + właśnie.",
  ["Właśnie piszę maila.", "Jestem pisząc maila.", "Właśnie napisałam maila."],
);
b.mc(
  "pl-es-a2-u6b-mc-acabar",
  "structure",
  "«Acaban de cambiar la hora.» ¿Qué eliges?",
  "Właśnie + pasado perfectivo = acabar de.",
  ["Właśnie zmienili godzinę.", "Właśnie zmieniają godzinę.", "Właśnie zmienią godzinę."],
);
b.gap(
  "pl-es-a2-u6b-gap-present",
  "structure",
  "Completa con el presente («estar haciendo»).",
  "El presente imperfectivo ya significa «estoy haciendo».",
  "Lucía ___ (pisać) maila, a dyrektor ___ (rozmawiać) na drugiej linii.",
  [["pisze"], ["rozmawia"]],
);
b.gap(
  "pl-es-a2-u6b-gap-promise",
  "structure",
  "Completa con el perfectivo (futuro): pasaré, llamaré.",
  "Presente perfectivo = futuro: przekażę, zadzwonię.",
  "Dziękuję, ___ (przekazać) wiadomość. Pan dyrektor ___ (zadzwonić) po południu.",
  [["przekażę"], ["zadzwoni"]],
);
b.gap(
  "pl-es-a2-u6b-gap-email",
  "structure",
  "Completa el correo formal.",
  "Szanowna Pani, … piszę w sprawie… W załączniku przesyłam… Z poważaniem.",
  "___ Pani, piszę w ___ rezerwacji. W ___ przesyłam program. Z ___.",
  [["Szanowna"], ["sprawie"], ["załączniku"], ["poważaniem"]],
);
b.mc(
  "pl-es-a2-u6b-mc-salutation",
  "structure",
  "¿Qué saludo y qué inicio son correctos en un correo formal polaco?",
  "Coma tras el saludo y minúscula al empezar.",
  [
    "Szanowna Pani, / piszę w sprawie rezerwacji.",
    "Szanowna Pani: / Piszę w sprawie rezerwacji.",
    "Droga pani: / Piszę w sprawie rezerwacji.",
  ],
);
b.tf(
  "pl-es-a2-u6b-tf-comma",
  "structure",
  "En polaco, después del saludo de un correo se pone una coma y el texto empieza en minúscula.",
  "Sí: Szanowna Pani, / piszę…",
  true,
);
b.order(
  "pl-es-a2-u6b-order-message",
  "structure",
  "Ordena: ¿Quiere usted (mujer) dejar un mensaje?",
  "Czy + chce pani + zostawić + wiadomość?",
  ["Czy", "chce pani", "zostawić", "wiadomość?"],
);
b.order(
  "pl-es-a2-u6b-order-write",
  "structure",
  "Ordena: Le escribo en relación con la llegada del grupo.",
  "Piszę + w sprawie + przyjazdu grupy (genitivo).",
  ["Piszę", "w sprawie", "przyjazdu", "grupy."],
);
// SONAR
b.mc("pl-es-a2-u6b-sound-malpa", "sound", "¿Cómo se lee la @ en polaco?", "Małpa.", [
  "małpa",
  "arroba",
  "et",
]);
b.ta(
  "pl-es-a2-u6b-sound-email",
  "sound",
  "Escribe con palabras cómo lees en polaco: ola.nowak@hotel.pl",
  "Ola, kropka, nowak, małpa, hotel, kropka, pe el.",
  ["ola, kropka, nowak, małpa, hotel, kropka, pe el", "ola kropka nowak małpa hotel kropka pe el"],
);
b.mc(
  "pl-es-a2-u6b-sound-groups",
  "sound",
  "¿Cómo se lee normalmente un móvil polaco como 512 345 678?",
  "En tres grupos de tres: pięćset dwanaście, trzysta czterdzieści pięć, sześćset siedemdziesiąt osiem.",
  ["En tres grupos de tres cifras.", "Cifra a cifra, siempre.", "En parejas de dos cifras."],
);
// CULTURA
b.mc(
  "pl-es-a2-u6b-culture-titles",
  "culture",
  "Cultura: ¿cómo se saluda formalmente a un director en un correo?",
  "Con el cargo en vocativo: Szanowny Panie Dyrektorze.",
  ["Szanowny Panie Dyrektorze,", "Cześć, dyrektor!", "Drogi Dyrektor:"],
);
b.tf(
  "pl-es-a2-u6b-culture-capitals",
  "culture",
  "Cultura: en los correos formales polacos, Pani y Pan se escriben a menudo con mayúscula.",
  "Sí, como muestra de respeto.",
  true,
);
b.mc(
  "pl-es-a2-u6b-reading-subject",
  "culture",
  "Lectura: ¿de qué trata el correo de Lucía?",
  "Temat: Zmiana godziny przyjazdu.",
  [
    "Del cambio de hora de llegada del grupo.",
    "De una reserva para la cena.",
    "De una queja por una habitación.",
  ],
);
b.mc(
  "pl-es-a2-u6b-reading-attachment",
  "culture",
  "Lectura: ¿qué envía Lucía en el adjunto?",
  "W załączniku przesyłam zaktualizowany program.",
  ["El programa actualizado.", "La factura.", "Fotos de las habitaciones."],
);
b.tf(
  "pl-es-a2-u6b-reading-breakfast",
  "culture",
  "Lectura: el desayuno del grupo está incluido en el precio.",
  "Śniadanie jest wliczone w cenę.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u6b-translate-speak",
  "transform",
  "Escribe en polaco: ¿Puedo hablar con la señora Kowalska?",
  "Czy mogę rozmawiać z panią Kowalską?",
  ["Czy mogę rozmawiać z panią Kowalską?"],
);
b.ta(
  "pl-es-a2-u6b-translate-moment",
  "transform",
  "Escribe en polaco: Un momento, le paso (la llamada).",
  "Proszę chwileczkę poczekać, łączę.",
  ["Proszę chwileczkę poczekać, łączę.", "Chwileczkę, łączę."],
);
b.ta(
  "pl-es-a2-u6b-translate-meeting",
  "transform",
  "Escribe en polaco: El director está en una reunión.",
  "Pan dyrektor jest na spotkaniu.",
  [
    "Pan dyrektor jest na spotkaniu.",
    "Dyrektor jest na spotkaniu.",
    "Pan dyrektor jest na zebraniu.",
  ],
);
b.ta(
  "pl-es-a2-u6b-translate-writing",
  "transform",
  "Escribe en polaco (ahora mismo): Estoy escribiendo un correo.",
  "Właśnie piszę maila.",
  ["Właśnie piszę maila.", "Teraz piszę maila.", "Właśnie piszę e-maila."],
);
b.ta(
  "pl-es-a2-u6b-translate-wrong",
  "transform",
  "Escribe en polaco: Lo siento, se ha equivocado.",
  "Przykro mi, to pomyłka.",
  ["Przykro mi, to pomyłka."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u6b-write-email",
  "express",
  "Escribe un correo formal a un cliente del hotel: confirma la reserva (fechas, habitación), di que envías un adjunto y despídete con cortesía.",
  "Comprueba: Szanowny Panie / Szanowna Pani, (coma y minúscula), piszę w sprawie…, uprzejmie informuję, że…, w załączniku przesyłam…, Z poważaniem.",
  "Szanowny Panie, / piszę w sprawie Pana rezerwacji w naszym hotelu. Uprzejmie informuję, że ma Pan pokój dwuosobowy od czwartego do siódmego marca, ze śniadaniem. W załączniku przesyłam informacje o parkingu. W razie pytań proszę o kontakt. Z poważaniem Lucía García",
  ["saludo con coma", "w sprawie", "adjunto", "Z poważaniem"],
  30,
  100,
  8,
);
b.write(
  "pl-es-a2-u6b-write-note",
  "express",
  "Has contestado una llamada para un compañero que no estaba. Escríbele una nota: quién llamó, para qué, el número y qué tiene que hacer.",
  "Cześć, …! Dzwonił / dzwoniła… z… Prosił / prosiła, żeby… Numer: … Zadzwoń do niego / do niej…",
  "Cześć, Bartek! Dzwonił pan Zieliński z firmy sprzątającej. Jutro nie mogą przyjść o ósmej, przyjdą o dziesiątej. Jego numer: 600 000 000. Zadzwoń do niego przed piątą. Lucía",
  ["quién llamó", "mensaje", "número", "qué hacer"],
  20,
  80,
  6,
);
console.log("6B", b.save(), "unit 6 total", renumber(6, PL));
