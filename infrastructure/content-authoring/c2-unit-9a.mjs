// Spanish for Polish speakers — C2 unit 9A (En una página, por favor: report structure, verbs for figures, percentages
// and points, se desprende que, procede + infinitive, the gerund of result) exercises.
//   node infrastructure/content-authoring/c2-unit-9a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u9-report.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(9, "es-c2-unit-9-report", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u9a-listen-start",
  "perceive",
  "Dialog: co jest nie tak z początkiem Pabla?",
  "En la diecinueve.",
  ["Do tematu dochodzi zbyt późno.", "Zawiera błędne daty.", "Jest zbyt krótki."],
);
b.mc(
  "es-c2-u9a-listen-lift",
  "perceive",
  "Dialog: po co Ola mówi o windzie?",
  "Vive en un segundo.",
  ["Żeby pokazać, jak mało czasu ma czytelnik", "Żeby zgłosić awarię", "Żeby skrytykować radnego"],
);
b.mc(
  "es-c2-u9a-listen-first",
  "perceive",
  "Dialog: co ma być pierwszym zdaniem?",
  "Hay que mantener la línea.",
  ["Wniosek", "Opis metody", "Historia transportu"],
);
b.mc(
  "es-c2-u9a-listen-sample",
  "perceive",
  "Dialog: dlaczego Ola pyta o liczbę ankietowanych?",
  "Parece que lo escondes.",
  ["Bez niej procent budzi podejrzenia.", "Chce im podziękować.", "Nie wierzy Yoelowi."],
);
b.mc("es-c2-u9a-listen-cost", "perceive", "Dialog: która liczba spadła?", "De catorce a seis.", [
  "Koszt na osobę",
  "Koszt za noc",
  "Liczba pasażerów",
]);
b.tf(
  "es-c2-u9a-listen-annex",
  "perceive",
  "Dialog: Ola chce umieścić wszystkie dane w głównym tekście.",
  "Lo demás…",
  false,
);
// CONECTAR
b.match(
  "es-c2-u9a-match-parts",
  "connect",
  "Połącz część raportu z jej treścią.",
  "Każda rzecz na swoim miejscu.",
  [
    ["objeto", "czego dotyczy raport"],
    ["método", "jak zebrano dane"],
    ["resultados", "co pokazały dane"],
    ["recomendaciones", "co teraz zrobić"],
  ],
);
b.mc("es-c2-u9a-grano", "connect", "Vaya al grano. O co proszą?", "Bez plew.", [
  "O przejście do sedna",
  "O wyjazd na wieś",
  "O więcej szczegółów",
]);
b.mc(
  "es-c2-u9a-muestra",
  "connect",
  "La muestra es de 210 personas. Co to jest muestra?",
  "W badaniach.",
  ["Grupa zbadanych osób", "Wystawa", "Darmowa próbka kremu"],
);
b.mc(
  "es-c2-u9a-ascender",
  "connect",
  "Las pérdidas ascienden a cien euros. Co to znaczy?",
  "Nie zawsze w górę.",
  ["Straty wynoszą sto euro.", "Straty wzrosły o sto euro.", "Straty przekraczają sto euro."],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u9a-desprende",
  "structure",
  "De la encuesta se desprende que la gente ___ satisfecha.",
  "Stwierdzasz.",
  ["está", "esté", "estuviera"],
);
b.mc(
  "es-c2-u9a-recomienda",
  "structure",
  "Se recomienda que el ayuntamiento ___ el horario.",
  "Zalecenie dla kogoś.",
  ["amplíe", "amplía", "ampliará"],
);
b.mc(
  "es-c2-u9a-procede",
  "structure",
  "A la vista de lo anterior, procede ___ el contrato.",
  "Styl urzędowy.",
  ["renovar", "renueve", "renovando"],
);
b.mc("es-c2-u9a-article", "structure", "___ de los vecinos apoya la medida.", "Rodzajnik.", [
  "El 70 %",
  "70 %",
  "Los 70 %",
]);
b.mc(
  "es-c2-u9a-points",
  "structure",
  "Poparcie wzrosło z 40 % do 50 %. Które zdanie jest prawdziwe?",
  "Procent od procentu.",
  ["Ha subido diez puntos.", "Ha subido un 10 %.", "Ha subido un 50 %."],
);
b.mc("es-c2-u9a-gerund", "structure", "Llovió mucho, ___ el acto.", "Skutek.", [
  "por lo que se suspendió",
  "suspendiéndose",
  "siendo suspendido",
]);
b.mc("es-c2-u9a-oscilar", "structure", "La temperatura oscila ___ 18 ___ 22 grados.", "Wahania.", [
  "entre … y",
  "de … por",
  "en … con",
]);
b.mc(
  "es-c2-u9a-useful",
  "structure",
  "Która rekomendacja nadaje się do raportu?",
  "Co, kto, do kiedy.",
  [
    "Que la empresa instale dos farolas antes de marzo.",
    "Que se haga algo con la luz.",
    "Que todos seamos más responsables.",
  ],
);
b.match(
  "es-c2-u9a-match-kind",
  "structure",
  "Fakt, wniosek, rekomendacja czy ograniczenie?",
  "Nie mieszaj ich.",
  [
    ["La media asciende a 26 viajeros.", "fakt"],
    ["De ello se desprende que es útil.", "wniosek"],
    ["Se recomienda repetir el recuento.", "rekomendacja"],
    ["La muestra no incluye a los turistas.", "ograniczenie"],
  ],
);
b.gap(
  "es-c2-u9a-gap-figures",
  "structure",
  "Uzupełnij: asciende, pasa, se sitúa.",
  "Trzy przyimki podpowiadają.",
  "El total ___ a 900 euros. La media ___ en 30. La cifra ___ de 11 a 26.",
  [["asciende"], ["se sitúa"], ["pasa"]],
);
b.gap(
  "es-c2-u9a-gap-frame",
  "structure",
  "Uzupełnij: objeto, a la vista, se desprende.",
  "Szkielet raportu.",
  "El ___ de este informe es evaluar la línea. ___ de los datos, el servicio funciona. De ello ___ que conviene mantenerlo.",
  [["objeto"], ["A la vista"], ["se desprende"]],
);
b.tf(
  "es-c2-u9a-agreement",
  "structure",
  "El 62 % de los viajeros trabaja oraz El 62 % de los viajeros trabajan to dwie dopuszczalne formy.",
  "Wybierz jedną.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u9a-to-short",
  "transform",
  "Skróć do jednego czasownika: Hemos llevado a cabo una evaluación del servicio.",
  "Rzeczownik wraca do czasownika.",
  ["Hemos evaluado el servicio."],
);
b.ta(
  "es-c2-u9a-to-result",
  "transform",
  "Popraw gerundio, używając por lo que: Falló el motor, siendo necesario otro autobús. (fue)",
  "Skutek ma własny spójnik.",
  ["Falló el motor, por lo que fue necesario otro autobús."],
);
b.ta(
  "es-c2-u9a-to-conclude",
  "transform",
  "Zacznij od De los datos se desprende que: La línea es útil.",
  "Indicativo.",
  ["De los datos se desprende que la línea es útil."],
);
b.ta(
  "es-c2-u9a-to-recommend",
  "transform",
  "Zamień na bezosobową rekomendację z bezokolicznikiem: Creo que deberían mantener el horario.",
  "Znika „ja”.",
  ["Se recomienda mantener el horario."],
);
b.ta(
  "es-c2-u9a-to-change",
  "transform",
  "Zapisz jednym zdaniem z pasar de… a… (el coste): Antes: 14 euros. Ahora: 6 euros.",
  "Presente.",
  [
    "El coste pasa de 14 a 6 euros.",
    "El coste pasa de 14 euros a 6 euros.",
    "El coste pasa de 14 euros a 6.",
  ],
);
b.ta("es-c2-u9a-fix-article", "transform", "Popraw: 80 % de alumnos aprueba.", "Dwa rodzajniki.", [
  "El 80 % de los alumnos aprueba.",
  "El 80% de los alumnos aprueba.",
]);
// SONAR
b.mc("es-c2-u9a-sound-percent", "sound", "Jak przeczytasz 45 %?", "Nie mylić z setką.", [
  "cuarenta y cinco por ciento",
  "cuarenta y cinco por cien",
  "cuarenta y cinco de cien",
]);
b.mc("es-c2-u9a-sound-hundreds", "sound", "Jak przeczytasz 300 personas?", "Rodzaj żeński.", [
  "trescientas personas",
  "trescientos personas",
  "tres cientas de personas",
]);
b.tf("es-c2-u9a-sound-coma", "sound", "3,5 czyta się tres coma cinco.", "Znak dziesiętny.", true);
// CULTURA
b.mc(
  "es-c2-u9a-culture-limit",
  "culture",
  "Raport: do czego przyznają się autorzy?",
  "Limitación.",
  [
    "Że nie zapytali tych, którzy zrezygnowali wcześniej",
    "Że zgubili część danych",
    "Że zmyślili procent",
  ],
);
b.mc(
  "es-c2-u9a-culture-five",
  "culture",
  "Raport: po co przesunąć odjazd o pięć minut?",
  "Enlace.",
  [
    "Żeby pasował do zmiany w szpitalu",
    "Żeby kierowca zdążył na kolację",
    "Żeby oszczędzić paliwo",
  ],
);
b.tf(
  "es-c2-u9a-culture-romans",
  "culture",
  "Raport: Rzymianie zostali całkowicie usunięci.",
  "P. insistió.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u9a-write-report",
  "express",
  "Napisz jednostronicowy raport o małej próbie w twoim bloku, szkole albo biurze (np. miesiąc bez windy, nowa kawa, cisza po 22.00). Wniosek na początku, trzy liczby, jedno ograniczenie, dwie rekomendacje z terminem.",
  "Sprawdź: el przed procentem, brak gerundio skutku, żadnej waty.",
  "Conclusión. Procede mantener la hora de silencio en la oficina, de 10 a 11. // Objeto y método. Este informe evalúa el mes de prueba. Se ha encuestado a los 24 empleados y se han contado las interrupciones. Limitación: en abril hubo una semana festiva. // Resultados. Las interrupciones pasan de 31 a 9 por mañana. El 75 % de los encuestados afirma terminar antes sus tareas. El consumo de café asciende a dos tazas por persona, sin cambios. De ello se desprende que el ruido no venía de la cafetera. // Recomendaciones. 1. Mantener la medida hasta julio. 2. Que Recursos Humanos traslade la reunión de las 10.30 a las 11 antes del día 15.",
  ["budowa", "liczby", "zwięzłość"],
  70,
  180,
  13,
);
b.write(
  "es-c2-u9a-write-cut",
  "express",
  "Streść dla kogoś w windzie, w najwyżej 60 słowach, długi i chaotyczny raport o dowolnej sprawie (wymyśl go). Potem dopisz jedno zdanie po polsku lub hiszpańsku: co wyrzuciłeś i dlaczego.",
  "Sprawdź: decyzja w pierwszym zdaniu, najwyżej trzy liczby.",
  "Hay que cambiar la caldera antes de octubre. La actual tiene 28 años, se averió siete veces el invierno pasado y reparar cuesta ya más que comprar. El presupuesto asciende a 9.000 euros; la mitad puede pagarse en enero. Se necesita la firma antes del viernes. // He quitado la historia de la calefacción central y la biografía del técnico, que era interesantísima, porque ninguna de las dos calienta.",
  ["synteza", "decyzja", "wybór danych"],
  35,
  100,
  8,
);
planImages([
  {
    asset: "c2-u9-report.webp",
    prompt:
      "Kitchen table in a Valencian flat in the evening: a young blonde Polish woman holds up a single printed page with a satisfied look, opposite her a tall young Spanish man of about 21 hugs an absurdly thick stack of papers protectively, a young Cuban man with flour on his sleeve counts on his fingers, a small toy Roman legionary stands on the papers, a calculator and coffee cups, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 9A", b.save(), "unit 9 total", renumber(9, C2));
