// Spanish for Polish speakers — B2 unit 1B (Ojalá pudiera: impossible wishes; ojalá + presente / imperfecto de subjuntivo,
// me gustaría que + imperfecto de subjuntivo, ¡quién pudiera!) exercises.
//   node infrastructure/content-authoring/b2-unit-1b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u1-monday.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(1, "es-b2-unit-1-wishes", 400, B2);
// PERCIBIR
b.mc(
  "es-b2-u1b-listen-javier",
  "perceive",
  "Dialog: czego życzy sobie Javier na początku?",
  "¡Qué lunes!",
  ["Żeby był piątek.", "Żeby przestało padać.", "Żeby dostał podwyżkę."],
);
b.mc(
  "es-b2-u1b-listen-office",
  "perceive",
  "Dialog: gdzie Javier chciałby mieć biuro?",
  "Con los pies en la arena.",
  ["Na plaży.", "W domu.", "W Walencji."],
);
b.mc(
  "es-b2-u1b-listen-answer",
  "perceive",
  "Dialog: kiedy Ola dostanie odpowiedź z Walencji?",
  "Me dijeron que tendrían una respuesta…",
  ["W tym tygodniu.", "Jutro.", "Za miesiąc."],
);
b.mc(
  "es-b2-u1b-listen-parents",
  "perceive",
  "Dialog: dlaczego Ola chciałaby, żeby rodzice mówili po hiszpańsku?",
  "Para que pudieran visitarme solos…",
  [
    "Żeby mogli ją odwiedzać sami, bez gubienia się.",
    "Żeby rozmawiali z Javierem.",
    "Żeby mogli pracować w Hiszpanii.",
  ],
);
b.tf(
  "es-b2-u1b-listen-boss",
  "perceive",
  "Dialog: pani Moreno daje wszystkim wolny piątek.",
  "Ya me gustaría a mí…",
  false,
);
b.mc(
  "es-b2-u1b-listen-pierogi",
  "perceive",
  "Dialog: co obiecuje Ola Javierowi, gdyby wyjechała?",
  "Te enseñaría a hacerlos.",
  [
    "Że nauczy go robić pierogi.",
    "Że będzie przyjeżdżać co tydzień.",
    "Że zostawi mu swoje biurko.",
  ],
);
// CONECTAR
b.match(
  "es-b2-u1b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["soñar despierto", "marzyć na jawie"],
    ["el día libre", "dzień wolny"],
    ["perderse", "zgubić się"],
    ["¡Quién pudiera!", "Kto by nie chciał!"],
  ],
);
b.mc(
  "es-b2-u1b-coger",
  "connect",
  "Co znaczy ¿Te van a coger? w rozmowie o pracy w Hiszpanii?",
  "Coger: wziąć.",
  ["Przyjmą cię?", "Złapią cię?", "Odwiozą cię?"],
);
b.mc("es-b2-u1b-ya-me-gustaria", "connect", "Co wyraża Ya me gustaría a mí?", "Ironia.", [
  "„Sam bym chciał, ale nie ma szans”.",
  "„Bardzo mi się podoba”.",
  "„Już to lubię”.",
]);
b.mc(
  "es-b2-u1b-lo-dificil",
  "connect",
  "„Najlepsze jest to, że…” Co wybierasz?",
  "Lo + przymiotnik.",
  ["Lo bueno es que…", "El bueno es que…", "La buena es que…"],
);
// ESTRUCTURAR
b.mc(
  "es-b2-u1b-impossible",
  "structure",
  "Jest poniedziałek. „Szkoda, że to nie piątek.” Co wybierasz?",
  "Niemożliwe teraz: imperfecto de subjuntivo.",
  ["Ojalá fuera viernes.", "Ojalá sea viernes.", "Ojalá es viernes."],
);
b.mc(
  "es-b2-u1b-possible",
  "structure",
  "„Oby zadzwonili w tym tygodniu.” (to możliwe) Co wybierasz?",
  "Możliwe: presente de subjuntivo.",
  [
    "Ojalá me llamen esta semana.",
    "Ojalá me llamarán esta semana.",
    "Ojalá me llaman esta semana.",
  ],
);
b.mc(
  "es-b2-u1b-which-impossible",
  "structure",
  "Które życzenie mówiący uważa za niemożliwe?",
  "Imperfecto de subjuntivo.",
  ["Ojalá mis padres hablaran español.", "Ojalá apruebe el examen.", "Ojalá haga sol el sábado."],
);
b.gap(
  "es-b2-u1b-gap-ojala",
  "structure",
  "Uzupełnij imperfecto de subjuntivo: estar (tú), tener (yo), vivir (nosotros).",
  "Ojalá + niemożliwe.",
  "Ojalá ___ aquí conmigo. Ojalá ___ más vacaciones. Ojalá ___ junto al mar.",
  [["estuvieras"], ["tuviera"], ["viviéramos"]],
);
b.mc(
  "es-b2-u1b-me-gustaria-que",
  "structure",
  "„Chciałabym, żebyś przyszedł na moje urodziny.” Co wybierasz?",
  "Me gustaría que + imperfecto de subjuntivo.",
  [
    "Me gustaría que vinieras a mi cumpleaños.",
    "Me gustaría que vienes a mi cumpleaños.",
    "Me gustaría venir tú a mi cumpleaños.",
  ],
);
b.mc(
  "es-b2-u1b-same-subject",
  "structure",
  "„Chciałbym mieszkać nad morzem.” Co wybierasz?",
  "Ten sam podmiot: bezokolicznik.",
  [
    "Me gustaría vivir junto al mar.",
    "Me gustaría que viviera junto al mar.",
    "Me gustaría que vivo junto al mar.",
  ],
);
b.gap(
  "es-b2-u1b-gap-correlation",
  "structure",
  "Uzupełnij imperfecto de subjuntivo: quedarse (tú), dar (ellos), llamar (ella).",
  "Condicional + que + imperfecto de subjuntivo.",
  "Preferiría que te ___ en casa. Sería genial que nos ___ el viernes libre. Me gustaría que me ___ más a menudo.",
  [["quedaras"], ["dieran"], ["llamara"]],
);
b.mc(
  "es-b2-u1b-quien",
  "structure",
  "Przyjaciel mówi: «Me voy un mes a Tailandia». Jak westchniesz z zazdrością?",
  "¡Quién + imperfecto de subjuntivo!",
  ["¡Quién pudiera!", "¡Quién puede!", "¡Quién podría!"],
);
b.tf(
  "es-b2-u1b-ojala-que",
  "structure",
  "Ojalá fuera viernes i Ojalá que fuera viernes znaczą to samo.",
  "Que po ojalá jest opcjonalne.",
  true,
);
b.tf(
  "es-b2-u1b-ojala-conditional",
  "structure",
  "Po ojalá można postawić condicional: ojalá sería viernes.",
  "Po ojalá: tylko subjuntivo.",
  false,
);
b.order(
  "es-b2-u1b-order-ojala",
  "structure",
  "Ułóż: Szkoda, że nie mieszkasz bliżej.",
  "Ojalá + imperfecto de subjuntivo.",
  ["Ojalá", "vivieras", "más", "cerca."],
);
b.order(
  "es-b2-u1b-order-genial",
  "structure",
  "Ułóż: Byłoby super, gdyby biuro było na plaży.",
  "Sería genial que…",
  ["Sería genial", "que la oficina", "estuviera", "en la playa."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u1b-to-impossible",
  "transform",
  "Masz pewność, że to się nie stanie. Zmień: Ojalá tenga tiempo.",
  "Ojalá + imperfecto de subjuntivo.",
  ["Ojalá tuviera tiempo.", "Ojalá tuviese tiempo.", "Ojalá que tuviera tiempo."],
);
b.ta(
  "es-b2-u1b-to-other-subject",
  "transform",
  "Zmień tak, żeby chodziło o twojego brata: Me gustaría estudiar en Madrid. (mi hermano)",
  "Me gustaría que mi hermano…",
  [
    "Me gustaría que mi hermano estudiara en Madrid.",
    "Me gustaría que mi hermano estudiase en Madrid.",
  ],
);
b.ta(
  "es-b2-u1b-translate-here",
  "transform",
  "Powiedz po hiszpańsku: Szkoda, że cię tu nie ma. (z ojalá)",
  "Ojalá + estar.",
  ["Ojalá estuvieras aquí.", "Ojalá que estuvieras aquí.", "Ojalá estuvieses aquí."],
);
b.ta(
  "es-b2-u1b-translate-parents",
  "transform",
  "Powiedz po hiszpańsku: Chciałabym, żeby moi rodzice mieszkali bliżej.",
  "Me gustaría que…",
  [
    "Me gustaría que mis padres vivieran más cerca.",
    "Me gustaría que mis padres vivieran más cerca de mí.",
    "Me gustaría que mis padres viviesen más cerca.",
  ],
);
b.ta(
  "es-b2-u1b-fix-error",
  "transform",
  "Popraw błąd: Me gustaría que me ayudas con la mudanza.",
  "Condicional + que + imperfecto de subjuntivo.",
  ["Me gustaría que me ayudaras con la mudanza.", "Me gustaría que me ayudases con la mudanza."],
);
b.ta(
  "es-b2-u1b-translate-young",
  "transform",
  "Westchnij po hiszpańsku: Kto by nie chciał znowu mieć dwudziestu lat!",
  "¡Quién + tener!",
  [
    "¡Quién tuviera veinte años otra vez!",
    "¡Quién tuviera otra vez veinte años!",
    "¡Quién tuviera veinte años de nuevo!",
  ],
);
// SONAR
b.mc("es-b2-u1b-sound-ojala", "sound", "Gdzie pada akcent w ojalá?", "Tylda.", [
  "o-cha-LÁ",
  "O-cha-la",
  "o-CHA-la",
]);
b.mc("es-b2-u1b-sound-j", "sound", "Jak brzmi j w ojalá?", "Jak w jamón.", [
  "Jak polskie ch.",
  "Jak polskie j.",
  "Jak polskie dż.",
]);
b.tf(
  "es-b2-u1b-sound-sigh",
  "sound",
  "W życzeniu niemożliwym (¡Ojalá fuera viernes…!) głos zwykle zaczyna wysoko i powoli opada.",
  "Westchnienie.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u1b-culture-ewa",
  "culture",
  "Tekst: czego brakuje Ewie w Sewilli w Boże Narodzenie?",
  "Ojalá nevara…",
  ["Śniegu i zimy.", "Choinki.", "Prezentów."],
);
b.mc(
  "es-b2-u1b-culture-list",
  "culture",
  "Tekst: co pisałaby Ewa, gdyby mieszkała w Poznaniu?",
  "La lista contraria.",
  [
    "Odwrotną listę: słońce w lutym, tapas, rozmowy na ulicy.",
    "Tę samą listę.",
    "Nic, bo byłaby szczęśliwa.",
  ],
);
b.tf(
  "es-b2-u1b-culture-origin",
  "culture",
  "Słowo ojalá pochodzi z arabskiego.",
  "Historia Półwyspu Iberyjskiego.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u1b-write-list",
  "express",
  "Napisz swoją listę życzeń: trzy możliwe w tym roku i trzy niemożliwe. Dodaj jedno życzenie dotyczące innej osoby.",
  "Sprawdź: ojalá + presente de subjuntivo dla możliwych, ojalá + imperfecto de subjuntivo dla niemożliwych, me gustaría que + imperfecto de subjuntivo.",
  "Este año, ojalá apruebe el examen B2, ojalá encuentre un piso con terraza y ojalá mi hermana venga a verme en verano. Pero tengo también deseos imposibles: ojalá el día tuviera treinta horas, ojalá viviera a cinco minutos del mar y ojalá mi abuela estuviera todavía con nosotros. Y me gustaría que mis amigos de Polonia me visitaran más a menudo.",
  ["ojalá + presente", "ojalá + imperfecto de subjuntivo", "me gustaría que", "sześć życzeń"],
  50,
  100,
  9,
);
b.write(
  "es-b2-u1b-write-message",
  "express",
  "Napisz wiadomość do przyjaciela, który mieszka daleko: powiedz, czego żałujesz, że go nie ma, czego byś chciał i co możliwego planujecie.",
  "Sprawdź: ojalá estuvieras…, me gustaría que…, sería genial que…, ojalá + presente dla realnego planu.",
  "¡Hola, Marta! Hoy he pasado por nuestro bar favorito y me he acordado de ti. Ojalá estuvieras aquí: me gustaría que tomáramos un café juntas como antes. Sería genial que vivieras en la misma ciudad que yo, pero bueno, eso es imposible. Lo bueno es que en abril tengo vacaciones. Ojalá encuentre un vuelo barato y pueda ir a verte. ¡Te echo de menos! Ola",
  ["ojalá estuvieras", "me gustaría que", "sería genial que", "ojalá + presente"],
  50,
  100,
  9,
);
planImages([
  {
    asset: "b2-u1-monday.webp",
    prompt:
      "Monday morning in a small travel agency office in Madrid, rain running down the window; a young blonde woman and a young dark-haired Spanish man stand by the coffee machine holding mugs and daydreaming, he looks out of the window with a longing smile, she looks hopefully at her phone with a black screen; in the doorway an elegant woman in her fifties with a folder raises an eyebrow at them, warm indoor light against grey daylight, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
]);
console.log("B2 1B", b.save(), "unit 1 total", renumber(1, B2));
