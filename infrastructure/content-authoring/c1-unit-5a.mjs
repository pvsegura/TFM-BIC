// Spanish for Polish speakers — C1 unit 5A (En el banco: conditions without si — de + infinitive, gerund,
// con que, con tal de que, siempre que, a no ser que / a menos que / salvo que, en caso de que, como + subjunctive)
// exercises.
//   node infrastructure/content-authoring/c1-unit-5a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u5-bank.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const a = kit(5, "es-c1-unit-5-mortgage", 0, C1);
// PERCIBIR
a.mc("es-c1-u5a-listen-goal", "perceive", "Dialog: po co Ola przychodzi do banku?", "Benimaclet.", [
  "Pyta o kredyt na małe mieszkanie.",
  "Chce otworzyć konto oszczędnościowe.",
  "Chce wymienić złotówki na euro.",
]);
a.mc(
  "es-c1-u5a-listen-percent",
  "perceive",
  "Dialog: jaką część wartości zwykle finansuje bank?",
  "La entrada lo pone usted.",
  ["Do 80 %.", "Do 100 %.", "Do 50 %."],
);
a.mc(
  "es-c1-u5a-listen-costs",
  "perceive",
  "Dialog: ile mniej więcej wynoszą dodatkowe koszty?",
  "Impuestos y notaría.",
  ["Około 10 % więcej.", "Około 1 %.", "Nie ma żadnych kosztów."],
);
a.tf(
  "es-c1-u5a-listen-insurance",
  "perceive",
  "Dialog: ubezpieczenie na życie jest obowiązkowe.",
  "El de vida no.",
  false,
);
a.mc(
  "es-c1-u5a-listen-advice",
  "perceive",
  "Dialog: jaką stopę poleca pani Ibáñez?",
  "A no ser que…",
  [
    "Stałą, jeśli Ola nie chce ryzykować.",
    "Zmienną, bo zawsze jest tańsza.",
    "Żadną, bo lepiej wynajmować.",
  ],
);
a.mc("es-c1-u5a-listen-end", "perceive", "Dialog: jak kończy się rozmowa?", "Hoy no firma nada.", [
  "Ola bierze symulację do domu i niczego dziś nie podpisuje.",
  "Ola podpisuje kredyt od razu.",
  "Bank odmawia kredytu.",
]);
// CONECTAR
a.match(
  "es-c1-u5a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["la entrada", "wkład własny"],
    ["el tipo de interés", "oprocentowanie"],
    ["la cuota", "rata"],
    ["la carencia", "karencja"],
  ],
);
a.mc("es-c1-u5a-domiciliar", "connect", "Co znaczy domiciliar un recibo?", "Domiciliar.", [
  "Ustawić polecenie zapłaty rachunku z konta.",
  "Zanieść rachunek do domu.",
  "Zapłacić rachunek gotówką.",
]);
a.mc("es-c1-u5a-nomina", "connect", "Co znaczy la nómina?", "Dwa znaczenia.", [
  "Pensja albo pasek z wypłatą.",
  "Imię i nazwisko.",
  "Lista gości.",
]);
a.tf(
  "es-c1-u5a-cuota",
  "connect",
  "La cuota del gimnasio to składka na siłownię.",
  "Cuota = rata albo składka.",
  true,
);
// ESTRUCTURAR
a.mc(
  "es-c1-u5a-de-inf",
  "structure",
  "„Jeśli tak dalej pójdzie, skończę w maju.” Co wybierasz?",
  "De + bezokolicznik.",
  [
    "De seguir así, terminaré en mayo.",
    "De sigo así, terminaré en mayo.",
    "De que siga así, terminaré en mayo.",
  ],
);
a.mc("es-c1-u5a-gerund", "structure", "Które zdanie wyraża warunek przez gerundio?", "Gerundio.", [
  "Pagando al contado, le hacemos un descuento.",
  "Pagado al contado, le hacemos un descuento.",
  "Para pagar al contado, le hacemos un descuento.",
]);
a.mc(
  "es-c1-u5a-con-que",
  "structure",
  "„Wystarczy, że zadzwonisz.” Co wybierasz?",
  "Con que + subjuntivo.",
  [
    "Con que me llames, es suficiente.",
    "Con que me llamas, es suficiente.",
    "Conque me llames, es suficiente.",
  ],
);
a.mc(
  "es-c1-u5a-en-caso",
  "structure",
  "Które zdanie jest poprawne?",
  "En caso de que + subjuntivo.",
  [
    "En caso de que llueva, la fiesta será dentro.",
    "En caso de que llueve, la fiesta será dentro.",
    "En caso de que llovería, la fiesta será dentro.",
  ],
);
a.mc(
  "es-c1-u5a-a-no-ser",
  "structure",
  "„Przyjdę, chyba że będę musiała pracować.” Co wybierasz?",
  "Wyjątek.",
  [
    "Iré, a no ser que tenga que trabajar.",
    "Iré, a no ser que tengo que trabajar.",
    "Iré, con tal de que tenga que trabajar.",
  ],
);
a.mc(
  "es-c1-u5a-con-tal",
  "structure",
  "„Zapłacę ile trzeba, byle tylko szybko to naprawili.” Co wybierasz?",
  "Byle tylko.",
  [
    "Pago lo que sea con tal de que lo arreglen pronto.",
    "Pago lo que sea a menos que lo arreglen pronto.",
    "Pago lo que sea en caso de que lo arreglan pronto.",
  ],
);
a.mc(
  "es-c1-u5a-como-threat",
  "structure",
  "Które zdanie jest ostrzeżeniem?",
  "Como + subjuntivo.",
  [
    "Como no pagues, te cortan la luz.",
    "Como no pagaste, te cortaron la luz.",
    "Como no pagas nunca, nadie te presta dinero.",
  ],
);
a.tf(
  "es-c1-u5a-como-cause",
  "structure",
  "W zdaniu Como no pagó, le cortaron la luz słowo como znaczy „ponieważ”.",
  "Como + indicativo.",
  true,
);
a.match(
  "es-c1-u5a-match-nuance",
  "structure",
  "Połącz spójnik z jego odcieniem.",
  "Spójniki warunkowe.",
  [
    ["con que", "wystarczy, że"],
    ["salvo que", "chyba że"],
    ["en caso de que", "na wypadek gdyby"],
    ["con tal de que", "byle tylko"],
  ],
);
a.gap(
  "es-c1-u5a-gap-subj",
  "structure",
  "Uzupełnij w presente de subjuntivo: poder, avisar, haber.",
  "Subjuntivo po spójnikach warunkowych.",
  "Firmaré mañana, a no ser que ___ venir usted. Le damos la carencia siempre que ___ a tiempo. En caso de que ___ algún problema, llámeme.",
  [["pueda"], ["avise"], ["haya"]],
);
a.gap(
  "es-c1-u5a-gap-imperfect",
  "structure",
  "Uzupełnij w imperfecto de subjuntivo: devolver, ser.",
  "Zdanie główne w conditional.",
  "Te lo prestaría con tal de que me lo ___ pronto. Compraría el piso, a no ser que ___ demasiado caro.",
  [
    ["devolvieras", "devolvieses"],
    ["fuera", "fuese"],
  ],
);
a.order(
  "es-c1-u5a-order-salvo",
  "structure",
  "Ułóż: Wezmę to do domu, chyba że muszę dziś coś podpisać.",
  "Salvo que + subjuntivo.",
  ["Me la llevo,", "salvo que", "tenga que firmar", "algo hoy."],
);
// TRANSFORMAR
a.ta(
  "es-c1-u5a-si-to-de",
  "transform",
  "Zamień si na de + bezokolicznik: Si sigues así, vas a aprobar.",
  "De + bezokolicznik.",
  ["De seguir así, vas a aprobar.", "De seguir así, aprobarás."],
);
a.ta(
  "es-c1-u5a-si-to-gerund",
  "transform",
  "Zamień si na gerundio: Si reservas con antelación, ahorras mucho.",
  "Gerundio.",
  ["Reservando con antelación, ahorras mucho."],
);
a.ta(
  "es-c1-u5a-to-en-caso",
  "transform",
  "Zacznij od En caso de que: Puede que el vuelo se retrase. Avísame.",
  "Subjuntivo.",
  ["En caso de que el vuelo se retrase, avísame."],
);
a.ta(
  "es-c1-u5a-to-a-no-ser",
  "transform",
  "Połącz z a no ser que: Iremos a la playa. Solo no iremos si hace mal tiempo.",
  "Wyjątek.",
  [
    "Iremos a la playa, a no ser que haga mal tiempo.",
    "Iremos a la playa a no ser que haga mal tiempo.",
  ],
);
a.ta(
  "es-c1-u5a-fix-en-caso",
  "transform",
  "Popraw błąd: En caso de que necesitarías ayuda, llámame.",
  "Bez conditional.",
  ["En caso de que necesites ayuda, llámame."],
);
a.ta(
  "es-c1-u5a-translate-threat",
  "transform",
  "Powiedz po hiszpańsku jako ostrzeżenie (tú): Jeśli nie oddasz książki, zapłacisz karę.",
  "Como + subjuntivo.",
  [
    "Como no devuelvas el libro, pagarás una multa.",
    "Como no devuelvas el libro, vas a pagar una multa.",
  ],
);
// SONAR
a.mc(
  "es-c1-u5a-sound-intonation",
  "sound",
  "Jak brzmi zdanie De seguir así, llegaría al treinta por ciento?",
  "Warunek ↗ | wynik ↘.",
  [
    "Ton wznosi się po así i opada na końcu.",
    "Ton opada po así i wznosi się na końcu.",
    "Cały czas ten sam ton.",
  ],
);
a.mc("es-c1-u5a-sound-pagues", "sound", "Jak wymawiasz pagues?", "gue = [ge].", [
  "[PA-ges]",
  "[PA-gues]",
  "[PA-hes]",
]);
a.tf(
  "es-c1-u5a-sound-euribor",
  "sound",
  "W słowie Euríbor akcent pada na sylabę ri.",
  "Kreska.",
  true,
);
// CULTURA
a.mc(
  "es-c1-u5a-culture-years",
  "culture",
  "Tekst: na ile lat zwykle bierze się hipotekę w Hiszpanii?",
  "Cuotas mensuales.",
  ["Na 20–30 lat.", "Na 2–3 lata.", "Na 50 lat."],
);
a.mc(
  "es-c1-u5a-culture-euribor",
  "culture",
  "Tekst: od czego zależy rata hipoteki zmiennej?",
  "Índice.",
  ["Od Euriboru.", "Od ceny mieszkania w danym miesiącu.", "Od pensji klienta."],
);
a.tf(
  "es-c1-u5a-culture-products",
  "culture",
  "Tekst: banki często obniżają oprocentowanie, jeśli klient kupi u nich inne produkty, na przykład ubezpieczenie.",
  "A cambio de…",
  true,
);
// EXPRESAR
a.write(
  "es-c1-u5a-write-conditions",
  "express",
  "Piszesz maila do agencji nieruchomości w sprawie wynajmu mieszkania. Postaw swoje warunki i zapytaj o złe scenariusze. Użyj co najmniej pięciu różnych konstrukcji warunkowych bez si.",
  "Sprawdź: de + bezokolicznik albo gerundio, con que / con tal de que, a no ser que / salvo que, en caso de que, subjuntivo po spójnikach, uprzejmy ton.",
  "Estimada señora: Estoy interesada en el piso de la calle Sueca. Firmaría el contrato este mes, con tal de que el propietario pinte las paredes antes. Pagando seis meses por adelantado, ¿sería posible rebajar el alquiler? En caso de que tenga que dejar el piso antes de un año, ¿qué penalización habría? Me quedo el piso, a no ser que haya algún problema con la calefacción. De no recibir respuesta esta semana, seguiré buscando. Un saludo, Ola.",
  ["pięć konstrukcji", "subjuntivo", "rejestr formalny"],
  50,
  120,
  9,
);
a.write(
  "es-c1-u5a-write-advice",
  "express",
  "Kolega chce kupić drogi samochód na raty. Napisz mu radę: co się stanie w różnych sytuacjach i na jakich warunkach to ma sens. Użyj como + subjuntivo, en caso de que, siempre que i de + bezokolicznik.",
  "Sprawdź: como + subjuntivo jako ostrzeżenie, en caso de que + subjuntivo, siempre que + subjuntivo, de + bezokolicznik, bez conditional po spójnikach.",
  "Mira, el coche tiene sentido siempre que la cuota no sea más de una cuarta parte de tu sueldo. De comprarlo ahora, tendrías que pagar casi quinientos euros al mes. En caso de que te bajen el sueldo, ¿cómo lo pagarías? Y como te retrases con las cuotas, te van a cobrar intereses. Yo esperaría un año.",
  ["cztery konstrukcje", "spójność", "ton nieformalny"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u5-bank.webp",
    prompt:
      "Inside a modern bank branch in Valencia: a young blonde woman sits at a desk across from a friendly woman bank adviser in her forties with dark hair in a bun, who turns a computer screen towards her showing a simple chart (no readable text), printed documents and a calculator on the desk, glass partitions and a potted plant, warm daylight, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 5A", a.save(), "unit 5 total", renumber(5, C1));
