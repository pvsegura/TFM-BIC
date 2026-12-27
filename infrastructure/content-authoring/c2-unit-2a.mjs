// Spanish for Polish speakers — C2 unit 2A (Peca de ambicioso: pecar de, no acabar de, dejarse + infinitive, de puro,
// de lo más, para ser, mood after superlatives) exercises.
//   node infrastructure/content-authoring/c2-unit-2a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u2-premiere.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(2, "es-c2-unit-2-review", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u2a-listen-script",
  "perceive",
  "Dialog: co Ola zarzuca scenariuszowi?",
  "Bóg, kredyt i klimat.",
  ["Chce zmieścić zbyt wiele tematów.", "Jest nudny i powolny.", "Skopiowano go z innego filmu."],
);
b.mc(
  "es-c2-u2a-listen-actor",
  "perceive",
  "Dialog: co kryje się za słowami El actor… se entrega?",
  "Wymowna pauza.",
  [
    "Zapał Carlosa jest większy niż efekt.",
    "Carlos zasłużył na nagrodę.",
    "Carlos nie nauczył się roli.",
  ],
);
b.mc(
  "es-c2-u2a-listen-rosa",
  "perceive",
  "Dialog: jak żartuje Rosa z łez męża?",
  "Porównanie z ważnym dniem.",
  ["Na własnym ślubie nie płakał.", "Płacze przy krojeniu cebuli.", "Płacze tylko na meczach."],
);
b.mc(
  "es-c2-u2a-listen-amparo",
  "perceive",
  "Dialog: dlaczego pochwała Amparo niewiele znaczy?",
  "Liczba w ostatniej odpowiedzi.",
  ["Nie ma z czym porównać.", "Zasnęła na projekcji.", "Mówi o innym filmie."],
);
b.mc(
  "es-c2-u2a-listen-poster",
  "perceive",
  "Dialog: co Javier zrobi z cytatem?",
  "Jedno wyrażenie wypadnie.",
  ["Usunie słowa, które osłabiają pochwałę.", "Przetłumaczy go na polski.", "Poprosi o dłuższy."],
);
b.tf(
  "es-c2-u2a-listen-debut",
  "perceive",
  "Dialog: Javier rozumie, że para ser zmniejsza pochwałę.",
  "Ya empezamos.",
  true,
);
// CONECTAR
b.match("es-c2-u2a-match-vocab", "connect", "Połącz słowa z tłumaczeniem.", "Język recenzji.", [
  ["el guion", "scenariusz"],
  ["el estreno", "premiera"],
  ["irregular", "nierówny"],
  ["redondo", "dopracowany w całości"],
]);
b.mc(
  "es-c2-u2a-anaesthesia",
  "connect",
  "Dímelo sin anestesia. O co prosi rozmówca?",
  "Może zaboleć.",
  ["O szczerość bez łagodzenia", "O szybkie leczenie", "O dyskrecję"],
);
b.mc(
  "es-c2-u2a-acting",
  "connect",
  "La actuación de Carlos. O czym mowa?",
  "Fałszywy przyjaciel.",
  ["O jego grze aktorskiej", "O jego aktualnych sprawach", "O jego aktach w urzędzie"],
);
b.mc(
  "es-c2-u2a-need",
  "connect",
  "No sabe cocinar, ni falta que le hace. Co mówisz?",
  "Bez współczucia.",
  ["I wcale nie musi umieć.", "I bardzo mu tego brakuje.", "I nigdy się nie nauczy."],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u2a-pecar",
  "structure",
  "La serie peca de ___: todos sabemos quién es el asesino.",
  "Cecha w nadmiarze.",
  ["previsible", "previsiblemente", "ser previsibles"],
);
b.mc(
  "es-c2-u2a-acabar",
  "structure",
  "No acaba de convencerme. Co to znaczy?",
  "Zostaje wątpliwość.",
  [
    "Nie do końca mnie przekonuje.",
    "Właśnie przestał mnie przekonywać.",
    "Jeszcze nie skończył mówić.",
  ],
);
b.mc(
  "es-c2-u2a-dejarse",
  "structure",
  "Este vino ___. No es un gran vino, pero entra bien.",
  "Da się i to przyjemnie.",
  ["se deja beber", "deja beber", "se deja bebido"],
);
b.mc(
  "es-c2-u2a-puro",
  "structure",
  "___ exagerada, la escena da risa.",
  "Nieodmienne przed przymiotnikiem.",
  ["De puro", "De pura", "Por puros"],
);
b.mc("es-c2-u2a-pura", "structure", "Se echó a llorar de ___ alegría.", "Tu stoi rzeczownik.", [
  "pura",
  "puro",
  "lo más",
]);
b.mc("es-c2-u2a-delomas", "structure", "Fue una noche ___ divertida.", "Wzmocnienie.", [
  "de lo más",
  "de la más",
  "del más",
]);
b.mc(
  "es-c2-u2a-mood",
  "structure",
  "No hay director que ___ mejor el silencio.",
  "Zaprzeczone istnienie.",
  ["entienda", "entiende", "entendía"],
);
b.mc(
  "es-c2-u2a-hierarchy",
  "structure",
  "Która ocena jest najlepsza dla twórcy?",
  "Uważaj na nada.",
  ["No está nada mal.", "Se deja ver.", "No acaba de despegar."],
);
b.match(
  "es-c2-u2a-match-reading",
  "structure",
  "Połącz uprzejme zdanie z tym, co naprawdę znaczy.",
  "Czytanie między wierszami.",
  [
    ["Es muy personal.", "Nikt poza autorem tego nie zrozumie."],
    ["Peca de larga.", "Patrzyłem na zegarek."],
    ["Hay mucho trabajo detrás.", "Szkoda, że nie widać efektu."],
    ["Es redonda.", "Niczego bym nie zmienił."],
  ],
);
b.gap(
  "es-c2-u2a-gap-review",
  "structure",
  "Uzupełnij: ser, acaba, deja, peca.",
  "Trzy krytyki i jedna miarka.",
  "Para ___ su primera novela, promete. ___ de ingenua y el final no ___ de encajar, pero se ___ leer.",
  [["ser"], ["Peca"], ["acaba"], ["deja"]],
);
b.gap(
  "es-c2-u2a-gap-mood",
  "structure",
  "Wstaw haber w odpowiedniej formie.",
  "Fakt albo zaprzeczone istnienie.",
  "Es la mejor que ___ visto este mes, y la he visto dos veces. No conozco a nadie que la ___ visto tres.",
  [["he"], ["haya"]],
);
b.tf(
  "es-c2-u2a-superlative",
  "structure",
  "Po stopniu najwyższym (el mejor libro que…) możliwe są i he leído, i haya leído, z różnicą odcienia.",
  "Fakt albo emfaza.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u2a-to-pecar",
  "transform",
  "Złagodź, użyj pecar de: La película es demasiado larga.",
  "Zgoda z podmiotem.",
  ["La película peca de larga."],
);
b.ta(
  "es-c2-u2a-to-acabar",
  "transform",
  "Złagodź, użyj no acabar de: El final no funciona.",
  "Bezokolicznik na końcu.",
  ["El final no acaba de funcionar."],
);
b.ta(
  "es-c2-u2a-to-puro",
  "transform",
  "Skróć, zacznij od De puro: Es tan mala que resulta divertida.",
  "Przecinek po nadmiarze.",
  ["De puro mala, resulta divertida.", "De puro mala resulta divertida."],
);
b.ta(
  "es-c2-u2a-to-para",
  "transform",
  "Przetłumacz, użyj Para ser i nada mal: Jak na debiut jest naprawdę dobry.",
  "Pochwała z miarką.",
  ["Para ser un debut, no está nada mal.", "Para ser un debut no está nada mal."],
);
b.ta(
  "es-c2-u2a-to-delomas",
  "transform",
  "Wzmocnij, użyj de lo más: Es una actriz muy natural.",
  "Zamiast muy.",
  ["Es una actriz de lo más natural."],
);
b.ta(
  "es-c2-u2a-fix-mood",
  "transform",
  "Popraw: No hay guion que me ha gustado tanto.",
  "Subjuntivo złożone.",
  ["No hay guion que me haya gustado tanto."],
);
// SONAR
b.mc(
  "es-c2-u2a-sound-nada",
  "sound",
  "Które słowo podkreślisz, żeby no está nada mal było pochwałą?",
  "Wzmacnia przeczenie.",
  ["nada", "está", "no"],
);
b.mc(
  "es-c2-u2a-sound-pause",
  "sound",
  "Co sugeruje pauza w: El actor… se entrega?",
  "Szukanie grzecznego słowa.",
  ["Że mówiący coś przemilcza", "Że zdanie jest pytaniem", "Że aktor jest obecny"],
);
b.tf(
  "es-c2-u2a-sound-merge",
  "sound",
  "W se entrega dwa sąsiednie e zlewają się w szybkiej mowie w jedno.",
  "Sen-tre-ga.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u2a-culture-stairs",
  "culture",
  "Recenzja Oli: co mówi o filmie ostatnie zdanie?",
  "Nikt nie wsiadł.",
  [
    "Podziałał na widzów silniej niż słowa.",
    "Winda w kinie była zepsuta.",
    "Widzowie wyszli przed końcem.",
  ],
);
b.mc(
  "es-c2-u2a-culture-vose",
  "culture",
  "W repertuarze hiszpańskiego kina widzisz VOSE. Co to oznacza?",
  "Skrót dla miłośników oryginału.",
  [
    "Oryginalną ścieżkę z hiszpańskimi napisami",
    "Dubbing na hiszpański",
    "Seans tylko dla dorosłych",
  ],
);
b.tf(
  "es-c2-u2a-culture-dubbing",
  "culture",
  "W Hiszpanii tradycyjnie dubbinguje się tylko filmy dla dzieci.",
  "Inaczej niż w Polsce.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u2a-write-review",
  "express",
  "Napisz krótką recenzję filmu, który podobał ci się częściowo. Użyj pecar de, no acabar de, para ser (albo para) i de lo más, a zakończ zdaniem nadającym się na plakat.",
  "Sprawdź: obraz na początku, konkretna zaleta, dwie łagodne krytyki, czytelna ocena.",
  "Una mujer riega plantas de plástico durante tres minutos y nadie en la sala tose. Así empieza «Interior noche», una historia de lo más sencilla sobre una vigilante de museo que se inventa a los visitantes. Para ser una película casi sin diálogos, se hace corta. La protagonista sostiene cada plano con una ceja. Es cierto que peca de simbólica, sobre todo con los pájaros, y que el último giro no acaba de encajar. Aun así, sales de ella hablando más bajo. Pequeña, terca y luminosa.",
  ["niuans", "struktura", "poprawność"],
  60,
  160,
  10,
);
b.write(
  "es-c2-u2a-write-friend",
  "express",
  "Znajomy przysłał ci swój pierwszy film i pyta o zdanie. Nie podobał ci się. Odpisz szczerze i serdecznie, bez pustych ogólników.",
  "Sprawdź: jest prawda, jest konkretna zaleta, krytyka ma rozwiązanie, ton przyjaciela.",
  "¡Hola, Dani! Ya he visto el corto, dos veces, porque la primera me pilló con hambre. Te lo digo sin anestesia, como me pediste: no me ha acabado de llegar. La casa es preciosa y tu abuela, de lo más natural; me la llevaría a todas las películas. Pero el texto peca de explicado: cada vez que ella mira la foto, una voz me cuenta lo que ya estoy viendo. Prueba a quitarla entera. En serio, solo un día. Para ser el primero, hay mucho ojo ahí. ¿Lo hablamos con un café?",
  ["szczerość", "takt", "rejestr"],
  55,
  150,
  10,
);
planImages([
  {
    asset: "c2-u2-premiere.webp",
    prompt:
      "Small neighbourhood short-film festival in Valencia, just after the screening in a modest cultural centre: a proud man in his late forties with red eyes from crying at his own performance, next to him a young director nervously biting his lip, a young blonde woman with a notebook choosing her words carefully, a woman in her forties laughing, an energetic woman in her late sixties applauding, folding chairs and a blank projection screen behind, comic warm mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 2A", b.save(), "unit 2 total", renumber(2, C2));
