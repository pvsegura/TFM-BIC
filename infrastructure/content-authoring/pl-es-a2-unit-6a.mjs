// Polish for Spanish speakers — A2 unit 6A (Od jak dawna pani…? job interview) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-6a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u6-interview.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(6, "pl-es-a2-unit-6-job-interview", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u6a-listen-warsaw",
  "perceive",
  "Diálogo: ¿desde cuándo vive Lucía en Varsovia?",
  "Od roku mieszkam w Warszawie.",
  ["Desde hace un año.", "Desde hace tres años.", "Desde hace un mes."],
);
b.mc(
  "pl-es-a2-u6a-listen-polish",
  "perceive",
  "Diálogo: ¿cuánto tiempo lleva Lucía estudiando polaco?",
  "Uczę się polskiego od trzech lat.",
  ["Tres años.", "Un año.", "Cuatro años."],
);
b.mc(
  "pl-es-a2-u6a-listen-hotel",
  "perceive",
  "Diálogo: ¿dónde y cuánto tiempo trabajó Lucía en un hotel?",
  "Przez cztery lata pracowałam w hotelu w Sewilli.",
  ["Cuatro años en Sevilla.", "Dos años en Varsovia.", "Un año en Madrid."],
);
b.tf(
  "pl-es-a2-u6a-listen-first",
  "perceive",
  "Diálogo: en el hotel de Sevilla, Lucía fue recepcionista desde el principio.",
  "Najpierw byłam kelnerką, a potem recepcjonistką.",
  false,
);
b.mc(
  "pl-es-a2-u6a-listen-now",
  "perceive",
  "Diálogo: ¿dónde trabaja Lucía ahora?",
  "Teraz pracuję jako kelnerka w kawiarni, rano.",
  ["De camarera en una cafetería.", "En un hotel por la noche.", "No trabaja."],
);
b.mc(
  "pl-es-a2-u6a-listen-languages",
  "perceive",
  "Diálogo: ¿qué idioma habla Lucía con fluidez, además del español?",
  "Mówię płynnie po angielsku, dość dobrze po polsku i trochę po francusku.",
  ["Inglés.", "Francés.", "Alemán."],
);
b.tf(
  "pl-es-a2-u6a-listen-weekends",
  "perceive",
  "Diálogo: Lucía puede trabajar los fines de semana y por la noche.",
  "Tak, mogę. Mam elastyczny grafik.",
  true,
);
// CONECTAR
b.match(
  "pl-es-a2-u6a-match-job",
  "connect",
  "Une cada palabra con su traducción.",
  "Stanowisko = el puesto; pensja = el sueldo.",
  [
    ["stanowisko", "el puesto"],
    ["pensja", "el sueldo"],
    ["oferta pracy", "la oferta de empleo"],
    ["list motywacyjny", "la carta de presentación"],
    ["okres próbny", "el periodo de prueba"],
  ],
);
b.match(
  "pl-es-a2-u6a-match-skills",
  "connect",
  "Une cada expresión con su traducción.",
  "Habilidades y condiciones en una oferta.",
  [
    ["płynnie", "con fluidez"],
    ["język ojczysty", "la lengua materna"],
    ["na pół etatu", "a media jornada"],
    ["nocna zmiana", "el turno de noche"],
  ],
);
b.mc(
  "pl-es-a2-u6a-mc-pensja",
  "connect",
  "¿Qué significa pensja en polaco?",
  "Es el sueldo mensual; la pensión de jubilación es emerytura.",
  ["El sueldo.", "La pensión de jubilación.", "Una pensión familiar."],
);
b.mc(
  "pl-es-a2-u6a-mc-umowa",
  "connect",
  "¿Qué tipo de contrato da vacaciones pagadas y más protección en Polonia?",
  "La umowa o pracę, el contrato laboral.",
  ["Umowa o pracę.", "Umowa zlecenie.", "B2B."],
);
b.ta(
  "pl-es-a2-u6a-ta-word-interview",
  "connect",
  "Escribe en polaco: la entrevista de trabajo.",
  "Rozmowa o pracę.",
  ["rozmowa o pracę"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u6a-gap-instrumental",
  "structure",
  "Completa la profesión en instrumental después de być.",
  "Masculino -em / -iem; femenino -ą.",
  "Lucía była ___ (kelnerka), a potem ___ (recepcjonistka). Jej brat jest ___ (lekarz).",
  [["kelnerką"], ["recepcjonistką"], ["lekarzem"]],
);
b.mc(
  "pl-es-a2-u6a-mc-jestem",
  "structure",
  "«Soy profesora.» ¿Qué frase es correcta?",
  "Być + instrumental: nauczycielką.",
  ["Jestem nauczycielką.", "Jestem nauczycielka.", "Jestem jako nauczycielka."],
);
b.mc(
  "pl-es-a2-u6a-mc-jako",
  "structure",
  "«Trabajo como camarero.» ¿Qué frase es correcta?",
  "Jako + nominativo: kelner.",
  ["Pracuję jako kelner.", "Pracuję jako kelnerem.", "Pracuję kelner."],
);
b.gap(
  "pl-es-a2-u6a-gap-od",
  "structure",
  "Completa con od + genitivo.",
  "Od roku, od trzech lat, od stycznia.",
  "Mieszkam tu od ___ (rok), uczę się polskiego od ___ ___ (trzy lata) i pracuję w kawiarni od ___ (styczeń).",
  [["roku"], ["trzech"], ["lat"], ["stycznia"]],
);
b.mc(
  "pl-es-a2-u6a-mc-present",
  "structure",
  "«Vivo en Varsovia desde hace dos años» (y sigues allí). ¿Qué eliges?",
  "Sigue siendo verdad → presente + od + genitivo.",
  [
    "Od dwóch lat mieszkam w Warszawie.",
    "Od dwóch lat mieszkałam w Warszawie.",
    "Przez dwa lata mieszkam w Warszawie.",
  ],
);
b.mc(
  "pl-es-a2-u6a-mc-finished",
  "structure",
  "Lucía ya no trabaja en Sevilla. ¿Qué frase encaja?",
  "Terminado → pasado + przez.",
  [
    "Przez cztery lata pracowałam w Sewilli.",
    "Od czterech lat pracuję w Sewilli.",
    "Od czterech lat pracowałam w Sewilli.",
  ],
);
b.gap(
  "pl-es-a2-u6a-gap-umiec-moc",
  "structure",
  "Completa con umiem o mogę.",
  "Habilidad → umiem; posibilidad o disponibilidad → mogę.",
  "___ obsługiwać trzy programy i ___ zacząć pracę w poniedziałek.",
  [["Umiem"], ["mogę"]],
);
b.mc(
  "pl-es-a2-u6a-mc-question",
  "structure",
  "¿Cómo preguntas a una señora «¿Cuánto tiempo lleva trabajando aquí?»?",
  "Od jak dawna + presente.",
  [
    "Od jak dawna pani tu pracuje?",
    "Od jak dawna pani tu pracowała?",
    "Jak długo temu pani tu pracuje?",
  ],
);
b.order(
  "pl-es-a2-u6a-order-od",
  "structure",
  "Ordena: Llevo tres años estudiando polaco.",
  "Od trzech lat + uczę się + polskiego.",
  ["Od trzech lat", "uczę się", "polskiego."],
);
b.order(
  "pl-es-a2-u6a-order-jako",
  "structure",
  "Ordena: Ahora trabajo como camarera en una cafetería.",
  "Teraz + pracuję + jako kelnerka + w kawiarni.",
  ["Teraz", "pracuję", "jako kelnerka", "w kawiarni."],
);
// SONAR
b.mc(
  "pl-es-a2-u6a-sound-cv",
  "sound",
  "¿Cómo se lee CV en polaco?",
  "Con los nombres polacos de las letras: [ce-fau].",
  ["[ce-fau]", "[si-vi]", "[ce-uve]"],
);
b.mc(
  "pl-es-a2-u6a-sound-marketing",
  "sound",
  "¿Dónde cae el acento en marketing en polaco?",
  "En la penúltima sílaba: mar-KE-ting.",
  ["En KE.", "En MAR.", "En TING."],
);
b.tf(
  "pl-es-a2-u6a-sound-menedzer",
  "sound",
  "En menedżer, dż suena duro, como la j inglesa.",
  "Sí: [me-NE-dżer].",
  true,
);
// CULTURA
b.mc(
  "pl-es-a2-u6a-culture-rodo",
  "culture",
  "Cultura: ¿qué aparece a menudo al final de un CV polaco?",
  "Una cláusula de consentimiento para el tratamiento de los datos personales (RODO).",
  ["Una cláusula de protección de datos.", "Una foto de la familia.", "El sueldo deseado."],
);
b.mc(
  "pl-es-a2-u6a-culture-benefits",
  "culture",
  "Cultura: ¿qué ventajas ofrecen a menudo las empresas polacas?",
  "Prywatna opieka medyczna y karta sportowa.",
  [
    "Seguro médico privado y tarjeta deportiva.",
    "Coche de empresa para todos.",
    "Dos meses de vacaciones.",
  ],
);
b.mc(
  "pl-es-a2-u6a-reading-experience",
  "culture",
  "Lectura: ¿cuánta experiencia exige la oferta?",
  "Wymagamy minimum dwóch lat doświadczenia w recepcji hotelowej.",
  ["Al menos dos años.", "Cinco años.", "Ninguna."],
);
b.tf(
  "pl-es-a2-u6a-reading-spanish",
  "culture",
  "Lectura: saber español es una ventaja para este puesto.",
  "Dodatkowym atutem będzie znajomość języka hiszpańskiego lub niemieckiego.",
  true,
);
b.mc(
  "pl-es-a2-u6a-reading-trial",
  "culture",
  "Lectura: ¿cuánto dura el periodo de prueba?",
  "Umowa o pracę na pełen etat po trzymiesięcznym okresie próbnym.",
  ["Tres meses.", "Seis meses.", "Un mes."],
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u6a-translate-live",
  "transform",
  "Escribe en polaco: Vivo en Cracovia desde hace dos años.",
  "Od dwóch lat mieszkam w Krakowie.",
  ["Od dwóch lat mieszkam w Krakowie.", "Mieszkam w Krakowie od dwóch lat."],
);
b.ta(
  "pl-es-a2-u6a-translate-profession",
  "transform",
  "Escribe en polaco (habla una mujer): Soy médica.",
  "Jestem lekarką.",
  ["Jestem lekarką."],
);
b.ta(
  "pl-es-a2-u6a-translate-jako",
  "transform",
  "Escribe en polaco (habla un hombre): Trabajo como recepcionista.",
  "Pracuję jako recepcjonista.",
  ["Pracuję jako recepcjonista."],
);
b.ta(
  "pl-es-a2-u6a-translate-fluent",
  "transform",
  "Escribe en polaco: Hablo inglés con fluidez.",
  "Mówię płynnie po angielsku.",
  ["Mówię płynnie po angielsku.", "Płynnie mówię po angielsku."],
);
b.ta(
  "pl-es-a2-u6a-translate-can",
  "transform",
  "Escribe en polaco: Sé conducir y puedo trabajar los sábados.",
  "Umiem prowadzić samochód i mogę pracować w soboty.",
  [
    "Umiem prowadzić samochód i mogę pracować w soboty.",
    "Umiem jeździć samochodem i mogę pracować w soboty.",
  ],
);
// EXPRESAR
b.write(
  "pl-es-a2-u6a-write-letter",
  "express",
  "Escribe una carta de presentación breve para la oferta de la lectura: quién eres, tu experiencia (terminada y actual), idiomas y habilidades.",
  "Comprueba: Szanowni Państwo, nazywam się…, od… mieszkam w…, przez… lat pracowałem / pracowałam jako…, byłem / byłam + instrumental, mówię płynnie po…, umiem…, mogę…",
  "Szanowni Państwo, nazywam się Pablo Ruiz i od dwóch lat mieszkam w Warszawie. Przez trzy lata pracowałem jako recepcjonista w hotelu w Madrycie. Od roku jestem kelnerem w restauracji. Hiszpański to mój język ojczysty, mówię płynnie po angielsku i dobrze po polsku. Umiem obsługiwać programy rezerwacyjne i mogę pracować w weekendy. Z poważaniem, Pablo Ruiz.",
  ["od + presente", "przez + pasado", "być + instrumental o jako", "umiem / mogę"],
  45,
  130,
  10,
);
b.write(
  "pl-es-a2-u6a-write-answers",
  "express",
  "Responde por escrito a tres preguntas de la entrevista: Proszę coś o sobie powiedzieć. Od jak dawna uczy się pan / pani polskiego? Dlaczego chce pan / pani tę pracę?",
  "Jestem z…, od… mieszkam w…; uczę się polskiego od…; chcę tę pracę, bo…",
  "Jestem z Bilbao i od stycznia mieszkam w Gdańsku. Uczę się polskiego od dwóch lat i dużo rozmawiam z polskimi kolegami. Chcę tę pracę, bo lubię pracować z ludźmi i mam doświadczenie w turystyce.",
  ["tres respuestas", "od + genitivo", "bo"],
  30,
  100,
  8,
);
console.log("6A", b.save(), "unit 6 total", renumber(6, PL));
