// Spanish for Polish speakers — A2 unit 11A (Quejas en el restaurante: demasiado, bastante) exercises.
//   node infrastructure/content-authoring/a2-unit-11a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u11-complaint.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const b = kit(11, "es-a2-unit-11-complaints", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u11a-listen-wait",
  "perceive",
  "Dialog: jak długo Ola i Piotr czekają na dania?",
  "Llevamos cuarenta minutos esperando.",
  ["Czterdzieści minut.", "Dziesięć minut.", "Dwie godziny."],
);
b.mc(
  "es-a2-u11a-listen-reason",
  "perceive",
  "Dialog: dlaczego dania się spóźniają?",
  "Hoy tenemos demasiados clientes.",
  ["Jest za dużo gości.", "Kucharz jest chory.", "Zabrakło ryby."],
);
b.mc(
  "es-a2-u11a-listen-fish",
  "perceive",
  "Dialog: co zamówił Piotr?",
  "Yo he pedido merluza, no salmón.",
  ["Morszczuka.", "Łososia.", "Zupę rybną."],
);
b.tf(
  "es-a2-u11a-listen-soup",
  "perceive",
  "Dialog: zupa Oli była za gorąca.",
  "No: la sopa está fría.",
  false,
);
b.mc(
  "es-a2-u11a-listen-hake",
  "perceive",
  "Dialog: co jest nie tak z morszczukiem?",
  "Está demasiado salada.",
  ["Jest za słony.", "Jest surowy.", "Jest zimny."],
);
b.mc(
  "es-a2-u11a-listen-bill",
  "perceive",
  "Dialog: jaki błąd jest w rachunku?",
  "Nos han cobrado tres aguas y solo hemos tomado una.",
  ["Policzyli trzy wody zamiast jednej.", "Policzyli dwa desery.", "Brakuje zupy."],
);
b.tf(
  "es-a2-u11a-listen-dessert",
  "perceive",
  "Dialog: deser jest na koszt restauracji.",
  "El postre lo invita la casa.",
  true,
);
// CONECTAR
b.match(
  "es-a2-u11a-match-food",
  "connect",
  "Połącz przymiotniki z tłumaczeniem.",
  "Crudo = surowy, soso = mdły.",
  [
    ["crudo", "surowy"],
    ["quemado", "przypalony"],
    ["soso", "mdły"],
    ["salado", "słony"],
    ["sucio", "brudny"],
  ],
);
b.match(
  "es-a2-u11a-match-replies",
  "connect",
  "Połącz skargę z odpowiedzią kelnera.",
  "Każdy problem ma swoje rozwiązanie.",
  [
    ["He pedido merluza, no salmón.", "Se lo cambio enseguida."],
    ["La sopa está fría.", "Ahora se la traigo caliente."],
    ["Hay un error en la cuenta.", "Tiene razón, lo siento."],
    ["Llevamos media hora esperando.", "Lo siento, ahora mismo salen."],
  ],
);
b.mc(
  "es-a2-u11a-mc-molestias",
  "connect",
  "Co znaczy por las molestias?",
  "Molestia = niewygoda, kłopot.",
  ["Za kłopot.", "Za napiwek.", "Za rezerwację."],
);
b.mc(
  "es-a2-u11a-mc-resena",
  "connect",
  "Ola pisze reseña. Co pisze?",
  "Opis i ocenę restauracji w internecie.",
  ["Recenzję.", "Reklamację na papierze.", "Rezerwację."],
);
b.ta(
  "es-a2-u11a-ta-word-bill-error",
  "connect",
  "Napisz po hiszpańsku: W rachunku jest błąd.",
  "Hay un error en la cuenta.",
  ["Hay un error en la cuenta.", "Creo que hay un error en la cuenta."],
);
// ESTRUCTURAR
b.mc(
  "es-a2-u11a-mc-estar",
  "structure",
  "„Zupa jest zimna” (dzisiaj, w restauracji). Co wybierasz?",
  "Stan w tej chwili → estar.",
  ["La sopa está fría.", "La sopa es fría.", "La sopa hay fría."],
);
b.gap(
  "es-a2-u11a-gap-ser-estar",
  "structure",
  "Uzupełnij es albo está.",
  "Stan teraz → está; cecha stała → es.",
  "El restaurante ___ caro, pero bonito. Hoy la carne ___ cruda y la sopa ___ fría.",
  [["es"], ["está"], ["está"]],
);
b.gap(
  "es-a2-u11a-gap-demasiado",
  "structure",
  "Uzupełnij demasiado, demasiada, demasiados albo demasiadas.",
  "Przed przymiotnikiem bez zmian; przed rzeczownikiem zgoda.",
  "La merluza está ___ salada: tiene ___ sal. Hoy hay ___ clientes y ___ mesas ocupadas.",
  [["demasiado"], ["demasiada"], ["demasiados"], ["demasiadas"]],
);
b.mc(
  "es-a2-u11a-mc-demasiado-adj",
  "structure",
  "„Morszczuk jest za słony.” Co wybierasz?",
  "Przed przymiotnikiem demasiado się nie odmienia.",
  [
    "La merluza está demasiado salada.",
    "La merluza está demasiada salada.",
    "La merluza está muy demasiado salada.",
  ],
);
b.mc(
  "es-a2-u11a-mc-muy",
  "structure",
  "Zupa jest tak gorąca, że nie da się jej jeść. Co mówisz?",
  "Problem, przekroczona granica → demasiado.",
  ["Está demasiado caliente.", "Está muy caliente, ¡qué bien!", "Está bastante caliente."],
);
b.gap(
  "es-a2-u11a-gap-bastante",
  "structure",
  "Uzupełnij bastante albo bastantes.",
  "Bastante + rzeczownik zgadza się w liczbie: bastantes sillas.",
  "La sopa está ___ buena. Pero no hay ___ pan ni ___ sillas para todos.",
  [["bastante"], ["bastante"], ["bastantes"]],
);
b.mc(
  "es-a2-u11a-mc-bastante-meaning",
  "structure",
  "Co znaczy: La sopa está bastante buena?",
  "Bastante + przymiotnik = całkiem, dość.",
  ["Zupa jest całkiem dobra.", "Zupy jest wystarczająco dużo.", "Zupa jest za dobra."],
);
b.mc(
  "es-a2-u11a-mc-perfect",
  "structure",
  "Kelner właśnie przyniósł złe danie. Jak to powiesz?",
  "To, co właśnie się stało → pretérito perfecto.",
  [
    "Me han traído salmón y he pedido merluza.",
    "Me traían salmón y pedía merluza.",
    "Me traerán salmón y pediré merluza.",
  ],
);
b.mc(
  "es-a2-u11a-mc-llevar",
  "structure",
  "„Czekamy już pół godziny.” Co wybierasz?",
  "Llevar + czas + gerundio.",
  ["Llevamos media hora esperando.", "Esperamos desde media hora.", "Estamos media hora esperado."],
);
b.order(
  "es-a2-u11a-order-polite",
  "structure",
  "Ułóż: Przepraszam, ale zamówiłem wodę, nie wino.",
  "Perdone, pero + he pedido + agua, no vino.",
  ["Perdone,", "pero", "he pedido agua,", "no vino."],
);
b.order(
  "es-a2-u11a-order-heat",
  "structure",
  "Ułóż: Może mi ją pan podgrzać? (la sopa)",
  "Me + la + puede + calentar.",
  ["¿Me la", "puede", "calentar,", "por favor?"],
);
// SONAR
b.mc(
  "es-a2-u11a-sound-salao",
  "sound",
  "Słyszysz w barze: «Está muy salao». Co to za słowo?",
  "Potoczna wymowa salado: d znika.",
  ["salado", "salón", "salto"],
);
b.tf(
  "es-a2-u11a-sound-write",
  "sound",
  "Potoczną wymowę pescao można pisać w wypracowaniu zamiast pescado.",
  "Nie: piszemy i starannie mówimy pescado.",
  false,
);
b.mc(
  "es-a2-u11a-sound-terminado",
  "sound",
  "Kelner mówi szybko: «¿Han terminao?» O co pyta?",
  "Terminao = terminado: skończyli państwo?",
  ["Czy państwo skończyli?", "Czy państwo czekają?", "Czy państwo zamówili?"],
);
// CULTURA
b.mc(
  "es-a2-u11a-culture-call",
  "culture",
  "Kultura: jak najgrzeczniej zawołać kelnera w Hiszpanii?",
  "Grzecznie: perdone albo disculpe.",
  ["¡Perdone!", "Gwizdnąć.", "Strzelić palcami."],
);
b.tf(
  "es-a2-u11a-culture-water",
  "culture",
  "Kultura: od 2022 roku restauracje w Hiszpanii muszą proponować bezpłatną wodę z kranu.",
  "Tak: agua del grifo gratis.",
  true,
);
b.mc(
  "es-a2-u11a-culture-bread",
  "culture",
  "Kultura: nie chcesz chleba, który dolicza się do rachunku. Co mówisz?",
  "Od razu, grzecznie: no queremos pan.",
  ["No queremos pan, gracias.", "El pan es demasiado.", "¿Hay pan gratis?"],
);
b.mc(
  "es-a2-u11a-reading-stars",
  "culture",
  "Lectura: ile gwiazdek dostała restauracja w recenzji?",
  "Reseña: ★★★.",
  ["Trzy.", "Pięć.", "Jedną."],
);
b.tf(
  "es-a2-u11a-reading-return",
  "culture",
  "Lectura: autor recenzji nie wróci do tej restauracji.",
  "Volveremos, pero un día entre semana.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u11a-translate-cold",
  "transform",
  "Napisz po hiszpańsku: Mięso jest zimne.",
  "La carne está fría.",
  ["La carne está fría.", "La carne está fría, perdone."],
);
b.ta(
  "es-a2-u11a-translate-too-many",
  "transform",
  "Napisz po hiszpańsku: W restauracji jest za dużo ludzi.",
  "Hay demasiada gente en el restaurante.",
  ["Hay demasiada gente en el restaurante.", "En el restaurante hay demasiada gente."],
);
b.ta(
  "es-a2-u11a-translate-not-enough",
  "transform",
  "Napisz po hiszpańsku: Nie ma dość krzeseł.",
  "No hay bastantes sillas.",
  ["No hay bastantes sillas.", "No hay sillas suficientes.", "No hay suficientes sillas."],
);
b.ta(
  "es-a2-u11a-translate-charged",
  "transform",
  "Napisz po hiszpańsku: Policzyli nam dwa desery.",
  "Nos han cobrado dos postres.",
  ["Nos han cobrado dos postres.", "Nos cobraron dos postres."],
);
// EXPRESAR
b.write(
  "es-a2-u11a-write-review",
  "express",
  "Napisz recenzję restauracji (trzy gwiazdki): co było dobre, co nie (jedzenie, obsługa, rachunek) i czy wrócisz.",
  "Sprawdź: estaba frío / salado…, demasiado…, bastante…, no había bastante…, nos trajeron…, volveré / no volveré.",
  "Cenamos en el restaurante el sábado. El local es bastante bonito, pero había demasiado ruido. La paella estaba rica, aunque un poco sosa, y el pescado estaba demasiado hecho. Esperamos media hora para el postre y en la cuenta nos cobraron un café de más. El camarero fue amable y lo cambió enseguida. Volveré, pero no un sábado.",
  ["dobre i złe strony", "demasiado i bastante", "decyzja o powrocie"],
  40,
  120,
  9,
);
b.write(
  "es-a2-u11a-write-complaint",
  "express",
  "Napisz krótki dialog z kelnerem: dwa problemy z jedzeniem i jeden z rachunkiem; kelner przeprasza i coś proponuje.",
  "Perdone, pero…; está…; creo que hay un error…; lo siento…; se lo cambio…; invita la casa.",
  "— Perdone, la carne está cruda. ¿Me la puede hacer un poco más? — Claro, disculpe. — Y el vino está demasiado caliente. — Ahora le traigo otra botella fría. — Y creo que hay un error en la cuenta: nos han cobrado dos ensaladas. — Tiene razón, lo siento. Los cafés los invita la casa.",
  ["dwa problemy z jedzeniem", "błąd w rachunku", "reakcja kelnera"],
  30,
  100,
  7,
);
console.log("11A", b.save(), "unit 11 total", renumber(11, A2));

planImages([
  {
    asset: "a2-u11-complaint.png",
    prompt:
      "A young woman and a young man sitting at a table in a cosy restaurant, politely talking to a waiter in a white shirt and black apron, the woman gently pointing at a bowl of soup on the table, the waiter looking apologetic, plates and glasses on the table, evening atmosphere, photorealistic colour photograph, warm light, no text, no letters, no numbers, no menus with writing, no signs, no logos",
  },
]);
