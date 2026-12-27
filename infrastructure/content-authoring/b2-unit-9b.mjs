// Spanish for Polish speakers — B2 unit 9B (Según parece…: según, al parecer, se dice que, supuestamente; impersonal
// and passive se) exercises.
//   node infrastructure/content-authoring/b2-unit-9b.mjs
// Images come from the owner at the end of B2; no image block yet (b2-u9-rumour-pl.webp is the pl-es 9B photo).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(9, "es-b2-unit-9-reporting", 400, B2);
// PERCIBIR
b.mc("es-b2-u9b-listen-rumour", "perceive", "Dialog: o czym są plotki?", "Mudanza.", [
  "O przeprowadzce biura.",
  "O nowym szefie.",
  "O urlopach.",
]);
b.mc("es-b2-u9b-listen-source", "perceive", "Dialog: od kogo Carlos ma wiadomość?", "Amparo.", [
  "Od Amparo, która słyszała to na recepcji.",
  "Od Andrésa.",
  "Z gazety.",
]);
b.mc("es-b2-u9b-listen-nuria", "perceive", "Dialog: co słyszała Nuria?", "Centro.", [
  "Że szukają biur w centrum.",
  "Że biuro zostanie na miejscu.",
  "Że wszyscy stracą pracę.",
]);
b.mc("es-b2-u9b-listen-friday", "perceive", "Dialog: kiedy sprawa ma być omówiona?", "Reunión.", [
  "Na spotkaniu w piątek.",
  "W poniedziałek rano.",
  "W przyszłym roku.",
]);
b.tf(
  "es-b2-u9b-listen-official",
  "perceive",
  "Dialog: coś już ogłoszono oficjalnie.",
  "Todavía no.",
  false,
);
b.tf(
  "es-b2-u9b-listen-ola",
  "perceive",
  "Dialog: Ola uwierzy dopiero po oficjalnym ogłoszeniu.",
  "Publicar.",
  true,
);
// CONECTAR
b.match(
  "es-b2-u9b-match-distance",
  "connect",
  "Połącz wyrażenie z polskim odpowiednikiem.",
  "Dystans.",
  [
    ["según", "według"],
    ["supuestamente", "rzekomo"],
    ["se dice que", "mówi się, że"],
    ["he oído que", "słyszałem, że"],
  ],
);
b.mc(
  "es-b2-u9b-doubt",
  "connect",
  "Nie wierzysz w tę informację. Który zwrot najlepiej to pokaże?",
  "Powątpiewanie.",
  ["Supuestamente", "Seguro que", "Por supuesto"],
);
b.mc("es-b2-u9b-source-q", "connect", "Chcesz zapytać o źródło. Co mówisz?", "Kto to mówi.", [
  "¿Quién lo dice?",
  "¿Cómo lo dices?",
  "¿Dónde vas?",
]);
b.tf(
  "es-b2-u9b-radio",
  "connect",
  "„Radio pasillo” to potoczne określenie plotek w pracy.",
  "Pasillo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u9b-se-plural",
  "structure",
  "___ traductores con experiencia.",
  "Zgoda z rzeczownikiem.",
  ["Se buscan", "Se busca", "Buscan se"],
);
b.mc("es-b2-u9b-se-a", "structure", "___ a los empleados a la cena.", "Z przyimkiem a.", [
  "Se invita",
  "Se invitan",
  "Invitan se",
]);
b.mc("es-b2-u9b-se-sell", "structure", "___ pisos en esta calle.", "Liczba mnoga.", [
  "Se venden",
  "Se vende",
  "Venden se",
]);
b.mc("es-b2-u9b-se-impersonal", "structure", "„Tu dobrze się żyje.” Co wybierasz?", "Bezosobowe.", [
  "Aquí se vive bien.",
  "Aquí se viven bien.",
  "Aquí vive se bien.",
]);
b.mc("es-b2-u9b-segun", "structure", "___ el periódico, mañana lloverá.", "Bez de.", [
  "Según",
  "Según de",
  "Según a",
]);
b.gap(
  "es-b2-u9b-gap-se",
  "structure",
  "Uzupełnij: se habla, se alquilan, se ha anunciado.",
  "Zgoda.",
  "Aquí ___ español. Ya ___ el nuevo horario. ___ habitaciones.",
  [["se habla"], ["se ha anunciado"], ["Se alquilan", "se alquilan"]],
);
b.gap(
  "es-b2-u9b-gap-source",
  "structure",
  "Uzupełnij: según, parecer, visto.",
  "Zwroty.",
  "___ Carlos, cierran en agosto. Al ___, es cierto. Por lo ___, nadie lo sabe.",
  [["Según", "según"], ["parecer"], ["visto"]],
);
b.tf(
  "es-b2-u9b-pasiva",
  "structure",
  "W „se buscan oficinas” czasownik zgadza się z „oficinas”.",
  "Liczba.",
  true,
);
b.tf("es-b2-u9b-segun-de", "structure", "Poprawne jest „según de Amparo”.", "Bez de.", false);
b.match("es-b2-u9b-match-halves", "structure", "Połącz początek z końcem.", "Sens.", [
  ["Según el jefe,", "la oficina no se muda."],
  ["Se dice que", "habrá cambios."],
  ["Al parecer,", "nadie ha visto nada."],
  ["Se buscan", "dos diseñadores."],
]);
b.order(
  "es-b2-u9b-order-rumour",
  "structure",
  "Ułóż: Mówi się, że firma się przeprowadza.",
  "Se dice.",
  ["Se dice que", "la empresa", "se", "muda."],
);
b.order("es-b2-u9b-order-source", "structure", "Ułóż: Według Amparo czynsz wzrósł.", "Según.", [
  "Según Amparo,",
  "el alquiler",
  "ha",
  "subido.",
]);
// TRANSFORMAR
b.ta(
  "es-b2-u9b-to-distance-1",
  "transform",
  "Dodaj dystans z „según”: Amparo dice que nos mudamos.",
  "Según.",
  ["Según Amparo, nos mudamos."],
);
b.ta(
  "es-b2-u9b-to-distance-2",
  "transform",
  "Przekształć z „se dice que”: La gente dice que habrá teletrabajo.",
  "Se dice.",
  ["Se dice que habrá teletrabajo."],
);
b.ta(
  "es-b2-u9b-to-se",
  "transform",
  "Przekształć na se pasywne: La empresa busca dos traductores.",
  "Zgoda.",
  ["Se buscan dos traductores."],
);
b.ta(
  "es-b2-u9b-translate",
  "transform",
  "Powiedz po hiszpańsku: Podobno szef wyjechał.",
  "Al parecer.",
  [
    "Al parecer, el jefe se ha ido.",
    "Al parecer, el jefe se fue.",
    "Por lo visto, el jefe se ha ido.",
  ],
);
b.ta("es-b2-u9b-fix-se", "transform", "Popraw błąd: Se vende pisos.", "Zgoda.", [
  "Se venden pisos.",
]);
b.ta("es-b2-u9b-fix-segun", "transform", "Popraw błąd: Según de la radio, hará calor.", "Según.", [
  "Según la radio, hará calor.",
]);
// SONAR
b.mc("es-b2-u9b-sound-segun", "sound", "Gdzie jest akcent w „según”?", "Koniec.", [
  "se-GÚN",
  "SE-gun",
  "seg-UN",
]);
b.mc("es-b2-u9b-sound-doubt", "sound", "Jak zaznaczysz wątpliwość głosem?", "Pauza.", [
  "Wydłużając „supuestamente” i robiąc po nim pauzę.",
  "Mówiąc bardzo szybko i cicho.",
  "Krzycząc na końcu.",
]);
b.tf("es-b2-u9b-sound-parecer", "sound", "W „parecer” akcent pada na końcu.", "-cer.", true);
// CULTURA
b.mc("es-b2-u9b-culture-friday", "culture", "Tekst: co okazało się w piątek?", "Andrés.", [
  "Biuro zostaje w tej samej dzielnicy.",
  "Biuro przenosi się na przedmieścia.",
  "Firma się zamyka.",
]);
b.mc(
  "es-b2-u9b-culture-question",
  "culture",
  "O co Ola pyta, zanim powtórzy wiadomość?",
  "Źródło.",
  ["Według kogo to wiadomo.", "Czy to dobra wiadomość.", "Czy można o tym mówić w domu."],
);
b.tf(
  "es-b2-u9b-culture-source",
  "culture",
  "„Según fuentes oficiales” wskazuje, że informacja ma źródło.",
  "Fuentes.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u9b-write-rumour",
  "express",
  "Napisz koleżance, co słyszałeś o zmianach w twoim mieście, z dystansem i z podaniem źródła.",
  "Sprawdź: según, al parecer lub se dice que, se pasywne, pytanie o opinię.",
  "¿Sabes lo último? Según mi vecino, se van a cerrar dos calles del centro a los coches. Al parecer, se está discutiendo en el Ayuntamiento, pero todavía no se ha publicado nada. Se dice que también habrá más autobuses. ¿Tú qué opinas? Yo no me lo creo hasta verlo.",
  ["según", "al parecer / se dice que", "se pasywne", "pytanie"],
  35,
  100,
  9,
);
b.write(
  "es-b2-u9b-write-news",
  "express",
  "Napisz krótką notkę informacyjną o wydarzeniu w okolicy, używając se i źródła.",
  "Sprawdź: según fuentes, se ha anunciado, se abrirá / se cerrará, rejestr neutralny.",
  "Según fuentes del Ayuntamiento, el próximo año se abrirá una biblioteca nueva en el barrio de Ruzafa. Al parecer, se han reservado los fondos, aunque no se ha fijado la fecha de las obras. Los vecinos, que llevan años pidiéndola, se han mostrado satisfechos.",
  ["según fuentes", "se pasywne", "al parecer", "rejestr neutralny"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "b2-u9-rumour.webp",
    prompt:
      "Office colleagues gossiping by a coffee machine in a Valencia office: a man leaning in to whisper, two women listening with curious and sceptical faces, warm winter light, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u9-rumour-pl.webp",
    prompt:
      "Office colleagues gossiping by a coffee machine in a Warsaw office in December: a Polish man speaking behind his hand, two women listening with curious and sceptical expressions, a small Christmas decoration in the background, snow outside the window, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 9B", b.save(), "unit 9 total", renumber(9, B2));
