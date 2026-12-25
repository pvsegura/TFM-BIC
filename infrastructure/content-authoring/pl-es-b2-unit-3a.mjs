// Polish for Spanish speakers — B2 unit 3A (Żałuję, że…: regrets; żałuję, że (nie) + past, powinienem był / powinnam była +
// infinitive, trzeba było, mogłeś + infinitive, gdybym for past with present consequence) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-3a.mjs
// No image block until b2-u3-night-call.webp (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(3, "pl-es-b2-unit-3-regrets", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u3a-listen-problem",
  "perceive",
  "Diálogo: ¿qué le pasa al piso de Lucía?",
  "Na dole jest…",
  ["Abajo hay un pub con música hasta las tres.", "No tiene calefacción.", "Es muy caro."],
);
b.mc(
  "pl-es-b2-u3a-listen-photos",
  "perceive",
  "Diálogo: ¿por qué Lucía no vio el pub?",
  "Zdjęcia były…",
  [
    "Las fotos solo mostraban el salón y el balcón.",
    "El pub abrió después.",
    "Vio el piso de día.",
  ],
);
b.mc(
  "pl-es-b2-u3a-listen-advice",
  "perceive",
  "Diálogo: ¿de qué se arrepiente Lucía?",
  "Żałuję, że jej nie posłuchałam.",
  [
    "De no haberle hecho caso a la directora.",
    "De haberse ido de Cracovia.",
    "De haber comprado un balcón.",
  ],
);
b.mc(
  "pl-es-b2-u3a-listen-contract",
  "perceive",
  "Diálogo: ¿por qué no puede irse sin más?",
  "Umowa na rok.",
  ["Porque firmó un contrato de un año.", "Porque no tiene dinero.", "Porque le gusta el balcón."],
);
b.tf(
  "pl-es-b2-u3a-listen-owner",
  "perceive",
  "Diálogo: Lucía ya ha hablado con el propietario.",
  "Jeszcze nie.",
  false,
);
b.mc(
  "pl-es-b2-u3a-listen-idea",
  "perceive",
  "Diálogo: ¿qué le aconseja Kasia?",
  "Regulamin budynku.",
  [
    "Llamar al propietario y mirar el reglamento: desde las 22 hay silencio nocturno.",
    "Comprar tapones.",
    "Volver a Cracovia.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b2-u3a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["zadręczać się", "torturarse"],
    ["właściciel mieszkania", "el casero"],
    ["cisza nocna", "silencio nocturno"],
    ["przyjść do głowy", "ocurrírsele"],
  ],
);
b.mc(
  "pl-es-b2-u3a-odstanie",
  "connect",
  "Un amigo no deja de pensar en un error que ya no tiene arreglo. ¿Qué le dices?",
  "Lo hecho, hecho está.",
  [
    "Co się stało, to się nie odstanie.",
    "Lepiej późno niż wcale.",
    "Kto rano wstaje, temu Pan Bóg daje.",
  ],
);
b.mc(
  "pl-es-b2-u3a-posluchac",
  "connect",
  "«No le hice caso a ella.» ¿Qué eliges?",
  "Posłuchać + genitivo.",
  ["Nie posłuchałam jej.", "Nie posłuchałam ją.", "Nie posłuchałam jej się."],
);
b.tf(
  "pl-es-b2-u3a-do-glowy",
  "connect",
  "Nie przyszło mi to do głowy significa «no se me había ocurrido».",
  "Dativo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u3a-zaluje",
  "structure",
  "«Me arrepiento de no haber visto el piso» (mujer). ¿Qué eliges?",
  "Żałuję, że + pasado.",
  [
    "Żałuję, że nie obejrzałam mieszkania.",
    "Żałuję, że nie obejrzałabym mieszkania.",
    "Żałuję, żeby nie obejrzeć mieszkania.",
  ],
);
b.mc(
  "pl-es-b2-u3a-powinnam-byla",
  "structure",
  "«Debería haber llamado el primer día» (mujer). ¿Qué eliges?",
  "Pasado: con była.",
  [
    "Powinnam była zadzwonić pierwszego dnia.",
    "Powinnam zadzwonić pierwszego dnia.",
    "Powinnam była zadzwoniła pierwszego dnia.",
  ],
);
b.gap(
  "pl-es-b2-u3a-gap-powinien",
  "structure",
  "Completa: yo (hombre), tú (mujer), ellos.",
  "Powinien + był.",
  "___ był to sprawdzić. ___ była mi powiedzieć. ___ byli przyjść wcześniej.",
  [["Powinienem"], ["Powinnaś"], ["Powinni"]],
);
b.match(
  "pl-es-b2-u3a-match-forms",
  "structure",
  "Une cada persona con su forma.",
  "Powinienem był…",
  [
    ["yo (mujer)", "powinnam była"],
    ["él", "powinien był"],
    ["nosotros (hombres o mixto)", "powinniśmy byli"],
    ["ellas", "powinny były"],
  ],
);
b.mc(
  "pl-es-b2-u3a-trzeba",
  "structure",
  "«Tendrías que haber venido antes» (coloquial). ¿Qué eliges?",
  "Trzeba było + infinitivo.",
  [
    "Trzeba było przyjechać wcześniej.",
    "Trzeba przyjechać wcześniej.",
    "Trzeba było przyjechałaś wcześniej.",
  ],
);
b.mc(
  "pl-es-b2-u3a-nie-trzeba",
  "structure",
  "Te regalan algo caro. «¡No hacía falta!» ¿Qué dices?",
  "Nie trzeba było.",
  ["Nie trzeba było!", "Nie powinienem był!", "Żałuję!"],
);
b.mc(
  "pl-es-b2-u3a-mixed",
  "structure",
  "«Si no hubiera firmado el contrato, ahora podría irme» (mujer). ¿Qué eliges?",
  "Pasado → ahora.",
  [
    "Gdybym nie podpisała umowy, teraz mogłabym się wyprowadzić.",
    "Jeśli nie podpisałam umowy, teraz mogę się wyprowadzić.",
    "Gdybym nie podpisała umowy, teraz mogę się wyprowadzić.",
  ],
);
b.gap(
  "pl-es-b2-u3a-gap-moglas",
  "structure",
  "Completa el reproche con mógł: tú (mujer), vosotros (mixto), él.",
  "Podrías haber…",
  "___ mi powiedzieć! ___ zadzwonić! ___ mnie uprzedzić!",
  [["Mogłaś"], ["Mogliście"], ["Mógł"]],
);
b.tf(
  "pl-es-b2-u3a-without-byl",
  "structure",
  "Powinnam zadzwonić significa «debería haber llamado».",
  "Sin była: presente o futuro.",
  false,
);
b.tf(
  "pl-es-b2-u3a-same-form",
  "structure",
  "Gdybym zobaczyła puede referirse al presente o al pasado; el contexto decide.",
  "Las mismas formas.",
  true,
);
b.order(
  "pl-es-b2-u3a-order-past",
  "structure",
  "Ordena: Si hubiera visto la calle, no habría firmado nada (mujer).",
  "Gdybym…, …bym.",
  ["Gdybym zobaczyła", "ulicę,", "niczego bym", "nie podpisała."],
);
b.order(
  "pl-es-b2-u3a-order-mixed",
  "structure",
  "Ordena: Si no te hubiera llamado, seguiría aquí llorando (mujer).",
  "Pasado → ahora.",
  ["Gdybym do ciebie", "nie zadzwoniła,", "dalej bym", "tu płakała."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u3a-to-zaluje",
  "transform",
  "Transforma con żałuję, że (hombre que habla): Nie nauczyłem się niemieckiego.",
  "Żałuję, że nie…",
  ["Żałuję, że nie nauczyłem się niemieckiego."],
);
b.ta(
  "pl-es-b2-u3a-to-powinienem",
  "transform",
  "Transforma con powinienem był: Nie przeczytałem umowy. (era un error)",
  "Powinienem był + infinitivo.",
  ["Powinienem był przeczytać umowę."],
);
b.ta(
  "pl-es-b2-u3a-from-facts",
  "transform",
  "Crea una frase con gdybym (mujer): Nie uczyłam się. Nie zdałam egzaminu.",
  "Gdybym się uczyła…",
  ["Gdybym się uczyła, zdałabym egzamin.", "Gdybym się uczyła, zdałabym ten egzamin."],
);
b.ta(
  "pl-es-b2-u3a-translate-should",
  "transform",
  "Dilo en polaco: Deberíamos haber salido antes (hombres).",
  "Powinniśmy byli…",
  ["Powinniśmy byli wyjść wcześniej.", "Trzeba było wyjść wcześniej."],
);
b.ta(
  "pl-es-b2-u3a-translate-reproach",
  "transform",
  "Dilo en polaco a una amiga: ¡Podrías habérmelo dicho!",
  "Mogłaś…",
  ["Mogłaś mi powiedzieć!", "Mogłaś mi to powiedzieć!"],
);
b.ta(
  "pl-es-b2-u3a-fix-error",
  "transform",
  "Corrige el error: Żałuję, że nie pojechałbym na tę wycieczkę.",
  "Żałuję, że + pasado.",
  ["Żałuję, że nie pojechałem na tę wycieczkę."],
);
// SONAR
b.mc(
  "pl-es-b2-u3a-sound-powinienem",
  "sound",
  "¿Dónde va el acento en powinienem?",
  "Penúltima sílaba.",
  ["po-wi-NIE-nem", "PO-wi-nie-nem", "po-wi-nie-NEM"],
);
b.mc("pl-es-b2-u3a-sound-trzeba", "sound", "¿Cómo suena el principio de trzeba?", "Trz.", [
  "[tsh-], como t + sh",
  "[tr-], como en «tren»",
  "[ch-], como en «chico»",
]);
b.tf(
  "pl-es-b2-u3a-sound-nn",
  "sound",
  "En powinnam, la nn doble se mantiene un poco más.",
  "Consonante doble.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u3a-culture-contract",
  "culture",
  "Texto: ¿qué descubrió la autora sobre su contrato de un año?",
  "Umowa na czas określony…",
  [
    "Que solo podía rescindirlo en los casos escritos en el contrato.",
    "Que podía irse cuando quisiera.",
    "Que el alquiler subiría.",
  ],
);
b.mc(
  "pl-es-b2-u3a-culture-end",
  "culture",
  "Texto: ¿cómo terminó la historia del pub?",
  "Razem napisaliśmy…",
  [
    "Escribieron al administrador y ahora hay silencio después de las 22.",
    "Cerraron el pub.",
    "Ella se mudó.",
  ],
);
b.tf(
  "pl-es-b2-u3a-culture-kaucja",
  "culture",
  "La kaucja de un alquiler en Polonia suele ser de uno o dos meses de alquiler.",
  "Kaucja.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u3a-write-decision",
  "express",
  "Cuenta en polaco una decisión de la que te arrepientes: qué habría pasado si hubieras actuado de otra forma y cómo afecta a tu presente.",
  "Comprueba: gdybym… (pasado y presente), żałuję, że…, powinienem był / powinnam była…, trzeba było…",
  "Pięć lat temu zaproponowano mi pracę w Londynie, ale odmówiłam. Gdybym ją przyjęła, nauczyłabym się dobrze angielskiego i poznałabym inną kulturę. Może teraz miałabym lepszą pracę. Czasem żałuję, że nie byłam odważniejsza. Powinnam była spróbować chociaż przez rok. Ale gdybym wtedy wyjechała, nie poznałabym mojego partnera, więc nie żałuję wszystkiego.",
  ["gdybym…, …bym", "żałuję, że", "powinnam była", "pasado → presente"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u3a-write-advice",
  "express",
  "Escribe un mensaje a un amigo que va a alquilar su primer piso en Polonia: cuéntale tus errores para que no los repita.",
  "Comprueba: gdybym…, powinnam była / powinienem był…, trzeba było…; termina con un consejo: radzę ci, żebyś…",
  "Cześć, Pablo! Skoro wynajmujesz pierwsze mieszkanie, opowiem ci o moich błędach. Ja wynajęłam mieszkanie bez oglądania, a na dole był pub. Gdybym je obejrzała wieczorem, od razu bym to zauważyła. Powinnam była też dokładnie przeczytać umowę, bo umowę na rok trudno wypowiedzieć. Trzeba było zapytać o to właściciela. Radzę ci, żebyś obejrzał mieszkanie dwa razy i zapytał o kaucję. Powodzenia!",
  ["gdybym…", "powinnam była", "trzeba było", "radzę ci, żebyś"],
  50,
  110,
  9,
);
console.log("B2 3A", b.save(), "unit 3 total", renumber(3, PL));
