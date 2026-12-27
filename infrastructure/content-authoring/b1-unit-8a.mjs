// Spanish for Polish speakers — B1 unit 8A (Estimada señora: formal e-mails, usted, para que / antes de que / sin que) exercises.
//   node infrastructure/content-authoring/b1-unit-8a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u8-email.webp arrives (a missing image fails content:validate and every deploy).
// Le agradecería que + imperfect subjunctive is B2: requests use podría, quisiera, ¿sería posible…? and le ruego que.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(8, "es-b1-unit-8-formal", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u8a-listen-problem",
  "perceive",
  "Dialog: co jest nie tak z pierwszą wersją e-maila Oli?",
  "«¡Hola, guapa! ¿Qué tal?» Ola, no es tu prima.",
  ["Jest zbyt nieformalna.", "Jest za długa.", "Jest napisana po polsku."],
);
b.mc(
  "es-b1-u8a-listen-trip",
  "perceive",
  "Dialog: w jakiej sprawie Ola pisze do hotelu?",
  "Le escribo para pedir información sobre un viaje de empresa del 14 al 16 de mayo.",
  ["Wyjazdu firmowego w maju.", "Swoich wakacji w sierpniu.", "Wesela kuzynki."],
);
b.mc(
  "es-b1-u8a-listen-room",
  "perceive",
  "Dialog: do czego zespół potrzebuje sali?",
  "Si tienen una sala para que el equipo pueda trabajar por las mañanas.",
  ["Żeby rano pracować.", "Żeby wieczorem tańczyć.", "Żeby jeść obiad."],
);
b.tf(
  "es-b1-u8a-listen-pay",
  "perceive",
  "Dialog: szefowa chce zapłacić całość z góry.",
  "Que reserven sin que paguemos nada por adelantado.",
  false,
);
b.mc(
  "es-b1-u8a-listen-ending",
  "perceive",
  "Dialog: jak według Javiera powinien kończyć się e-mail?",
  "«Quedo a la espera de su respuesta. Atentamente,» y tu nombre completo.",
  ["Quedo a la espera de su respuesta. Atentamente,", "Besos, Ola", "¡Hasta luego, guapa!"],
);
b.tf(
  "es-b1-u8a-listen-rule",
  "perceive",
  "Dialog: Javier mówi, że jeśli pani z hotelu napisze nieformalnie, Ola też może.",
  "Entonces le contestas tú también así. Pero tú no empiezas.",
  true,
);
// CONECTAR
b.match(
  "es-b1-u8a-match-formulas",
  "connect",
  "Połącz zwroty z tłumaczeniem.",
  "Formuły formalnego e-maila.",
  [
    ["Estimados señores:", "Szanowni Państwo,"],
    ["Le escribo para…", "Piszę, aby…"],
    ["Quedo a la espera de su respuesta.", "Czekam na odpowiedź."],
    ["Atentamente,", "Z poważaniem,"],
  ],
);
b.match("es-b1-u8a-match-hotel", "connect", "Połącz słowa z tłumaczeniem.", "Wyjazd firmowy.", [
  ["la reserva provisional", "wstępna rezerwacja"],
  ["el pago previo", "przedpłata"],
  ["la media pensión", "dwa posiłki dziennie"],
  ["el presupuesto", "wycena"],
]);
b.mc(
  "es-b1-u8a-presupuesto",
  "connect",
  "Co znaczy Les pido un presupuesto?",
  "Presupuesto: budżet albo wycena.",
  ["Proszę o wycenę.", "Proszę o rabat.", "Proszę o zwrot pieniędzy."],
);
b.mc(
  "es-b1-u8a-colon",
  "connect",
  "Który początek jest poprawny w hiszpańskim e-mailu?",
  "Po powitaniu: dwukropek.",
  ["Estimada señora:", "Estimada señora,", "Estimada señora!"],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u8a-gap-para",
  "structure",
  "Uzupełnij: para + bezokolicznik czy para que + subjuntivo?",
  "Ta sama osoba: bezokolicznik; inna osoba: que + subjuntivo.",
  "Le escribo para ___ información. Necesitamos una sala para que el equipo ___ trabajar.",
  [["pedir"], ["pueda"]],
);
b.gap(
  "es-b1-u8a-gap-antes",
  "structure",
  "Uzupełnij formą czasownika enviar / decidir.",
  "Antes de + bezokolicznik / antes de que + subjuntivo.",
  "Lo leo antes de ___. Quiero el precio antes de que lo ___ todo (nosotros).",
  [["enviarlo"], ["decidamos"]],
);
b.gap(
  "es-b1-u8a-gap-sin",
  "structure",
  "Uzupełnij formą czasownika pagar / saber.",
  "Sin + bezokolicznik / sin que + subjuntivo.",
  "¿Podemos reservar sin ___ nada? Lo organizamos sin que la jefa lo ___.",
  [["pagar"], ["sepa"]],
);
b.mc(
  "es-b1-u8a-antes-mood",
  "structure",
  "„Sprawdź to, zanim wyślę.” Co wybierasz?",
  "Antes de que + zawsze subjuntivo.",
  [
    "Revísalo antes de que lo envíe.",
    "Revísalo antes de que lo enviaré.",
    "Revísalo antes de que lo envío.",
  ],
);
b.mc(
  "es-b1-u8a-same-subject",
  "structure",
  "„Piszę, żeby zapytać o cenę.” Co wybierasz?",
  "Ten sam podmiot: para + bezokolicznik.",
  [
    "Le escribo para preguntar el precio.",
    "Le escribo para que pregunto el precio.",
    "Le escribo para que pregunte el precio.",
  ],
);
b.match(
  "es-b1-u8a-match-register",
  "structure",
  "Połącz zdanie nieformalne z formalnym.",
  "Tú → usted.",
  [
    ["¿Me mandas el precio?", "¿Podría enviarme el precio?"],
    ["¿Tenéis habitaciones?", "¿Disponen de habitaciones?"],
    ["Quiero reservar.", "Quisiera reservar."],
    ["Tu hotel es precioso.", "Su hotel es precioso."],
  ],
);
b.gap(
  "es-b1-u8a-gap-usted",
  "structure",
  "Zamień na formę usted: ¿Puedes confirmarme la reserva? Gracias por tu ayuda.",
  "Czasownik w 3. osobie, su zamiast tu.",
  "¿___ confirmarme la reserva? Gracias por ___ ayuda.",
  [["Podría", "Puede"], ["su"]],
);
b.mc(
  "es-b1-u8a-ruego",
  "structure",
  "„Uprzejmie proszę o potwierdzenie rezerwacji.” Co wybierasz?",
  "Le ruego que + subjuntivo.",
  [
    "Le ruego que me confirme la reserva.",
    "Le ruego que me confirma la reserva.",
    "Le ruego me confirmar la reserva.",
  ],
);
b.tf(
  "es-b1-u8a-quisiera",
  "structure",
  "Quisiera reservar brzmi grzeczniej niż Quiero reservar.",
  "Quisiera zmiękcza prośbę.",
  true,
);
b.order(
  "es-b1-u8a-order-question",
  "structure",
  "Ułóż: Czy mogłaby Pani podać cenę za osobę?",
  "¿Podría + indicarme + …?",
  ["¿Podría", "indicarme", "el precio", "por persona?"],
);
b.order(
  "es-b1-u8a-order-para-que",
  "structure",
  "Ułóż: Wysyłam to, żeby Pani to sprawdziła.",
  "Para que + subjuntivo.",
  ["Se lo envío", "para que", "lo revise", "usted."],
);
b.mc(
  "es-b1-u8a-sin-que",
  "structure",
  "„Rezerwują, a my nic nie płacimy z góry.” Jak powiedzieć to jednym zdaniem z sin que?",
  "Dwie różne osoby: sin que + subjuntivo.",
  [
    "Reservan sin que paguemos nada por adelantado.",
    "Reservan sin que pagamos nada por adelantado.",
    "Reservan sin pagamos nada por adelantado.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u8a-formal-greeting",
  "transform",
  "Napisz formalny początek e-maila do firmy, gdy nie znasz osoby (liczba mnoga).",
  "Estimados señores + dwukropek.",
  ["Estimados señores:"],
);
b.ta(
  "es-b1-u8a-formal-request",
  "transform",
  "Zamień na formalne, zaczynając od ¿Podría: ¿Me mandas el horario?",
  "Mandar → enviar; podría + bezokolicznik.",
  ["¿Podría enviarme el horario?", "¿Podría mandarme el horario?"],
);
b.ta(
  "es-b1-u8a-join-para-que",
  "transform",
  "Połącz w jedno zdanie z para que: Le envío el programa. Usted puede revisarlo.",
  "Puede → pueda.",
  [
    "Le envío el programa para que pueda revisarlo.",
    "Le envío el programa para que usted pueda revisarlo.",
  ],
);
b.ta(
  "es-b1-u8a-join-antes",
  "transform",
  "Połącz w jedno zdanie z antes de que: Confirmen el precio. Después nosotros reservamos.",
  "Antes de que reservemos.",
  ["Confirmen el precio antes de que reservemos."],
);
b.ta(
  "es-b1-u8a-translate-possible",
  "transform",
  "Napisz po hiszpańsku: Czy byłaby możliwa rezerwacja bez przedpłaty?",
  "¿Sería posible…?",
  [
    "¿Sería posible hacer una reserva sin pago previo?",
    "¿Sería posible reservar sin pago previo?",
    "¿Sería posible hacer una reserva sin pago por adelantado?",
  ],
);
b.ta(
  "es-b1-u8a-translate-ending",
  "transform",
  "Napisz po hiszpańsku: Czekam na odpowiedź.",
  "Quedo a la espera…",
  ["Quedo a la espera de su respuesta."],
);
// SONAR
b.mc(
  "es-b1-u8a-sound-usted",
  "sound",
  "Jak brzmi końcowe d w usted?",
  "Bardzo słabe albo prawie znika.",
  ["Bardzo słabo, prawie znika.", "Jak twarde polskie d.", "Jak polskie t."],
);
b.mc(
  "es-b1-u8a-sound-stress",
  "sound",
  "Gdzie pada akcent w disponibilidad?",
  "Słowa na -d: akcent na końcu.",
  ["dis-po-ni-bi-li-DAD", "dis-po-NI-bi-li-dad", "dis-po-ni-BI-li-dad"],
);
b.tf(
  "es-b1-u8a-sound-ciudad",
  "sound",
  "W Hiszpanii c w ciudad wymawia się zwykle jak angielskie th w „think”.",
  "W Ameryce Łacińskiej jak s.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u8a-culture-don",
  "culture",
  "Jak poprawnie użyć skrótu D. (don) w oficjalnym piśmie?",
  "Przed imieniem.",
  ["D. Javier Ruiz", "D. Ruiz", "Ruiz D."],
);
b.mc(
  "es-b1-u8a-culture-saludo",
  "culture",
  "Jak często kończy się mniej oficjalny e-mail służbowy w Hiszpanii?",
  "Krócej niż w Polsce.",
  ["Un saludo.", "Le beso las manos.", "Con el mayor respeto y consideración."],
);
b.tf(
  "es-b1-u8a-read-group",
  "culture",
  "Tekst Solicitud de información: firma potrzebuje dwudziestu pokoi jednoosobowych.",
  "Diez habitaciones dobles para veinte personas.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u8a-write-course",
  "express",
  "Napisz formalny e-mail do szkoły gotowania w Walencji: chcesz zapisać się na kurs paelli z dwiema osobami i masz pytania.",
  "Sprawdź: Estimados señores:, Le escribo para…, ¿Podría…?, para que / antes de que + subjuntivo, Atentamente.",
  "Estimados señores: Les escribo para pedir información sobre el curso de paella del mes de junio. Somos tres personas y nos gustaría hacerlo juntos. ¿Podrían indicarme el precio por persona y el horario? Uno de nosotros es vegetariano: ¿sería posible preparar una paella de verduras para que él también pueda participar? Además, me gustaría saber hasta cuándo podemos cancelar antes de que tengamos que pagar. Quedo a la espera de su respuesta. Atentamente, Marek Kowalski",
  [
    "Estimados señores:",
    "¿Podrían…? / ¿Sería posible…?",
    "para que / antes de que + subjuntivo",
    "Atentamente",
  ],
  50,
  120,
  9,
);
b.write(
  "es-b1-u8a-write-rewrite",
  "express",
  "Przepisz formalnie ten e-mail do pani z biura nieruchomości: «¡Hola! ¿Me mandas fotos del piso? Quiero verlo antes de que lo alquiléis. ¡Besos!».",
  "Sprawdź: Estimada señora:, usted (le, su, podría), antes de que + subjuntivo, formuła końcowa.",
  "Estimada señora: Le escribo en relación con el piso de la calle Colón que aparece en su página web. ¿Podría enviarme algunas fotos más de la cocina y del baño? Me interesa mucho y quisiera verlo personalmente antes de que lo alquilen. ¿Sería posible visitarlo el jueves por la tarde? Quedo a la espera de su respuesta. Atentamente, Ewa Zielińska",
  ["Estimada señora:", "podría / quisiera", "antes de que + subjuntivo", "Atentamente"],
  45,
  110,
  9,
);
console.log("B1 8A", b.save(), "unit 8 total", renumber(8, B1));

planImages([
  {
    asset: "b1-u8-email.webp",
    prompt:
      "A young woman at a desk in a bright modern office, looking at a laptop with a slightly embarrassed smile, her male colleague standing behind her pointing at the screen and laughing, a coffee cup and a notebook on the desk, a large window with a sunny Spanish city view, photorealistic colour photograph, no text, no letters, no readable screen, no logos",
  },
]);
