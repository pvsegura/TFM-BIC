// Spanish for Polish speakers — B1 unit 6A (¿Qué harías tú?: imaginary situations, conditional, advice) exercises.
//   node infrastructure/content-authoring/b1-unit-6a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u6-lottery.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(6, "es-b1-unit-6-imagine", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u6a-listen-ticket",
  "perceive",
  "Dialog: co kupił Javier?",
  "He comprado un décimo de Navidad para los cuatro.",
  ["Los świątecznej loterii dla czwórki przyjaciół.", "Bilety na koncert.", "Prezenty świąteczne."],
);
b.mc(
  "es-b1-u6a-listen-javier",
  "perceive",
  "Dialog: co najpierw chce zrobić Javier z wygraną?",
  "Yo dejaría el trabajo mañana mismo.",
  ["Rzucić pracę.", "Kupić mieszkanie.", "Spłacić kredyt rodziców."],
);
b.tf(
  "es-b1-u6a-listen-ola",
  "perceive",
  "Dialog: Ola wydałaby wszystkie pieniądze na podróże.",
  "Yo creo que lo guardaría casi todo en el banco.",
  false,
);
b.mc(
  "es-b1-u6a-listen-piotr",
  "perceive",
  "Dialog: co zrobiłby Piotr?",
  "Yo pagaría la hipoteca de mis padres.",
  ["Spłaciłby kredyt hipoteczny rodziców.", "Pojechałby na Bali.", "Zrobiłby imprezę."],
);
b.mc(
  "es-b1-u6a-listen-prize",
  "perceive",
  "Dialog: co wygrali 22 grudnia?",
  "Nos ha tocado el reintegro: veinte euros.",
  ["Zwrot dwudziestu euro.", "Główną wygraną.", "Nic."],
);
b.mc(
  "es-b1-u6a-listen-end",
  "perceive",
  "Dialog: co Javier zrobi z pięcioma euro?",
  "Compraría otro décimo para el sorteo del Niño.",
  ["Kupi kolejny los.", "Postawi wszystkim kawę.", "Odłoży je do banku."],
);
// CONECTAR
b.match(
  "es-b1-u6a-match-dreams",
  "connect",
  "Połącz zdania z tłumaczeniem.",
  "Marzenia w condicional.",
  [
    ["Dejaría el trabajo.", "Rzuciłbym pracę."],
    ["Me compraría una casa.", "Kupiłbym sobie dom."],
    ["Lo guardaría en el banco.", "Odłożyłbym to w banku."],
    ["No sabría qué hacer.", "Nie wiedziałbym, co robić."],
  ],
);
b.match(
  "es-b1-u6a-match-lottery",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo loterii.",
  [
    ["el décimo", "kupon losu"],
    ["el Gordo", "główna wygrana"],
    ["el reintegro", "zwrot ceny losu"],
    ["Hacienda", "urząd skarbowy"],
  ],
);
b.mc(
  "es-b1-u6a-tocar",
  "connect",
  "„Wygrałem na loterii.” Co wybierasz?",
  "Loteria cię „dotyka”: tocar.",
  ["Me ha tocado la lotería.", "He tocado la lotería.", "He ganado a la lotería."],
);
b.mc("es-b1-u6a-ojo", "connect", "Co znaczy Ojo! w rozmowie?", "Dosłownie „oko”.", [
  "Uwaga!",
  "Patrz, jak ładnie!",
  "Dobranoc!",
]);
// ESTRUCTURAR
b.gap(
  "es-b1-u6a-gap-regular",
  "structure",
  "Uzupełnij condicional: viajar (yo), vivir (tú), comprar (nosotros), volver (ellos).",
  "Cały bezokolicznik + -ía.",
  "Yo ___ por Asia. Tú no ___ ni tres años en Madrid. Nosotros ___ una casa. Ellos ___ sin un euro.",
  [["viajaría"], ["vivirías"], ["compraríamos"], ["volverían"]],
);
b.gap(
  "es-b1-u6a-gap-irregular",
  "structure",
  "Uzupełnij condicional: tener (nosotros), hacer (tú), poder (vosotros), salir (yo).",
  "Ten sam temat co w czasie przyszłym.",
  "___ un poco menos. ¿Qué ___ tú? ___ hacer una fiesta. Yo no ___ de casa.",
  [["Tendríamos", "tendríamos"], ["harías"], ["Podríais", "podríais"], ["saldría"]],
);
b.match(
  "es-b1-u6a-match-stems",
  "connect",
  "Połącz bezokolicznik z formą condicional (yo).",
  "Tematy nieregularne.",
  [
    ["decir", "diría"],
    ["saber", "sabría"],
    ["poner", "pondría"],
    ["venir", "vendría"],
    ["querer", "querría"],
  ],
);
b.mc(
  "es-b1-u6a-advice",
  "structure",
  "„Na twoim miejscu przyjąłbym tę pracę.” Co wybierasz?",
  "Rada w sytuacji wyobrażonej: condicional.",
  [
    "Yo que tú, aceptaría el trabajo.",
    "Yo que tú, acepto el trabajo.",
    "Yo que tú, aceptaré el trabajo.",
  ],
);
b.mc(
  "es-b1-u6a-future-vs-cond",
  "structure",
  "„Co byś zrobił z milionem?” Co wybierasz?",
  "Haré to czas przyszły.",
  ["¿Qué harías con un millón?", "¿Qué harás con un millón?", "¿Qué hacías con un millón?"],
);
b.mc(
  "es-b1-u6a-imperfect-vs-cond",
  "structure",
  "„Mógłbym ci pomóc, jeśli chcesz.” Co wybierasz?",
  "Podía znaczy „mogłem”.",
  ["Podría ayudarte, si quieres.", "Podía ayudarte, si quieres.", "Puedría ayudarte, si quieres."],
);
b.gap(
  "es-b1-u6a-gap-imagine",
  "structure",
  "Uzupełnij: con, sin, en.",
  "Wyobrażasz sobie sytuację bez gdyby.",
  "___ un millón, me compraría una casa. ___ móvil, no sabría vivir. ___ una isla desierta, me aburriría.",
  [
    ["Con", "con"],
    ["Sin", "sin"],
    ["En", "en"],
  ],
);
b.tf(
  "es-b1-u6a-gender",
  "structure",
  "Kobieta mówi viajaría, a mężczyzna viajaríe.",
  "Jedna forma dla obu: viajaría.",
  false,
);
b.order(
  "es-b1-u6a-order-advice",
  "structure",
  "Ułóż: Na twoim miejscu nic bym nie mówił.",
  "Najpierw formuła, potem condicional.",
  ["Yo", "en tu lugar,", "no", "diría", "nada."],
);
b.mc(
  "es-b1-u6a-propose",
  "structure",
  "Proponujesz przyjaciołom: „Moglibyśmy zrobić imprezę.” Co wybierasz?",
  "Poder w condicional, forma nosotros.",
  ["Podríamos hacer una fiesta.", "Podemos hicimos una fiesta.", "Podíamos a hacer una fiesta."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u6a-translate-no-idea",
  "transform",
  "Napisz po hiszpańsku: Nie wiedziałabym, co robić.",
  "Saber → sabría.",
  ["No sabría qué hacer."],
);
b.ta(
  "es-b1-u6a-to-advice",
  "transform",
  "Zamień na radę z Yo que tú: Tienes que llamarla.",
  "Yo que tú + condicional, osoba yo.",
  ["Yo que tú, la llamaría.", "Yo que tú la llamaría."],
);
b.ta(
  "es-b1-u6a-translate-island",
  "transform",
  "Napisz po hiszpańsku: Na bezludnej wyspie nudziłbym się. (zacznij od En)",
  "Aburrirse → me aburriría.",
  ["En una isla desierta, me aburriría.", "En una isla desierta me aburriría."],
);
b.ta(
  "es-b1-u6a-to-conditional",
  "transform",
  "Zamień plan na marzenie w condicional: Voy a viajar por Sudamérica.",
  "Ir a + bezokolicznik → condicional.",
  ["Viajaría por Sudamérica."],
);
b.ta(
  "es-b1-u6a-translate-what",
  "transform",
  "Napisz po hiszpańsku: Co powiedziałbyś na moim miejscu?",
  "Decir → diría; en mi lugar.",
  ["¿Qué dirías en mi lugar?", "¿Qué dirías tú en mi lugar?"],
);
b.ta(
  "es-b1-u6a-translate-should",
  "transform",
  "Napisz po hiszpańsku: Powinieneś to przemyśleć.",
  "Deber w condicional + bezokolicznik.",
  ["Deberías pensarlo.", "Lo deberías pensar."],
);
b.ta(
  "es-b1-u6a-translate-without",
  "transform",
  "Napisz po hiszpańsku: Bez telefonu nie mógłbym żyć. (zacznij od Sin)",
  "Poder → podría.",
  [
    "Sin móvil, no podría vivir.",
    "Sin móvil no podría vivir.",
    "Sin teléfono, no podría vivir.",
    "Sin teléfono no podría vivir.",
  ],
);
b.gap(
  "es-b1-u6a-gap-dialogue",
  "structure",
  "Uzupełnij condicional: hacer (vosotros), dejar (yo), ir (yo), volver (tú).",
  "Marzenia i odpowiedź z przekąsem.",
  "¿Qué ___ con el dinero? Yo ___ el trabajo y me ___ a Bali. Y tú ___ sin un euro.",
  [["haríais"], ["dejaría"], ["iría"], ["volverías"]],
);
// SONAR
b.mc(
  "es-b1-u6a-sound-pair",
  "sound",
  "Słyszysz: comería. Co to znaczy?",
  "Przed -ía stoi r: to condicional.",
  ["Zjadłbym.", "Jadłem.", "Zjem."],
);
b.mc(
  "es-b1-u6a-sound-stress",
  "sound",
  "Gdzie pada akcent w tendría?",
  "Akcent na í: dwie oddzielne sylaby i-a.",
  ["ten-DRÍ-a", "TEN-dria", "ten-dri-A"],
);
b.tf(
  "es-b1-u6a-sound-j",
  "sound",
  "W haría między i a wymawiasz polskie „j”: harja.",
  "Í i a to dwie sylaby: ha-RÍ-a.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u6a-culture-date",
  "culture",
  "Kiedy odbywa się świąteczne losowanie w Hiszpanii?",
  "Dzieci z San Ildefonso śpiewają numery.",
  ["22 grudnia.", "24 grudnia.", "6 stycznia."],
);
b.mc(
  "es-b1-u6a-culture-shared",
  "culture",
  "Jak Hiszpanie zwykle kupują świąteczny los?",
  "W pracy, w barze, w rodzinie.",
  ["Razem z innymi.", "Tylko przez internet.", "Tylko dzieci."],
);
b.tf(
  "es-b1-u6a-read-carmen",
  "culture",
  "Tekst ¿Qué harías con un año libre?: Carmen zmieniłaby całe swoje życie.",
  "Yo haría lo mismo que hago ahora.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u6a-write-year",
  "express",
  "Odpowiedz na ankietę: co zrobiłbyś z rokiem wolnego?",
  "Sprawdź: co najmniej sześć form condicional, w tym trzy nieregularne, i jedno zdanie z con albo sin.",
  "Con un año libre, primero me iría a Galicia a hacer el Camino de Santiago. Después viajaría a Argentina, porque tengo una amiga en Buenos Aires. Allí podría aprender a bailar tango. También tendría tiempo para leer todos los libros que tengo en casa. Sin trabajo y sin despertador, dormiría ocho horas cada noche. Y al final, creo que volvería a casa con muchas ganas de trabajar. Bueno, no sé si con muchas.",
  ["seis form condicional", "trzy nieregularne", "con / sin", "zakończenie"],
  50,
  130,
  9,
);
b.write(
  "es-b1-u6a-write-advice",
  "express",
  "Kolega dostał pracę w innym mieście, ale nie chce zostawiać przyjaciół. Napisz mu wiadomość z radami.",
  "Sprawdź: yo que tú, yo en tu lugar, deberías / podrías i co najmniej jedno zdanie o tym, co ty byś zrobił.",
  "¡Enhorabuena por el trabajo! Yo que tú, lo aceptaría sin pensarlo mucho. Es una oportunidad muy buena y no vas a tener otra igual. Yo en tu lugar, hablaría primero con tus amigos: seguro que se alegran por ti. Además, podrías volver los fines de semana, y nosotros podríamos ir a verte. Deberías pensar también en el sueldo. Yo, con ese sueldo, me compraría un piso.",
  ["yo que tú", "yo en tu lugar", "deberías / podrías", "twoje zdanie"],
  45,
  120,
  9,
);
console.log("B1 6A", b.save(), "unit 6 total", renumber(6, B1));

planImages([
  {
    asset: "b1-u6-lottery.webp",
    prompt:
      "Four young friends at a small table in a cosy Spanish bar at Christmas time, one young man proudly holding up a paper lottery ticket seen from the back, a young woman laughing, a blonde young woman shrugging sceptically, a young man dreaming with his eyes half closed, warm Christmas lights and a small decorated tree in the background, photorealistic colour photograph, no text, no letters, no numbers, no readable tickets, no logos",
  },
]);
