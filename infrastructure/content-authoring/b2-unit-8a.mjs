// Spanish for Polish speakers — B2 unit 8A (Me estás tomando el pelo: idioms with body, colours and animals) exercises.
// Proverbs are 8B.
//   node infrastructure/content-authoring/b2-unit-8a.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u8-lunch-pl.webp is the pl-es 8A photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(8, "es-b2-unit-8-idioms", 0, B2);
// PERCIBIR
b.mc("es-b2-u8a-listen-bike", "perceive", "Dialog: co kupił szwagier Carlosa?", "Sábado.", [
  "Drogi motor.",
  "Nowy samochód.",
  "Rower dla dziecka.",
]);
b.mc(
  "es-b2-u8a-listen-gaffe",
  "perceive",
  "Dialog: jaką gafę popełnił Carlos?",
  "Delante de su madre.",
  [
    "Zapytał przy mamie, ile szwagier płaci miesięcznie.",
    "Przewrócił motor.",
    "Zapomniał o urodzinach mamy.",
  ],
);
b.mc("es-b2-u8a-listen-face", "perceive", "Dialog: jak zareagował szwagier?", "Kolor.", [
  "Zrobił się czerwony.",
  "Zbladł.",
  "Zaczął się śmiać.",
]);
b.mc("es-b2-u8a-listen-nuria", "perceive", "Dialog: o co prosi Nuria?", "Una mano.", [
  "O pomoc przy raporcie.",
  "O pożyczkę na motor.",
  "O wolny dzień.",
]);
b.tf(
  "es-b2-u8a-listen-ola",
  "perceive",
  "Dialog: Ola na początku rozumie „tomar el pelo” dosłownie.",
  "Nadie te toca.",
  true,
);
b.tf(
  "es-b2-u8a-listen-mother",
  "perceive",
  "Dialog: mama wiedziała, że motor jest kupiony na raty.",
  "A plazos.",
  false,
);
// CONECTAR
b.match("es-b2-u8a-match-meaning", "connect", "Połącz zwrot ze znaczeniem.", "Obraz i sens.", [
  ["estar sin blanca", "być bez grosza"],
  ["hablar por los codos", "gadać bez przerwy"],
  ["tener mucha cara", "mieć tupet"],
  ["no pegar ojo", "nie zmrużyć oka"],
]);
b.mc("es-b2-u8a-ojo", "connect", "Telefon był bardzo drogi. Co powiesz?", "Część ciała.", [
  "Me costó un ojo de la cara.",
  "Me costó un brazo de la mano.",
  "Me costó dos ojos de la cabeza.",
]);
b.mc("es-b2-u8a-gato", "connect", "Umowa wygląda podejrzanie dobrze. Co mówisz?", "Zwierzę.", [
  "Aquí hay gato encerrado.",
  "Aquí hay perro encerrado.",
  "Aquí hay un gato negro.",
]);
b.tf(
  "es-b2-u8a-formal",
  "connect",
  "„Meter la pata” nadaje się do pisma do urzędu.",
  "Rejestr.",
  false,
);
// ESTRUCTURAR
b.match(
  "es-b2-u8a-match-animals",
  "structure",
  "Połącz zwrot ze zwierzęciem ze znaczeniem.",
  "Zwierzęta.",
  [
    ["ser la oveja negra", "być czarną owcą"],
    ["estar como una cabra", "być szalonym"],
    ["tener memoria de pez", "zapominać wszystko"],
    ["aburrirse como una ostra", "strasznie się nudzić"],
  ],
);
b.match(
  "es-b2-u8a-match-colours",
  "structure",
  "Połącz zwrot z kolorem ze znaczeniem.",
  "Kolory.",
  [
    ["quedarse en blanco", "mieć pustkę w głowie"],
    ["poner verde a alguien", "obgadać kogoś"],
    ["ponerse rojo", "zawstydzić się"],
    ["verlo todo negro", "być pesymistą"],
  ],
);
b.gap(
  "es-b2-u8a-gap-body",
  "structure",
  "Uzupełnij: mano, narices, lengua.",
  "Ciało.",
  "¿Me echas una ___ con las cajas? Estoy hasta las ___ de este ruido. Carmen no tiene pelos en la ___.",
  [["mano"], ["narices"], ["lengua"]],
);
b.gap(
  "es-b2-u8a-gap-animals",
  "structure",
  "Uzupełnij: cabra, ostra, pata.",
  "Zwierzęta.",
  "Se ha tirado al mar en enero: está como una ___. En la reunión me aburrí como una ___. He vuelto a meter la ___.",
  [["cabra"], ["ostra"], ["pata"]],
);
b.mc("es-b2-u8a-pronoun", "structure", "„Nabierają mnie.” Co wybierasz?", "Zaimek.", [
  "Me están tomando el pelo.",
  "Estoy tomando el pelo.",
  "Se están tomando mi pelo.",
]);
b.mc(
  "es-b2-u8a-past",
  "structure",
  "Wczoraj na egzaminie miałaś pustkę w głowie. Co mówisz?",
  "Kolor, pretérito.",
  ["Ayer me quedé en blanco.", "Ayer me quedo en blanco.", "Ayer quedé el blanco."],
);
b.mc("es-b2-u8a-blanca", "structure", "Koniec miesiąca, nie masz pieniędzy. Co mówisz?", "Kolor.", [
  "Estoy sin blanca.",
  "Estoy en blanco.",
  "Estoy de blanco.",
]);
b.mc(
  "es-b2-u8a-pez",
  "structure",
  "Znowu zapomniałaś o kluczach. Jak żartobliwie to nazwiesz?",
  "Ryba.",
  ["Tengo memoria de pez.", "Tengo cabeza de pez.", "Soy un pez en blanco."],
);
b.tf(
  "es-b2-u8a-pie",
  "structure",
  "Poprawne jest „meter el pie” w znaczeniu „strzelić gafę”.",
  "Pata.",
  false,
);
b.tf(
  "es-b2-u8a-fixed",
  "structure",
  "W „costar un ojo de la cara” nie zmieniamy liczby: jest jedno oko.",
  "Stały zwrot.",
  true,
);
b.order(
  "es-b2-u8a-order-pelo",
  "structure",
  "Ułóż: Nie wierzę, chyba mnie nabierasz.",
  "Tomar el pelo.",
  ["No me lo creo,", "me estás", "tomando", "el pelo."],
);
b.order(
  "es-b2-u8a-order-tomate",
  "structure",
  "Ułóż: Kiedy go o to zapytałam, zrobił się czerwony jak burak.",
  "Kolor.",
  ["Cuando se lo pregunté,", "se puso", "rojo", "como un tomate."],
);
// TRANSFORMAR
b.ta("es-b2-u8a-to-idiom-1", "transform", "Zastąp zwrotem: La moto fue muy cara.", "Część ciała.", [
  "La moto costó un ojo de la cara.",
  "La moto me costó un ojo de la cara.",
  "La moto le costó un ojo de la cara.",
  "La moto ha costado un ojo de la cara.",
]);
b.ta("es-b2-u8a-to-idiom-2", "transform", "Zastąp zwrotem: ¿Me ayudas?", "Ręka.", [
  "¿Me echas una mano?",
  "¿Me puedes echar una mano?",
]);
b.ta("es-b2-u8a-to-idiom-3", "transform", "Zastąp zwrotem: Carlos no para de hablar.", "Łokcie.", [
  "Carlos habla por los codos.",
]);
b.ta("es-b2-u8a-to-neutral", "transform", "Powiedz neutralnie: He metido la pata.", "Error.", [
  "He cometido un error.",
  "Me he equivocado.",
  "Cometí un error.",
]);
b.ta(
  "es-b2-u8a-translate-noses",
  "transform",
  "Powiedz po hiszpańsku: Mam tego po dziurki w nosie.",
  "Nos w liczbie mnogiej.",
  ["Estoy hasta las narices.", "Estoy hasta las narices de esto."],
);
b.ta("es-b2-u8a-fix-error", "transform", "Popraw błąd: Aquí hay gato cerrado.", "Participio.", [
  "Aquí hay gato encerrado.",
]);
// SONAR
b.mc(
  "es-b2-u8a-sound-stress",
  "sound",
  "Gdzie pada główny akcent w „meter la pata”?",
  "Koniec bloku.",
  ["[me-TER-la-PA-ta]", "[ME-ter-la-pa-ta]", "[me-ter-LA-pa-ta]"],
);
b.mc(
  "es-b2-u8a-sound-fuerte",
  "sound",
  "Ktoś mówi ¡Qué fuerte! po twojej historii. Co to znaczy?",
  "Reakcja.",
  ["Że jest zaskoczony tym, co słyszy.", "Że mówisz za głośno.", "Że jesteś bardzo silny."],
);
b.tf(
  "es-b2-u8a-sound-link",
  "sound",
  "W „como una cabra” samogłoski na styku słów łączą się w mowie.",
  "Łączenie.",
  true,
);
// CULTURA
b.mc("es-b2-u8a-culture-notebook", "culture", "Tekst: co Ola zapisuje w zeszycie?", "Zeszyt Oli.", [
  "Zwroty z rysunkiem i zdaniem z życia.",
  "Przepisy kulinarne.",
  "Nowe czasowniki w subjuntivo.",
]);
b.mc(
  "es-b2-u8a-culture-origin",
  "culture",
  "Skąd często pochodzą hiszpańskie zwroty?",
  "Zwierzęta.",
  [
    "Ze wsi, tradycyjnych zawodów i corridy.",
    "Z języka informatyki.",
    "Z przepisów administracyjnych.",
  ],
);
b.tf(
  "es-b2-u8a-culture-latam",
  "culture",
  "Frazeologizmy są takie same we wszystkich krajach hiszpańskojęzycznych.",
  "Różne kraje.",
  false,
);
// EXPRESAR
b.write(
  "es-b2-u8a-write-anecdote",
  "express",
  "Opowiedz po hiszpańsku anegdotę o gafie albo drogim zakupie, używając trzech frazeologizmów.",
  "Sprawdź: czas przeszły, zwrot z częścią ciała, z kolorem i ze zwierzęciem, właściwe zaimki.",
  "No os vais a creer lo del viernes. Fui a cenar con unos amigos y metí la pata: pregunté por la novia de Pablo, y resulta que lo habían dejado. Me puse rojo como un tomate. Luego la cena me costó un ojo de la cara y, al final, me quedé sin blanca. Mi amiga dice que estoy como una cabra.",
  ["meter la pata", "rojo como un tomate / en blanco", "un ojo de la cara", "como una cabra"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u8a-write-reply",
  "express",
  "Odpisz przyjaciółce na wiadomość o problemach w pracy: współczujesz i proponujesz pomoc, z trzema zwrotami.",
  "Sprawdź: estar hasta las narices, echar una mano, no pegar ojo, gato encerrado; rejestr potoczny.",
  "¡Qué fuerte! Entiendo que estés hasta las narices: con un jefe así cualquiera no pega ojo. Yo creo que hay gato encerrado, porque antes no se portaba así. Si quieres, el sábado quedamos y te echo una mano con el currículum. ¡Ánimo, que tú vales mucho!",
  ["reacción", "hasta las narices", "gato encerrado", "echar una mano"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "b2-u8-lunch.webp",
    prompt:
      "Lunch break in a bright Valencia office kitchen: a middle-aged Spanish man gesturing dramatically while telling a funny story, a woman colleague laughing with disbelief and a young blonde woman writing in a small notebook, lunch boxes and coffee on the table, natural daylight, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u8-lunch-pl.webp",
    prompt:
      "Lunch break in a modern Warsaw office kitchen: a Polish man telling a funny story with wide hand gestures, a blonde Polish woman laughing and a dark-haired Spanish woman jotting something in a small notebook, soup bowls and mugs on the table, rainy autumn window, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 8A", b.save(), "unit 8 total", renumber(8, B2));
