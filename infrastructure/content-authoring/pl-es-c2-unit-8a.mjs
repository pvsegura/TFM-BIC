// Polish for Spanish speakers — C2 unit 8A (Z rodzynkami czy bez?: Oxford-style debate, roles and turns,
// refuting with z tego nie wynika / co innego… a co innego, zakazać + genitive) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-8a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u8-debate-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(8, "pl-es-c2-unit-8-debate", 0, PL);
// PERCIBIR
b.mc("pl-es-c2-u8a-listen-side", "perceive", "Diálogo: ¿qué defiende Kasia?", "Propozycja.", [
  "Que se prohíban las pasas",
  "Que cada uno haga lo que quiera",
  "Que se prohíba la alcaravea",
]);
b.mc(
  "pl-es-c2-u8a-listen-floor",
  "perceive",
  "Diálogo: ¿qué le reprocha la presidenta a Kuba?",
  "Nie udzieliłam…",
  ["Que hable sin tener la palabra", "Que coma durante el debate", "Que llegue tarde"],
);
b.mc(
  "pl-es-c2-u8a-listen-choc",
  "perceive",
  "Diálogo: ¿por qué desconfía Kasia de la gente?",
  "Myślałam, że to czekolada.",
  ["Confundió una pasa con chocolate", "Le robaron un sernik", "Le mintieron sobre el queso"],
);
b.mc(
  "pl-es-c2-u8a-listen-caraway",
  "perceive",
  "Diálogo: ¿para qué menciona Lucía la alcaravea?",
  "Więzienie.",
  [
    "Para mostrar que no gustar no justifica prohibir",
    "Para criticar la cocina de Zofia",
    "Para cambiar de tema",
  ],
);
b.mc(
  "pl-es-c2-u8a-listen-vote",
  "perceive",
  "Diálogo: ¿a quién apoya Kuba al final?",
  "Głosuję na Hiszpanię.",
  ["A Lucía", "A Kasia", "A nadie"],
);
b.tf(
  "pl-es-c2-u8a-listen-clock",
  "perceive",
  "Diálogo: el secretario confunde el tiempo del debate con otro.",
  "Jajka!",
  true,
);
// CONECTAR
b.match("pl-es-c2-u8a-match-roles", "connect", "Une cada papel con su tarea.", "Kto jest kim.", [
  ["marszałek", "dirige el debate"],
  ["sekretarz", "mide el tiempo"],
  ["propozycja", "defiende la tesis"],
  ["opozycja", "ataca la tesis"],
]);
b.mc("pl-es-c2-u8a-teza", "connect", "¿Cómo se dice «tesis doctoral»?", "Falso amigo.", [
  "praca doktorska",
  "teza doktorska",
  "teza doktora",
]);
b.mc("pl-es-c2-u8a-advocem", "connect", "¿Cuándo se dice Ad vocem?", "Latín con toga.", [
  "Para responder a lo que acaban de decir",
  "Para brindar",
  "Para pedir silencio",
]);
b.mc(
  "pl-es-c2-u8a-pochopny",
  "connect",
  "Pochopny wniosek. ¿Cómo es la conclusión?",
  "Palabra elegante.",
  ["Precipitada", "Brillante", "Divertida"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u8a-zakazac", "structure", "Miasto zakazało ___ w centrum.", "Zakazać czegoś.", [
  "hulajnóg",
  "hulajnogi",
  "hulajnogom",
]);
b.mc("pl-es-c2-u8a-zabronic", "structure", "Lekarz zabronił ___ kawy.", "Komu? Czego?", [
  "dziadkowi",
  "dziadka",
  "dziadkiem",
]);
b.mc("pl-es-c2-u8a-udzielic", "structure", "Udzielam głosu ___.", "Dativo del turno.", [
  "opozycji",
  "opozycję",
  "opozycja",
]);
b.mc(
  "pl-es-c2-u8a-wynika",
  "structure",
  "Z tego, że pada, nie wynika, że ___ zostać w domu.",
  "El modo no cambia.",
  ["musimy", "musielibyśmy", "musieć"],
);
b.mc(
  "pl-es-c2-u8a-wbrew",
  "structure",
  "Wbrew ___, co mówi mój rozmówca, dane są nowe.",
  "Wbrew + dativo.",
  ["temu", "tego", "tym"],
);
b.mc("pl-es-c2-u8a-przez", "structure", "Co Państwo rozumieją przez ___?", "Acusativo.", [
  "wolność",
  "wolności",
  "wolnością",
]);
b.mc("pl-es-c2-u8a-noun", "structure", "Proszę o ___ tezy.", "Sustantivo verbal de przyjąć.", [
  "przyjęcie",
  "przyjmowanie się",
  "przyjąć",
]);
b.mc(
  "pl-es-c2-u8a-person",
  "structure",
  "¿Qué frase derriba el argumento y no a la persona?",
  "Elegancia.",
  ["Te dane dotyczą tylko jednego miasta.", "Pani się na tym nie zna.", "Pan zawsze tak mówi."],
);
b.match(
  "pl-es-c2-u8a-match-speaker",
  "structure",
  "Une la frase con el orador que suele decirla.",
  "Cuatro tareas.",
  [
    ["Przez „zakaz” rozumiemy…", "primero: define"],
    ["Dowodem jest badanie z zeszłego roku.", "segundo: prueba"],
    ["Usłyszeliśmy, że to drogie. Otóż nie.", "tercero: refuta"],
    ["Na szali leżą dwie wartości.", "cuarto: sopesa"],
  ],
);
b.gap(
  "pl-es-c2-u8a-gap-moves",
  "structure",
  "Completa: twierdzi, załóżmy, wynika.",
  "Resumen, concesión, grieta.",
  "Opozycja ___, że to tradycja. ___, że tak. Z tego nie ___, że nie wolno niczego zmienić.",
  [["twierdzi"], ["Załóżmy"], ["wynika"]],
);
b.gap(
  "pl-es-c2-u8a-gap-inne",
  "structure",
  "Completa la contraposición con infinitivos: znać, stosować.",
  "Una cosa y otra.",
  "Co ___ znać zasady, a co innego je ___.",
  [["innego"], ["stosować"]],
);
b.tf(
  "pl-es-c2-u8a-mood",
  "structure",
  "Tras Załóżmy, że… el polaco cambia el modo del verbo, como el español.",
  "Sigue en indicativo.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u8a-to-wynika",
  "transform",
  "Escríbelo con Z tego, że…, nie wynika, że…: Film jest drogi, ale to nie znaczy, że jest dobry.",
  "Dos indicativos.",
  ["Z tego, że film jest drogi, nie wynika, że jest dobry."],
);
b.ta(
  "pl-es-c2-u8a-to-inne",
  "transform",
  "Escríbelo con Co innego…, a co innego…: Mówić to nie to samo co robić.",
  "Dos infinitivos.",
  ["Co innego mówić, a co innego robić."],
);
b.ta(
  "pl-es-c2-u8a-to-noun",
  "transform",
  "Con sustantivo verbal: Proszę, żeby odrzucić tezę.",
  "Prosić o + acusativo.",
  ["Proszę o odrzucenie tezy."],
);
b.ta(
  "pl-es-c2-u8a-to-fair",
  "transform",
  "Resúmelo con justicia, con Propozycja twierdzi, że: «Rodzynki psują smak!»",
  "Sin adjetivos.",
  ["Propozycja twierdzi, że rodzynki psują smak."],
);
b.ta(
  "pl-es-c2-u8a-fix-genitive",
  "transform",
  "Corrige: Należy zakazać samochody w parku.",
  "Genitivo plural.",
  ["Należy zakazać samochodów w parku."],
);
b.ta(
  "pl-es-c2-u8a-to-wbrew",
  "transform",
  "Empieza con Wbrew temu, co mówi opozycja: Opozycja mówi, że bar jest pusty. Bar jest pełny.",
  "Solo queda tu afirmación.",
  ["Wbrew temu, co mówi opozycja, bar jest pełny."],
);
// SONAR
b.mc(
  "pl-es-c2-u8a-sound-c",
  "sound",
  "¿Cómo suena la c de vocem en polaco?",
  "Latín a la polaca.",
  ["ts", "k", "z española"],
);
b.mc(
  "pl-es-c2-u8a-sound-pair",
  "sound",
  "¿Qué distingue de oído propozycja de opozycja?",
  "No te lo comas.",
  ["El comienzo", "La sílaba tónica", "El final"],
);
b.tf(
  "pl-es-c2-u8a-sound-firm",
  "sound",
  "En un debate, la firmeza se consigue subiendo el volumen.",
  "Finales que caen.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c2-u8a-culture-cake",
  "culture",
  "Acta: ¿qué pasó con el sernik?",
  "Stan końcowy: zero.",
  ["Se lo comieron durante los discursos", "Lo tiró el gato", "Se quemó"],
);
b.mc(
  "pl-es-c2-u8a-culture-plate",
  "culture",
  "Acta: ¿qué prueban las 23 pasas?",
  "Na talerzyku propozycji.",
  [
    "Que los contrarios comieron tarta apartando las pasas",
    "Que el sernik estaba malo",
    "Que Kuba hizo trampas al votar",
  ],
);
b.tf(
  "pl-es-c2-u8a-culture-last",
  "culture",
  "En la debata oksfordzka la última palabra suele tenerla la oposición.",
  "Cuarto orador.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u8a-write-refute",
  "express",
  "Tesis: „Należy zakazać psów w tramwajach”. Escribe en polaco el discurso del tercer orador de la oposición: resume con justicia, concede, refuta con z tego, że… y co innego…, y cierra con Proszę o…",
  "Comprueba: genitivo con zakazać, ningún ataque personal, un ejemplo.",
  "Pani marszałek, szanowna propozycjo! Usłyszeliśmy, że psy w tramwajach szczekają i brudzą. Załóżmy, że tak bywa. Mój sąsiad też szczeka, zwłaszcza w poniedziałki, a bilet mu sprzedają. // Z tego, że niektóre psy przeszkadzają, nie wynika, że trzeba zakazać wszystkich. Co innego wymagać smyczy, a co innego zamknąć drzwi. Pani Irena ma osiemdziesiąt lat i jedzie z jamnikiem do weterynarza przez pół miasta. Zakaz nie dotknie psa. Dotknie jej. // Na szali leżą czyste siedzenia i czyjaś jedyna droga. Siedzenia można wytrzeć. Proszę o odrzucenie tezy.",
  ["tres pasos", "gramática", "respeto"],
  60,
  170,
  12,
);
b.write(
  "pl-es-c2-u8a-write-minutes",
  "express",
  "Redacta en polaco el acta (protokół) de un debate doméstico absurdo. Usa formas impersonales en -no/-to, sustantivos verbales y humor muy serio.",
  "Comprueba: otwarto, stwierdzono, resultado de la votación, tono administrativo.",
  "Debatę otwarto o dwudziestej. Teza brzmiała: „Należy zakazać budzika w sobotę”. Obecnych: cztery osoby, w tym jedna w piżamie. Propozycja przedstawiła dowód w postaci worków pod oczami. Opozycja odpowiedziała, że z tego, że ktoś jest zmęczony, nie wynika, że winny jest budzik. Zarządzono przerwę na herbatę. Po przerwie stwierdzono brak opozycji, która zasnęła. Głosowanie odbyło się bez niej. Tezę przyjęto jednogłośnie. Budzik zamknięto w lodówce. O szóstej rano lodówka zadzwoniła. Wniosek o zakazanie lodówki zostanie rozpatrzony w poniedziałek.",
  ["registro administrativo", "impersonales", "humor"],
  45,
  140,
  10,
);
planImages([
  {
    asset: "c2-u8-debate-pl.webp",
    prompt:
      "Living room of an old Warsaw flat turned into a mock formal debate: a dark-haired young Spanish woman stands and argues with one raised finger, two teams of friends face each other across a coffee table with a half-eaten Polish cheesecake with raisins in the centre as evidence, a stern older professor presides with a wooden spoon as gavel, an elderly man holds a kitchen timer in confusion, a cat watches, lively comic mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 8A", b.save(), "unit 8 total", renumber(8, PL));
