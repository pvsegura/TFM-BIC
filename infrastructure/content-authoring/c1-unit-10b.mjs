// Spanish for Polish speakers — C1 unit 10B (Quien reciba este mensaje…: free and generalising relatives — quien /
// todo aquel que + subjunctive, sea cual sea, cualquier / cualquiera, mood by known or unknown referent) exercises.
//   node infrastructure/content-authoring/c1-unit-10b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u10-scam.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(10, "es-c1-unit-10-scam", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u10b-listen-pablo",
  "perceive",
  "Dialog: skąd wiadomo, że wiadomość nie jest od Pabla?",
  "Medio metro.",
  ["Pablo siedzi obok z telefonem w ręce.", "Pablo nie ma telefonu.", "Pablo jest za granicą."],
);
b.mc(
  "es-c1-u10b-listen-money",
  "perceive",
  "Dialog: o ile pieniędzy prosi oszust?",
  "Novecientos.",
  ["O 900 euro", "O 90 euro", "O 700 euro"],
);
b.mc(
  "es-c1-u10b-listen-rosa",
  "perceive",
  "Dialog: czym, według Rosy, oszust różni się od jej syna?",
  "Con más educación.",
  ["Pisze grzeczniej.", "Pisze z błędami.", "Pisze za długo."],
);
b.mc(
  "es-c1-u10b-listen-test",
  "perceive",
  "Dialog: o co Carlos pyta oszusta?",
  "Algo que solo sepa Pablo.",
  ["O imię rybki", "O numer konta", "O datę urodzenia"],
);
b.tf(
  "es-c1-u10b-listen-truth",
  "perceive",
  "Dialog: Rosa od dawna znała prawdę o rybce.",
  "„Uciekła”.",
  false,
);
b.mc("es-c1-u10b-listen-advice", "perceive", "Dialog: co radzi Ola?", "Bloquéalo y avisa.", [
  "Zablokować numer i ostrzec innych rodziców.",
  "Wysłać połowę pieniędzy.",
  "Umówić się z oszustem.",
]);
// CONECTAR
b.match(
  "es-c1-u10b-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Bezpieczeństwo w sieci.",
  [
    ["la contraseña", "hasło"],
    ["el enlace", "link"],
    ["la estafa", "oszustwo"],
    ["los datos personales", "dane osobowe"],
  ],
);
b.mc("es-c1-u10b-pasar", "connect", "„Podał się za policjanta.” Co wybierasz?", "Hacerse pasar…", [
  "Se hizo pasar por policía.",
  "Se hizo pasar de policía.",
  "Hizo pasarse para policía.",
]);
b.mc("es-c1-u10b-fiarse", "connect", "No me fío ___ ese mensaje.", "Stały przyimek.", [
  "de",
  "en",
  "a",
]);
b.tf(
  "es-c1-u10b-trampa",
  "connect",
  "Caer en la trampa znaczy „dać się nabrać”.",
  "Trampa to pułapka.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u10b-quien",
  "structure",
  "„Kto skończy pierwszy, niech podniesie rękę.” Co wybierasz?",
  "Jeszcze nie wiadomo kto.",
  [
    "Quien termine primero, que levante la mano.",
    "Quien termina primero, que levanta la mano.",
    "Quien terminó primero, que levante la mano.",
  ],
);
b.mc(
  "es-c1-u10b-known",
  "structure",
  "El que lleva gafas es mi hermano. Dlaczego indicativo?",
  "Konkretna osoba.",
  ["Bo wiem, o kogo chodzi.", "Bo to życzenie.", "Bo nikt nie nosi okularów."],
);
b.mc(
  "es-c1-u10b-whatever",
  "structure",
  "„Zrób, cokolwiek ci powie lekarka.” (jeszcze jej nie widział)",
  "Przyszłość, nieznane.",
  [
    "Haz lo que te diga la médica.",
    "Haz lo que te dice la médica.",
    "Haz lo que te dijo la médica.",
  ],
);
b.mc("es-c1-u10b-cualquier", "structure", "Które zdanie jest poprawne?", "Przed rzeczownikiem.", [
  "Llámame a cualquier hora.",
  "Llámame a cualquiera hora.",
  "Llámame a cualquieres hora.",
]);
b.mc("es-c1-u10b-cualquiera", "structure", "Eso ___ lo sabe.", "Bez rzeczownika.", [
  "cualquiera",
  "cualquier",
  "cualquiera que",
]);
b.mc(
  "es-c1-u10b-sean",
  "structure",
  "___ los resultados, publicaremos el estudio.",
  "Liczba mnoga.",
  ["Sean cuales sean", "Sea cual sea", "Sean cual sean"],
);
b.mc(
  "es-c1-u10b-aquel",
  "structure",
  "Które zdanie pasuje do oficjalnego komunikatu?",
  "Uroczysty ton.",
  [
    "Todo aquel que desee participar deberá inscribirse.",
    "El que quiera venir, que venga y ya está.",
    "Todo aquel que desea participar, hala, a inscribirse.",
  ],
);
b.match(
  "es-c1-u10b-match-ever",
  "structure",
  "Połącz wyrażenie z tłumaczeniem.",
  "Trzy razy „-kolwiek” i raz „każdy”.",
  [
    ["sea quien sea", "ktokolwiek to jest"],
    ["sea cual sea el motivo", "jakikolwiek jest powód"],
    ["digan lo que digan", "cokolwiek mówią"],
    ["cualquiera", "każdy, byle kto"],
  ],
);
b.gap(
  "es-c1-u10b-gap-subj",
  "structure",
  "Uzupełnij w subjuntivo: querer, necesitar, venir.",
  "Nieznane osoby.",
  "Quien ___ café, que lo diga. Ayudaremos a todo aquel que lo ___. Los que ___ tarde no encontrarán sitio.",
  [["quiera"], ["necesite"], ["vengan"]],
);
b.gap(
  "es-c1-u10b-gap-cualquier",
  "structure",
  "Uzupełnij: cualquier albo cualquiera.",
  "Spójrz, czy obok stoi rzeczownik.",
  "En ___ bar te lo dirán. Era un martes ___. ___ puede equivocarse.",
  [["cualquier"], ["cualquiera"], ["Cualquiera"]],
);
b.tf(
  "es-c1-u10b-proverb",
  "structure",
  "W przysłowiu Quien no arriesga no gana stoi indicativo, bo to ogólna prawda.",
  "Prawdy ogólne.",
  true,
);
b.order(
  "es-c1-u10b-order-warning",
  "structure",
  "Ułóż: Kto zobaczy coś dziwnego, niech zadzwoni na policję.",
  "Quien + subjuntivo, que + subjuntivo.",
  ["Quien vea", "algo raro,", "que llame", "a la policía."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u10b-to-quien",
  "transform",
  "Zamień si alguien na quien: Si alguien tiene frío, que cierre la ventana.",
  "Tener w subjuntivo.",
  ["Quien tenga frío, que cierre la ventana."],
);
b.ta(
  "es-c1-u10b-to-sea-cual",
  "transform",
  "Zamień na sea cual sea: No importa cuál es la respuesta, escríbeme.",
  "Bez no importa.",
  ["Sea cual sea la respuesta, escríbeme."],
);
b.ta(
  "es-c1-u10b-to-plural",
  "transform",
  "Przepisz w liczbie mnogiej: sea cual sea el problema",
  "Zmieniają się wszystkie słowa.",
  ["sean cuales sean los problemas"],
);
b.ta(
  "es-c1-u10b-to-formal",
  "transform",
  "Przepisz uroczyściej z todo aquel que: Quien quiera ayudar puede llamarnos.",
  "Tryb zostaje.",
  ["Todo aquel que quiera ayudar puede llamarnos."],
);
b.ta(
  "es-c1-u10b-fix-cualquier",
  "transform",
  "Popraw błąd: Puedes venir cualquiera día.",
  "Forma skrócona.",
  ["Puedes venir cualquier día."],
);
b.ta(
  "es-c1-u10b-translate-anyone",
  "transform",
  "Powiedz po hiszpańsku z poder i pasarle: To się może zdarzyć każdemu.",
  "Przyimek a + cualquiera.",
  [
    "Puede pasarle a cualquiera.",
    "Eso puede pasarle a cualquiera.",
    "Le puede pasar a cualquiera.",
    "Eso le puede pasar a cualquiera.",
    "Esto puede pasarle a cualquiera.",
    "Esto le puede pasar a cualquiera.",
  ],
);
// SONAR
b.mc(
  "es-c1-u10b-sound-beats",
  "sound",
  "Które słowa są mocne w sean cuales sean?",
  "Rytm powtórzenia.",
  ["Pierwsze i ostatnie", "Tylko środkowe", "Wszystkie jednakowo"],
);
b.mc(
  "es-c1-u10b-sound-cualquiera",
  "sound",
  "Gdzie pada akcent w cualquiera?",
  "Przedostatnia sylaba.",
  ["cual-QUIE-ra", "CUAL-quie-ra", "cual-quie-RA"],
);
b.tf(
  "es-c1-u10b-sound-estafa",
  "sound",
  "W estafa początkowe e można pominąć.",
  "E jest zawsze słyszalne.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u10b-culture-test",
  "culture",
  "Ogłoszenie: jak najprościej sprawdzić, czy pisze prawdziwe dziecko?",
  "El número de siempre.",
  ["Zadzwonić na jego stary numer.", "Poprosić o zdjęcie dowodu.", "Wysłać jedno euro na próbę."],
);
b.mc(
  "es-c1-u10b-culture-lady",
  "culture",
  "Ogłoszenie: co sąsiadka z szóstego wysłała oszustowi?",
  "Dopisek ołówkiem.",
  ["Przepis kulinarny", "Pieniądze", "Swoje hasło"],
);
b.tf(
  "es-c1-u10b-culture-017",
  "culture",
  "W Hiszpanii pod numerem 017 można bezpłatnie zapytać o cyberbezpieczeństwo.",
  "Telefon pomocy.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u10b-write-notice",
  "express",
  "Napisz ogłoszenie dla sąsiadów: ktoś podaje się za pracownika gazowni i chce wejść do mieszkań. Użyj quien + subjuntivo, todo aquel que, sea quien sea i cualquier.",
  "Sprawdź: forma ustedes, tryb po quien i aquel que, konkretne rady, uprzejmy ton.",
  "Queridos vecinos: Esta semana un hombre se ha hecho pasar por empleado del gas para entrar en las casas. Sea quien sea, no le abran la puerta. Quien lo vea en el portal, que llame a la policía y no discuta con él. Todo aquel que tenga dudas puede telefonear a la compañía: el número está en cualquier factura. Los técnicos de verdad avisan antes. Si alguien ya le ha abierto, que no se avergüence y que me lo diga. Gracias a todos. Rosa, segundo B",
  ["tryb", "konkretne rady", "rejestr"],
  45,
  120,
  9,
);
b.write(
  "es-c1-u10b-write-reply",
  "express",
  "Dostałeś wiadomość „Hola, mamá / papá, es mi número nuevo”, choć nie masz dzieci. Napisz zabawną odpowiedź, w której niczego nie zdradzasz i nie wysyłasz pieniędzy.",
  "Sprawdź: ironia bez obrażania, brak danych osobowych, co najmniej jedno zdanie z subjuntivo.",
  "¡Hijo mío, qué alegría! No sabía que existías. Llevo cincuenta años sin noticias tuyas y me escribes para pedirme dinero: se nota que eres de la familia. Sea cual sea tu problema, la respuesta de una madre es siempre la misma: come bien y abrígate. El dinero no te lo mando, pero quien quiera ser mi hijo tiene que venir a fregar los platos el domingo. Trae pan. Besos, mamá",
  ["ironia", "ostrożność", "poprawność"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u10-scam.webp",
    prompt:
      "Sunday family lunch in a Valencia dining room in December: a man in his late forties looks in astonishment at his phone (screen not readable) while his son, about twenty-one, right next to him, spoon in hand over a big paella, holds up his own phone, a woman in her late forties with dark curly hair crosses her arms with a suspicious look, a young blonde woman laughs, warm light, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 10B", b.save(), "unit 10 total", renumber(10, C1));
