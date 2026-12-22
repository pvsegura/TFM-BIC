// Spanish for Polish speakers — C1 unit 12A (final task, the essay: thesis, paragraph, cohesion with dicho / tal /
// ello, cautious claims with tender a / no cabe duda de que, revising a draft) exercises.
//   node infrastructure/content-authoring/c1-unit-12a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u12-essay.png arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "draft" };
const b = kit(12, "es-c1-unit-12-essay", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u12a-listen-first",
  "perceive",
  "Dialog: co profesora Vidal robi z pierwszym zdaniem eseju?",
  "Fuera.",
  ["Skreśla je.", "Chwali je.", "Przenosi je na koniec."],
);
b.mc("es-c1-u12a-listen-thesis", "perceive", "Dialog: jaka jest teza Oli?", "Hablo más alto…", [
  "Po hiszpańsku jest tą samą osobą, tylko odważniejszą.",
  "Po hiszpańsku jest zupełnie inną osobą.",
  "Po hiszpańsku mówi gorzej niż po polsku.",
]);
b.mc(
  "es-c1-u12a-listen-where",
  "perceive",
  "Dialog: jaki błąd popełniła Ola z tezą?",
  "La página dos.",
  ["Podała ją zbyt późno.", "Powtórzyła ją sześć razy.", "Zapisała ją po polsku."],
);
b.mc(
  "es-c1-u12a-listen-example",
  "perceive",
  "Dialog: kto podsuwa brakujący przykład?",
  "Historia z bankiem.",
  ["Carlos", "Nuria", "Amparo"],
);
b.mc(
  "es-c1-u12a-listen-bank",
  "perceive",
  "Dialog: co Ola powiedziała pracownikowi banku?",
  "Que esperara él.",
  ["Że to on ma poczekać", "Że zmienia bank", "Że zgubiła kartę"],
);
b.tf(
  "es-c1-u12a-listen-end",
  "perceive",
  "Dialog: według profesor Vidal zakończenie wnosi zupełnie nową myśl.",
  "Repite la introducción.",
  false,
);
// CONECTAR
b.match("es-c1-u12a-match-vocab", "connect", "Połącz słowa z tłumaczeniem.", "Praca nad tekstem.", [
  ["el borrador", "brudnopis"],
  ["el párrafo", "akapit"],
  ["tachar", "skreślać"],
  ["sobrar", "być zbędnym"],
]);
b.mc(
  "es-c1-u12a-ensayo",
  "connect",
  "Los actores tienen ensayo a las seis. Co mają?",
  "Nie tylko tekst.",
  ["Próbę", "Esej do napisania", "Egzamin ustny"],
);
b.mc("es-c1-u12a-tesis-plural", "connect", "„Dwie sprzeczne tezy” to…", "Liczba mnoga.", [
  "dos tesis contrarias",
  "dos tesises contrarias",
  "dos tesis contrarios",
]);
b.tf(
  "es-c1-u12a-parrafo",
  "connect",
  "Paragraf ustawy to po hiszpańsku zwykle párrafo.",
  "Fałszywy przyjaciel: el artículo.",
  false,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u12a-is-thesis",
  "structure",
  "Które zdanie jest prawdziwą tezą?",
  "Można się z nim nie zgodzić.",
  [
    "Viajar solo enseña más que cualquier máster.",
    "Hay muchas formas de viajar.",
    "En este texto voy a hablar de los viajes.",
  ],
);
b.mc(
  "es-c1-u12a-dicha",
  "structure",
  "Cerraron el parque. ___ decisión molestó a los vecinos.",
  "Bez rodzajnika.",
  ["Dicha", "La dicha", "Dicho"],
);
b.mc(
  "es-c1-u12a-ello",
  "structure",
  "Trabaja mucho. ___ no significa que sea feliz.",
  "Całe poprzednie zdanie.",
  ["Ello", "Él", "Lo"],
);
b.mc(
  "es-c1-u12a-tender",
  "structure",
  "„Mamy skłonność do zapominania dat.”",
  "Przyimek po tender.",
  [
    "Tendemos a olvidar las fechas.",
    "Tendemos de olvidar las fechas.",
    "Tendemos olvidar las fechas.",
  ],
);
b.mc(
  "es-c1-u12a-duda",
  "structure",
  "No cabe duda ___ tiene talento.",
  "Przyimek w starannym tekście.",
  ["de que", "a que", "con que"],
);
b.mc(
  "es-c1-u12a-tal",
  "structure",
  "Nos acusó de mentir. ___ acusación es grave.",
  "„Taki, taka”.",
  ["Tal", "Tan", "Tanto"],
);
b.mc(
  "es-c1-u12a-cautious",
  "structure",
  "Które zdanie najlepiej pasuje do eseju?",
  "Bez przesady.",
  [
    "Los jóvenes suelen leer en el móvil.",
    "Ningún joven ha abierto jamás un libro.",
    "Todos los jóvenes son iguales.",
  ],
);
b.match(
  "es-c1-u12a-match-parts",
  "structure",
  "Połącz część eseju z jej zadaniem.",
  "Po co jest?",
  [
    ["la introducción", "scena i teza"],
    ["el ejemplo", "pokazuje myśl w praktyce"],
    ["la concesión", "przyznaje rację przeciwnikowi"],
    ["la conclusión", "odpowiada: i co z tego?"],
  ],
);
b.gap(
  "es-c1-u12a-gap-cohesion",
  "structure",
  "Uzupełnij: dichos, ello, tal.",
  "Uważaj na rodzaj i liczbę.",
  "Hubo tres cambios. ___ cambios sorprendieron a todos. Nadie protestó, y ___ me extrañó. Nunca había visto ___ calma.",
  [["Dichos"], ["ello"], ["tal"]],
);
b.gap(
  "es-c1-u12a-gap-map",
  "structure",
  "Uzupełnij: bien, lejos, ahí.",
  "Wyrażenia z jednostek 3 i 11.",
  "Si ___ el método es lento, funciona. Exige repetir, de ___ que muchos lo abandonen. ___ de rendirme, yo seguí.",
  [["bien"], ["ahí"], ["Lejos"]],
);
b.tf(
  "es-c1-u12a-announce",
  "structure",
  "En este ensayo voy a hablar de… to najlepszy sposób na przedstawienie tezy.",
  "Zapowiedź to nie pogląd.",
  false,
);
b.order(
  "es-c1-u12a-order-paragraph",
  "structure",
  "Ułóż akapit: myśl, przykład, wniosek, zastrzeżenie.",
  "Dicho esto stoi na końcu.",
  [
    "Leer en voz alta mejora un texto.",
    "Ayer, por ejemplo, encontré así tres errores.",
    "Ello demuestra que el oído corrige mejor que el ojo.",
    "Dicho esto, conviene hacerlo a solas.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-c1-u12a-to-dicha",
  "transform",
  "Usuń powtórzenie, użyj dicho we właściwej formie: Presentaron una ley. La ley protege a los inquilinos. (przepisz drugie zdanie)",
  "Rodzaj żeński.",
  ["Dicha ley protege a los inquilinos."],
);
b.ta(
  "es-c1-u12a-to-tender",
  "transform",
  "Złagodź, użyj tender a: La gente exagera.",
  "Gente jest w liczbie pojedynczej.",
  ["La gente tiende a exagerar."],
);
b.ta(
  "es-c1-u12a-to-duda",
  "transform",
  "Zacznij od No cabe duda: El clima ha cambiado.",
  "De que + indicativo.",
  ["No cabe duda de que el clima ha cambiado."],
);
b.ta(
  "es-c1-u12a-to-ello",
  "transform",
  "Napisz drugie zdanie formalnie, z ello: Vivo sola. Eso no quiere decir que esté triste.",
  "Zmień tylko pierwsze słowo.",
  ["Ello no quiere decir que esté triste."],
);
b.ta(
  "es-c1-u12a-fix-article",
  "transform",
  "Popraw błąd: Los dichos datos son falsos.",
  "Jedno słowo za dużo.",
  ["Dichos datos son falsos."],
);
b.ta(
  "es-c1-u12a-translate-defend",
  "transform",
  "Powiedz po hiszpańsku: Ja bronię odwrotnego poglądu. (użyj lo contrario)",
  "Defender, z zaimkiem.",
  ["Yo defiendo lo contrario.", "Defiendo lo contrario."],
);
// SONAR
b.mc(
  "es-c1-u12a-sound-dicho",
  "sound",
  "Jak brzmi Dicho esto na początku zdania?",
  "Zapowiada zastrzeżenie.",
  ["Głos w górę i pauza", "Głos w dół, bez pauzy", "Cicho, jak nawias na końcu"],
);
b.mc("es-c1-u12a-sound-ello", "sound", "Co odróżnia ello od él w wymowie?", "Druga sylaba.", [
  "Ello ma dwie sylaby, él jedną.",
  "Ello ma akcent na o.",
  "Niczym się nie różnią.",
]);
b.tf(
  "es-c1-u12a-sound-breath",
  "sound",
  "Jeśli przy czytaniu na głos brakuje ci tchu, zdanie może być za długie.",
  "Twój głos jest korektorem.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u12a-culture-window",
  "culture",
  "Esej Oli: do czego porównuje naukę języka?",
  "Zakończenie.",
  ["Do otwarcia kolejnego okna", "Do przeprowadzki", "Do zmiany ubrania"],
);
b.mc(
  "es-c1-u12a-culture-essayist",
  "culture",
  "Kto z tej trójki jest znany z pisania esejów po hiszpańsku?",
  "Myślicielka.",
  ["María Zambrano", "Rafa Nadal", "Montserrat Caballé"],
);
b.tf(
  "es-c1-u12a-culture-i",
  "culture",
  "W hiszpańskim eseju nie wolno pisać w pierwszej osobie.",
  "Unamuno by się zdziwił.",
  false,
);
// EXPRESAR
b.write(
  "es-c1-u12a-write-intro",
  "express",
  "Napisz sam wstęp do eseju „¿Hace falta aburrirse?”: konkretna scena, możliwy sprzeciw i teza w ostatnim zdaniu.",
  "Sprawdź: bez wielkiego otwarcia, scena w dwóch zdaniach, teza, z którą można się spierać.",
  "En la sala de espera del dentista éramos nueve, y ocho mirábamos el móvil. El noveno, un niño, contaba en voz baja las baldosas del suelo. Al rato había inventado un país entero con sus ríos y su ejército. Muchos dirían que el pobre se aburría y que alguien debería haberle dado una pantalla. Yo defiendo lo contrario: el aburrimiento no es tiempo perdido, sino el lugar donde empiezan las ideas.",
  ["scena", "teza", "styl"],
  45,
  120,
  9,
);
b.write(
  "es-c1-u12a-write-essay",
  "express",
  "Zadanie końcowe: napisz krótki esej na temat „¿Se puede ser amigo de alguien que piensa lo contrario que tú?”. Cztery akapity: wstęp z tezą, argument z przykładem, przyznanie racji i odparcie, zakończenie. (Pełną wersję na 200–250 słów napisz w zeszycie).",
  "Sprawdź: teza na końcu wstępu, jedna myśl na akapit, dicho / tal / ello, co najmniej trzy struktury C1, zakończenie bez powtarzania wstępu.",
  "Mi vecino y yo votamos a partidos distintos y compartimos la misma escalera desde hace nueve años. También compartimos la escoba. De ahí que defienda una idea poco popular: la amistad no necesita acuerdo, sino curiosidad. // Cuando discutimos, él me obliga a buscar mejores razones. Ello no significa que me convenza; es más, casi nunca lo consigue. Pero salgo de su cocina pensando, y tal regalo no me lo hace quien siempre me da la razón. // Reconozco que hay límites. Una cosa es que alguien vea el mundo de otra manera y otra que desprecie a los demás. Dicha diferencia no se arregla con café. // Dicho esto, cada domingo oigo sus pasos y pongo dos tazas. Quizá la pregunta no sea si podemos ser amigos, sino quién baja hoy la basura.",
  ["teza i budowa", "spójność", "struktury C1", "styl"],
  100,
  250,
  12,
);
planImages([
  {
    asset: "c1-u12-essay.png",
    prompt:
      "Terrace of a small café in Valencia in June: a young blonde Polish woman with a printed essay full of red corrections (text not readable) holds her head in mock despair, an elegant literature professor in her early sixties with reading glasses and a red pen smiles calmly, a man in his late forties leans in from the next table with a coffee as if interrupting, a traffic light in the blurred background, warm morning light, gentle comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 12A", b.save(), "unit 12 total", renumber(12, C1));
