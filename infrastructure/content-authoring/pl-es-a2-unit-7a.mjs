// Polish for Spanish speakers — A2 unit 7A (Prezent dla Kasi: dative and pronouns) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-7a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u7-gift.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(7, "pl-es-a2-unit-7-gift", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u7a-listen-why",
  "perceive",
  "Diálogo: ¿por qué propone Javier la bufanda?",
  "Jest piękny, a Kasi zawsze jest zimno.",
  [
    "Porque es preciosa y Kasia siempre tiene frío.",
    "Porque es barata.",
    "Porque Kasia perdió la suya.",
  ],
);
b.mc(
  "pl-es-a2-u7a-listen-colour",
  "perceive",
  "Diálogo: ¿de qué color compran la bufanda?",
  "Czy jest w kolorze niebieskim? — Tak, proszę bardzo.",
  ["Azul.", "Roja.", "Verde."],
);
b.mc(
  "pl-es-a2-u7a-listen-price",
  "perceive",
  "Diálogo: ¿cuánto cuesta la bufanda?",
  "Kosztuje sto czterdzieści złotych.",
  ["140 esloti.", "104 esloti.", "40 esloti."],
);
b.tf(
  "pl-es-a2-u7a-listen-book",
  "perceive",
  "Diálogo: Kasia quiere el libro de cocina desde hace meses.",
  "Kasia chce ją od miesięcy.",
  true,
);
b.mc(
  "pl-es-a2-u7a-listen-change",
  "perceive",
  "Diálogo: ¿en cuánto tiempo se puede cambiar el regalo?",
  "Z paragonem może go wymienić w ciągu miesiąca.",
  ["En un mes, con el tique.", "En una semana.", "No se puede cambiar."],
);
b.mc(
  "pl-es-a2-u7a-listen-knew",
  "perceive",
  "Diálogo: ¿cómo sabían los chicos qué quería Kasia?",
  "Bo mówiłaś nam o tym dwadzieścia razy.",
  [
    "Kasia lo había dicho veinte veces.",
    "Preguntaron a su madre.",
    "Vieron una lista en internet.",
  ],
);
b.tf(
  "pl-es-a2-u7a-listen-brother",
  "perceive",
  "Diálogo: Kasia ya conoce al hermano de Javier.",
  "Nie, nie znam go. Miło mi!",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u7a-match-gifts",
  "connect",
  "Une cada palabra con su traducción.",
  "Zapakować = envolver; paragon = el tique.",
  [
    ["zapakować", "envolver"],
    ["paragon", "el tique"],
    ["szalik", "la bufanda"],
    ["karta podarunkowa", "la tarjeta regalo"],
    ["zwrócić", "devolver"],
  ],
);
b.match(
  "pl-es-a2-u7a-match-wishes",
  "connect",
  "Une cada felicitación con su traducción.",
  "Felicitaciones y reacciones a un regalo.",
  [
    ["Wszystkiego najlepszego!", "¡Felicidades!"],
    ["Jak miło!", "¡Qué detalle!"],
    ["Nie trzeba było!", "¡No hacía falta!"],
    ["To dla ciebie.", "Esto es para ti."],
  ],
);
b.mc(
  "pl-es-a2-u7a-mc-sto-lat",
  "connect",
  "¿Qué es Sto lat?",
  "La canción de cumpleaños: se desea a la persona vivir cien años.",
  ["La canción de cumpleaños polaca.", "Un pastel típico.", "Un regalo de boda."],
);
b.mc(
  "pl-es-a2-u7a-mc-od",
  "connect",
  "¿Cómo se dice «de parte de Tomek»?",
  "Od + genitivo: od Tomka.",
  ["od Tomka", "dla Tomka", "do Tomka"],
);
b.ta(
  "pl-es-a2-u7a-ta-word-wrap",
  "connect",
  "Escribe en polaco (infinitivo perfectivo): envolver (un regalo).",
  "Zapakować.",
  ["zapakować"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u7a-gap-dative",
  "structure",
  "Completa con el dativo.",
  "Masculino -owi / -u; femenino -e / -i; plural -om.",
  "Kupiłem prezent ___ (Tomek), kwiaty ___ (mama) i czekoladki ___ (rodzice).",
  [["Tomkowi"], ["mamie"], ["rodzicom"]],
);
b.mc(
  "pl-es-a2-u7a-mc-brat",
  "structure",
  "«Le compré una bufanda a mi hermano.» ¿Qué eliges?",
  "Brat → bratu (dativo irregular).",
  ["Kupiłem bratu szalik.", "Kupiłem bratowi szalik.", "Kupiłem brata szalik."],
);
b.gap(
  "pl-es-a2-u7a-gap-pronouns-dat",
  "structure",
  "Completa con mu, jej o im.",
  "A él → mu; a ella → jej; a ellos → im.",
  "Co kupimy Kasi? Kupimy ___ szalik. A Tomkowi? Kupimy ___ książkę. A rodzicom? Kupimy ___ bilety.",
  [["jej"], ["mu"], ["im"]],
);
b.mc(
  "pl-es-a2-u7a-mc-go",
  "structure",
  "«¿La bufanda (szalik)? La compramos.» ¿Qué eliges?",
  "Szalik es masculino → go.",
  ["Szalik? Bierzemy go.", "Szalik? Bierzemy ją.", "Szalik? Bierzemy je."],
);
b.gap(
  "pl-es-a2-u7a-gap-pronouns-acc",
  "structure",
  "Completa con go, ją o je.",
  "Masculino → go; femenino → ją; plural de cosas → je.",
  "Książka? Kasia chce ___. Szalik? Zakładam ___. Kwiaty? Stawiam ___ w wazonie.",
  [["ją"], ["go"], ["je"]],
);
b.mc(
  "pl-es-a2-u7a-mc-pomoc",
  "structure",
  "«Te ayudaré.» ¿Qué frase es correcta?",
  "Pomóc pide dativo: ci.",
  ["Pomogę ci.", "Pomogę cię.", "Pomogę ciebie."],
);
b.mc(
  "pl-es-a2-u7a-mc-order",
  "structure",
  "«Me lo dio Tomek.» ¿Qué orden es natural?",
  "Los pronombres átonos van detrás del verbo: dał mi go.",
  ["Dał mi go Tomek.", "Go mi dał Tomek.", "Mi go Tomek dał."],
);
b.gap(
  "pl-es-a2-u7a-gap-alternation",
  "structure",
  "Completa con el dativo (con alternancia).",
  "Siostra → siostrze; córka → córce; Olga → Oldze.",
  "Kupiłem ___ (siostra) perfumy, ___ (córka) rower, a ___ (Olga) książkę.",
  [["siostrze"], ["córce"], ["Oldze"]],
);
b.order(
  "pl-es-a2-u7a-order-give",
  "structure",
  "Ordena: Se la daré mañana (a ella, la bufanda: szalik).",
  "Dam + jej + go + jutro.",
  ["Dam", "jej", "go", "jutro."],
);
b.order(
  "pl-es-a2-u7a-order-what",
  "structure",
  "Ordena: ¿Qué le compramos (a él)?",
  "Co + mu + kupimy?",
  ["Co", "mu", "kupimy?"],
);
// SONAR
b.mc(
  "pl-es-a2-u7a-sound-siostra",
  "sound",
  "¿Cuál es el dativo de siostra?",
  "R → rz delante de -e: siostrze.",
  ["siostrze", "siostre", "siostrowi"],
);
b.mc(
  "pl-es-a2-u7a-sound-corka",
  "sound",
  "¿Cuál es el dativo de córka?",
  "K → c delante de -e: córce.",
  ["córce", "córke", "córki"],
);
b.tf(
  "pl-es-a2-u7a-sound-olga",
  "sound",
  "El dativo de Olga es Oldze.",
  "Sí: g → dz delante de -e.",
  true,
);
// CULTURA
b.tf(
  "pl-es-a2-u7a-culture-flowers",
  "culture",
  "Cultura: en Polonia se regala un número par de flores.",
  "No: se regala un número impar; los pares se asocian a los funerales.",
  false,
);
b.mc(
  "pl-es-a2-u7a-culture-imieniny",
  "culture",
  "Cultura: ¿qué son las imieniny?",
  "El día del santo o del nombre, que se celebra como un cumpleaños.",
  ["El día del santo o del nombre.", "El día de la boda.", "El fin de las vacaciones."],
);
b.mc(
  "pl-es-a2-u7a-culture-wigilia",
  "culture",
  "Cultura: ¿cuándo se abren los regalos de Navidad en Polonia?",
  "La noche del 24 de diciembre, después de la cena de Wigilia.",
  ["La noche del 24 de diciembre.", "El 6 de enero.", "El 25 por la tarde."],
);
b.mc(
  "pl-es-a2-u7a-reading-roses",
  "culture",
  "Lectura: ¿cuántas rosas compró la autora?",
  "Siedem, bo w Polsce zawsze daje się nieparzystą liczbę kwiatów.",
  ["Siete.", "Seis.", "Doce."],
);
b.tf(
  "pl-es-a2-u7a-reading-drawing",
  "culture",
  "Lectura: el regalo que más le gustó a la tía fue el dibujo de un gato.",
  "Najbardziej podobał jej się prezent od mojego małego kuzyna: narysował dla niej kota.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u7a-translate-what",
  "transform",
  "Escribe en polaco: ¿Qué le compramos (a ella)?",
  "Co jej kupimy?",
  ["Co jej kupimy?", "Co jej kupujemy?"],
);
b.ta(
  "pl-es-a2-u7a-translate-mum",
  "transform",
  "Escribe en polaco (habla un hombre): Le compré flores a mi madre.",
  "Kupiłem mamie kwiaty.",
  ["Kupiłem mamie kwiaty.", "Kupiłem kwiaty mamie."],
);
b.ta(
  "pl-es-a2-u7a-translate-take",
  "transform",
  "Escribe en polaco: ¿El libro (książka)? Lo compro.",
  "Książkę? Biorę ją.",
  ["Książkę? Biorę ją.", "Książkę? Kupuję ją."],
);
b.ta(
  "pl-es-a2-u7a-translate-gave",
  "transform",
  "Escribe en polaco: ¿Quién te lo (szalik) dio?",
  "Kto ci go dał?",
  ["Kto ci go dał?"],
);
b.ta(
  "pl-es-a2-u7a-translate-help",
  "transform",
  "Escribe en polaco: Le ayudaré (a él).",
  "Pomogę mu.",
  ["Pomogę mu."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u7a-write-shop",
  "express",
  "Escribe un diálogo en una tienda: compras un regalo para una amiga, preguntas por el color y el precio, te decides y pides que lo envuelvan. Usa al menos cuatro pronombres.",
  "Comprueba: Czy jest w kolorze…?, Mogę go / ją zobaczyć?, Biorę go / ją, Czy może pani zapakować?, jej / mu…",
  "—Dzień dobry. Szukam prezentu dla przyjaciółki. Czy ta torebka jest w kolorze czarnym? —Tak, proszę bardzo. —Mogę ją zobaczyć? Ile kosztuje? —Dwieście złotych. —Dobrze, biorę ją. Czy może pani ją zapakować? —Oczywiście. —A jeśli jej się nie spodoba, może ją wymienić? —Tak, z paragonem.",
  ["al menos cuatro pronombres", "color y precio", "envolver"],
  35,
  110,
  8,
);
b.write(
  "pl-es-a2-u7a-write-gift",
  "express",
  "Describe el mejor regalo que te han hecho: qué era, quién te lo dio, cuándo y qué hiciste con él.",
  "Najlepszy prezent to był…, dał / dała mi go / ją…, kiedy…, używałem / używałam go / jej…",
  "Najlepszy prezent to był czerwony rower. Dali mi go dziadkowie, kiedy miałam dziesięć lat. Jeździłam nim codziennie do szkoły. Do dziś mam go w garażu u rodziców i nie chcę go sprzedać.",
  ["qué era", "quién te lo dio (pronombres)", "qué hiciste con él"],
  25,
  90,
  6,
);
console.log("7A", b.save(), "unit 7 total", renumber(7, PL));
