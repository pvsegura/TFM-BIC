// Polish for Spanish speakers — B2 unit 10B (Składam reklamację: complaints, pewnie / chyba / musiał for supposition,
// participle -wszy, false friends) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-10b.mjs
// No image block until b2-u10-router-pl.webp (prompt in b2-unit-10b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(10, "pl-es-b2-unit-10-complaints", 400, PL);
// PERCIBIR
b.mc("pl-es-b2-u10b-listen-problem", "perceive", "Diálogo: ¿por qué llama Lucía?", "Internet.", [
  "No tiene internet desde hace tres días.",
  "Le han cobrado mal la luz.",
  "Quiere cambiar de número.",
]);
b.mc(
  "pl-es-b2-u10b-listen-neighbours",
  "perceive",
  "Diálogo: ¿qué pasa con los vecinos?",
  "Sąsiedzi.",
  ["Tienen internet.", "Tampoco tienen internet.", "Se han mudado."],
);
b.mc("pl-es-b2-u10b-listen-demand", "perceive", "Diálogo: ¿qué pide Lucía?", "Rachunek.", [
  "Que le descuenten tres días de la factura.",
  "Un teléfono gratis.",
  "Cancelar el contrato.",
]);
b.mc("pl-es-b2-u10b-listen-visit", "perceive", "Diálogo: ¿cuándo irá el técnico?", "Jutro.", [
  "Mañana entre las nueve y las doce.",
  "Esta noche.",
  "Dentro de una semana.",
]);
b.tf(
  "pl-es-b2-u10b-listen-router",
  "perceive",
  "Diálogo: Lucía no ha reiniciado el router.",
  "Dwa razy.",
  false,
);
b.tf(
  "pl-es-b2-u10b-listen-number",
  "perceive",
  "Diálogo: el consultor mandará el número por correo.",
  "Mailem.",
  true,
);
// CONECTAR
b.match(
  "pl-es-b2-u10b-match-words",
  "connect",
  "Une cada palabra con su traducción.",
  "Reklamacje.",
  [
    ["awaria", "la avería"],
    ["rachunek", "la factura"],
    ["odliczyć", "descontar"],
    ["reklamacja", "la reclamación"],
  ],
);
b.mc(
  "pl-es-b2-u10b-friend-ad",
  "connect",
  "«He visto un anuncio en la tele.» ¿Qué eliges?",
  "Fałszywy przyjaciel.",
  [
    "Widziałam reklamę w telewizji.",
    "Widziałam reklamację w telewizji.",
    "Widziałam zgłoszenie w telewizji.",
  ],
);
b.mc(
  "pl-es-b2-u10b-friend-rude",
  "connect",
  "¿Qué significa «ordynarny»?",
  "Fałszywy przyjaciel.",
  ["Grosero, vulgar.", "Ordinario, normal.", "Ordenado."],
);
b.tf(
  "pl-es-b2-u10b-consumer",
  "connect",
  "El «rzecznik konsumentów» ayuda si la empresa no responde.",
  "Konsument.",
  true,
);
// ESTRUCTURAR
b.mc("pl-es-b2-u10b-pewnie", "structure", "«Se habrán ido.» ¿Qué eliges?", "Suposición.", [
  "Pewnie wyszli.",
  "Wyszli na pewno widziałem.",
  "Czy wyszli?",
]);
b.mc("pl-es-b2-u10b-musial", "structure", "«Habrá fallado el router.» ¿Qué eliges?", "Musiał.", [
  "Musiał zawieść router.",
  "Musi zawieść routera.",
  "Musiał zawiedzie router.",
]);
b.mc("pl-es-b2-u10b-wszy-form", "structure", "Participio anterior de «przeczytać»:", "-wszy.", [
  "przeczytawszy",
  "przeczytając",
  "przeczytany",
]);
b.mc("pl-es-b2-u10b-wszy-l", "structure", "Participio anterior de «wejść»:", "-łszy.", [
  "wszedłszy",
  "wejściwszy",
  "wchodząwszy",
]);
b.mc(
  "pl-es-b2-u10b-wszy-or-ac",
  "structure",
  "Primero pagas la factura y luego te vas:",
  "Anterior.",
  [
    "Zapłaciwszy rachunek, wyszedłem.",
    "Płacąc rachunek, wyszedłem godzinę później.",
    "Zapłacony rachunek, wyszedłem.",
  ],
);
b.gap(
  "pl-es-b2-u10b-gap-wszy",
  "structure",
  "Completa con -wszy: sprawdzić, zapisać, wrócić.",
  "Participio.",
  "___ zgłoszenie, widzę błąd. ___ numer, rozłączyłam się. ___ do domu, włączyłem router.",
  [["Sprawdziwszy"], ["Zapisawszy"], ["Wróciwszy"]],
);
b.gap(
  "pl-es-b2-u10b-gap-phrases",
  "structure",
  "Completa: od, proszę o, cierpliwość.",
  "Fórmulas.",
  "Nie mam internetu ___ wtorku. ___ zwrot pieniędzy. Dziękuję za ___.",
  [["od"], ["Proszę o", "proszę o"], ["cierpliwość"]],
);
b.tf(
  "pl-es-b2-u10b-imperfective",
  "structure",
  "El participio en -wszy se forma de verbos perfectivos.",
  "Perfectivo.",
  true,
);
b.tf(
  "pl-es-b2-u10b-subject",
  "structure",
  "En «Wróciwszy do domu, zadzwonił telefon» el sujeto está bien.",
  "Ten sam podmiot.",
  false,
);
b.match(
  "pl-es-b2-u10b-match-halves",
  "structure",
  "Une la situación con la suposición.",
  "Sentido.",
  [
    ["Ulica jest mokra:", "pewnie padał deszcz."],
    ["Nie mogę znaleźć kluczy:", "chyba zostały w biurze."],
    ["Technik nie przyszedł:", "musiała być awaria."],
    ["Światło jest zgaszone:", "pewnie już śpią."],
  ],
);
b.order(
  "pl-es-b2-u10b-order-line",
  "structure",
  "Ordena: Habrá fallado la línea en la zona.",
  "Musiała.",
  ["W okolicy", "musiała", "zawieść", "linia."],
);
b.order(
  "pl-es-b2-u10b-order-wish",
  "structure",
  "Ordena: Habría preferido que me avisaran.",
  "Wolałabym.",
  ["Wolałabym,", "żeby", "mnie", "uprzedzono."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u10b-to-guess",
  "transform",
  "Di como suposición con «pewnie»: Sąsiedzi wyszli.",
  "Pewnie.",
  ["Pewnie sąsiedzi wyszli.", "Sąsiedzi pewnie wyszli."],
);
b.ta(
  "pl-es-b2-u10b-to-wszy",
  "transform",
  "Une con -wszy: Przeczytałem list. Zadzwoniłem do firmy.",
  "Przeczytawszy.",
  ["Przeczytawszy list, zadzwoniłem do firmy."],
);
b.ta(
  "pl-es-b2-u10b-from-wszy",
  "transform",
  "Transforma con «kiedy» (habla un hombre): Sprawdziwszy rachunek, zadzwoniłem.",
  "Kiedy.",
  ["Kiedy sprawdziłem rachunek, zadzwoniłem."],
);
b.ta("pl-es-b2-u10b-translate", "transform", "Di en polaco: Llevo tres días sin internet.", "Od.", [
  "Od trzech dni nie mam internetu.",
]);
b.ta(
  "pl-es-b2-u10b-fix-friend",
  "transform",
  "Corrige: Złożyłam reklamę, bo pralka nie działa.",
  "Reklamacja.",
  ["Złożyłam reklamację, bo pralka nie działa."],
);
b.ta(
  "pl-es-b2-u10b-fix-subject",
  "transform",
  "Corrige (habla un hombre): Wróciwszy do domu, telefon zadzwonił.",
  "Ten sam podmiot.",
  ["Kiedy wróciłem do domu, zadzwonił telefon.", "Wróciwszy do domu, usłyszałem telefon."],
);
// SONAR
b.mc("pl-es-b2-u10b-sound-wszy", "sound", "¿Dónde va el acento en «sprawdziwszy»?", "Penúltima.", [
  "spraw-DZIW-szy",
  "SPRAW-dziw-szy",
  "spraw-dziw-SZY",
]);
b.mc("pl-es-b2-u10b-sound-rec", "sound", "¿Dónde va el acento en «reklamacja»?", "Penúltima.", [
  "re-kla-MAC-ja",
  "RE-kla-mac-ja",
  "re-kla-mac-JA",
]);
b.tf(
  "pl-es-b2-u10b-sound-firm",
  "sound",
  "Hablar más despacio y bajar la voz suena firme sin ser agresivo.",
  "Ton.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u10b-culture-cause",
  "culture",
  "Texto: ¿cuál fue la causa de la avería?",
  "Kabel.",
  ["Un cable roto en el edificio.", "El router de Lucía.", "Una avería en toda la ciudad."],
);
b.mc("pl-es-b2-u10b-culture-copy", "culture", "¿Qué conviene guardar al reclamar?", "Kopia.", [
  "Una copia y la confirmación.",
  "Nada.",
  "Solo el teléfono de un amigo.",
]);
b.tf(
  "pl-es-b2-u10b-culture-discount",
  "culture",
  "Un mes después habían descontado los tres días.",
  "Rachunek.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u10b-write-claim",
  "express",
  "Escribe en polaco una reclamación a una tienda: la lavadora llegó rota. Descríbelo, supón la causa y pide una solución.",
  "Comprueba: Szanowni Państwo, pewnie / chyba / musiał, proszę o + sustantivo, Z poważaniem.",
  "Szanowni Państwo, w poniedziałek otrzymałam pralkę, która nie działa. Pewnie uszkodziła się w transporcie, bo pudełko było zniszczone. Wolałabym, żeby mnie o tym uprzedzono. Proszę o wymianę pralki albo o zwrot pieniędzy. Załączam fakturę. Z poważaniem, Lucía Martínez",
  ["suposición", "proszę o", "wolałabym, żeby", "formuła końcowa"],
  30,
  100,
  9,
);
b.write(
  "pl-es-b2-u10b-write-guess",
  "express",
  "Un compañero no ha venido a la reunión. Escribe tres suposiciones sobre lo que ha pasado.",
  "Comprueba: pewnie, chyba, musiał; pregunta al compañero.",
  "Cześć, co się stało? Pewnie zaspałeś albo metro się zepsuło. Chyba nie przeczytałeś też wiadomości o nowej godzinie, bo musiała dojść późno. Wszystko w porządku? Daj znać, kiedy się spotkamy.",
  ["pewnie", "chyba", "musiał / musiała", "pytanie"],
  20,
  90,
  9,
);
console.log("B2 10B", b.save(), "unit 10 total", renumber(10, PL));
