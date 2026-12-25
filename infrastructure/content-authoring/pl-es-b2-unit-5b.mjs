// Polish for Spanish speakers — B2 unit 5B (Choćby pan nie wiem jak nalegał: intensive concessions; choćby + nie wiem
// jak / ile + past, bez względu na to, -kolwiek pronouns, i tak, a przecież) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-5b.mjs
// No image block until b2-u5-warsaw-flat.webp (prompt in b2-unit-5b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(5, "pl-es-b2-unit-5-insistence", 400, PL);
// PERCIBIR
b.mc("pl-es-b2-u5b-listen-fee", "perceive", "Diálogo: ¿qué comisión pide el agente?", "Prowizja…", [
  "El cien por cien del alquiler.",
  "El cincuenta por ciento.",
  "Tres meses de fianza.",
]);
b.mc(
  "pl-es-b2-u5b-listen-other",
  "perceive",
  "Diálogo: ¿qué ha oído Kasia en otras agencias?",
  "W innych biurach…",
  ["Que piden el cincuenta por ciento.", "Que no cobran comisión.", "Que piden el doble."],
);
b.mc(
  "pl-es-b2-u5b-listen-owner",
  "perceive",
  "Diálogo: ¿qué quiere también el propietario?",
  "Umowa najmu…",
  [
    "Un contrato de alquiler ocasional, con visita al notario.",
    "Un año de alquiler por adelantado.",
    "Que Kasia no tenga gato.",
  ],
);
b.mc(
  "pl-es-b2-u5b-listen-agent",
  "perceive",
  "Diálogo: ¿qué promete el agente al final?",
  "Cokolwiek powie…",
  ["Hablar con su jefe y llamar al día siguiente.", "Bajar el alquiler.", "Enseñar otro piso."],
);
b.tf(
  "pl-es-b2-u5b-listen-written",
  "perceive",
  "Diálogo: Lucía pide todo por escrito, por correo.",
  "Na piśmie.",
  true,
);
b.tf(
  "pl-es-b2-u5b-listen-calm",
  "perceive",
  "Diálogo: Kasia estaba muy tranquila en la reunión.",
  "Trzęsły mi się nogi.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u5b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["prowizja", "la comisión"],
    ["biuro nieruchomości", "la agencia inmobiliaria"],
    ["notariusz", "el notario"],
    ["na piśmie", "por escrito"],
  ],
);
b.mc("pl-es-b2-u5b-zadac", "connect", "«Exige una comisión.» ¿Qué eliges?", "Żądać + genitivo.", [
  "Żąda prowizji.",
  "Żąda prowizję.",
  "Żąda o prowizję.",
]);
b.mc("pl-es-b2-u5b-czynsz", "connect", "¿Qué es el czynsz?", "Cada mes.", [
  "La cuota mensual del alquiler (o de la comunidad).",
  "La fianza.",
  "La comisión de la agencia.",
]);
b.tf(
  "pl-es-b2-u5b-nogi",
  "connect",
  "Trzęsły mi się nogi significa «me temblaban las piernas».",
  "Nogi.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u5b-chocby-jak",
  "structure",
  "«Por mucho que insistas (hombre), no pagaré.» ¿Qué eliges?",
  "Choćby + nie wiem jak + pasado.",
  [
    "Choćbyś nie wiem jak nalegał, nie zapłacę.",
    "Choćby nie wiem jak nalegasz, nie zapłacę.",
    "Choćbyś nie wiem jak będziesz nalegał, nie zapłacę.",
  ],
);
b.mc(
  "pl-es-b2-u5b-chocby-adj",
  "structure",
  "«Por muy bonito que sea el piso…» ¿Qué eliges?",
  "Choćby było nie wiem jak…",
  [
    "Choćby mieszkanie było nie wiem jak ładne…",
    "Choćby mieszkanie jest nie wiem jak ładne…",
    "Choćby nie wiem mieszkanie ładne…",
  ],
);
b.mc(
  "pl-es-b2-u5b-bez-wzgledu",
  "structure",
  "«Cueste lo que cueste, lo compro.» ¿Qué eliges?",
  "Bez względu na to, ile…",
  [
    "Bez względu na to, ile kosztuje, kupuję to.",
    "Bez względu, ile kosztuje, kupuję to.",
    "Bez względu na tego, ile kosztuje, kupuję to.",
  ],
);
b.match(
  "pl-es-b2-u5b-match-kolwiek",
  "structure",
  "Une cada pronombre con su sentido.",
  "-kolwiek.",
  [
    ["cokolwiek", "lo que sea"],
    ["ktokolwiek", "quien sea"],
    ["gdziekolwiek", "donde sea"],
    ["kiedykolwiek", "cuando sea"],
  ],
);
b.gap(
  "pl-es-b2-u5b-gap-chocby",
  "structure",
  "Completa con choćby + terminación: yo (mujer), tú (hombre), nosotros.",
  "Choćbym, choćbyś, choćbyśmy.",
  "___ nie wiem jak się starała, nie zdążę. ___ nie wiem ile pracował, szef nie będzie zadowolony. ___ nie wiem jak szybko jechali, spóźnimy się.",
  [["Choćbym"], ["Choćbyś"], ["Choćbyśmy"]],
);
b.mc("pl-es-b2-u5b-i-tak", "structure", "¿Qué significa On i tak nie przyjdzie?", "I tak.", [
  "De todos modos no vendrá.",
  "Él tampoco vendrá.",
  "Él vendrá así.",
]);
b.mc(
  "pl-es-b2-u5b-a-przeciez",
  "structure",
  "«Pasé frío, y eso que llevaba abrigo» (mujer). ¿Qué eliges?",
  "A przecież + hecho.",
  [
    "Zmarzłam, a przecież miałam płaszcz.",
    "Zmarzłam, i tak miałam płaszcz.",
    "Zmarzłam, choćby miałam płaszcz.",
  ],
);
b.gap(
  "pl-es-b2-u5b-gap-kolwiek",
  "structure",
  "Completa con cokolwiek, gdziekolwiek o ktokolwiek.",
  "Lo que sea, donde sea, quien sea.",
  "___ powiesz, nie zmienię zdania. ___ pojedziesz, napisz do mnie. ___ zadzwoni, powiedz, że mnie nie ma.",
  [["Cokolwiek"], ["Gdziekolwiek"], ["Ktokolwiek"]],
);
b.tf(
  "pl-es-b2-u5b-kolwiek-spelling",
  "structure",
  "Co kolwiek, separado, es la forma correcta.",
  "Se escribe junto.",
  false,
);
b.tf(
  "pl-es-b2-u5b-chocby-present",
  "structure",
  "Después de choćby el verbo va en la forma del pasado: choćbyś szukała.",
  "Como gdyby.",
  true,
);
b.order(
  "pl-es-b2-u5b-order-chocby",
  "structure",
  "Ordena: Por mucho que busque (usted, mujer), no lo encontrará más barato.",
  "Choćby pani…",
  ["Choćby pani", "nie wiem jak szukała,", "taniej pani", "nie znajdzie."],
);
b.order(
  "pl-es-b2-u5b-order-przeciez",
  "structure",
  "Ordena: Me temblaban las piernas, y eso que lo tenía todo preparado (mujer).",
  "A przecież.",
  ["Trzęsły mi się nogi,", "a przecież", "wszystko miałam", "przygotowane."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u5b-to-chocby",
  "transform",
  "Transforma con choćbyś nie wiem jak: Nawet jeśli będziesz krzyczeć, nikt cię nie usłyszy.",
  "Choćbyś + pasado (hombre).",
  [
    "Choćbyś nie wiem jak krzyczał, nikt cię nie usłyszy.",
    "Choćbyś nie wiem jak głośno krzyczał, nikt cię nie usłyszy.",
  ],
);
b.ta(
  "pl-es-b2-u5b-to-bez-wzgledu",
  "transform",
  "Transforma con bez względu na to: Nieważne, co mówią, jadę.",
  "Bez względu na to, co…",
  ["Bez względu na to, co mówią, jadę.", "Jadę, bez względu na to, co mówią."],
);
b.ta(
  "pl-es-b2-u5b-to-kolwiek",
  "transform",
  "Transforma con cokolwiek: Nieważne, co się stanie, zadzwoń do mnie.",
  "Cokolwiek się stanie…",
  ["Cokolwiek się stanie, zadzwoń do mnie.", "Zadzwoń do mnie, cokolwiek się stanie."],
);
b.ta(
  "pl-es-b2-u5b-translate-i-tak",
  "transform",
  "Dilo en polaco: Aunque llueva, de todos modos vamos a salir.",
  "Nawet jeśli… i tak.",
  [
    "Nawet jeśli będzie padać, i tak wyjdziemy.",
    "Nawet jeśli będzie padać, i tak wyjdziemy z domu.",
    "Nawet jeżeli będzie padać, i tak wyjdziemy.",
  ],
);
b.ta(
  "pl-es-b2-u5b-translate-przeciez",
  "transform",
  "Dilo en polaco (mujer): Suspendí el examen, y eso que estudié mucho.",
  "A przecież.",
  [
    "Nie zdałam egzaminu, a przecież dużo się uczyłam.",
    "Oblałam egzamin, a przecież dużo się uczyłam.",
  ],
);
b.ta(
  "pl-es-b2-u5b-fix-error",
  "transform",
  "Corrige el error: Cokolwiek powiesz, nie zmienię nic zdania.",
  "Sin nic.",
  ["Cokolwiek powiesz, nie zmienię zdania."],
);
// SONAR
b.mc(
  "pl-es-b2-u5b-sound-kolwiek",
  "sound",
  "¿Dónde va el acento en cokolwiek?",
  "Penúltima sílaba.",
  ["co-KOL-wiek", "CO-kol-wiek", "co-kol-WIEK"],
);
b.mc("pl-es-b2-u5b-sound-przeciez", "sound", "¿Cómo suena la rz en przecież?", "Tras p.", [
  "Como sh: [PSHE-chiesh]",
  "Como una r fuerte: [PRRE-chiesh]",
  "Como una z: [PZE-chiesh]",
]);
b.tf(
  "pl-es-b2-u5b-sound-i-tak",
  "sound",
  "En i tak (de todos modos) la voz baja y se apoya en TAK.",
  "Tono de «da igual».",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u5b-culture-who",
  "culture",
  "Texto: ¿quién suele pagar la comisión de la agencia en Polonia?",
  "Najemca…",
  [
    "El inquilino, y se puede negociar.",
    "Siempre el propietario, por ley.",
    "Nadie: está prohibida.",
  ],
);
b.mc(
  "pl-es-b2-u5b-culture-end",
  "culture",
  "Texto: ¿cómo termina la negociación?",
  "Szef zgodził się…",
  [
    "El jefe acepta el cincuenta por ciento.",
    "Kasia paga el cien por cien.",
    "Kasia renuncia al piso.",
  ],
);
b.tf(
  "pl-es-b2-u5b-culture-protokol",
  "culture",
  "El protokół zdawczo-odbiorczy es un acta con el estado del piso y los contadores el día de la entrega.",
  "Protokół.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u5b-write-complaint",
  "express",
  "Escribe en polaco un correo a una empresa que te cobra algo que no debes pagar. Sé firme pero educado.",
  "Comprueba: choćby… nie wiem jak, bez względu na to, i tak, a przecież, na piśmie, tono formal (Szanowni Państwo, pan / pani).",
  "Szanowni Państwo, piszę, ponieważ na ostatniej fakturze jest opłata, o którą nie prosiłam. Bez względu na to, ile razy czytam umowę, nie mogę jej znaleźć. Choćby kwota była nie wiem jak mała, nie zapłacę za coś, czego nie zamawiałam. A przecież jestem Państwa klientką od pięciu lat. Proszę o anulowanie opłaty i odpowiedź na piśmie. Cokolwiek Państwo zdecydują, czekam na rozwiązanie w tym tygodniu. Z poważaniem, Kasia Nowak",
  ["choćby… nie wiem jak", "bez względu na to", "a przecież", "cokolwiek"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u5b-write-decision",
  "express",
  "Cuenta en polaco una decisión que no vas a cambiar, digan lo que digan los demás (mudarte, cambiar de trabajo, viajar).",
  "Comprueba: choćby… nie wiem jak, bez względu na to, co, cokolwiek, i tak, a przecież.",
  "Postanowiłam rzucić pracę i uczyć się gotowania. Rodzice nie są zadowoleni, ale bez względu na to, co mówią, zrobię to. Choćby nie wiem jak powtarzali, że to ryzykowne, wiem, czego chcę. Cokolwiek się stanie, wolę spróbować. Będę zarabiać mniej, ale i tak czuję się szczęśliwa. A przecież rok temu nie umiałam nawet usmażyć jajecznicy.",
  ["choćby… nie wiem jak", "bez względu na to, co", "cokolwiek", "i tak / a przecież"],
  50,
  110,
  9,
);
console.log("B2 5B", b.save(), "unit 5 total", renumber(5, PL));
