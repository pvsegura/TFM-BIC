// Polish for Spanish speakers — C1 unit 2B (Trzeba było powiedzieć!: reproach and regret in the past — powinienem był,
// mogłeś + infinitive, trzeba było, nie musiałeś + imperfective, miałem + infinitive, lepiej było, musiałem) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-2b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u2-zakopane-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(2, "pl-es-c1-unit-2-reproaches", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u2b-listen-problem",
  "perceive",
  "Diálogo: ¿cuál es el problema?",
  "Trzydziesty pierwszy.",
  [
    "Lucía compró billetes para el 30 y la pensión empieza el 31.",
    "La pensión está cerrada en fin de año.",
    "Lucía compró solo dos billetes.",
  ],
);
b.mc(
  "pl-es-c1-u2b-listen-why",
  "perceive",
  "Diálogo: ¿por qué compró Lucía los billetes tan pronto?",
  "Wszystko się wyprzedaje.",
  [
    "Porque Kasia dijo que antes de las fiestas se agota todo.",
    "Porque eran más baratos los lunes.",
    "Porque Tomek se lo pidió.",
  ],
);
b.tf(
  "pl-es-c1-u2b-listen-email",
  "perceive",
  "Diálogo: Tomek mandó el correo con la fecha, pero Lucía no lo leyó.",
  "Chyba w ogóle nie wysłałem.",
  false,
);
b.mc(
  "pl-es-c1-u2b-listen-cost",
  "perceive",
  "Diálogo: ¿quién paga el suplemento?",
  "Biorę na siebie.",
  ["Tomek.", "Lucía.", "Kasia."],
);
b.mc(
  "pl-es-c1-u2b-listen-rule",
  "perceive",
  "Diálogo: ¿qué propone Kasia para la próxima vez?",
  "Najpierw…",
  ["Primero la reserva y luego los billetes.", "Ir siempre en coche.", "Que Lucía no compre nada."],
);
b.mc(
  "pl-es-c1-u2b-listen-champagne",
  "perceive",
  "Diálogo: ¿qué más tenía que hacer Tomek?",
  "Szampan.",
  ["Comprar el champán.", "Reservar la cena.", "Llamar a la pensión."],
);
// CONECTAR
b.match(
  "pl-es-c1-u2b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["za dopłatą", "pagando un suplemento"],
    ["wyprzedawać się", "agotarse"],
    ["kłócić się", "discutir"],
    ["zgoda", "de acuerdo"],
  ],
);
b.mc("pl-es-c1-u2b-no-pieknie", "connect", "¿Cómo suena No pięknie en el diálogo?", "Ironía.", [
  "Irónico, como «¡pues qué bien!».",
  "Entusiasta: «¡qué bonito!».",
  "Neutro: «bueno, vale».",
]);
b.mc("pl-es-c1-u2b-na-siebie", "connect", "¿Qué significa Biorę to na siebie?", "Brać na siebie.", [
  "Me hago cargo de eso; corre de mi cuenta.",
  "Me lo pongo.",
  "Me lo llevo a casa.",
]);
b.tf(
  "pl-es-c1-u2b-wyprzedaz",
  "connect",
  "Wyprzedaż son las rebajas y viene de la misma familia que wyprzedawać się.",
  "Venderlo todo.",
  true,
);
// ESTRUCTURAR
b.match(
  "pl-es-c1-u2b-match-meaning",
  "structure",
  "Une cada frase con su equivalente español.",
  "Reproches en pasado.",
  [
    ["Powinienem był zadzwonić.", "Tendría que haber llamado."],
    ["Mogłeś zadzwonić.", "Podrías haber llamado."],
    ["Trzeba było zadzwonić!", "¡Haber llamado!"],
    ["Nie musiałeś dzwonić.", "No tenías por qué llamar."],
  ],
);
b.mc("pl-es-c1-u2b-calque", "structure", "Elige la frase correcta.", "Sin «haber».", [
  "Powinienem był ci powiedzieć.",
  "Powinienem mieć ci powiedziane.",
  "Powinienem był ci powiedziałem.",
]);
b.mc(
  "pl-es-c1-u2b-agreement-f",
  "structure",
  "Lucía dice «Debería haber esperado». ¿Qué forma usa?",
  "Concordancia femenina.",
  ["Powinnam była poczekać.", "Powinnam był poczekać.", "Powinienem była poczekać."],
);
b.mc(
  "pl-es-c1-u2b-agreement-pl",
  "structure",
  "«Tendríamos que haber reservado antes» (grupo mixto). ¿Qué eliges?",
  "Plural masculino-personal.",
  [
    "Powinniśmy byli zarezerwować wcześniej.",
    "Powinnyśmy były zarezerwować wcześniej.",
    "Powinniśmy był zarezerwować wcześniej.",
  ],
);
b.mc(
  "pl-es-c1-u2b-aspect-neg",
  "structure",
  "«No hacía falta que trajeras flores.» ¿Qué eliges?",
  "Imperfectivo tras la negación.",
  [
    "Nie musiałaś przynosić kwiatów.",
    "Nie musiałaś przynieść kwiatów.",
    "Nie musiałaś przyniosłaś kwiatów.",
  ],
);
b.mc("pl-es-c1-u2b-mial", "structure", "¿Qué significa Miałeś zadzwonić?", "Algo acordado.", [
  "Ibas a llamar (y no lo hiciste).",
  "Tenías un teléfono.",
  "Llamaste muchas veces.",
]);
b.mc("pl-es-c1-u2b-musial", "structure", "¿Qué frase es una deducción?", "Musiałem + infinitivo.", [
  "Musiałem zostawić klucze w samochodzie.",
  "Powinienem był zostawić klucze w domu.",
  "Mogłem zostawić klucze w domu.",
]);
b.tf(
  "pl-es-c1-u2b-colloquial",
  "structure",
  "En la conversación muchos polacos dicen powinienem ci powiedzieć sin był, y el contexto aclara que es pasado.",
  "Forma cuidada y uso real.",
  true,
);
b.gap(
  "pl-es-c1-u2b-gap-forms",
  "structure",
  "Completa: powinien był (ty, masculino), móc (ty, femenino), trzeba.",
  "Powinieneś był, mogłaś, trzeba było.",
  "___ mnie uprzedzić. Ty, Kasiu, ___ zapytać. ___ było zarezerwować w październiku!",
  [["Powinieneś był"], ["mogłaś"], ["Trzeba"]],
);
b.gap(
  "pl-es-c1-u2b-gap-mial",
  "structure",
  "Completa con mieć en pasado: ja (masculino), ona, wy (masculino).",
  "Planes que fallaron.",
  "___ kupić chleb. Ewa ___ przyjść o ósmej. ___ wysłać zdjęcia!",
  [["Miałem"], ["miała"], ["Mieliście"]],
);
b.order(
  "pl-es-c1-u2b-order-lepiej",
  "structure",
  "Ordena: Más nos habría valido esperar para comprarlos.",
  "Lepiej było…",
  ["Lepiej było", "poczekać", "z zakupem."],
);
b.order(
  "pl-es-c1-u2b-order-moglas",
  "structure",
  "Ordena: Podrías haberme preguntado la fecha.",
  "Mogłaś…",
  ["Mogłaś", "mnie zapytać", "o datę."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u2b-to-reproach",
  "transform",
  "Convierte en reproche contra ti mismo (hombre): Nie sprawdziłem daty.",
  "Powinienem był + infinitivo.",
  ["Powinienem był sprawdzić datę.", "Powinienem był sprawdzić tę datę."],
);
b.ta(
  "pl-es-c1-u2b-to-moglas",
  "transform",
  "Convierte en reproche a una amiga: Nie zadzwoniłaś do mnie.",
  "Mogłaś + infinitivo.",
  ["Mogłaś do mnie zadzwonić.", "Mogłaś zadzwonić do mnie.", "Mogłaś do mnie zadzwonić!"],
);
b.ta(
  "pl-es-c1-u2b-translate-haber",
  "transform",
  "Di en polaco: ¡Haber venido antes!",
  "Trzeba było…",
  ["Trzeba było przyjść wcześniej!", "Trzeba było przyjechać wcześniej!"],
);
b.ta(
  "pl-es-c1-u2b-fix-calque",
  "transform",
  "Corrige el calco: Powinnam mieć zarezerwowane pokój.",
  "Sin «haber».",
  ["Powinnam była zarezerwować pokój.", "Powinnam była zarezerwować ten pokój."],
);
b.ta(
  "pl-es-c1-u2b-translate-plan",
  "transform",
  "Di en polaco (hombre): Iba a enviar el correo el lunes, pero se me olvidó.",
  "Miałem…",
  [
    "Miałem wysłać maila w poniedziałek, ale zapomniałem.",
    "Miałem wysłać maila w poniedziałek, ale o tym zapomniałem.",
    "W poniedziałek miałem wysłać maila, ale zapomniałem.",
  ],
);
b.ta(
  "pl-es-c1-u2b-translate-no-need",
  "transform",
  "Di en polaco a un amigo: No tenías por qué pagar por mí.",
  "Nie musiałeś + imperfectivo.",
  ["Nie musiałeś za mnie płacić.", "Nie musiałeś płacić za mnie."],
);
// SONAR
b.mc("pl-es-c1-u2b-sound-powinienem", "sound", "¿Dónde va el acento en powinienem?", "Penúltima.", [
  "po-wi-NIE-nem",
  "PO-wi-nie-nem",
  "po-wi-nie-NEM",
]);
b.mc(
  "pl-es-c1-u2b-sound-trzeba",
  "sound",
  "¿Cómo suena Trzeba było powiedzieć! como reproche?",
  "Exclamación.",
  [
    "Con golpes claros: TRZE-ba BY-ło po-WIE-dzieć!",
    "Muy bajo y monótono.",
    "Subiendo como una pregunta.",
  ],
);
b.tf(
  "pl-es-c1-u2b-sound-byl",
  "sound",
  "En powinienem był, był se pronuncia casi sin fuerza, pegado al verbo anterior.",
  "Un solo golpe.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u2b-culture-name",
  "culture",
  "Texto: ¿de dónde viene el nombre Sylwester?",
  "Papież.",
  [
    "Del papa Silvestre I, que murió el 31 de diciembre.",
    "De un rey polaco del siglo XV.",
    "De una palabra latina para «bosque».",
  ],
);
b.mc(
  "pl-es-c1-u2b-culture-greeting",
  "culture",
  "Texto: ¿qué felicitación tradicional usan a veces los mayores?",
  "Tradycyjne.",
  ["Do siego roku!", "Wesołych świąt!", "Sto lat!"],
);
b.tf(
  "pl-es-c1-u2b-culture-zakopane",
  "culture",
  "Texto: en fin de año las pensiones de Zakopane se reservan con mucha antelación.",
  "Z dużym wyprzedzeniem.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u2b-write-mixup",
  "express",
  "Escribe en polaco un mensaje a un amigo después de un malentendido (por ejemplo, os habéis esperado en sitios distintos). Reconoce tu parte de culpa, hazle un reproche suave y propón una solución.",
  "Comprueba: powinienem był / powinnam była con concordancia, mogłeś… o trzeba było…, miałem…, lepiej było…, to moja wina y una propuesta.",
  "Cześć Marek! Przepraszam za wczoraj. Powinienem był napisać, pod którym wejściem czekam, to moja wina. Ale ty też mogłeś do mnie zadzwonić, zamiast czekać pół godziny! Miałem ci wysłać mapkę i oczywiście zapomniałem. Lepiej było umówić się w kawiarni, a nie przed dworcem. Następnym razem ja wybieram miejsce i stawiam kawę. Zgoda?",
  ["parte de culpa", "reproche suave", "propuesta"],
  45,
  110,
  9,
);
b.write(
  "pl-es-c1-u2b-write-regret",
  "express",
  "Escribe en polaco sobre una decisión del pasado de la que te arrepientes un poco (estudios, viaje, compra). ¿Qué deberías haber hecho, qué podrías haber hecho y qué no hacía falta hacer?",
  "Comprueba: powinienem był / powinnam była, mogłem / mogłam, nie musiałem + imperfectivo, lepiej było, nada de calcos con «mieć + participio».",
  "Kiedy przyjechałam do Polski, wynajęłam pierwsze mieszkanie, które zobaczyłam. Powinnam była obejrzeć kilka dzielnic i mogłam zapytać koleżanki z pracy. Nie musiałam też podpisywać umowy na dwa lata. Lepiej było wynająć na początek pokój i spokojnie szukać. Ale mieszkanie miało piękny balkon, więc w sumie nie żałuję.",
  ["arrepentimiento", "tres construcciones", "concordancia correcta"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u2-zakopane-pl.webp",
    prompt:
      "A cosy Warsaw flat in late December: a young dark-haired Spanish woman holds up her phone with train tickets (screen not readable) with a half-annoyed smile, a Polish man in a knitted jumper scratches his head apologetically, and a blonde Polish woman laughs while packing ski clothes into a suitcase, a small decorated Christmas tree by the window with snow outside, warm light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 2B", b.save(), "unit 2 total", renumber(2, PL));
