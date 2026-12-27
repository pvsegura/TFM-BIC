// Spanish for Polish speakers — C2 unit 6A (Yo no he dicho nada: hints, presuppositions, cancellable implicatures,
// contrastive stress) exercises.
//   node infrastructure/content-authoring/c2-unit-6a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u6-pot.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(6, "es-c2-unit-6-implied", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u6a-listen-practical",
  "perceive",
  "Dialog: co naprawdę znaczyło „qué práctica”?",
  "De un paraguas, sí.",
  ["Rozczarowanie prezentem", "Szczery zachwyt", "Prośbę o drugi garnek"],
);
b.mc(
  "es-c2-u6a-listen-window",
  "perceive",
  "Dialog: po co Rosa pochwaliła wystawę jubilera?",
  "Aluzja numer jeden.",
  ["Żeby zasugerować prezent", "Bo projektuje wystawy", "Żeby skrytykować światło"],
);
b.mc(
  "es-c2-u6a-listen-hasta",
  "perceive",
  "Dialog: co „hasta Vicente” mówi o Carlosie?",
  "Kto jest niżej?",
  [
    "Że wypada gorzej niż roztargniony szwagier",
    "Że jest lepszy od szwagra",
    "Że przyjaźni się ze szwagrem",
  ],
);
b.mc("es-c2-u6a-listen-deny", "perceive", "Dialog: jak Rosa się broni?", "Formalnie ma rację.", [
  "Nigdy nie wymówiła słowa kolczyki.",
  "Mówi, że zapomniała.",
  "Przyznaje się do wszystkiego.",
]);
b.mc("es-c2-u6a-listen-bread", "perceive", "Dialog: dokąd idzie Carlos?", "El pan está carísimo.", [
  "Do jubilera",
  "Do piekarni",
  "Do szwagra",
]);
b.tf(
  "es-c2-u6a-listen-two",
  "perceive",
  "Dialog: Ola podaje godzinę zamknięcia sklepu zupełnie bez celu.",
  "Lo digo por decir.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u6a-match-hints",
  "connect",
  "Połącz wyrażenie z sytuacją.",
  "Kto mówi, kto łapie?",
  [
    ["soltar una indirecta", "ktoś rzuca aluzję"],
    ["pillar la indirecta", "ktoś ją rozumie"],
    ["darse por aludido", "ktoś bierze to do siebie"],
    ["hacerse el sueco", "ktoś udaje, że nie rozumie"],
  ],
);
b.mc(
  "es-c2-u6a-segundas",
  "connect",
  "Tu comentario iba con segundas. Co zarzucono rozmówcy?",
  "Doble fondo.",
  ["Ukryty podtekst", "Powtarzanie się", "Spóźnioną odpowiedź"],
);
b.mc(
  "es-c2-u6a-insinuarse",
  "connect",
  "Se insinuó al camarero. Co zrobiła?",
  "Czasownik zwrotny.",
  ["Zalecała się do niego", "Zasugerowała mu napiwek", "Przedstawiła się"],
);
b.mc("es-c2-u6a-proverb", "connect", "A buen entendedor, ___.", "Mądrej głowie…", [
  "pocas palabras bastan",
  "muchas palabras sobran",
  "todo se le dice",
]);
// ESTRUCTURAR
b.mc(
  "es-c2-u6a-presup-1",
  "structure",
  "Marta ya no come carne. Co zdanie zakłada?",
  "Przemycona przeszłość.",
  ["Że dawniej jadła mięso", "Że nigdy nie jadła mięsa", "Że wkrótce zacznie"],
);
b.mc(
  "es-c2-u6a-presup-2",
  "structure",
  "Han vuelto a subir el alquiler. Co wiemy na pewno?",
  "Volver a.",
  ["Że to nie pierwsza podwyżka", "Że to pierwsza podwyżka", "Że wrócili właściciele"],
);
b.mc(
  "es-c2-u6a-negation",
  "structure",
  "Luis no ha dejado de fumar. Co zostaje mimo zaprzeczenia?",
  "Założenie przetrwa.",
  ["Że Luis palił", "Że Luis rzucił palenie", "Że Luis nigdy nie palił"],
);
b.mc(
  "es-c2-u6a-some",
  "structure",
  "Aprobé algunos exámenes. Co sugeruję?",
  "Gdyby wszystkie, powiedziałbym.",
  ["Że nie wszystkie zdałem", "Że wszystkie zdałem", "Że żadnego nie zdałem"],
);
b.mc(
  "es-c2-u6a-cancel",
  "structure",
  "Które dopowiedzenie odwołuje sugestię? La portada es preciosa…",
  "Można się wycofać.",
  ["y la historia, todavía mejor.", "y el papel, suave.", "y no digo más."],
);
b.mc(
  "es-c2-u6a-pero",
  "structure",
  "Es joven, pero responsable. Jakie uprzedzenie przemyca pero?",
  "Kontrast.",
  [
    "Młodzi zwykle nie są odpowiedzialni",
    "Odpowiedzialni są starzy i mądrzy",
    "Młodość zależy od pracy",
  ],
);
b.mc("es-c2-u6a-trap", "structure", "Które pytanie jest pułapką?", "Każda odpowiedź potwierdza.", [
  "¿Ya no engañas en las cartas?",
  "¿Juegas a las cartas?",
  "¿Dónde están las cartas?",
]);
b.mc(
  "es-c2-u6a-intent",
  "structure",
  "—¿Sabes dónde está la estación? Jaka odpowiedź trafia w intencję?",
  "Nie w formę.",
  ["—Sí, la segunda a la derecha.", "—Sí, lo sé.", "—Sé muchas cosas."],
);
b.match("es-c2-u6a-match-hidden", "structure", "Połącz zdanie z tym, co przemyca.", "Małe słowa.", [
  ["Por fin has llamado.", "Długo czekałam."],
  ["Hoy has cocinado bien.", "Zwykle gotujesz gorzej."],
  ["Al menos no llovió.", "Reszta się nie udała."],
  ["Hasta yo lo entendí.", "To było bardzo łatwe."],
]);
b.gap(
  "es-c2-u6a-gap-words",
  "structure",
  "Wstaw: hasta, por fin, ya no.",
  "Każde coś przemyca.",
  "___ has llegado, llevo una hora aquí. ___ el perro se ha dormido. Se ve que ___ usas reloj.",
  [["Por fin"], ["Hasta"], ["ya no"]],
);
b.gap(
  "es-c2-u6a-gap-verbs",
  "structure",
  "Wstaw indefinido: insinuar (yo), dejar caer (ella), darse (él).",
  "Kto komu?",
  "Le ___ que era tarde. Ella ___ caer que tenía sueño. Él no se ___ por aludido.",
  [["insinué"], ["dejó"], ["dio"]],
);
b.tf(
  "es-c2-u6a-presup-vs",
  "structure",
  "Założenie ukryte w por fin odwołuje się równie łatwo jak sugestię z okładką.",
  "Trudniej.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u6a-direct-1",
  "transform",
  "Powiedz wprost i uprzejmie, z poder (tú): ¡Qué frío hace aquí! (ventana)",
  "Pytanie-prośba.",
  [
    "¿Puedes cerrar la ventana?",
    "¿Podrías cerrar la ventana?",
    "¿Puedes cerrar la ventana, por favor?",
    "¿Podrías cerrar la ventana, por favor?",
  ],
);
b.ta(
  "es-c2-u6a-smuggle-1",
  "transform",
  "Przemyć przeszłość, z ya no: Antes Carlos fumaba. Ahora no fuma.",
  "Jedno zdanie zamiast dwóch.",
  ["Carlos ya no fuma."],
);
b.ta(
  "es-c2-u6a-smuggle-2",
  "transform",
  "Przemyć powtórkę, z volver a (perfecto): Ha perdido otra vez las llaves.",
  "Peryfraza.",
  ["Ha vuelto a perder las llaves."],
);
b.ta(
  "es-c2-u6a-smuggle-3",
  "transform",
  "Dodaj jedno słowo: nikt nie spodziewał się tego po Pablu. Pablo lloró.",
  "Na początku zdania.",
  ["Hasta Pablo lloró.", "Incluso Pablo lloró."],
);
b.ta(
  "es-c2-u6a-neutral",
  "transform",
  "Usuń wyrzut, zostaw fakt: Por fin has fregado los platos.",
  "Zniknie jedno wyrażenie.",
  ["Has fregado los platos."],
);
b.ta(
  "es-c2-u6a-report",
  "transform",
  "Zrelacjonuj z dejar caer que (ella, indefinido + imperfecto): «Mañana madrugo».",
  "Bez następnego dnia: użyj al día siguiente na końcu.",
  ["Dejó caer que madrugaba al día siguiente."],
);
// SONAR
b.mc("es-c2-u6a-sound-yo", "sound", "YO no he dicho eso. Co sugeruje nacisk?", "Kontrast osób.", [
  "Powiedział to ktoś inny",
  "Powiedziałam coś innego",
  "Tylko to zasugerowałam",
]);
b.mc(
  "es-c2-u6a-sound-dicho",
  "sound",
  "Yo no he DICHO eso. Co sugeruje nacisk?",
  "Kontrast czynności.",
  ["Dałam to tylko do zrozumienia", "Ktoś inny to powiedział", "Nie znam tego słowa"],
);
b.tf(
  "es-c2-u6a-sound-hard",
  "sound",
  "Im mocniejszy nacisk, tym delikatniejsza aluzja.",
  "Zarzut.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u6a-culture-trumpet",
  "culture",
  "List: dlaczego para z drugiego piętra się wyprowadziła?",
  "Ninguna relación… czyżby?",
  ["Zapewne przez trąbkę", "Z powodu czynszu", "Bo kupiła dom"],
);
b.mc(
  "es-c2-u6a-culture-lucky",
  "culture",
  "List: co znaczy zdanie o szczęściu i płaceniu na czas?",
  "Muy afortunada.",
  [
    "Że lokator raczej nie płaci w terminie",
    "Że lokator płaci z góry",
    "Że właścicielka wygra w loterii",
  ],
);
b.tf(
  "es-c2-u6a-culture-knees",
  "culture",
  "Bueno, pues nada… i klepnięcie w kolana zapowiada koniec wizyty.",
  "A potem drugi akt w drzwiach.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u6a-write-reference",
  "express",
  "Napisz list polecający dla fatalnego kucharza, kelnera albo współlokatora. Nie wolno ci napisać nic złego: czytelnik ma się wszystkiego domyślić.",
  "Sprawdź: żadnej wprost krytyki, chwalisz rzeczy nieistotne, jedno zdanie dwuznaczne.",
  "Estimado señor: Con sumo gusto le hablo de Julián, que cocinó en nuestro restaurante durante once días. Su delantal estaba siempre impecable, y le aseguro que en su oficio eso llama la atención. Es un hombre creativo: nunca sirvió dos veces el mismo arroz, por más que los clientes hubieran pedido el mismo. Tiene, además, muy buena relación con los bomberos del barrio, que lo saludan por su nombre. Desde que se fue, la cocina ya no es la misma. No creo que encuentre usted a nadie como él. Atentamente, Nuria Ferrer",
  ["sugestia zamiast krytyki", "ton listu", "precyzja"],
  60,
  160,
  10,
);
b.write(
  "es-c2-u6a-write-guest",
  "express",
  "Gość siedzi u ciebie od sześciu godzin. Napisz krótki dialog: trzy coraz wyraźniejsze aluzje, których gość nie łapie, i na końcu uprzejme zdanie bez ogródek.",
  "Sprawdź: stopniowanie, gość odpowiada na formę, nie na intencję, koniec jest życzliwy.",
  "—Uf, qué tarde se ha hecho. —¿Tarde? ¡Si en verano a estas horas aún es de día! // —Mañana madrugo, ¿sabes? —Yo no. Qué suerte tengo. // —Bueno, pues nada… Voy a ir recogiendo los vasos. —Perfecto, así hay sitio para el parchís. // —Vicente, me ha encantado que vinieras, de verdad. Pero estoy muerta de sueño y necesito acostarme. ¿Te llamo un taxi? —¡Mujer, haberlo dicho antes!",
  ["stopniowanie", "komizm", "uprzejmość"],
  45,
  140,
  10,
);
planImages([
  {
    asset: "c2-u6-pot.webp",
    prompt:
      "Morning in a Spanish kitchen: a woman of about fifty with an ironic calm expression pours coffee next to a huge shiny new cooking pot with a red ribbon on it, a man in his late forties looks at the pot with dawning horror, a young blonde woman hides a smile behind a cup, sunlight, comic domestic mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 6A", b.save(), "unit 6 total", renumber(6, C2));
