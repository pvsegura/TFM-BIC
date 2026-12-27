// Polish for Spanish speakers — C1 unit 11B (Wręcz przeciwnie!: rebutting — owszem / wprawdzie…, ale, wręcz
// przeciwnie, nie sposób + inf., podczas gdy, z kolei, tymczasem, nie tyle…, ile…) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-11b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u11-judge-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(11, "pl-es-c1-unit-11-mountains", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u11b-listen-sides",
  "perceive",
  "Diálogo: ¿qué prefiere Marek?",
  "Leżysz i nic nie musisz.",
  ["El mar", "La montaña", "La casa de la abuela"],
);
b.mc(
  "pl-es-c1-u11b-listen-water",
  "perceive",
  "Diálogo: ¿qué inconveniente señala Agnieszka del Báltico?",
  "Szesnaście stopni.",
  ["El agua está fría.", "El agua está sucia.", "No hay olas."],
);
b.mc(
  "pl-es-c1-u11b-listen-early",
  "perceive",
  "Diálogo: ¿qué solución da Agnieszka a las colas en la cima?",
  "O piątej.",
  ["Madrugar mucho", "Subir en teleférico", "Ir en invierno"],
);
b.mc(
  "pl-es-c1-u11b-listen-concede",
  "perceive",
  "Diálogo: ¿en qué le da Marek la razón?",
  "Przyznaję.",
  [
    "En que ella trabaja mientras él descansa",
    "En que el mar es caro",
    "En que la montaña es peligrosa",
  ],
);
b.mc(
  "pl-es-c1-u11b-listen-children",
  "perceive",
  "Diálogo: ¿qué quieren los niños?",
  "Pies i internet.",
  ["Ir a casa de la abuela", "Ir a la playa", "Quedarse en Varsovia"],
);
b.tf(
  "pl-es-c1-u11b-listen-verdict",
  "perceive",
  "Diálogo: Lucía manda a toda la familia al Báltico.",
  "Sąd postanawia…",
  false,
);
// CONECTAR
b.match(
  "pl-es-c1-u11b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["szczyt", "cima"],
    ["piasek", "arena"],
    ["wada", "defecto"],
    ["kolejka", "cola"],
  ],
);
b.mc("pl-es-c1-u11b-nad", "connect", "«Mañana vamos al mar.» ¿Qué eliges?", "Dirección.", [
  "Jutro jedziemy nad morze.",
  "Jutro jedziemy nad morzem.",
  "Jutro jedziemy w morze.",
]);
b.mc("pl-es-c1-u11b-gorach", "connect", "«Estamos en la montaña.» ¿Qué eliges?", "Lugar.", [
  "Jesteśmy w górach.",
  "Jesteśmy w góry.",
  "Jesteśmy nad górami.",
]);
b.tf(
  "pl-es-c1-u11b-po",
  "connect",
  "En iść po chleb, po indica lo que se va a buscar.",
  "Po + acusativo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u11b-owszem",
  "structure",
  "—To drogi hotel. —___, jest drogi, ale ma basen.",
  "Ceder.",
  ["Owszem", "Wręcz przeciwnie", "Tymczasem"],
);
b.mc("pl-es-c1-u11b-przeciwnie", "structure", "—Nudzisz się? —___! Świetnie się bawię.", "Negar.", [
  "Wręcz przeciwnie",
  "Owszem",
  "Z kolei",
]);
b.mc(
  "pl-es-c1-u11b-sposob",
  "structure",
  "«Era imposible dormirse.» ¿Qué eliges?",
  "Pasado con było.",
  ["Nie sposób było zasnąć.", "Nie sposób był zasnąć.", "Nie sposób zasnęło."],
);
b.mc(
  "pl-es-c1-u11b-tyle",
  "structure",
  "To nie tyle błąd, ___ nieporozumienie.",
  "La pareja de tyle.",
  ["ile", "jak", "niż"],
);
b.mc(
  "pl-es-c1-u11b-podczas",
  "structure",
  "On ogląda mecz, ___ ona gotuje i pilnuje dzieci.",
  "Dos hechos opuestos.",
  ["podczas gdy", "wprawdzie", "nie sposób"],
);
b.mc(
  "pl-es-c1-u11b-tymczasem",
  "structure",
  "Zapowiadali słońce, tymczasem leje. ¿Qué aporta tymczasem?",
  "Esperado y real.",
  [
    "Opone lo previsto a lo que pasa.",
    "Da la causa de la lluvia.",
    "Repite lo mismo con otras palabras.",
  ],
);
b.mc("pl-es-c1-u11b-kolei", "structure", "¿Dónde encaja bien z kolei?", "Cambio de tema.", [
  "Ewa lubi kawę. Tomek z kolei pije tylko herbatę.",
  "Z kolei pada, wezmę parasol.",
  "Czy z kolei masz czas?",
]);
b.match(
  "pl-es-c1-u11b-match-moves",
  "structure",
  "Une cada expresión con su función.",
  "¿Qué haces?",
  [
    ["owszem, ale…", "ceder a medias"],
    ["wręcz przeciwnie", "negar del todo"],
    ["podczas gdy", "oponer dos hechos"],
    ["nie tyle…, ile…", "corregir un matiz"],
  ],
);
b.gap(
  "pl-es-c1-u11b-gap-moves",
  "structure",
  "Completa con wprawdzie, tymczasem, sposób.",
  "Ceder, contrastar, imposibilidad.",
  "___ jest zimno, ale świeci słońce. Miał zadzwonić, ___ milczy. Nie ___ tego zrozumieć.",
  [["Wprawdzie"], ["tymczasem"], ["sposób"]],
);
b.gap(
  "pl-es-c1-u11b-gap-place",
  "structure",
  "Completa: morze, jezioro, góry.",
  "Dirección o lugar.",
  "W lipcu byliśmy nad ___. W sierpniu jedziemy nad ___, na kajaki. Zimą zawsze jeździmy w ___.",
  [["morzem"], ["jezioro"], ["góry"]],
);
b.tf(
  "pl-es-c1-u11b-owszem-joy",
  "structure",
  "Owszem! es la mejor forma de aceptar con entusiasmo una invitación.",
  "Suena a «sí, pero».",
  false,
);
b.order(
  "pl-es-c1-u11b-order-nuance",
  "structure",
  "Ordena: No está tanto enfadado como cansado.",
  "Coma antes de ile.",
  ["On jest", "nie tyle zły,", "ile", "zmęczony."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u11b-to-wprawdzie",
  "transform",
  "Une con wprawdzie…, ale: Mieszkanie jest małe. Ma balkon.",
  "Wprawdzie al principio.",
  [
    "Wprawdzie mieszkanie jest małe, ale ma balkon.",
    "Mieszkanie jest wprawdzie małe, ale ma balkon.",
  ],
);
b.ta(
  "pl-es-c1-u11b-to-sposob",
  "transform",
  "Reformula con nie sposób: Nie można tego zapomnieć.",
  "Directamente el infinitivo.",
  ["Nie sposób tego zapomnieć."],
);
b.ta(
  "pl-es-c1-u11b-to-podczas",
  "transform",
  "Une con podczas gdy: Ja zmywam. Ty grasz na komputerze.",
  "Coma delante.",
  ["Ja zmywam, podczas gdy ty grasz na komputerze."],
);
b.ta(
  "pl-es-c1-u11b-fix-jak",
  "transform",
  "Corrige el error: Był nie tyle smutny, jak zdziwiony.",
  "Una palabra.",
  ["Był nie tyle smutny, ile zdziwiony.", "Był nie tyle smutny, co zdziwiony."],
);
b.ta(
  "pl-es-c1-u11b-answer-contrary",
  "transform",
  "Niega con fuerza, en dos palabras: —Czy polski jest nudny?",
  "Todo lo contrario.",
  ["Wręcz przeciwnie!"],
);
b.ta(
  "pl-es-c1-u11b-translate-agree",
  "transform",
  "Di en polaco: Es difícil no estar de acuerdo. (empieza por Trudno)",
  "Zgodzić się.",
  [
    "Trudno się nie zgodzić.",
    "Trudno się z tym nie zgodzić.",
    "Trudno nie zgodzić się z tym.",
    "Trudno nie zgodzić się.",
  ],
);
// SONAR
b.mc("pl-es-c1-u11b-sound-owszem", "sound", "¿Cómo suena la w de owszem?", "Ante sz.", [
  "Como f",
  "Como u",
  "Como v sonora",
]);
b.mc("pl-es-c1-u11b-sound-sposob", "sound", "¿Cómo acaba sposób?", "Vocal y consonante final.", [
  "[up]",
  "[ob]",
  "[ov]",
]);
b.tf(
  "pl-es-c1-u11b-sound-suspense",
  "sound",
  "La voz queda suspendida en owszem y baja después de ale.",
  "Anuncia el pero.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u11b-culture-oscypek",
  "culture",
  "Blog: ¿qué hizo que Lucía se enamorara de la montaña?",
  "No fue un chico.",
  ["Un queso ahumado", "Una canción", "Un guía de montaña"],
);
b.mc(
  "pl-es-c1-u11b-culture-greeting",
  "culture",
  "¿Qué se dice al cruzarse con alguien en un sendero polaco?",
  "Aunque no lo conozcas.",
  ["Dzień dobry", "Smacznego", "Nada, se mira al suelo"],
);
b.tf(
  "pl-es-c1-u11b-culture-parawan",
  "culture",
  "El parawan es un plato típico del Báltico.",
  "Es de tela.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c1-u11b-write-reply",
  "express",
  "Un amigo escribe: «Miasto jest lepsze niż wieś». Contéstale en polaco: cede en algo y rebate el resto. Usa owszem o wprawdzie, podczas gdy, nie sposób y nie tyle…, ile…",
  "Comprueba: primero cedes, después rebates, comas ante ale, ile y podczas gdy, tono amable.",
  "Owszem, w mieście jest kino i metro, ale kiedy byłeś w kinie ostatni raz? Wprawdzie na wsi autobus jeździ dwa razy dziennie, ale zawsze jest w nim miejsce. Ty słuchasz tramwajów, podczas gdy ja słucham ptaków. Nie sposób porównać sklepowych pomidorów z tymi od mojego dziadka. Wieś to nie tyle brak miasta, ile inny zegar. Przyjedź w sobotę, a sam zobaczysz. Tylko weź kalosze!",
  ["ceder y rebatir", "conectores", "tono"],
  45,
  120,
  9,
);
b.write(
  "pl-es-c1-u11b-write-dialogue",
  "express",
  "Escribe en polaco una discusión de cinco frases entre un perro y un gato sobre quién es mejor compañero. Usa al menos tres expresiones de la lección.",
  "Comprueba: cada frase responde a la anterior, owszem con un pero, final con humor.",
  "Pies: Ja witam pana przy drzwiach, podczas gdy ty nawet nie otwierasz oczu. Kot: Owszem, witasz, ale przy okazji zjadasz mu buty. Pies: To z miłości! Ja przynoszę mu piłkę, ty z kolei przynosisz martwą mysz. Kot: To nie tyle mysz, ile prezent. Pies: Pan uważa, że jesteś leniwy. Kot: Wręcz przeciwnie, uważa, że to mój dom. I ma rację.",
  ["expresiones", "lógica", "humor"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u11-judge-pl.webp",
    prompt:
      "Kitchen of a Polish family in February: a man in his forties in a sun hat and sunglasses holding a rolled striped beach windbreak and a woman in her forties with a hiking backpack and boots argue playfully across the table, between them a young dark-haired Spanish woman sits like a judge with a wooden spoon as a gavel, two children under the table write on a sheet of paper (text not readable), snow outside the window, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 11B", b.save(), "unit 11 total", renumber(11, PL));
