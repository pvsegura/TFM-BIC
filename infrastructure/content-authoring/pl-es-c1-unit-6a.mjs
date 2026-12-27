// Polish for Spanish speakers — C1 unit 6A (Kłótnia: verb government — żałować / unikać + gen., ufać / wybaczyć
// + dat., przejmować się + instr., zazdrościć komuś czegoś, zależeć komuś na czymś, obrazić się na, przeprosić za,
// wierzyć komuś / w coś) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-6a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u6-tea-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const a = kit(6, "pl-es-c1-unit-6-quarrel", 0, PL);
// PERCIBIR
a.mc(
  "pl-es-c1-u6a-listen-why",
  "perceive",
  "Diálogo: ¿por qué se han peleado Kasia y Kuba?",
  "O co poszło?",
  [
    "Kuba tardó una semana en contarle una oferta de trabajo en Berlín.",
    "Kuba olvidó su cumpleaños.",
    "Kasia quiere mudarse a España.",
  ],
);
a.mc(
  "pl-es-c1-u6a-listen-avoid",
  "perceive",
  "Diálogo: ¿qué hace Kasia desde la pelea?",
  "Unikam go.",
  ["Evita a Kuba y no coge el teléfono.", "Lo llama cada hora.", "Se ha ido de viaje."],
);
a.tf(
  "pl-es-c1-u6a-listen-envy",
  "perceive",
  "Diálogo: Kasia admite que siente un poco de envidia por el trabajo de Kuba.",
  "Zazdroszczę.",
  true,
);
a.mc(
  "pl-es-c1-u6a-listen-regret",
  "perceive",
  "Diálogo: ¿de qué se arrepiente Kasia?",
  "Żałuję tego…",
  ["De haberle gritado.", "De haber conocido a Kuba.", "De no haber ido a Berlín."],
);
a.mc("pl-es-c1-u6a-listen-distance", "perceive", "Diálogo: ¿en qué no cree Kasia?", "Wierzyć w.", [
  "En las relaciones a distancia.",
  "En los horóscopos.",
  "En las ofertas de trabajo.",
]);
a.mc(
  "pl-es-c1-u6a-listen-decision",
  "perceive",
  "Diálogo: ¿qué decide Kasia al final?",
  "Wybaczę mu.",
  [
    "Perdonarle la semana de silencio, pero decirle que le dolió.",
    "Romper con él.",
    "Irse a Berlín sin decírselo.",
  ],
);
// CONECTAR
a.match(
  "pl-es-c1-u6a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["O co poszło?", "¿Por qué ha sido?"],
    ["Tak trzymaj!", "¡Así me gusta!"],
    ["związek na odległość", "relación a distancia"],
    ["Łatwo powiedzieć.", "Es fácil decirlo."],
  ],
);
a.mc(
  "pl-es-c1-u6a-milczenie",
  "connect",
  "«El silencio de Kuba me dolió.» ¿Qué palabra usas?",
  "Silencio de una persona.",
  ["milczenie", "cisza", "spokój"],
);
a.mc(
  "pl-es-c1-u6a-nakrzyczec",
  "connect",
  "Elige la frase correcta.",
  "Nakrzyczeć na + acusativo.",
  ["Nakrzyczałam na niego.", "Nakrzyczałam mu.", "Nakrzyczałam z nim."],
);
a.tf(
  "pl-es-c1-u6a-przykro",
  "connect",
  "Jest mi przykro expresa una tristeza sincera, no solo una disculpa cortés.",
  "Co warto wiedzieć.",
  true,
);
// ESTRUCTURAR
a.match(
  "pl-es-c1-u6a-match-case",
  "structure",
  "Une cada verbo con el caso que pide.",
  "Régimen.",
  [
    ["żałować", "genitivo"],
    ["ufać", "dativo"],
    ["przejmować się", "instrumental"],
    ["obrazić się na", "acusativo"],
  ],
);
a.mc(
  "pl-es-c1-u6a-zalowac",
  "structure",
  "«Me arrepiento de esa decisión.» ¿Qué eliges?",
  "Żałować + genitivo.",
  ["Żałuję tej decyzji.", "Żałuję tę decyzję.", "Żałuję z tej decyzji."],
);
a.mc("pl-es-c1-u6a-ufac", "structure", "«No me fío de ella.» ¿Qué eliges?", "Ufać + dativo.", [
  "Nie ufam jej.",
  "Nie ufam ją.",
  "Nie ufam od niej.",
]);
a.mc(
  "pl-es-c1-u6a-przejmowac",
  "structure",
  "«No te preocupes por eso.» ¿Qué eliges?",
  "Przejmować się + instrumental.",
  ["Nie przejmuj się tym.", "Nie przejmuj się tego.", "Nie przejmuj się o to."],
);
a.mc(
  "pl-es-c1-u6a-zazdroscic",
  "structure",
  "«Le tengo envidia por su coche.» ¿Qué eliges?",
  "Dativo + genitivo.",
  ["Zazdroszczę mu samochodu.", "Zazdroszczę go samochód.", "Zazdroszczę mu samochodem."],
);
a.mc(
  "pl-es-c1-u6a-zalezec",
  "structure",
  "«Me importas mucho.» ¿Qué eliges?",
  "Zależeć komuś na.",
  ["Bardzo mi na tobie zależy.", "Bardzo zależę na tobie.", "Bardzo mnie zależy o ciebie."],
);
a.mc(
  "pl-es-c1-u6a-wierzyc",
  "structure",
  "¿Qué frase significa «No creo en los fantasmas»?",
  "Wierzyć w + acusativo.",
  ["Nie wierzę w duchy.", "Nie wierzę duchom.", "Nie wierzę o duchach."],
);
a.tf(
  "pl-es-c1-u6a-negation",
  "structure",
  "Con la negación, ufać sigue pidiendo dativo: Nie ufam mu.",
  "Dativo no cambia.",
  true,
);
a.gap(
  "pl-es-c1-u6a-gap-pronouns",
  "structure",
  "Completa con el pronombre (on): genitivo, dativo, acusativo.",
  "Go, mu, niego.",
  "Unikam ___ od tygodnia. Nie ufam ___. Obraziłam się na ___.",
  [["go"], ["mu"], ["niego"]],
);
a.gap(
  "pl-es-c1-u6a-gap-nouns",
  "structure",
  "Completa: decyzja (gen.), praca (gen.), spóźnienie (acus.).",
  "Caso según el verbo.",
  "Żałuję tej ___. Zazdroszczę ci tej ___. Przepraszam za ___.",
  [["decyzji"], ["pracy"], ["spóźnienie"]],
);
a.order("pl-es-c1-u6a-order-zalezy", "structure", "Ordena: Claro que me importa él.", "Zależeć.", [
  "Oczywiście,",
  "że mi",
  "na nim",
  "zależy.",
]);
// TRANSFORMAR
a.ta(
  "pl-es-c1-u6a-translate-avoid",
  "transform",
  "Di en polaco: Evito a mi jefe desde la reunión.",
  "Unikać + genitivo.",
  ["Unikam szefa od zebrania.", "Od zebrania unikam szefa.", "Unikam mojego szefa od zebrania."],
);
a.ta(
  "pl-es-c1-u6a-translate-forgive",
  "transform",
  "Di en polaco: Le perdono (a ella) el retraso.",
  "Wybaczyć komuś coś.",
  ["Wybaczam jej spóźnienie.", "Wybaczę jej spóźnienie."],
);
a.ta(
  "pl-es-c1-u6a-fix-ufac",
  "transform",
  "Corrige el error: Nie ufam jego, bo kłamie.",
  "Dativo.",
  ["Nie ufam mu, bo kłamie."],
);
a.ta(
  "pl-es-c1-u6a-fix-obrazic",
  "transform",
  "Corrige el error (queremos decir «enfadarse con»): Obraziła się z mamą.",
  "Na + acusativo.",
  ["Obraziła się na mamę."],
);
a.ta(
  "pl-es-c1-u6a-fix-zalezy",
  "transform",
  "Corrige el error: Zależy mnie na tym projekcie.",
  "Dativo.",
  ["Zależy mi na tym projekcie."],
);
a.ta(
  "pl-es-c1-u6a-translate-apologize",
  "transform",
  "Di en polaco: Pídele perdón (a él) por el retraso.",
  "Przeprosić kogoś za.",
  ["Przeproś go za spóźnienie."],
);
// SONAR
a.mc(
  "pl-es-c1-u6a-sound-zalezy",
  "sound",
  "¿Dónde va el acento en Zależy mi na nim?",
  "Mi átono.",
  ["za-LE-zhi mi na ñim", "ZA-le-zhi MI na ñim", "za-le-ZHI mi na ÑIM"],
);
a.mc("pl-es-c1-u6a-sound-emphasis", "sound", "¿Qué frase pone énfasis en «a él»?", "Forma larga.", [
  "Jemu nie ufam.",
  "Nie ufam mu.",
  "Mu nie ufam.",
]);
a.tf(
  "pl-es-c1-u6a-sound-atonic",
  "sound",
  "Los pronombres mi, ci, mu, go no empiezan nunca la frase.",
  "Átonos.",
  true,
);
// CULTURA
a.mc(
  "pl-es-c1-u6a-culture-andrzejki",
  "culture",
  "Texto: ¿cuándo se celebran las andrzejki?",
  "Listopad.",
  ["La noche del 29 al 30 de noviembre.", "El 14 de febrero.", "En Nochevieja."],
);
a.mc(
  "pl-es-c1-u6a-culture-wax",
  "culture",
  "Texto: ¿cómo es la adivinación más conocida de las andrzejki?",
  "Lanie wosku.",
  [
    "Verter cera caliente por el ojo de una cerradura en agua fría.",
    "Leer las hojas de té.",
    "Echar las cartas del tarot.",
  ],
);
a.tf(
  "pl-es-c1-u6a-culture-wianki",
  "culture",
  "Texto: en la noche de Kupała las chicas echaban al agua coronas de flores.",
  "Wianki.",
  true,
);
// EXPRESAR
a.write(
  "pl-es-c1-u6a-write-advice",
  "express",
  "Un amigo te escribe que se ha peleado con su hermana. Respóndele en polaco: pregunta, muestra empatía y aconseja. Usa al menos cinco verbos con su caso o preposición: żałować, ufać, przejmować się, zależeć, przeprosić za, obrazić się na…",
  "Comprueba: genitivo tras żałować / unikać, dativo tras ufać / wybaczyć, instrumental tras przejmować się, zależy komuś na + locativo, przeprosić kogoś za.",
  "Cześć Tomek! Bardzo mi przykro, że pokłóciłeś się z Asią. Rozumiem, że się na nią obraziłeś, ale nie przejmuj się tak tym. Wiem, że ci na niej zależy. Ona na pewno też żałuje tego, co powiedziała. Zadzwoń do niej i przeproś ją za te słowa o jej pracy. Ona ci ufa i na pewno ci wybaczy. Trzymam kciuki!",
  ["cinco verbos", "casos correctos", "tono cercano"],
  45,
  110,
  9,
);
a.write(
  "pl-es-c1-u6a-write-envy",
  "express",
  "Escribe en polaco un breve texto sobre alguien a quien tienes envidia (sana) y por qué. Usa zazdrościć komuś czegoś, podziwiać, wierzyć komuś / w coś y żałować.",
  "Comprueba: zazdrościć + dativo + genitivo, wierzyć komuś frente a wierzyć w coś, żałować + genitivo.",
  "Trochę zazdroszczę mojej siostrze odwagi. Rok temu rzuciła pracę w banku i otworzyła własną kawiarnię. Wszyscy mówili, że to szaleństwo, ale ona wierzyła w swój pomysł. Ja jej wierzyłam od początku. Dzisiaj kawiarnia ma wielu klientów, a ona niczego nie żałuje.",
  ["cuatro verbos", "régimen", "coherencia"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u6-tea-pl.webp",
    prompt:
      "A cosy flat in Warsaw in the evening: a young blonde Polish woman sits on a sofa hugging a cushion with a sad face, a dark-haired Spanish friend sits next to her with a comforting hand on her shoulder, two cups of tea on a small table, a phone face down beside them, warm lamp light and bookshelves, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 6A", a.save(), "unit 6 total", renumber(6, PL));
