// Polish for Spanish speakers — A2 unit 7B (Czy mogę to wymienić? exchanges and returns) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-7b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u7-exchange.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(7, "pl-es-a2-unit-7-exchange", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u7b-listen-why",
  "perceive",
  "Diálogo: ¿por qué quiere Kasia cambiar el libro?",
  "Brat dał mi tę samą.",
  ["Su hermano le regaló el mismo libro.", "El libro está roto.", "No le gusta cocinar."],
);
b.mc(
  "pl-es-a2-u7b-listen-novel",
  "perceive",
  "Diálogo: ¿por qué cambia Kasia el libro?",
  "Czy mogę ją wymienić na tę powieść?",
  ["Por una novela.", "Por una bufanda.", "Por un vale."],
);
b.tf(
  "pl-es-a2-u7b-listen-pay",
  "perceive",
  "Diálogo: Kasia tiene que pagar la diferencia.",
  "Kosztuje tyle samo, więc nie musi pani nic dopłacać.",
  false,
);
b.mc(
  "pl-es-a2-u7b-listen-boots",
  "perceive",
  "Diálogo: ¿qué problema tienen las botas de Ola?",
  "Nie pasują mi — są za małe.",
  ["Son demasiado pequeñas.", "Son demasiado grandes.", "Tienen un defecto."],
);
b.mc(
  "pl-es-a2-u7b-listen-size",
  "perceive",
  "Diálogo: ¿qué número tiene Ola y cuál quiere?",
  "Trzydzieści osiem. Czy są w rozmiarze trzydzieści dziewięć?",
  ["Tiene el 38 y quiere el 39.", "Tiene el 39 y quiere el 40.", "Tiene el 37 y quiere el 38."],
);
b.tf(
  "pl-es-a2-u7b-listen-brown",
  "perceive",
  "Diálogo: Ola se lleva las botas marrones.",
  "Nie, dziękuję, wolę czarne.",
  false,
);
b.mc(
  "pl-es-a2-u7b-listen-bon",
  "perceive",
  "Diálogo: ¿qué recibe Ola porque no tiene el tique?",
  "Mogę dać pani bon na zakupy w naszym sklepie.",
  ["Un vale para comprar en la tienda.", "El dinero.", "Nada."],
);
// CONECTAR
b.match(
  "pl-es-a2-u7b-match-shop",
  "connect",
  "Une cada palabra con su traducción.",
  "Zwrócić = devolver; bon = el vale.",
  [
    ["zwrócić", "devolver"],
    ["bon", "el vale"],
    ["wyprzedaż", "las rebajas"],
    ["przymierzalnia", "el probador"],
    ["gwarancja", "la garantía"],
  ],
);
b.match(
  "pl-es-a2-u7b-match-fit",
  "connect",
  "Une cada frase con su traducción.",
  "Cómo queda la ropa.",
  [
    ["Jest za mały.", "Me queda pequeño."],
    ["Są za duże.", "Me quedan grandes."],
    ["Pasuje mi.", "Me queda bien."],
    ["Świetnie w tym wyglądasz.", "Te queda genial."],
  ],
);
b.mc(
  "pl-es-a2-u7b-mc-reklamacja",
  "connect",
  "¿Qué es una reklamacja?",
  "Reklamacja es la reclamación por un defecto del producto.",
  ["La queja formal por un producto defectuoso.", "Un anuncio publicitario.", "Una rebaja."],
);
b.mc(
  "pl-es-a2-u7b-mc-wyprzedaz",
  "connect",
  "¿Qué significa wyprzedaż?",
  "Las rebajas: «venderlo todo».",
  ["Las rebajas.", "La caja de la tienda.", "La venta online."],
);
b.ta(
  "pl-es-a2-u7b-ta-word-return",
  "connect",
  "Escribe en polaco (infinitivo perfectivo): devolver (algo a la tienda).",
  "Zwrócić.",
  ["zwrócić"],
);
// ESTRUCTURAR
b.mc(
  "pl-es-a2-u7b-mc-na",
  "structure",
  "«Cambiaré el libro por una novela.» ¿Qué eliges?",
  "Wymienić coś na coś (acusativo).",
  [
    "Wymienię książkę na powieść.",
    "Wymienię książkę za powieść.",
    "Wymienię książkę przez powieść.",
  ],
);
b.gap(
  "pl-es-a2-u7b-gap-inny",
  "structure",
  "Completa con inny, inną o inne.",
  "Concuerda con el sustantivo y el caso: inny rozmiar, inną książkę (acus.), inne botki.",
  "Może przymierzy pani ___ rozmiar? Chcę ___ książkę. Kupię sobie ___ botki.",
  [["inny"], ["inną"], ["inne"]],
);
b.gap(
  "pl-es-a2-u7b-gap-ten-sam",
  "structure",
  "Completa con la forma de ten sam.",
  "Książka (f, acusativo) → tę samą; rozmiar (m) → ten sam.",
  "Brat dał mi ___ ___ książkę. Potrzebuję ___ ___ rozmiaru? Nie, innego.",
  [["tę"], ["samą"], ["tego"], ["samego"]],
);
b.mc(
  "pl-es-a2-u7b-mc-tyle",
  "structure",
  "«Cuesta lo mismo.» ¿Qué eliges?",
  "Cantidad o precio igual: tyle samo.",
  ["Kosztuje tyle samo.", "Kosztuje ten sam.", "Kosztuje sama."],
);
b.gap(
  "pl-es-a2-u7b-gap-pasowac",
  "structure",
  "Completa con pasuje o pasują.",
  "Pasować concuerda con la prenda: sukienka → pasuje; botki → pasują.",
  "Ta sukienka świetnie ci ___, ale te botki mi nie ___.",
  [["pasuje"], ["pasują"]],
);
b.mc(
  "pl-es-a2-u7b-mc-za",
  "structure",
  "«Son demasiado pequeñas.» ¿Qué eliges?",
  "Demasiado = za + adjetivo.",
  ["Są za małe.", "Są bardzo małe dla mnie.", "Są zbyt mało."],
);
b.mc(
  "pl-es-a2-u7b-mc-pronoun",
  "structure",
  "«¿Me puede devolver el dinero?» ¿Qué frase es correcta?",
  "Dativo mi detrás del modal: może mi pan oddać.",
  [
    "Czy może mi pan oddać pieniądze?",
    "Czy może mnie pan oddać pieniądze?",
    "Czy mi może pan oddać pieniądze?",
  ],
);
b.order(
  "pl-es-a2-u7b-order-change",
  "structure",
  "Ordena: ¿Puedo cambiarlo por otra (la książka)?",
  "Czy mogę + ją + wymienić + na inną?",
  ["Czy", "mogę ją", "wymienić", "na inną?"],
);
b.order(
  "pl-es-a2-u7b-order-fit",
  "structure",
  "Ordena: Estos pantalones me quedan grandes.",
  "Te spodnie + są na mnie + za duże.",
  ["Te spodnie", "są na mnie", "za duże."],
);
// SONAR
b.mc(
  "pl-es-a2-u7b-sound-muzyka",
  "sound",
  "¿Dónde cae el acento en muzyka según la norma?",
  "En la antepenúltima: MU-zy-ka.",
  ["En MU.", "En ZY.", "En KA."],
);
b.mc(
  "pl-es-a2-u7b-sound-ameryka",
  "sound",
  "¿Dónde cae el acento en Ameryka según la norma?",
  "En la antepenúltima: a-ME-ry-ka.",
  ["En ME.", "En RY.", "En A."],
);
b.tf(
  "pl-es-a2-u7b-sound-rule",
  "sound",
  "En polaco el acento cae siempre, sin excepciones, en la penúltima sílaba.",
  "No: hay excepciones como muzyka, fabryka o kupiliśmy.",
  false,
);
// CULTURA
b.tf(
  "pl-es-a2-u7b-culture-law",
  "culture",
  "Cultura: en Polonia una tienda física tiene que aceptar siempre la devolución de un producto sin defecto.",
  "No: depende de la política de la tienda; online hay 14 días por ley.",
  false,
);
b.mc(
  "pl-es-a2-u7b-culture-reklamacja",
  "culture",
  "Cultura: ¿durante cuánto tiempo protege la ley al consumidor ante un defecto?",
  "Dos años desde la compra.",
  ["Dos años.", "Tres meses.", "Diez años."],
);
b.mc(
  "pl-es-a2-u7b-culture-sales",
  "culture",
  "Cultura: ¿cuándo empiezan las grandes rebajas de invierno en Polonia?",
  "Justo después de Navidad, a menudo el 27 de diciembre.",
  ["Justo después de Navidad.", "El 7 de enero.", "En marzo."],
);
b.mc(
  "pl-es-a2-u7b-reading-sweater",
  "culture",
  "Lectura: ¿qué hizo la hermana de la autora con el jersey?",
  "Wymieniła sweter, który był za duży, na mniejszy.",
  ["Lo cambió por uno más pequeño.", "Lo devolvió sin tique.", "Se lo regaló a su madre."],
);
b.tf(
  "pl-es-a2-u7b-reading-online",
  "culture",
  "Lectura: la autora prefiere comprar por internet porque puede devolver las cosas en 14 días.",
  "Odsyłam to w ciągu czternastu dni i sklep oddaje mi pieniądze.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u7b-translate-change",
  "transform",
  "Escribe en polaco: ¿Puedo cambiar esto por otra cosa?",
  "Czy mogę to wymienić na coś innego?",
  ["Czy mogę to wymienić na coś innego?", "Czy mogę wymienić to na coś innego?"],
);
b.ta(
  "pl-es-a2-u7b-translate-return",
  "transform",
  "Escribe en polaco (habla un hombre, con cortesía): Querría devolver esta chaqueta.",
  "Chciałbym zwrócić tę kurtkę.",
  ["Chciałbym zwrócić tę kurtkę."],
);
b.ta(
  "pl-es-a2-u7b-translate-small",
  "transform",
  "Escribe en polaco: Estos zapatos son demasiado pequeños.",
  "Te buty są za małe.",
  ["Te buty są za małe.", "Te buty są na mnie za małe."],
);
b.ta(
  "pl-es-a2-u7b-translate-colour",
  "transform",
  "Escribe en polaco: ¿Lo hay en otro color?",
  "Czy jest w innym kolorze?",
  ["Czy są w innym kolorze?", "Czy jest w innym kolorze?"],
);
b.ta(
  "pl-es-a2-u7b-translate-same",
  "transform",
  "Escribe en polaco: Cuesta lo mismo.",
  "Kosztuje tyle samo.",
  ["Kosztuje tyle samo.", "To kosztuje tyle samo."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u7b-write-dialogue",
  "express",
  "Escribe un diálogo en una tienda: devuelves o cambias algo que no te queda bien o tiene un defecto. Usa inny, pasować y al menos dos pronombres.",
  "Comprueba: Chciałbym / chciałabym zwrócić / wymienić…, nie pasuje mi…, jest za…, czy jest w innym rozmiarze?, czy mogę to / go / ją wymienić na…?, paragon / bon.",
  "—Dzień dobry. Chciałbym wymienić tę koszulę. Dostałem ją w prezencie, ale jest za duża. —Ma pan paragon? —Tak, proszę. —Jaki rozmiar pan potrzebuje? —M. Czy jest w innym kolorze? —Tak, w niebieskim i w białym. —To proszę mi ją wymienić na niebieską. —Oczywiście, kosztuje tyle samo.",
  ["inny", "pasować o za + adjetivo", "dos pronombres", "paragon / bon"],
  35,
  110,
  8,
);
b.write(
  "pl-es-a2-u7b-write-complaint",
  "express",
  "Has comprado por internet unos auriculares que no funcionan. Escribe un correo breve a la tienda: qué compraste, cuándo, qué problema hay y qué quieres (cambio o devolución del dinero).",
  "Szanowni Państwo, … kupiłem / kupiłam…, nie działa(ją)…, chciałbym / chciałabym je wymienić na inne / zwrócić…, Z poważaniem.",
  "Szanowni Państwo, trzeciego grudnia kupiłam w Państwa sklepie internetowym słuchawki. Od pierwszego dnia lewa słuchawka nie działa. Chciałabym wymienić je na nowe albo, jeśli to niemożliwe, zwrócić je i odzyskać pieniądze. W załączniku przesyłam paragon. Z poważaniem, Carmen López",
  ["qué y cuándo", "problema", "cambio o devolución", "correo formal"],
  30,
  100,
  8,
);
console.log("7B", b.save(), "unit 7 total", renumber(7, PL));
