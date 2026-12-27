// Spanish for Polish speakers — C1 unit 6B (Cuarenta años después: verbs whose meaning changes with se or a
// preposition — acordar / acordarse de, negar / negarse a, parecer / parecerse a, contar / contar con,
// tratar de / tratarse de, quedar con / quedar en — and emotion adjectives with their preposition) exercises.
//   node infrastructure/content-authoring/c1-unit-6b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u6-reunion.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(6, "es-c1-unit-6-reunion", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u6b-listen-event",
  "perceive",
  "Dialog: gdzie Amparo była w sobotę?",
  "La cena del sábado.",
  [
    "Na kolacji klasowej po czterdziestu latach.",
    "Na weselu córki przyjaciółki.",
    "Na pożegnaniu kolegi z pracy.",
  ],
);
b.mc(
  "es-c1-u6b-listen-vicente",
  "perceive",
  "Dialog: dlaczego Amparo nie poznała Vicente?",
  "Se parece a…",
  [
    "Bo wyłysiał i wygląda jak jego ojciec.",
    "Bo był w masce.",
    "Bo nigdy wcześniej go nie widziała.",
  ],
);
b.mc(
  "es-c1-u6b-listen-quarrel",
  "perceive",
  "Dialog: o co poszło między Amparo i Pilar?",
  "Me negué a…",
  [
    "Amparo nie pozwoliła Pilar ściągać na egzaminie.",
    "Pilar zakochała się w Vicente.",
    "Amparo zapomniała o urodzinach Pilar.",
  ],
);
b.tf(
  "es-c1-u6b-listen-first-step",
  "perceive",
  "Dialog: pierwszy krok do zgody zrobiła Amparo.",
  "Ella = Pilar.",
  false,
);
b.mc("es-c1-u6b-listen-jealous", "perceive", "Dialog: o co były zazdrosne?", "Celosa de…", [
  "Pilar o oceny Amparo, a Amparo o włosy Pilar.",
  "Obie o Vicente.",
  "Amparo o oceny Pilar, a Pilar o jej dom.",
]);
b.mc(
  "es-c1-u6b-listen-plan",
  "perceive",
  "Dialog: co ustaliły obie przyjaciółki?",
  "Hemos quedado en…",
  [
    "Że raz w miesiącu zjedzą razem obiad.",
    "Że pojadą razem na wakacje.",
    "Że spotkają się znowu za czterdzieści lat.",
  ],
);
// CONECTAR
b.match(
  "es-c1-u6b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["dar el primer paso", "zrobić pierwszy krok"],
    ["estar dolido", "mieć żal"],
    ["una tontería", "głupstwo"],
    ["copiar en un examen", "ściągać na egzaminie"],
  ],
);
b.mc(
  "es-c1-u6b-no-caigo",
  "connect",
  "Ktoś mówi: Me suena su cara, pero no caigo. Co to znaczy?",
  "Skojarzenia.",
  [
    "Znam skądś tę twarz, ale nie mogę skojarzyć.",
    "Podoba mi się ta twarz, ale nie upadnę.",
    "Nie lubię tej osoby.",
  ],
);
b.mc(
  "es-c1-u6b-dio-la-risa",
  "connect",
  "Co znaczy Me dio la risa en plena reunión?",
  "Samo przyszło.",
  [
    "Dostałem ataku śmiechu w środku zebrania.",
    "Ktoś opowiedział mi dowcip po zebraniu.",
    "Wyśmiali mnie na zebraniu.",
  ],
);
b.tf(
  "es-c1-u6b-muerto-de",
  "connect",
  "Estoy muerto de sueño znaczy „padam ze zmęczenia, strasznie chce mi się spać”.",
  "Muerto de + stan.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u6b-acordarse",
  "structure",
  "„Nie pamiętam jego nazwiska.” Które zdanie jest poprawne?",
  "Dwa wzory.",
  ["No me acuerdo de su apellido.", "No acuerdo su apellido.", "No me recuerdo de su apellido."],
);
b.mc(
  "es-c1-u6b-acordar",
  "structure",
  "W którym zdaniu chodzi o ustalenie, a nie o pamięć?",
  "Acordar bez se.",
  [
    "Acordamos vernos en septiembre.",
    "Nos acordamos de aquel septiembre.",
    "¿Te acuerdas de septiembre?",
  ],
);
b.mc(
  "es-c1-u6b-negarse",
  "structure",
  "„Odmówił zapłacenia rachunku.” Co wybierasz?",
  "Odmowa działania.",
  ["Se negó a pagar la cuenta.", "Negó pagar la cuenta.", "Se negó de pagar la cuenta."],
);
b.mc("es-c1-u6b-negar", "structure", "Co znaczy Negó haber copiado?", "Negar.", [
  "Zaprzeczył, że ściągał.",
  "Odmówił ściągania.",
  "Żałował, że ściągał.",
]);
b.mc(
  "es-c1-u6b-parecerse",
  "structure",
  "„Jesteś podobna do swojej babci.” Co wybierasz?",
  "Podobieństwo.",
  ["Te pareces a tu abuela.", "Pareces a tu abuela.", "Te pareces con tu abuela."],
);
b.mc(
  "es-c1-u6b-tratarse",
  "structure",
  "Które zdanie jest poprawne?",
  "Bez podmiotu, zawsze w lp.",
  [
    "Se trata de dos problemas distintos.",
    "Se tratan de dos problemas distintos.",
    "Tratan de dos problemas distintos el asunto.",
  ],
);
b.mc(
  "es-c1-u6b-tratar-film",
  "structure",
  "„Film opowiada o dwóch siostrach.” Co wybierasz?",
  "Jest podmiot.",
  [
    "La película trata de dos hermanas.",
    "La película se trata de dos hermanas.",
    "La película trata a dos hermanas.",
  ],
);
b.match(
  "es-c1-u6b-match-pairs",
  "structure",
  "Połącz czasownik z jego znaczeniem.",
  "Przyimek zmienia sens.",
  [
    ["contar con alguien", "liczyć na kogoś"],
    ["quedar en algo", "ustalić coś"],
    ["tratar de hacer algo", "próbować coś zrobić"],
    ["parecerse a alguien", "być podobnym do kogoś"],
  ],
);
b.gap(
  "es-c1-u6b-gap-prep",
  "structure",
  "Uzupełnij przyimkami: a, con, de, en.",
  "Znaczenie zależy od przyimka.",
  "He quedado ___ Marta a las ocho. Quedamos ___ repartir los gastos. Se negó ___ contestar. No me acuerdo ___ nada.",
  [["con"], ["en"], ["a"], ["de"]],
);
b.gap(
  "es-c1-u6b-gap-adjectives",
  "structure",
  "Uzupełnij przyimkami przy przymiotnikach: de, por, con.",
  "Orgulloso, loco, enfadado.",
  "Mis padres están orgullosos ___ mí. Mi hijo está loco ___ los trenes. ¿Sigues enfadada ___ tu hermana?",
  [["de"], ["por"], ["con"]],
);
b.tf(
  "es-c1-u6b-contar-con",
  "structure",
  "No contaba con verla allí znaczy „nie spodziewałam się jej tam zobaczyć”.",
  "Drugie znaczenie contar con.",
  true,
);
b.order(
  "es-c1-u6b-order-quedar",
  "structure",
  "Ułóż: Umówiłyśmy się, że raz w miesiącu zjemy razem obiad.",
  "Quedar en + bezokolicznik.",
  ["Hemos quedado", "en comer juntas", "una vez", "al mes."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u6b-recordar-to-acordarse",
  "transform",
  "Przepisz z acordarse: ¿Recuerdas aquella noche?",
  "Acordarse de.",
  ["¿Te acuerdas de aquella noche?"],
);
b.ta(
  "es-c1-u6b-to-negarse",
  "transform",
  "Przepisz z negarse: Dijo que no quería firmar el documento.",
  "Negarse a + bezokolicznik.",
  ["Se negó a firmar el documento."],
);
b.ta(
  "es-c1-u6b-to-tratar-de",
  "transform",
  "Przepisz z tratar: Intentamos llegar a tiempo.",
  "Tratar de + bezokolicznik.",
  ["Tratamos de llegar a tiempo."],
);
b.ta(
  "es-c1-u6b-fix-tratar",
  "transform",
  "Popraw błąd: El artículo se trata de la amistad.",
  "Artykuł jest podmiotem.",
  ["El artículo trata de la amistad.", "El artículo trata sobre la amistad."],
);
b.ta(
  "es-c1-u6b-translate-parecerse",
  "transform",
  "Powiedz po hiszpańsku: Moja córka jest podobna do mojego brata.",
  "Parecerse a.",
  ["Mi hija se parece a mi hermano."],
);
b.ta(
  "es-c1-u6b-translate-harta",
  "transform",
  "Powiedz po hiszpańsku (mówi kobieta): Mam dość czekania.",
  "Harto de + bezokolicznik.",
  ["Estoy harta de esperar."],
);
// SONAR
b.mc(
  "es-c1-u6b-sound-negue",
  "sound",
  "Jak brzmi me negué a hablar w naturalnej mowie?",
  "a + ha zlewają się.",
  ["[me-ne-GE-a-BLAR]", "[me-ne-GUE-a-ha-BLAR]", "[me-NE-ge-a-cha-BLAR]"],
);
b.mc(
  "es-c1-u6b-sound-mi",
  "sound",
  "Dlaczego w ¿Te acuerdas de mí? piszemy mí z kreską?",
  "Dwa różne mi.",
  ["Bo to zaimek „mnie”, a nie „mój”.", "Bo stoi w pytaniu.", "Bo tak pisze się każde mi."],
);
b.tf(
  "es-c1-u6b-sound-risa",
  "sound",
  "Na początku słowa risa wymawiasz mocne, wielokrotnie drżące r, jak w perro.",
  "R na początku słowa.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u6b-culture-topics",
  "culture",
  "Tekst: o czym nikt nie rozmawia na kolacji klasowej?",
  "Lo curioso…",
  [
    "O tym, czego nauczył się na lekcjach.",
    "O nauczycielu, którego się bali.",
    "O tym, kto był w kim zakochany.",
  ],
);
b.mc(
  "es-c1-u6b-culture-pretend",
  "culture",
  "Tekst: co robią wszyscy przez pierwsze dziesięć minut?",
  "Fingen.",
  ["Udają, że wszystkich pamiętają.", "Oglądają stare zdjęcia.", "Zamawiają jedzenie w ciszy."],
);
b.tf(
  "es-c1-u6b-culture-quedar",
  "culture",
  "Żeby zaproponować spotkanie, Hiszpanowi wystarczy jedno słowo: ¿Quedamos?",
  "Życie towarzyskie.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u6b-write-reunion",
  "express",
  "Opowiedz o spotkaniu z kimś, kogo nie widziałeś od lat. Użyj co najmniej pięciu z tych czasowników: acordarse de, parecerse a, negarse a, tratar de, tratarse de, contar con, quedar en / con.",
  "Sprawdź: se i de przy acordarse, a przy parecerse i negarse, se trata w liczbie pojedynczej, quedar con (osoba) i quedar en (ustalenie), czasy przeszłe.",
  "El mes pasado me encontré en el tren con Marek, un compañero del colegio. Al principio no me acordaba de su nombre, pero se parece tanto a su hermano que al final caí. Yo no contaba con verlo en Valencia. Tratamos de hablar de todo en veinte minutos: el trabajo, los hijos, los profesores. Le pregunté por una vieja discusión y se negó a contestar, pero se reía. Hemos quedado en escribirnos y el sábado he quedado con él para comer.",
  ["pięć czasowników", "przyimki", "czasy przeszłe"],
  50,
  120,
  9,
);
b.write(
  "es-c1-u6b-write-feelings",
  "express",
  "Napisz krótką wiadomość do przyjaciela, z którym się pokłóciłeś, i zaproponuj zgodę. Użyj orgulloso de / harto de / enfadado con, negarse a albo tratar de oraz quedar.",
  "Sprawdź: przymiotnik z właściwym przyimkiem, bezokolicznik po negarse a i tratar de, propozycja spotkania z quedar, ciepły ton.",
  "Hola, Dani: Estoy harta de este silencio. No estoy enfadada contigo, de verdad. El otro día traté de llamarte, pero me dio vergüenza. Me acuerdo mucho de nuestras tardes en la playa y no quiero que se acaben por una tontería. ¿Quedamos el viernes y lo hablamos? Yo invito. Un abrazo, Ola.",
  ["przyimki", "propozycja", "ton"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u6-reunion.webp",
    prompt:
      "A lively class reunion dinner in a Spanish restaurant at night: two women in their late fifties hug and laugh with tears in their eyes in the foreground, one with short grey hair and glasses, the other with long dark hair, behind them a long table of men and women of the same age with wine glasses and tapas, one bald man smiling at them, warm light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 6B", b.save(), "unit 6 total", renumber(6, C1));
