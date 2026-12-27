// Spanish for Polish speakers — C1 unit 5B (Atención al cliente: everyday conditions — por si + indicative,
// por si acaso, mientras + subjunctive, a cambio de que, aun en el caso de que, de no ser por,
// colloquial si llego a + infinitive + present, en ese caso) exercises.
//   node infrastructure/content-authoring/c1-unit-5b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u5-washing-machine.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(5, "es-c1-unit-5-claim", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u5b-listen-problem",
  "perceive",
  "Dialog: co jest nie tak z pralką?",
  "Golpe y desagüe.",
  [
    "Ma wgniecenie na drzwiach i nie odprowadza wody.",
    "Jest w złym kolorze.",
    "Nie przyszła wcale.",
  ],
);
b.mc("es-c1-u5b-listen-choice", "perceive", "Dialog: co wybiera Ola?", "Prefiero…", [
  "Wymianę pralki.",
  "Zwrot pieniędzy.",
  "Naprawę u siebie w domu.",
]);
b.mc(
  "es-c1-u5b-listen-condition",
  "perceive",
  "Dialog: pod jakim warunkiem kurier zabierze starą pralkę?",
  "A cambio de que…",
  [
    "Jeśli będzie odłączona i pusta.",
    "Jeśli Ola zapłaci dodatkowo.",
    "Jeśli Ola zniesie ją na dół.",
  ],
);
b.tf(
  "es-c1-u5b-listen-photos",
  "perceive",
  "Dialog: Ola zrobiła zdjęcia wgniecenia na wszelki wypadek.",
  "Por si acaso.",
  true,
);
b.mc(
  "es-c1-u5b-listen-neighbour",
  "perceive",
  "Dialog: dzięki komu Ola zauważyła wgniecenie?",
  "De no ser por…",
  [
    "Dzięki sąsiadowi, który pomógł jej wnieść pralkę.",
    "Dzięki kurierowi.",
    "Dzięki Carlosowi z pracy.",
  ],
);
b.mc("es-c1-u5b-listen-advice", "perceive", "Dialog: co Javier radzi na przyszłość?", "Albarán.", [
  "Odmówić przyjęcia albo zaznaczyć uszkodzenia w dokumencie dostawy.",
  "Nigdy nie kupować przez internet.",
  "Zawsze płacić gotówką.",
]);
// CONECTAR
b.match(
  "es-c1-u5b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el pedido", "zamówienie"],
    ["el transportista", "kurier"],
    ["desistir", "odstąpić od umowy"],
    ["el albarán", "dokument dostawy"],
  ],
);
b.mc("es-c1-u5b-golpe", "connect", "Co znaczy La puerta tiene un golpe?", "Golpe.", [
  "Drzwi mają wgniecenie.",
  "Ktoś zapukał do drzwi.",
  "Drzwi są zamknięte na klucz.",
]);
b.mc(
  "es-c1-u5b-cambio",
  "connect",
  "W sklepie z odzieżą: Quiero hacer un cambio. Co to znaczy?",
  "El cambio.",
  ["Chcę wymienić produkt.", "Chcę wymienić pieniądze.", "Chcę dostać resztę."],
);
b.tf(
  "es-c1-u5b-moscas",
  "connect",
  "Por si las moscas znaczy to samo co por si acaso.",
  "Wersja żartobliwa.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u5b-por-si",
  "structure",
  "„Wezmę parasol, na wypadek gdyby padało.” Co wybierasz?",
  "Por si + indicativo.",
  [
    "Me llevo el paraguas por si llueve.",
    "Me llevo el paraguas por si llueva.",
    "Me llevo el paraguas por si lloverá.",
  ],
);
b.mc("es-c1-u5b-por-si-past", "structure", "Które zdanie jest poprawne?", "Przeszłość.", [
  "Hice fotos por si había problemas.",
  "Hice fotos por si haya problemas.",
  "Hice fotos por si habrá problemas.",
]);
b.mc(
  "es-c1-u5b-mientras-subj",
  "structure",
  "„Możesz zostać, pod warunkiem że nie będziesz hałasować.” Co wybierasz?",
  "Mientras + subjuntivo.",
  [
    "Puedes quedarte, mientras no hagas ruido.",
    "Puedes quedarte, mientras no haces ruido.",
    "Puedes quedarte, mientras no harás ruido.",
  ],
);
b.mc(
  "es-c1-u5b-mientras-ind",
  "structure",
  "W którym zdaniu mientras znaczy „podczas gdy”?",
  "Mientras + indicativo.",
  [
    "Mientras esperaba, leí las condiciones.",
    "Mientras no llueva, iremos andando.",
    "Mientras me paguen, trabajo.",
  ],
);
b.mc(
  "es-c1-u5b-aun",
  "structure",
  "Które zdanie jest poprawne?",
  "Aun en el caso de que + subjuntivo.",
  [
    "Aun en el caso de que la hayas usado, puedes devolverla.",
    "Aun en el caso de que la has usado, puedes devolverla.",
    "Aun en el caso que la usarías, puedes devolverla.",
  ],
);
b.mc(
  "es-c1-u5b-de-no-ser",
  "structure",
  "„Gdyby nie ty, nie zdałabym.” Co wybierasz?",
  "De no ser por.",
  [
    "De no ser por ti, no habría aprobado.",
    "De no ser para ti, no habría aprobado.",
    "De no ser tú, no habría aprobado.",
  ],
);
b.mc(
  "es-c1-u5b-llego-a",
  "structure",
  "Która potoczna forma znaczy „Gdybym wiedziała, nie przyszłabym”?",
  "Si llego a + bezokolicznik.",
  [
    "Si llego a saberlo, no vengo.",
    "Si llego a saberlo, no habría venido.",
    "Si llegué a saberlo, no vine.",
  ],
);
b.tf(
  "es-c1-u5b-llego-register",
  "structure",
  "Forma si llego a saberlo, no vengo jest typowa dla języka mówionego.",
  "Styl.",
  true,
);
b.match(
  "es-c1-u5b-match-meaning",
  "structure",
  "Połącz konstrukcję z jej znaczeniem.",
  "Warunki codzienne.",
  [
    ["por si acaso", "na wszelki wypadek"],
    ["de no ser por", "gdyby nie"],
    ["en ese caso", "w takim razie"],
    ["aun en el caso de que", "nawet jeśli"],
  ],
);
b.gap(
  "es-c1-u5b-gap-por-si",
  "structure",
  "Uzupełnij w indicativo: cortarse, perderse, necesitar.",
  "Por si + indicativo.",
  "Te doy mi móvil por si se ___ la llamada. Guarda el tique por si se ___ el paquete. Llévate dinero por si lo ___.",
  [["corta"], ["pierde"], ["necesitas"]],
);
b.gap(
  "es-c1-u5b-gap-mientras",
  "structure",
  "Uzupełnij w presente de subjuntivo: funcionar, pagar.",
  "Mientras + subjuntivo.",
  "No pienso cambiar de móvil mientras ___. Trabajo los sábados mientras me lo ___ aparte.",
  [["funcione"], ["paguen"]],
);
b.order(
  "es-c1-u5b-order-confirm",
  "structure",
  "Ułóż: Wyśle mi pan potwierdzenie mailem, na wszelki wypadek?",
  "Por si las moscas.",
  ["¿Me manda", "la confirmación", "por correo,", "por si las moscas?"],
);
// TRANSFORMAR
b.ta(
  "es-c1-u5b-to-por-si",
  "transform",
  "Połącz z por si: Apunto tu dirección. Puede que se me olvide.",
  "Por si + indicativo.",
  ["Apunto tu dirección por si se me olvida.", "Apunto tu dirección, por si se me olvida."],
);
b.ta(
  "es-c1-u5b-to-de-no-ser",
  "transform",
  "Przepisz z de no ser por: Si no hubiera sido por el GPS, nos habríamos perdido.",
  "De no ser por.",
  ["De no ser por el GPS, nos habríamos perdido."],
);
b.ta(
  "es-c1-u5b-to-colloquial",
  "transform",
  "Powiedz potocznie z si llego a…: Si lo hubiera sabido, no lo habría comprado.",
  "Presente w obu częściach.",
  ["Si llego a saberlo, no lo compro."],
);
b.ta(
  "es-c1-u5b-to-mientras",
  "transform",
  "Przepisz z mientras: Acepto el cambio con la condición de que no tenga que pagar nada.",
  "Mientras + subjuntivo.",
  [
    "Acepto el cambio mientras no tenga que pagar nada.",
    "Acepto el cambio, mientras no tenga que pagar nada.",
  ],
);
b.ta(
  "es-c1-u5b-fix-por-si",
  "transform",
  "Popraw błąd: Llévate una chaqueta por si haga frío.",
  "Indicativo.",
  ["Llévate una chaqueta por si hace frío."],
);
b.ta(
  "es-c1-u5b-translate-en-ese-caso",
  "transform",
  "Powiedz po hiszpańsku (usted): W takim razie zwrócimy pani pieniądze.",
  "En ese caso.",
  [
    "En ese caso, le devolvemos el dinero.",
    "En ese caso le devolvemos el dinero.",
    "En ese caso, le devolveremos el dinero.",
  ],
);
// SONAR
b.mc("es-c1-u5b-sound-acaso", "sound", "Gdzie pada akcent w por si acaso?", "Jednym ciągiem.", [
  "por-si-a-CA-so",
  "POR-si-a-ca-so",
  "por-si-a-ca-SO",
]);
b.mc("es-c1-u5b-sound-albaran", "sound", "Gdzie pada akcent w albarán?", "Kreska.", [
  "al-ba-RÁN",
  "AL-ba-rán",
  "al-BA-rán",
]);
b.tf(
  "es-c1-u5b-sound-linking",
  "sound",
  "W si llego a saberlo słowa llego i a wymawia się razem.",
  "Łączenie.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u5b-culture-warranty",
  "culture",
  "Tekst: ile trwa gwarancja ustawowa w Hiszpanii na produkty kupione od 2022 roku?",
  "Desde 2022.",
  ["Trzy lata.", "Rok.", "Sześć miesięcy."],
);
b.tf(
  "es-c1-u5b-culture-hoja",
  "culture",
  "Tekst: sklepy otwarte dla klientów muszą mieć hojas de reclamaciones.",
  "Obowiązek.",
  true,
);
b.mc("es-c1-u5b-culture-menos-mal", "culture", "Co znaczy ¡Menos mal!?", "Ulga.", [
  "Całe szczęście!",
  "Coraz gorzej!",
  "Mniej więcej!",
]);
// EXPRESAR
b.write(
  "es-c1-u5b-write-claim",
  "express",
  "Napisz maila do sklepu internetowego: zamówiony produkt przyszedł uszkodzony. Opisz problem, wybierz rozwiązanie i postaw warunki. Użyj por si, mientras + subjuntivo, aun en el caso de que i en ese caso.",
  "Sprawdź: por si + indicativo, mientras + subjuntivo, aun en el caso de que + subjuntivo, formuły grzecznościowe, jasne żądanie.",
  "Estimados señores: El pedido 48213, una cafetera, llegó ayer con la tapa rota. Adjunto fotos por si necesitan comprobarlo. Prefiero que me la cambien, mientras el cambio no tarde más de una semana. En caso contrario, solicito la devolución del dinero. Aun en el caso de que tengan que recoger la cafetera, la tengo guardada en su caja original. Si la nueva también llegara dañada, en ese caso desistiría de la compra. Un saludo, Ola Nowak.",
  ["cztery konstrukcje", "rejestr formalny", "jasne żądanie"],
  50,
  120,
  9,
);
b.write(
  "es-c1-u5b-write-story",
  "express",
  "Opowiedz koledze potocznie o zakupie, który poszedł źle. Użyj si llego a saberlo…, de no ser por…, por si acaso i mientras + subjuntivo.",
  "Sprawdź: si llego a + bezokolicznik + presente, de no ser por + rzeczownik, por si acaso, mientras + subjuntivo, ton potoczny.",
  "Tío, ¡qué desastre con el sofá! Si llego a saber que tardaban dos meses, no lo pido. Y de no ser por mi hermana, que guardó el tique por si acaso, ni podría reclamar. Ahora dicen que me lo cambian, pero mientras no lo vea en casa, no me lo creo.",
  ["cztery konstrukcje", "ton potoczny", "spójność"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u5-washing-machine.webp",
    prompt:
      "A small flat in Valencia: a young blonde woman kneels next to a new white washing machine with a visible dent in its round door, photographing the dent with her phone, torn cardboard packaging on the floor, a middle-aged male neighbour standing in the doorway, sunny kitchen, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 5B", b.save(), "unit 5 total", renumber(5, C1));
