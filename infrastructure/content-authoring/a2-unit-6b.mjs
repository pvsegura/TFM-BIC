// Spanish for Polish speakers — A2 unit 6B (¿De parte de quién? phone and email) exercises.
//   node infrastructure/content-authoring/a2-unit-6b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u6-office.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";
// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(6, "es-a2-unit-6-office", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u6b-listen-caller",
  "perceive",
  "Dialog: kto dzwoni i do kogo?",
  "De Elena Martínez, de la agencia Viajes Sol… ¿Podría hablar con el señor Gómez?",
  [
    "Pani z biura podróży do dyrektora, pana Gómeza.",
    "Laura do Piotra.",
    "Klient hotelu do recepcji.",
  ],
);
b.mc(
  "es-a2-u6b-listen-why",
  "perceive",
  "Dialog: dlaczego pan Gómez nie może rozmawiać?",
  "El señor Gómez está reunido.",
  ["Jest na zebraniu.", "Jest na urlopie.", "Rozmawia na drugiej linii."],
);
b.mc(
  "es-a2-u6b-listen-message",
  "perceive",
  "Dialog: jaka jest wiadomość?",
  "El grupo de mañana llega a las diez, no a las doce. Son veinte personas.",
  [
    "Grupa 20 osób przyjedzie jutro o 10, a nie o 12.",
    "Grupa odwołuje przyjazd.",
    "Grupa przyjedzie pojutrze.",
  ],
);
b.tf(
  "es-a2-u6b-listen-call-back",
  "perceive",
  "Dialog: pan Gómez oddzwoni dziś po południu.",
  "El señor Gómez la llama esta tarde.",
  true,
);
b.mc(
  "es-a2-u6b-listen-doing",
  "perceive",
  "Dialog: co robi Piotr, kiedy pyta go Laura?",
  "Estoy escribiendo un correo a la agencia.",
  ["Pisze maila do biura podróży.", "Rozmawia przez telefon.", "Sprząta recepcję."],
);
b.tf(
  "es-a2-u6b-listen-note",
  "perceive",
  "Dialog: Piotr już porozmawiał z panem Gómezem.",
  "Todavía no. Lleva toda la mañana reunido. Le he dejado una nota en la mesa.",
  false,
);
b.mc(
  "es-a2-u6b-listen-pepe",
  "perceive",
  "Dialog: co się dzieje w ostatniej rozmowie?",
  "Lo siento, se ha equivocado de número. Esto es un hotel.",
  ["Ktoś dzwoni pod zły numer.", "Dzwoni Pepe, nowy kolega.", "Klient rezerwuje pokój."],
);
// CONECTAR
b.match(
  "es-a2-u6b-match-phone",
  "connect",
  "Połącz zwroty z tłumaczeniem.",
  "Typowe zwroty w rozmowie telefonicznej.",
  [
    ["¿De parte de quién?", "Kto mówi?"],
    ["Un momento, le paso.", "Chwileczkę, łączę."],
    ["Está comunicando.", "Jest zajęte."],
    ["Se ha equivocado.", "Pomyłka."],
    ["Vuelvo a llamar.", "Zadzwonię jeszcze raz."],
  ],
);
b.match(
  "es-a2-u6b-match-email",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słowa związane z mailem.",
  [
    ["el asunto", "temat maila"],
    ["el archivo adjunto", "załącznik"],
    ["reenviar", "przesłać dalej"],
    ["la arroba", "małpa (@)"],
  ],
);
b.mc(
  "es-a2-u6b-mc-diga",
  "connect",
  "Jak Hiszpan zwykle odbiera telefon w domu?",
  "¿Diga? — od decir: „niech pan powie”.",
  ["¿Diga?", "¿Bueno?", "¿Quién eres?"],
);
b.mc(
  "es-a2-u6b-mc-avisar",
  "connect",
  "Co znaczy avisar a alguien?",
  "Dać komuś znać, uprzedzić.",
  ["Dać komuś znać.", "Odwiedzić kogoś.", "Przeprosić kogoś."],
);
b.ta(
  "es-a2-u6b-ta-word-attachment",
  "connect",
  "Napisz po hiszpańsku: załącznik.",
  "El archivo adjunto.",
  ["el archivo adjunto", "archivo adjunto", "el adjunto"],
);
// ESTRUCTURAR
b.mc(
  "es-a2-u6b-mc-who",
  "structure",
  "Klient prosi o rozmowę z dyrektorem. Jak grzecznie zapytasz, kto dzwoni?",
  "W pracy: ¿De parte de quién?",
  ["¿De parte de quién?", "¿Quién eres?", "¿Quién habla tú?"],
);
b.gap(
  "es-a2-u6b-gap-gerund",
  "structure",
  "Uzupełnij estar + gerundio.",
  "Czynność teraz: estoy escribiendo, está hablando.",
  "Yo ___ ___ (escribir) un correo y el director ___ ___ (hablar) por otra línea.",
  [["estoy"], ["escribiendo"], ["está"], ["hablando"]],
);
b.mc(
  "es-a2-u6b-mc-state",
  "structure",
  "Dyrektor jest na zebraniu. Co mówisz?",
  "Stan: estar + imiesłów — está reunido.",
  ["Está reunido.", "Está reuniendo.", "Es reunido."],
);
b.mc(
  "es-a2-u6b-mc-querer",
  "structure",
  "Które zdanie jest poprawne?",
  "Querer nie łączy się z gerundio.",
  [
    "Quiero hablar con el director.",
    "Estoy queriendo hablar con el director.",
    "Estoy quiero hablar con el director.",
  ],
);
b.gap(
  "es-a2-u6b-gap-email",
  "structure",
  "Uzupełnij formalny mail.",
  "Estimada…: Le escribo para… Quedo a la espera… Un cordial saludo.",
  "___ señora López: Le ___ para confirmar la reserva. Quedo a la ___ de su respuesta. Un cordial ___.",
  [["Estimada"], ["escribo"], ["espera"], ["saludo"]],
);
b.mc(
  "es-a2-u6b-mc-salutation",
  "structure",
  "Które powitanie pasuje do maila służbowego?",
  "Estimado + dwukropek.",
  ["Estimado señor Gómez:", "Querido señor Gómez,", "¡Hola, Gómez!"],
);
b.tf(
  "es-a2-u6b-tf-colon",
  "structure",
  "Po hiszpańsku po powitaniu w mailu stawia się dwukropek, a tekst zaczyna się wielką literą.",
  "Tak: Estimada señora: / Le escribo…",
  true,
);
b.gap(
  "es-a2-u6b-gap-volver",
  "structure",
  "Uzupełnij volver a albo acabar de.",
  "Volver a = jeszcze raz; acabar de = właśnie.",
  "No contesta nadie: ___ a llamar más tarde. La agencia ___ de cambiar la hora.",
  [["vuelvo"], ["acaba"]],
);
b.order(
  "es-a2-u6b-order-message",
  "structure",
  "Ułóż: Chce pan zostawić mu wiadomość?",
  "¿Quiere + dejarle + un mensaje?",
  ["¿Quiere", "dejarle", "un mensaje?"],
);
b.order(
  "es-a2-u6b-order-write",
  "structure",
  "Ułóż: Piszę, żeby potwierdzić przyjazd grupy.",
  "Le escribo para + bezokolicznik.",
  ["Le escribo", "para confirmar", "la llegada", "del grupo."],
);
// SONAR
b.mc(
  "es-a2-u6b-sound-arroba",
  "sound",
  "Jak po hiszpańsku nazywa się znak @?",
  "Arroba — dawna miara wagi.",
  ["arroba", "mono", "a rodeada"],
);
b.ta(
  "es-a2-u6b-sound-email",
  "sound",
  "Zapisz słowami, jak przeczytasz adres: ola.nowak@hotel.es",
  "Ola, punto, nowak, arroba, hotel, punto, es.",
  ["ola, punto, nowak, arroba, hotel, punto, es", "ola punto nowak arroba hotel punto es"],
);
b.mc(
  "es-a2-u6b-sound-guion",
  "sound",
  "Jak przeczytasz znak _ w adresie mailowym?",
  "Guion bajo (podkreślnik); - to guion.",
  ["guion bajo", "guion", "raya alta"],
);
// CULTURA
b.mc(
  "es-a2-u6b-culture-mexico",
  "culture",
  "Kultura: jak odbiera się telefon w Meksyku?",
  "W Meksyku odbiera się telefon słowem „bueno”.",
  ["¿Bueno?", "¿Diga?", "¿Aló?"],
);
b.tf(
  "es-a2-u6b-culture-lunch",
  "culture",
  "Kultura: między drugą a czwartą łatwo złapać kogoś w hiszpańskiej firmie.",
  "Nie: wtedy często trwa przerwa na obiad.",
  false,
);
b.mc(
  "es-a2-u6b-reading-subject",
  "culture",
  "Lectura: czego dotyczy mail Piotra?",
  "Asunto: Cambio de hora – grupo Viajes Sol.",
  ["Zmiany godziny przyjazdu grupy.", "Rezerwacji kolacji.", "Reklamacji pokoju."],
);
b.mc(
  "es-a2-u6b-reading-attachment",
  "culture",
  "Lectura: co Piotr wysyła w załączniku?",
  "Le envío adjunto el programa actualizado.",
  ["Zaktualizowany program.", "Fakturę.", "Zdjęcia pokoi."],
);
b.tf(
  "es-a2-u6b-reading-breakfast",
  "culture",
  "Lectura: śniadanie dla grupy jest wliczone.",
  "Hemos preparado las habitaciones para esa hora y el desayuno está incluido.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u6b-translate-speak",
  "transform",
  "Napisz po hiszpańsku: Czy mogę rozmawiać z panią López?",
  "¿Podría hablar con la señora López?",
  [
    "¿Podría hablar con la señora López?",
    "¿Puedo hablar con la señora López?",
    "¿Podría hablar con la señora López, por favor?",
  ],
);
b.ta(
  "es-a2-u6b-translate-moment",
  "transform",
  "Napisz po hiszpańsku: Chwileczkę, łączę.",
  "Un momento, le paso.",
  ["Un momento, le paso.", "Un momento, se lo paso.", "Un momento, la paso."],
);
b.ta(
  "es-a2-u6b-translate-meeting",
  "transform",
  "Napisz po hiszpańsku: Dyrektor jest na zebraniu.",
  "El director está reunido.",
  ["El director está en una reunión.", "El director está reunido."],
);
b.ta(
  "es-a2-u6b-translate-writing",
  "transform",
  "Napisz po hiszpańsku: (Właśnie teraz) piszę maila.",
  "Estoy escribiendo un correo.",
  ["Estoy escribiendo un correo.", "Estoy escribiendo un email.", "Estoy escribiendo un mail."],
);
b.ta(
  "es-a2-u6b-translate-wrong",
  "transform",
  "Napisz po hiszpańsku: Przykro mi, pomyłka.",
  "Lo siento, se ha equivocado.",
  ["Lo siento, se ha equivocado.", "Lo siento, se ha equivocado de número."],
);
// EXPRESAR
b.write(
  "es-a2-u6b-write-email",
  "express",
  "Napisz formalny mail do klienta hotelu: potwierdź rezerwację (daty, pokój), dodaj, że wysyłasz załącznik, i grzecznie się pożegnaj.",
  "Sprawdź: Estimado/a…: (dwukropek), Le escribo para…, Le confirmo que…, Le envío adjunto…, Quedo a la espera de su respuesta, Un cordial saludo.",
  "Estimado señor Pereira: / Le escribo para confirmar su reserva en nuestro hotel. Le confirmo que tiene una habitación doble del 4 al 7 de marzo, con desayuno incluido. Le envío adjunto la información sobre el aparcamiento. Quedo a la espera de su respuesta. Un cordial saludo, / Marta Zielińska",
  ["powitanie z dwukropkiem", "le escribo para", "załącznik", "pożegnanie"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u6b-write-message",
  "express",
  "Odebrałeś telefon do koleżanki, której nie było. Napisz jej kartkę z wiadomością: kto dzwonił, w jakiej sprawie, numer telefonu i co trzeba zrobić.",
  "Hola, …: Ha llamado… de… Dice que… Su número es el… Tienes que llamarle / volver a llamar…",
  "Hola, Laura: Ha llamado el señor Ruiz, de la empresa de limpieza. Dice que mañana no pueden venir a las ocho, vienen a las diez. Su número es el 600 000 000. Tienes que llamarle antes de las cinco. Piotr",
  ["kto dzwonił", "wiadomość", "numer", "co zrobić"],
  25,
  80,
  6,
);
console.log("6B", b.save(), "unit 6 total", renumber(6, A2));
planImages([
  {
    asset: "a2-u6-office.png",
    prompt:
      "A young male hotel receptionist talks on the phone at the reception desk while writing a note on a pad, a female colleague works at a computer next to him, modern bright hotel lobby, photorealistic colour photograph, natural light, no text, no letters, no numbers, no signs, no labels, no logos, blank screen, blank paper",
  },
]);
