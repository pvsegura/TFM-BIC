// Spanish for Polish speakers — C1 unit 3A (Si bien es un buen cliente…: advanced concessives in a meeting — si bien,
// pese a (que), aun cuando, con + infinitivo, con lo + adj + que, así + subjuntivo, aunque sea, mal que me pese)
// exercises.
//   node infrastructure/content-authoring/c1-unit-3a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u3-meeting.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const a = kit(3, "es-c1-unit-3-objections", 0, C1);
// PERCIBIR
a.mc("es-c1-u3a-listen-client", "perceive", "Dialog: czego chce Hoteles Brisa?", "Dos meses.", [
  "Nowej strony internetowej w dwa miesiące.",
  "Kampanii świątecznej w dwa tygodnie.",
  "Zniżki dla swoich pracowników.",
]);
a.mc(
  "es-c1-u3a-listen-carlos",
  "perceive",
  "Dialog: dlaczego Carlos chce przyjąć zlecenie?",
  "Con lo que pagan…",
  ["Bo klient dobrze płaci.", "Bo nie mają innej pracy.", "Bo zna dyrektora hoteli."],
);
a.mc("es-c1-u3a-listen-ola", "perceive", "Dialog: co martwi Olę?", "Con lo cansados…", [
  "Zespół jest zmęczony po kampanii świątecznej.",
  "Klient płaci za mało.",
  "Nie lubi branży hotelowej.",
]);
a.tf(
  "es-c1-u3a-listen-saturdays",
  "perceive",
  "Dialog: Amparo zgadza się, żeby zespół pracował w soboty.",
  "El horario es el horario.",
  false,
);
a.mc("es-c1-u3a-listen-decision", "perceive", "Dialog: co postanawia Amparo?", "Pido dos…", [
  "Poprosi o dwa tygodnie więcej, a jeśli nie, odpuszczą.",
  "Przyjmie zlecenie bez zmian.",
  "Odrzuci zlecenie od razu.",
]);
a.mc(
  "es-c1-u3a-listen-ola-end",
  "perceive",
  "Dialog: czego chce Ola na pierwszym spotkaniu z klientem?",
  "Aunque sea…",
  ["Przynajmniej kawy i rogalików.", "Podwójnej stawki.", "Wolnej soboty."],
);
// CONECTAR
a.match(
  "es-c1-u3a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["ir al grano", "przejść do rzeczy"],
    ["el plazo", "termin"],
    ["merecer la pena", "być wartym zachodu"],
    ["tentar a la suerte", "kusić los"],
  ],
);
a.mc(
  "es-c1-u3a-llegar",
  "connect",
  "Co znaczy No sé si llegamos w rozmowie o projekcie?",
  "Llegar w pracy.",
  ["Nie wiem, czy zdążymy.", "Nie wiem, czy dojedziemy.", "Nie wiem, czy przyjdziemy na zebranie."],
);
a.mc("es-c1-u3a-quemado", "connect", "Co znaczy Estoy quemado w pracy?", "Quemarse.", [
  "Jestem wypalony.",
  "Oparzyłem się.",
  "Jestem wściekły.",
]);
a.tf(
  "es-c1-u3a-sacar",
  "connect",
  "Lo sacamos znaczy „damy radę, zrobimy to”.",
  "Sacar adelante.",
  true,
);
// ESTRUCTURAR
a.match(
  "es-c1-u3a-match-forms",
  "structure",
  "Połącz konstrukcję z jej sensem.",
  "Konstrukcje przyzwalające.",
  [
    ["si bien", "choć (fakt, staranne)"],
    ["así + subjuntivo", "choćby nawet"],
    ["aunque sea", "przynajmniej"],
    ["mal que me pese", "choć mi się to nie podoba"],
  ],
);
a.mc("es-c1-u3a-si-bien", "structure", "Które zdanie jest poprawne?", "Si bien + indicativo.", [
  "Si bien el precio es alto, la calidad es excelente.",
  "Si bien el precio sea alto, la calidad es excelente.",
  "Si bien el precio fuera alto, la calidad es excelente.",
]);
a.mc(
  "es-c1-u3a-asi",
  "structure",
  "„Choćby mnie błagali, nie zgodzę się.” Co wybierasz?",
  "Así + subjuntivo.",
  [
    "Así me lo supliquen, no voy a aceptar.",
    "Así me lo suplican, no voy a aceptar.",
    "Así que me lo supliquen, no voy a aceptar.",
  ],
);
a.mc(
  "es-c1-u3a-aunque-sea",
  "structure",
  "Co znaczy Llámame, aunque sea cinco minutos?",
  "Aunque sea.",
  ["Zadzwoń, choćby na pięć minut.", "Zadzwoń, chociaż to pięć minut.", "Zadzwoń za pięć minut."],
);
a.mc("es-c1-u3a-con-lo", "structure", "Które zdanie jest poprawne?", "Zgoda przymiotnika.", [
  "Con lo cara que es la web, no funciona bien.",
  "Con lo caro que es la web, no funciona bien.",
  "Con la cara que es la web, no funciona bien.",
]);
a.mc(
  "es-c1-u3a-con-inf",
  "structure",
  "Co znaczy Con estudiar tanto, suspendió?",
  "Con + bezokolicznik.",
  ["Mimo że tak dużo się uczył, oblał.", "Ucząc się dużo, zdał.", "Oblał, bo za dużo się uczył."],
);
a.mc(
  "es-c1-u3a-aun-cuando",
  "structure",
  "„Nawet jeśli klient się zgodzi, nie pracujemy w soboty.” Co wybierasz?",
  "Aun cuando + subjuntivo.",
  [
    "Aun cuando el cliente acepte, no trabajamos los sábados.",
    "Aun cuando el cliente aceptará, no trabajamos los sábados.",
    "Aún cuando el cliente aceptar, no trabajamos los sábados.",
  ],
);
a.tf(
  "es-c1-u3a-pese",
  "structure",
  "Pese a que es caro, lo compré mówi o fakcie, więc indicativo jest poprawne.",
  "Pese a que + indicativo.",
  true,
);
a.tf(
  "es-c1-u3a-asi-ind",
  "structure",
  "Así me pagan znaczy „choćby mi płacili”.",
  "Tryb zmienia sens.",
  false,
);
a.gap(
  "es-c1-u3a-gap-mood",
  "structure",
  "Uzupełnij formą ser albo estar: fakt po si bien, subjuntivo po así.",
  "Es / sea.",
  "Si bien el proyecto ___ interesante, no tenemos tiempo. Así ___ el mejor proyecto del mundo, no lo acepto.",
  [["es"], ["sea"]],
);
a.gap(
  "es-c1-u3a-gap-con-lo",
  "structure",
  "Uzupełnij przymiotnik w odpowiedniej formie: cansado (nosotras), bueno (la propuesta).",
  "Con lo… que.",
  "Con lo ___ que estamos, mejor lo dejamos. Con lo ___ que era la propuesta, la rechazaron.",
  [["cansadas"], ["buena"]],
);
a.order(
  "es-c1-u3a-order-mal",
  "structure",
  "Ułóż: Choć niechętnie to mówię, trzeba odmówić.",
  "Mal que me pese…",
  ["Mal que", "me pese,", "hay que", "decir que no."],
);
a.order("es-c1-u3a-order-pese", "structure", "Ułóż: Mimo wszystko przyjąłbym to.", "Pese a todo…", [
  "Pese a todo,",
  "yo lo",
  "aceptaría.",
]);
// TRANSFORMAR
a.ta(
  "es-c1-u3a-to-si-bien",
  "transform",
  "Połącz w jedno zdanie z si bien: Es un buen cliente. El plazo es muy corto.",
  "Si bien…, …",
  [
    "Si bien es un buen cliente, el plazo es muy corto.",
    "Si bien es un buen cliente, el plazo es demasiado corto.",
  ],
);
a.ta(
  "es-c1-u3a-to-pese",
  "transform",
  "Zamień a pesar de que na pese a que: A pesar de que llovía, la reunión empezó a la hora.",
  "Pese a que…",
  ["Pese a que llovía, la reunión empezó a la hora."],
);
a.ta(
  "es-c1-u3a-to-asi",
  "transform",
  "Powiedz mocniej z así: Aunque me ofrezcan un ascenso, no me mudo a Madrid.",
  "Así + subjuntivo.",
  [
    "Así me ofrezcan un ascenso, no me mudo a Madrid.",
    "Así me ofrezcan un ascenso, no me voy a mudar a Madrid.",
  ],
);
a.ta(
  "es-c1-u3a-translate-aunque-sea",
  "transform",
  "Powiedz po hiszpańsku: Daj mi przynajmniej jeden dzień.",
  "Aunque sea.",
  ["Dame aunque sea un día.", "Dame un día, aunque sea.", "Déjame aunque sea un día."],
);
a.ta(
  "es-c1-u3a-fix-error",
  "transform",
  "Popraw błąd: Con lo bueno que es la propuesta, no la aceptan.",
  "Zgoda przymiotnika.",
  ["Con lo buena que es la propuesta, no la aceptan."],
);
a.ta(
  "es-c1-u3a-translate-con-inf",
  "transform",
  "Powiedz po hiszpańsku z con + bezokolicznik: Mimo że pracujemy tak dużo, nigdy nie zdążamy.",
  "Con trabajar…",
  [
    "Con trabajar tanto, nunca llegamos a tiempo.",
    "Con trabajar tanto, nunca llegamos.",
    "Con lo que trabajamos, nunca llegamos a tiempo.",
  ],
);
// SONAR
a.mc(
  "es-c1-u3a-sound-pause",
  "sound",
  "Jak brzmi Si bien es importante, el plazo es corto?",
  "Melodia zastrzeżenia.",
  [
    "Głos wznosi się przed przecinkiem, potem opada.",
    "Cały czas na jednym tonie.",
    "Głos opada przed przecinkiem i wznosi się na końcu.",
  ],
);
a.mc("es-c1-u3a-sound-paguen", "sound", "Jak wymawia się paguen?", "Gue.", [
  "[PA-gen]: u nieme",
  "[PA-gu-en]: trzy sylaby",
  "[pa-GUEN]: akcent na końcu",
]);
a.tf(
  "es-c1-u3a-sound-aun",
  "sound",
  "Aun w aun cuando (= nawet) nie ma akcentu graficznego.",
  "Aun / aún.",
  true,
);
// CULTURA
a.mc(
  "es-c1-u3a-culture-start",
  "culture",
  "Tekst: jak często zaczyna się zebranie w Hiszpanii?",
  "Charla.",
  ["Od kilku minut luźnej rozmowy.", "Od razu od liczb.", "Od podpisania listy obecności."],
);
a.mc(
  "es-c1-u3a-culture-interrupt",
  "culture",
  "Tekst: co często oznacza przerywanie innym na zebraniu?",
  "Interés.",
  ["Zainteresowanie tematem.", "Zawsze brak szacunku.", "Że zebranie się kończy."],
);
a.tf(
  "es-c1-u3a-culture-attack",
  "culture",
  "Tekst: krytyka osoby zamiast jej pomysłu jest źle widziana.",
  "Muy mal visto.",
  true,
);
// EXPRESAR
a.write(
  "es-c1-u3a-write-email",
  "express",
  "Szef proponuje, żeby zespół przeprowadził się do nowego biura daleko od centrum. Napisz maila z opinią: przyznaj zalety, postaw zastrzeżenia i zaproponuj kompromis.",
  "Sprawdź: si bien / pese a que, con lo… que albo con + bezokolicznik, aun cuando, aunque sea…, mal que me pese, poprawne tryby, uprzejmy ton.",
  "Hola, Amparo: Si bien entiendo las ventajas de la nueva oficina, que es más amplia y más barata, tengo algunas dudas. Con lo lejos que está del centro, muchos tardaríamos una hora en llegar. Aun cuando la empresa pague el transporte, perderíamos mucho tiempo. Mal que me pese, creo que no es buena idea para todos. ¿Podríamos probar, aunque sea, dos días de teletrabajo a la semana si nos mudamos? Gracias por escucharnos. Un saludo, Ola.",
  ["zalety i zastrzeżenia", "cztery konstrukcje", "kompromis"],
  50,
  120,
  9,
);
a.write(
  "es-c1-u3a-write-limits",
  "express",
  "Napisz krótką wypowiedź na zebranie: na co w pracy nigdy się nie zgodzisz i co mógłbyś przyjąć jako minimum. Użyj así + subjuntivo i aunque sea.",
  "Sprawdź: así + subjuntivo dla twardej granicy, aunque sea dla minimum, si bien albo pese a dla przyznania racji.",
  "Si bien entiendo que este mes hay mucho trabajo, hay una cosa que no voy a aceptar: así me ofrezcan un bonus, no contestaré correos a medianoche. Pese a todo, quiero ayudar. Puedo quedarme hasta más tarde dos días, aunque sea hasta las siete, si a cambio el viernes salimos antes.",
  ["twarda granica z así", "minimum z aunque sea", "przyznanie racji"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u3-meeting.webp",
    prompt:
      "A small meeting room in a design agency in Valencia in January: a confident woman manager in her fifties leads a discussion at a round table, a man in his forties leans forward eagerly with a laptop, a young blonde woman raises a hand with a sceptical expression, coffee cups and a plate of croissants on the table, glass wall and plants, natural light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 3A", a.save(), "unit 3 total", renumber(3, C1));
