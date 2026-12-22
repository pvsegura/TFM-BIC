// Spanish for Polish speakers — C2 unit 7A (Tres minutos, Nuria: the four parts of a speech, independent formal
// subjunctive, writing for the ear, tricolon and pauses) exercises.
//   node infrastructure/content-authoring/c2-unit-7a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u7-speech.png arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "draft" };
const b = kit(7, "es-c2-unit-7-speech", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u7a-listen-lunch",
  "perceive",
  "Dialog: co myśli Yoel o pierwszej wersji?",
  "A la tercera palabra.",
  ["Że usypia od pierwszych słów", "Że jest zbyt śmieszna", "Że obraża władze"],
);
b.mc(
  "es-c2-u7a-listen-core",
  "perceive",
  "Dialog: jaka jest myśl przewodnia Nurii?",
  "Ni un solo día.",
  ["Zawsze można było na nich liczyć.", "Ich chleb jest najtańszy.", "Wojna zniszczyła piekarnię."],
);
b.mc(
  "es-c2-u7a-listen-flour",
  "perceive",
  "Dialog: co stanie się z historią o mące?",
  "Una frase.",
  ["Skróci się do jednego zdania", "Zajmie cztery strony", "Zniknie całkowicie"],
);
b.mc("es-c2-u7a-listen-silence", "perceive", "Dialog: dlaczego Javier ceni ciszę?", "El móvil.", [
  "Tylko ona skupia uwagę na mówcy.",
  "Bo mikrofon się przegrzewa.",
  "Bo Nuria mówi za głośno.",
]);
b.mc(
  "es-c2-u7a-listen-start",
  "perceive",
  "Dialog: kim była pierwsza klientka?",
  "Esto está crudo.",
  ["Przyszłą żoną dziadka", "Konkurentką z naprzeciwka", "Burmistrzynią"],
);
b.tf(
  "es-c2-u7a-listen-honour",
  "perceive",
  "Dialog: Javier uważa, że początek o zaszczycie i dumie jest oryginalny.",
  "Lo dicen todos.",
  false,
);
// CONECTAR
b.match("es-c2-u7a-match-stage", "connect", "Połącz wyrażenie z sytuacją.", "Przy mikrofonie.", [
  ["tomar la palabra", "zaczynasz mówić"],
  ["ceder la palabra", "teraz mówi ktoś inny"],
  ["quedarse en blanco", "zapominasz wszystkiego"],
  ["ir al grano", "pomijasz wstępy"],
]);
b.mc("es-c2-u7a-pronunciar", "connect", "La ministra ___ un discurso breve.", "Nie „robić”.", [
  "pronunció",
  "hizo de",
  "contó",
]);
b.mc("es-c2-u7a-atril", "connect", "Dejó sus papeles en el atril. Gdzie?", "Mebel mówcy.", [
  "Na pulpicie",
  "W szatni",
  "W teczce",
]);
b.mc("es-c2-u7a-hilo", "connect", "Le falta un hilo conductor. Czego brakuje mowie?", "Nitka.", [
  "Myśli przewodniej",
  "Mikrofonu",
  "Zakończenia",
]);
// ESTRUCTURAR
b.mc("es-c2-u7a-exordio", "structure", "Do czego służy exordio?", "Pierwsza minuta.", [
  "Zdobywa uwagę i życzliwość",
  "Odpiera zarzuty",
  "Streszcza wnioski",
]);
b.mc(
  "es-c2-u7a-opening",
  "structure",
  "Które otwarcie najlepiej chwyta uwagę?",
  "Scena, nie protokół.",
  [
    "Mi abuelo tenía una sola camisa y dos trabajos.",
    "Es para mí un honor estar hoy aquí.",
    "Voy a hablar de la historia de mi empresa.",
  ],
);
b.mc("es-c2-u7a-sirvan", "structure", "___ estas palabras de despedida.", "Zgoda z podmiotem.", [
  "Sirvan",
  "Sirva",
  "Sirven",
]);
b.mc("es-c2-u7a-vaya", "structure", "___ por delante que no soy experta.", "Uroczysty wstęp.", [
  "Vaya",
  "Va",
  "Vayan",
]);
b.mc("es-c2-u7a-conste", "structure", "___ que avisé a tiempo.", "Zaznaczam dla porządku.", [
  "Conste",
  "Consta",
  "Consten",
]);
b.mc("es-c2-u7a-order", "structure", "Gdzie ukryć najsłabszy argument?", "Rada retorów.", [
  "W środku",
  "Na samym początku",
  "Na samym końcu",
]);
b.mc(
  "es-c2-u7a-endweight",
  "structure",
  "Które zdanie kończy się najmocniejszym słowem?",
  "Ostatnie zostaje w uchu.",
  [
    "Cuando no quedaba nada, quedaba ella.",
    "Ella quedaba cuando no quedaba nada, por ejemplo.",
    "Quedaba ella, cuando no quedaba nada, digamos.",
  ],
);
b.mc("es-c2-u7a-publico", "structure", "El público ___ en silencio.", "Liczba pojedyncza.", [
  "escuchaba",
  "escuchaban",
  "escuchábamos",
]);
b.match("es-c2-u7a-match-parts", "structure", "Połącz zdanie z częścią mowy.", "Cztery akapity.", [
  ["Permítanme que les cuente un fracaso.", "exordio"],
  ["Todo empezó en un sótano.", "narración"],
  ["Hay tres razones para seguir.", "argumentación"],
  ["Por eso les pido que se queden.", "peroración"],
]);
b.gap(
  "es-c2-u7a-gap-subj",
  "structure",
  "Wstaw subjuntivo: quedar, bastar, servir.",
  "Zgoda z podmiotem.",
  "___ claro que el mérito es del equipo. ___ un dato: cien años. ___ este premio de recuerdo.",
  [["Quede"], ["Baste"], ["Sirva"]],
);
b.gap(
  "es-c2-u7a-gap-prep",
  "structure",
  "Wstaw przyimki.",
  "Stałe połączenia.",
  "Sirvan estas flores ___ homenaje ___ mi maestra. No quisiera terminar ___ nombrarla.",
  [["de"], ["a"], ["sin"]],
);
b.tf(
  "es-c2-u7a-many",
  "structure",
  "Im więcej uroczystych subjuntivos, tym lepsza trzyminutowa mowa.",
  "Jedno wystarczy.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u7a-to-solemn-1",
  "transform",
  "Uroczyście, z Sirva…de: Este libro es un homenaje a mi padre.",
  "Czasownik na początku.",
  ["Sirva este libro de homenaje a mi padre."],
);
b.ta(
  "es-c2-u7a-to-solemn-2",
  "transform",
  "Uroczyście, z Quede: Tiene que estar claro que nadie sobra.",
  "Bez que na początku.",
  ["Quede claro que nadie sobra."],
);
b.ta(
  "es-c2-u7a-to-ear-1",
  "transform",
  "Zapisz dla ucha, w stronie czynnej: La escuela fue construida por mis padres.",
  "Kto działa?",
  ["Mis padres construyeron la escuela."],
);
b.ta(
  "es-c2-u7a-to-polite",
  "transform",
  "Zapisz z Permítanme que: Quiero empezar por una anécdota.",
  "Subjuntivo.",
  ["Permítanme que empiece por una anécdota."],
);
b.ta(
  "es-c2-u7a-to-end",
  "transform",
  "Zapisz z No quisiera terminar sin: Al final doy las gracias a Yoel.",
  "Bezokolicznik.",
  [
    "No quisiera terminar sin dar las gracias a Yoel.",
    "No quisiera terminar sin darle las gracias a Yoel.",
  ],
);
b.order(
  "es-c2-u7a-order-tricolon",
  "transform",
  "Ułóż trójkę rosnącą.",
  "Najdłuższy człon na końcu.",
  ["Lo hicimos", "con harina,", "con paciencia", "y con las manos de mi madre."],
);
// SONAR
b.mc(
  "es-c2-u7a-sound-pause",
  "sound",
  "Co daje pauza PRZED ważnym słowem?",
  "Przed i po to nie to samo.",
  ["Budzi ciekawość", "Pozwala mu wybrzmieć", "Kończy mowę"],
);
b.mc("es-c2-u7a-sound-three", "sound", "Jak brzmi trójka?", "Lądowanie.", [
  "Dwa razy w górę, na końcu w dół",
  "Trzy razy w dół",
  "Raz w dół, dwa razy w górę",
]);
b.tf(
  "es-c2-u7a-sound-laugh",
  "sound",
  "Po żarcie warto od razu mówić dalej, żeby nie tracić czasu.",
  "Śmiech potrzebuje miejsca.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u7a-culture-twenty",
  "culture",
  "Przemówienie: co robiło pierwszych dwudziestu w kolejce?",
  "Hoy hay para veinte.",
  ["Dzieliło się chlebem z resztą", "Sprzedawało swoje miejsce", "Wracało do domu przed świtem"],
);
b.mc(
  "es-c2-u7a-culture-counter",
  "culture",
  "Przemówienie: dlaczego nagroda stanie na ladzie?",
  "Donde ha pasado todo.",
  ["Bo tam toczyło się życie piekarni", "Bo ściana jest krzywa", "Bo jest na sprzedaż"],
);
b.tf(
  "es-c2-u7a-culture-circle",
  "culture",
  "Zakończenie przemówienia wraca do klientki z pierwszego zdania.",
  "Koło się zamyka.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u7a-write-speech",
  "express",
  "Napisz przemówienie na pożegnanie nauczyciela, sąsiada albo kolegi (około minuty mówienia). Cztery części, scena na początku i powrót do niej na końcu, jedna trójka, jedno uroczyste subjuntivo.",
  "Sprawdź: krótkie zdania, konkret zamiast pojęć, przygotowane ostatnie zdanie.",
  "Compañeros: el primer día, don Julián me suspendió. Me devolvió el examen con una sola palabra en rojo: «Mírame». Yo había escrito dos páginas sin levantar la cabeza. // Durante treinta años ha hecho eso con todos. Con los que gritaban, con los que callaban y con los que ya habían decidido marcharse. No enseñaba física. Enseñaba a levantar la cabeza. // Hoy sabemos que un buen profesor se nota tarde, cuando ya no está en clase. Sirvan estas palabras de agradecimiento, aunque lleguen con veinte años de retraso. // Don Julián, aquí tiene mi examen. Esta vez no he escrito nada. Míreme.",
  ["budowa", "rytm", "końcówka"],
  70,
  180,
  13,
);
b.write(
  "es-c2-u7a-write-cut",
  "express",
  "Skróć do około sześćdziesięciu słów i przerób dla ucha: «Es para mí un inmenso honor dirigirme a ustedes con motivo del vigésimo aniversario de nuestra biblioteca, institución que ha contribuido de manera decisiva al desarrollo cultural del barrio y que fue fundada por un grupo de vecinos que carecían de recursos económicos».",
  "Sprawdź: strona czynna, obraz, liczba, ostatnie słowo mocne.",
  "Hace veinte años, once vecinos juntaron sus libros en un garaje. Eran doscientos doce. Faltaba dinero, faltaban estanterías y sobraba humedad. El primer lector tenía ocho años y preguntó si podía quedarse hasta que volviera su madre. Se quedó cuatro horas. Se quedó toda la infancia. Hoy es nuestro bibliotecario. Esto no lo fundó una institución. Lo fundó un garaje abierto.",
  ["zwięzłość", "obrazowość", "rytm"],
  45,
  100,
  7,
);
planImages([
  {
    asset: "c2-u7-speech.png",
    prompt:
      "Award ceremony in a historic Valencian town hall room: a baker in her late fifties in a simple elegant dress stands at a lectern, has put her papers aside and speaks with a calm smile, one hand holding a small loaf of bread, attentive audience of neighbours in the front rows laughing warmly, golden chandelier light, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 7A", b.save(), "unit 7 total", renumber(7, C2));
