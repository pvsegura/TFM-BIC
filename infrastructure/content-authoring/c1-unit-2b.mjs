// Spanish for Polish speakers — C1 unit 2B (¡Haberlo dicho!: reproach and regret in the past — tendría / debería /
// podría haber + participio, ¡haber + participio!, no tener por qué, más me habría valido, debí vs debí de; apologising)
// exercises.
//   node infrastructure/content-authoring/c1-unit-2b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u2-tickets.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(2, "es-c1-unit-2-reproaches", 400, C1);
// PERCIBIR
b.mc("es-c1-u2b-listen-problem", "perceive", "Dialog: jaki jest problem?", "La feria.", [
  "Targi przesunięto na czwartek, a Ola kupiła bilety na środę.",
  "Targi odwołano.",
  "Ola kupiła za mało biletów.",
]);
b.mc(
  "es-c1-u2b-listen-why-early",
  "perceive",
  "Dialog: dlaczego Ola kupiła bilety tak wcześnie?",
  "El doble.",
  [
    "Poprosiła ją Amparo, a późno kupione bilety są dwa razy droższe.",
    "Bo chciała mieć dobre miejsca.",
    "Bo Carlos jej kazał.",
  ],
);
b.tf(
  "es-c1-u2b-listen-amparo",
  "perceive",
  "Dialog: Amparo uważa, że Ola mogła ją wcześniej zapytać o datę.",
  "Podrías haberme preguntado.",
  true,
);
b.mc(
  "es-c1-u2b-listen-carlos",
  "perceive",
  "Dialog: co Carlos mówi o mailu o zmianie?",
  "Debí de…",
  ["Że pewnie go przeczytał i zapomniał.", "Że nigdy go nie dostał.", "Że wysłał go Oli."],
);
b.mc("es-c1-u2b-listen-cost", "perceive", "Dialog: ile kosztuje zmiana?", "Por billete.", [
  "Dziesięć euro za bilet.",
  "Dziesięć euro za wszystkie bilety.",
  "Nic, zmiana jest darmowa.",
]);
b.mc("es-c1-u2b-listen-end", "perceive", "Dialog: jak kończy się rozmowa?", "A ver si…", [
  "Żartem Oli, że Carlos powinien czytać maile.",
  "Kłótnią Amparo i Carlosa.",
  "Tym, że nikt nie jedzie na targi.",
]);
// CONECTAR
b.match(
  "es-c1-u2b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["no caí", "nie wpadłem na to"],
    ["la culpa es mía", "to moja wina"],
    ["no hace falta", "nie trzeba"],
    ["costar el doble", "kosztować dwa razy więcej"],
  ],
);
b.mc("es-c1-u2b-se-me-olvido", "connect", "Czym różni się se me olvidó od lo olvidé?", "Se me…", [
  "Brzmi łagodniej, jakby zapomnienie samo się przydarzyło.",
  "Znaczy, że ktoś inny zapomniał.",
  "Niczym, to czysto regionalna różnica.",
]);
b.mc(
  "es-c1-u2b-como-que",
  "connect",
  "Ktoś mówi: «La reunión es mañana». Jak protestujesz z niedowierzaniem?",
  "¿Cómo que…?",
  ["¿Cómo que mañana?", "¿Cómo mañana es?", "¿Qué mañana como?"],
);
b.tf(
  "es-c1-u2b-a-ver-si",
  "connect",
  "A ver si lees los correos to życzenie z lekkim przytykiem.",
  "A ver si + indicativo.",
  true,
);
// ESTRUCTURAR
b.match(
  "es-c1-u2b-match-meaning",
  "structure",
  "Połącz konstrukcję ze znaczeniem.",
  "Wyrzuty w przeszłości.",
  [
    ["tendría que haberlo hecho", "powinienem był to zrobić"],
    ["podrías haberlo hecho", "mogłeś to zrobić"],
    ["no tenías por qué hacerlo", "nie musiałeś tego robić"],
    ["debí de hacerlo", "pewnie to zrobiłem"],
  ],
);
b.mc("es-c1-u2b-participle", "structure", "Które zdanie jest poprawne?", "Haber + participio.", [
  "Debería haber llamado antes.",
  "Debería haber llamar antes.",
  "Debería he llamado antes.",
]);
b.mc(
  "es-c1-u2b-present-past",
  "structure",
  "„Powinienem był jej to powiedzieć” (ale nie powiedziałem). Co wybierasz?",
  "Przeszłość niespełniona.",
  ["Tendría que habérselo dicho.", "Tendría que decírselo.", "Tengo que decírselo."],
);
b.mc(
  "es-c1-u2b-haberlo",
  "structure",
  "Kolega mówi, że nie lubi ryby, kiedy obiad jest już na stole. Co mówisz z wyrzutem?",
  "¡Haber + participio!",
  ["¡Haberlo dicho!", "¡Tenías que decirlo!", "¡Lo haber dicho!"],
);
b.mc(
  "es-c1-u2b-no-por-que",
  "structure",
  "„Nie musiałeś przynosić prezentu.” Co wybierasz?",
  "Brak konieczności.",
  ["No tenías por qué traer nada.", "No tenías que traer nada.", "No debías de traer nada."],
);
b.mc("es-c1-u2b-debi-de", "structure", "Które zdanie jest przypuszczeniem?", "Debí de.", [
  "Debí de dejar las llaves en el coche.",
  "Debí dejar las llaves en casa.",
  "Debería haber dejado las llaves en casa.",
]);
b.tf(
  "es-c1-u2b-debi",
  "structure",
  "W starannym języku debí avisarte znaczy „powinienem był cię uprzedzić”.",
  "Indefinido od deber.",
  true,
);
b.gap(
  "es-c1-u2b-gap-reproach",
  "structure",
  "Uzupełnij: tener que (yo), poder (tú), deber (nosotros) + haber + participio.",
  "Tendría…, podrías…, deberíamos…",
  "Yo ___ salir antes. Tú ___ avisarme. Todos ___ mirar la web.",
  [["tendría que haber"], ["podrías haber"], ["deberíamos haber"]],
);
b.gap(
  "es-c1-u2b-gap-participles",
  "structure",
  "Uzupełnij participio: decir, hacer, poner.",
  "Nieregularne.",
  "Tendrías que haberlo ___. Podrías haber ___ la cena. Deberías haber ___ la mesa.",
  [["dicho"], ["hecho"], ["puesto"]],
);
b.mc(
  "es-c1-u2b-pronoun",
  "structure",
  "Które zdanie znaczy to samo co Te lo tendría que haber dicho?",
  "Zaimki z przodu albo przy haber.",
  [
    "Tendría que habértelo dicho.",
    "Tendría que haber te lo dicho.",
    "Tendría que haberlo te dicho.",
  ],
);
b.order(
  "es-c1-u2b-order-valido",
  "structure",
  "Ułóż: Lepiej by nam było zostać w domu.",
  "Más nos habría valido…",
  ["Más nos", "habría valido", "quedarnos", "en casa."],
);
b.order(
  "es-c1-u2b-order-podrias",
  "structure",
  "Ułóż: Mogłeś mnie zapytać wcześniej.",
  "Podrías haberme…",
  ["Podrías", "haberme preguntado", "antes."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u2b-to-reproach",
  "transform",
  "Zamień na wyrzut wobec siebie z tendría que haber: No miré la fecha.",
  "Tendría que haber + participio.",
  [
    "Tendría que haber mirado la fecha.",
    "Tendría que haberla mirado.",
    "Debería haber mirado la fecha.",
  ],
);
b.ta(
  "es-c1-u2b-to-podrias",
  "transform",
  "Zamień na wyrzut z podrías haber: No me llamaste.",
  "Podrías haber + participio.",
  ["Podrías haberme llamado.", "Me podrías haber llamado."],
);
b.ta(
  "es-c1-u2b-translate-haberlo",
  "transform",
  "Powiedz po hiszpańsku jednym wykrzyknieniem: Trzeba było przyjść wcześniej!",
  "¡Haber + participio!",
  ["¡Haber venido antes!", "¡Haber llegado antes!"],
);
b.ta(
  "es-c1-u2b-fix-error",
  "transform",
  "Popraw błąd (= nie musiałaś tego kupować): No tenías que comprarlo.",
  "Brak konieczności.",
  ["No tenías por qué comprarlo.", "No hacía falta comprarlo.", "No hacía falta que lo compraras."],
);
b.ta(
  "es-c1-u2b-translate-guess",
  "transform",
  "Powiedz po hiszpańsku: Pewnie zostawiłem telefon w biurze.",
  "Debí de.",
  [
    "Debí de dejar el móvil en la oficina.",
    "Debí de dejarme el móvil en la oficina.",
    "Debí de dejar el teléfono en la oficina.",
  ],
);
b.ta(
  "es-c1-u2b-translate-apology",
  "transform",
  "Powiedz po hiszpańsku: To moja wina, zapomniałem (wyleciało mi z głowy).",
  "Culpa mía, se me…",
  ["La culpa es mía, se me olvidó.", "Culpa mía, se me olvidó.", "Es culpa mía, se me olvidó."],
);
// SONAR
b.mc(
  "es-c1-u2b-sound-stress",
  "sound",
  "Gdzie padają akcenty w te lo tendría que haber dicho?",
  "Łańcuch.",
  ["Tylko na tendría i dicho.", "Na każdym słowie.", "Na te, lo i que."],
);
b.mc(
  "es-c1-u2b-sound-habertelo",
  "sound",
  "Dlaczego habértelo ma akcent graficzny?",
  "Trzecia od końca.",
  [
    "Bo akcent pada na trzecią sylabę od końca: ha-BER-te-lo.",
    "Bo każdy bezokolicznik z zaimkiem ma kreskę.",
    "Bo h jest nieme.",
  ],
);
b.tf(
  "es-c1-u2b-sound-que-haber",
  "sound",
  "W płynnej mowie que haber brzmi jak [kea-BER].",
  "H nieme.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u2b-culture-perdona",
  "culture",
  "Tekst: kiedy używa się zwykle «lo siento», a nie «perdona»?",
  "Más serio.",
  [
    "Kiedy naprawdę stało się coś złego.",
    "Kiedy chcesz przejść w tłumie.",
    "Kiedy przerywasz komuś rozmowę.",
  ],
);
b.mc(
  "es-c1-u2b-culture-react",
  "culture",
  "Tekst: jak zwykle reaguje osoba, którą przepraszamy?",
  "Quitar importancia.",
  [
    "Umniejsza problem: no pasa nada, tranquilo.",
    "Długo wylicza winy.",
    "Milczy przez cały dzień.",
  ],
);
b.tf(
  "es-c1-u2b-culture-gesture",
  "culture",
  "Tekst: propozycja rekompensaty jest dobrze widziana, nawet jeśli druga osoba ją odrzuci.",
  "Lo importante era el gesto.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u2b-write-mix-up",
  "express",
  "Napisz maila do kolegi po nieporozumieniu (np. zarezerwował salę na zły dzień). Przyznaj się do części winy, zrób mu łagodny wyrzut i zaproponuj rozwiązanie.",
  "Sprawdź: tendría que haber / debería haber o sobie, podrías haber albo no tenías por qué o nim, debí de…, más nos habría valido…, przeprosiny i rozwiązanie.",
  "Hola, Javi: Lo de la sala ha sido un lío, y la culpa es en parte mía: tendría que haberte confirmado la fecha por escrito. Debí de decírtelo por teléfono y con tantas reuniones se te pasaría. Eso sí, podrías haberme preguntado antes de reservar, ¿no? Más nos habría valido usar el calendario compartido. Propongo que lo hagamos así a partir de ahora. Yo hablo hoy con recepción para cambiar la reserva. ¡Un abrazo!",
  ["część winy", "łagodny wyrzut", "rozwiązanie"],
  50,
  120,
  9,
);
b.write(
  "es-c1-u2b-write-regret",
  "express",
  "Opisz decyzję z przeszłości, której trochę żałujesz (studia, przeprowadzka, zakup). Co powinieneś był zrobić, co mogłeś zrobić inaczej, a czego nie musiałeś robić?",
  "Sprawdź: tendría que haber / debería haber, podría haber, no tenía por qué, más me habría valido, poprawne participios.",
  "Cuando me mudé a Valencia, alquilé el primer piso que vi. Tendría que haber mirado más barrios y podría haber preguntado a mis compañeros de trabajo. Tampoco tenía por qué firmar un contrato de dos años. Más me habría valido alquilar una habitación unos meses y buscar con calma. Aun así, el piso tenía una terraza preciosa, así que no me arrepiento del todo.",
  ["żal", "trzy konstrukcje modalne", "poprawne participios"],
  45,
  110,
  9,
);
planImages([
  {
    asset: "c1-u2-tickets.webp",
    prompt:
      "A modern open-plan office in Valencia in December: a young blonde woman holds a smartphone showing train tickets (screen not readable) with an exasperated half-smile, a man in his forties puts a hand on his forehead apologetically, and an older woman manager in a cardigan raises her hands calmly to mediate, a small Christmas plant on the desk, natural light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 2B", b.save(), "unit 2 total", renumber(2, C1));
