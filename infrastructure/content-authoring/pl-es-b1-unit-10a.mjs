// Polish for Spanish speakers — B1 unit 10A (Od jak dawna…?: od + genitive with present, temu, przez; aspect and
// prefixed perfectives, właśnie + perfective; job interview) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-10a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u10-interview.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(10, "pl-es-b1-unit-10-interview", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u10a-listen-krakow",
  "perceive",
  "Diálogo: ¿desde cuándo vive Lucía en Cracovia?",
  "Od dwóch lat mieszkam w Krakowie.",
  ["Desde hace dos años.", "Desde hace cinco años.", "Desde la semana pasada."],
);
b.mc(
  "pl-es-b1-u10a-listen-start",
  "perceive",
  "Diálogo: ¿cuándo empezó Lucía a estudiar polaco?",
  "Zaczęłam pięć lat temu na Erasmusie.",
  [
    "Hace cinco años, de Erasmus.",
    "Hace dos años, en Cracovia.",
    "El año pasado, en un call center.",
  ],
);
b.mc(
  "pl-es-b1-u10a-listen-hotel",
  "perceive",
  "Diálogo: ¿cuánto tiempo trabajó Lucía en el hotel de Valencia?",
  "Przez trzy lata pracowałam w hotelu.",
  ["Tres años.", "Un año.", "Veinte años."],
);
b.tf(
  "pl-es-b1-u10a-listen-why",
  "perceive",
  "Diálogo: Lucía quiere cambiar de trabajo porque en el call center gana poco.",
  "Czytam ten sam tekst.",
  false,
);
b.mc(
  "pl-es-b1-u10a-listen-defect",
  "perceive",
  "Diálogo: ¿qué defecto de verdad cuenta Lucía?",
  "O czwartej, jak w Hiszpanii.",
  ["Come muy tarde y creen que está a dieta.", "Es perfeccionista.", "Llega siempre tarde."],
);
b.mc(
  "pl-es-b1-u10a-listen-madrid",
  "perceive",
  "Diálogo: ¿qué pasó hace una semana en la empresa?",
  "Tydzień temu dzwonił do nas klient z Madrytu.",
  [
    "Llamó un cliente de Madrid y nadie le entendió.",
    "Se fue la única empleada española.",
    "Abrieron una oficina en Madrid.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u10a-match-job",
  "connect",
  "Une cada palabra con su traducción.",
  "La entrevista de trabajo.",
  [
    ["stanowisko", "puesto"],
    ["list motywacyjny", "carta de presentación"],
    ["wynagrodzenie", "salario"],
    ["oferta pracy", "oferta de trabajo"],
  ],
);
b.match(
  "pl-es-b1-u10a-match-qualities",
  "connect",
  "Une cada expresión con su traducción.",
  "Virtudes y defectos.",
  [
    ["pracować w zespole", "trabajar en equipo"],
    ["komunikatywny", "que se expresa bien"],
    ["stresować się", "estresarse"],
    ["wada", "defecto"],
  ],
);
b.mc(
  "pl-es-b1-u10a-etat",
  "connect",
  "¿Qué significa praca na pół etatu?",
  "Etat: puesto con horario.",
  ["Trabajo a media jornada.", "Trabajo con medio sueldo.", "Trabajo de seis meses."],
);
b.mc(
  "pl-es-b1-u10a-na-reke",
  "connect",
  "Una oferta dice: 5000 zł na rękę. ¿Qué es?",
  "Lo que te llega a la mano.",
  [
    "5000 złotych netos al mes.",
    "5000 złotych brutos al año.",
    "5000 złotych en efectivo una vez.",
  ],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u10a-gap-od",
  "structure",
  "Completa con od + genitivo: dwa lata, rok, 2023 rok.",
  "Od + genitivo.",
  "Mieszkam tu od dwóch ___. Pracuję tutaj od ___. Uczę się polskiego od 2023 ___.",
  [["lat"], ["roku"], ["roku"]],
);
b.mc(
  "pl-es-b1-u10a-od-present",
  "structure",
  "«Llevo tres años viviendo en Polonia.» ¿Qué eliges?",
  "Od + genitivo + presente.",
  [
    "Od trzech lat mieszkam w Polsce.",
    "Przez trzy lata mieszkam w Polsce.",
    "Trzy lata temu mieszkam w Polsce.",
  ],
);
b.mc(
  "pl-es-b1-u10a-temu",
  "structure",
  "«Llegué a Polonia hace dos años.» ¿Qué eliges?",
  "Temu va detrás.",
  [
    "Przyjechałam do Polski dwa lata temu.",
    "Przyjechałam do Polski temu dwa lata.",
    "Przyjeżdżam do Polski od dwóch lat.",
  ],
);
b.gap(
  "pl-es-b1-u10a-gap-three",
  "structure",
  "Completa con od, temu o przez.",
  "Sigue / en el pasado / periodo cerrado.",
  "Pracuję w firmie ___ marca. Skończyłam studia rok ___. ___ dwa lata mieszkałam w Gdańsku.",
  [["od"], ["temu"], ["Przez"]],
);
b.mc(
  "pl-es-b1-u10a-przez",
  "structure",
  "«Trabajé cinco años en un banco (ya no).» ¿Qué eliges?",
  "Periodo cerrado: przez + acusativo, pasado.",
  [
    "Przez pięć lat pracowałem w banku.",
    "Od pięciu lat pracuję w banku.",
    "Pięć lat temu pracuję w banku.",
  ],
);
b.mc(
  "pl-es-b1-u10a-question",
  "structure",
  "¿Cómo preguntas: «¿Desde cuándo trabajas aquí?»",
  "Od kiedy…?",
  ["Od kiedy tu pracujesz?", "Kiedy temu tu pracujesz?", "Przez kiedy tu pracujesz?"],
);
b.match(
  "pl-es-b1-u10a-match-pairs",
  "structure",
  "Une cada imperfectivo con su perfectivo.",
  "Muchos perfectivos llevan prefijo.",
  [
    ["pisać", "napisać"],
    ["czytać", "przeczytać"],
    ["robić", "zrobić"],
    ["uczyć się", "nauczyć się"],
  ],
);
b.mc(
  "pl-es-b1-u10a-wlasnie",
  "structure",
  "«Acabo de terminar el curso.» ¿Qué eliges?",
  "Właśnie + perfectivo.",
  ["Właśnie skończyłam kurs.", "Właśnie kończyłam kurs.", "Właśnie skończę kurs."],
);
b.gap(
  "pl-es-b1-u10a-gap-aspect",
  "structure",
  "Completa: pracowałam / skończyłam, czytałem / przeczytałem.",
  "Proceso o resultado.",
  "Przez trzy lata ___ w hotelu, a w zeszłym tygodniu ___ kurs. Wczoraj cały wieczór ___ książkę, ale jej nie ___.",
  [["pracowałam"], ["skończyłam"], ["czytałem"], ["przeczytałem"]],
);
b.tf(
  "pl-es-b1-u10a-konczylam",
  "structure",
  "Kończyłam kurs significa «terminé el curso, ya tengo el diploma».",
  "Imperfectivo: estaba terminando.",
  false,
);
b.tf(
  "pl-es-b1-u10a-present-od",
  "structure",
  "Como el español «llevo dos años viviendo», el polaco usa presente con od: od dwóch lat mieszkam.",
  "La situación continúa.",
  true,
);
b.order(
  "pl-es-b1-u10a-order-od",
  "structure",
  "Ordena: Llevo un año trabajando en esta empresa.",
  "Od + genitivo + presente.",
  ["Od roku", "pracuję", "w tej", "firmie."],
);
b.order(
  "pl-es-b1-u10a-order-temu",
  "structure",
  "Ordena: Terminé los estudios hace cuatro años.",
  "Temu, detrás.",
  ["Skończyłem", "studia", "cztery lata", "temu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u10a-to-od",
  "transform",
  "Dilo con od: Zaczęłam pracować tutaj rok temu i nadal tu pracuję.",
  "Od + genitivo + presente.",
  [
    "Od roku tu pracuję.",
    "Od roku pracuję tutaj.",
    "Pracuję tu od roku.",
    "Pracuję tutaj od roku.",
  ],
);
b.ta(
  "pl-es-b1-u10a-to-perf",
  "transform",
  "Cambia al perfectivo (resultado): Pisałam list motywacyjny.",
  "Prefijo na-.",
  ["Napisałam list motywacyjny."],
);
b.ta(
  "pl-es-b1-u10a-to-wlasnie",
  "transform",
  "Dilo en polaco con właśnie: Acabo de leer tu correo (hombre).",
  "Właśnie + przeczytać.",
  [
    "Właśnie przeczytałem twojego maila.",
    "Właśnie przeczytałem twój mail.",
    "Właśnie przeczytałem twój e-mail.",
  ],
);
b.ta(
  "pl-es-b1-u10a-ask-long",
  "transform",
  "Pregunta con Od jak dawna, de usted a un hombre: ¿Cuánto tiempo lleva usted en este puesto?",
  "Od jak dawna pracuje pan…?",
  ["Od jak dawna pracuje pan na tym stanowisku?", "Od jak dawna pan pracuje na tym stanowisku?"],
);
b.ta(
  "pl-es-b1-u10a-translate-ago",
  "transform",
  "Dilo en polaco (mujer): Llegué a Cracovia hace dos años.",
  "Przyjechać + temu.",
  ["Przyjechałam do Krakowa dwa lata temu.", "Dwa lata temu przyjechałam do Krakowa."],
);
b.ta(
  "pl-es-b1-u10a-translate-start",
  "transform",
  "Pregunta a una candidata, de usted: ¿Cuándo puede empezar?",
  "Kiedy może pani…?",
  ["Kiedy może pani zacząć?"],
);
// SONAR
b.mc("pl-es-b1-u10a-sound-przez", "sound", "¿Cómo suena przez?", "Rz tras p: sz; z final: s.", [
  "[pshes]",
  "[prres]",
  "[pzhez]",
]);
b.mc(
  "pl-es-b1-u10a-sound-trzy",
  "sound",
  "¿En qué palabra rz suena como ż (no se ensordece)?",
  "Rz detrás de vocal o al principio.",
  ["rzeka", "trzy", "krzesło"],
);
b.tf(
  "pl-es-b1-u10a-sound-ch",
  "sound",
  "En przyjechałam, ch suena como la j española.",
  "Ch = j de «jamón».",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u10a-culture-salary",
  "culture",
  "¿Cómo se suele indicar el sueldo en las ofertas polacas?",
  "Brutto / netto.",
  ["Al mes, en bruto o en neto.", "Al año, siempre en bruto.", "Por semana, en efectivo."],
);
b.mc(
  "pl-es-b1-u10a-culture-zlecenie",
  "culture",
  "¿Qué es una umowa zlecenie?",
  "No es el contrato laboral clásico.",
  [
    "Un contrato civil por encargo, con menos derechos.",
    "Un contrato indefinido de funcionario.",
    "Un contrato de alquiler.",
  ],
);
b.tf(
  "pl-es-b1-u10a-read-perfekcjonizm",
  "culture",
  "Texto Dziesięć lat…: a Marek le gustan los candidatos que dicen que son perfeccionistas.",
  "Wszyscy tak mówią.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u10a-write-intro",
  "express",
  "Prepara tu respuesta a la primera pregunta de una entrevista: Proszę opowiedzieć o sobie.",
  "Comprueba: od + genitivo con presente, temu, przez, perfectivos con prefijo y właśnie.",
  "Nazywam się Carmen Ruiz i jestem z Sewilli. Od trzech lat mieszkam we Wrocławiu. Skończyłam ekonomię pięć lat temu. Przez dwa lata pracowałam w banku w Hiszpanii, a od 2023 roku pracuję w obsłudze klienta w firmie logistycznej. Mówię po hiszpańsku, po angielsku i po polsku, a właśnie zaczęłam kurs niemieckiego. Jestem zorganizowana i lubię pracować w zespole. Chcę pracować na tym stanowisku, bo szukam pracy międzynarodowej.",
  ["od + genitivo", "temu", "przez", "właśnie + perfectivo"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u10a-write-friend",
  "express",
  "Escribe a un amigo polaco al que no ves desde hace mucho y cuéntale qué ha cambiado en tu vida.",
  "Comprueba: od dawna / od + genitivo, temu, perfectivos (przeprowadziłam się, znalazłam), właśnie.",
  "Cześć, Piotrek! Dawno się nie widzieliśmy, chyba od dwóch lat. Co u mnie? Pół roku temu znalazłam nową pracę w polskiej firmie w Madrycie. Od września uczę się polskiego dwa razy w tygodniu, więc piszę do ciebie po polsku! Przez całe lato remontowałam mieszkanie, a w zeszłym tygodniu wreszcie skończyłam. Właśnie kupiłam bilet do Krakowa na maj. Masz czas się spotkać? Napisz szybko!",
  ["od + genitivo", "temu", "perfectivo: znalazłam, skończyłam", "właśnie"],
  50,
  120,
  9,
);
console.log("B1 10A", b.save(), "unit 10 total", renumber(10, PL));
