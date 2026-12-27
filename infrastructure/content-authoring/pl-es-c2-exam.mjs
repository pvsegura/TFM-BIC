// Polish for Spanish speakers — C2 final exam (own model, not an official exam), unit 12B.
//   node infrastructure/content-authoring/pl-es-c2-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const x = kit(12, "pl-es-c2-unit-12-exam", 14000, PL);
const P1 = "Examen C2 · Parte 1 (lectura). ";
const P2 = "Examen C2 · Parte 2 (comprensión auditiva). ";
const P3 = "Examen C2 · Parte 3 (gramática y estilo). ";
const P4 = "Examen C2 · Parte 4 (expresión escrita). ";
const mc = (id, part, prompt, hint, options) =>
  x.mc(`pl-es-exam-c2-${id}`, "review", part + prompt, hint, options);
const tf = (id, part, prompt, hint, value) =>
  x.tf(`pl-es-exam-c2-${id}`, "review", part + prompt, hint, value);
const gap = (id, prompt, hint, text, answers) =>
  x.gap(`pl-es-exam-c2-${id}`, "review", P3 + prompt, hint, text, answers);

// PARTE 1 — LECTURA (12)
mc("r1-voice", P1, "Texto 1: ¿de quién son las palabras «Siłownia!»?", "Sin comillas.", [
  "Son un pensamiento de Renata dentro de la narración.",
  "Son la opinión del autor de un artículo.",
  "Son un grito de pan Julian.",
]);
mc("r1-narrator", P1, "Texto 1: ¿cuánto sabe el narrador?", "Dziewięć miesięcy później…", [
  "Conoce los pensamientos de ambos y el futuro.",
  "Solo lo que se ve desde la calle.",
  "Lo mismo que Renata.",
]);
mc(
  "r1-flowers",
  P1,
  "Texto 1: ¿qué da a entender «Przynajmniej pachną»?",
  "Nie pachniały niczym.",
  ["Que el regalo se queda corto.", "Que el perfume es maravilloso.", "Que prefiere otras flores."],
);
tf(
  "r1-later",
  P1,
  "Texto 1: Renata no volverá a pisar ese edificio.",
  "Czterokilogramowy ciężarek.",
  false,
);
mc("r2-czlowiek", P1, "Texto 2: ¿quién es el «człowiek» de la primera frase?", "Máscara.", [
  "El propio autor, escondido en una generalización.",
  "El fontanero.",
  "Un conocido concreto.",
]);
mc("r2-punctual", P1, "Texto 2: ¿qué les reprocha el autor a los puntuales?", "Patrzy na drzwi.", [
  "Que mientras esperan juzgan a los demás.",
  "Que siempre llegan sudando.",
  "Que no llevan reloj.",
]);
mc("r2-turn", P1, "Texto 2: ¿en qué consiste el giro final?", "Tyle że…", [
  "El autor sufre en carne propia su teoría.",
  "El autor cambia de oficio.",
  "El fontanero resulta ser puntual.",
]);
tf(
  "r2-ending",
  P1,
  "Texto 2: el autor cierra con una moraleja explícita.",
  "Zrobiłem mu kawę.",
  false,
);
mc("r3-loans", P1, "Texto 3: ¿cómo cambió el número de préstamos?", "Compara 640 y 320.", [
  "Se duplicó.",
  "Cayó a la mitad.",
  "Creció un 50 %.",
]);
mc("r3-delays", P1, "Texto 3: ¿cuánto subieron los retrasos?", "Resta.", [
  "Cinco puntos porcentuales.",
  "Un cinco por ciento.",
  "Quince puntos porcentuales.",
]);
mc("r3-fallacy", P1, "Texto 3: ¿qué error comete el miembro de la junta?", "A więc…", [
  "Toma lo que ocurrió después por una consecuencia.",
  "Ataca personalmente a la coordinadora.",
  "Cita a un experto falso.",
]);
tf(
  "r3-service",
  P1,
  "Texto 3: el servicio queda suspendido hasta la próxima reunión.",
  "Bez zmian.",
  false,
);
// PARTE 2 — COMPRENSIÓN AUDITIVA (8)
mc("l1-train", P2, "Grabación 1: ¿a qué hora sale por fin el tren?", "Se corrige: tfu…", [
  "A las dos.",
  "A las ocho.",
  "A medianoche.",
]);
mc("l1-key", P2, "Grabación 1: ¿dónde estará la llave?", "Lucía tiene sus motivos.", [
  "En casa de pani Zofia.",
  "En casa de pan Zbyszek.",
  "Debajo del felpudo.",
]);
mc(
  "l1-unfinished",
  P2,
  "Grabación 1: ¿cómo se entiende la última frase, sin acabar?",
  "Niech tylko…",
  [
    "Como una amenaza: se pondría furioso.",
    "Como una petición de dinero.",
    "Como alegría por el viaje.",
  ],
);
mc("l2-concede", P2, "Grabación 2: ¿qué concede la oposición?", "Owszem.", [
  "Que el ruido molesta.",
  "Que hay que prohibirlo.",
  "Que en la playa no hay basura.",
]);
mc("l2-norm", P2, "Grabación 2: ¿cuál es su último argumento?", "Też nie słychać.", [
  "Una prohibición que nadie vigila no sirve.",
  "Los vigilantes hacen demasiado ruido.",
  "Los altavoces son caros.",
]);
mc("l3-hint", P2, "Grabación 3: ¿qué quiere la vecina al principio?", "Nawet w niedziele.", [
  "Que la chica no toque tan temprano.",
  "Que la chica dé un concierto.",
  "Aprender a tocar la trompeta.",
]);
mc(
  "l3-aspect",
  P2,
  "Grabación 3: ¿qué confiesa el vecino con «prosiłem», y no «poprosiłem»?",
  "El aspecto habla.",
  ["Que lo ha intentado sin resultado.", "Que ya está resuelto.", "Que nunca se lo ha dicho."],
);
mc("l3-change", P2, "Grabación 3: ¿por qué cambia de idea la vecina?", "Jego.", [
  "Porque la trompeta era del padre fallecido.",
  "Porque se levanta a las siete.",
  "Porque el vecino se ha ofendido.",
]);
// PARTE 3 — GRAMÁTICA Y ESTILO (16)
mc("g-free", P3, "¿Qué frase es mowa pozornie zależna?", "Tercera persona con tu, jutro.", [
  "Spojrzała na zegarek. Co ona tu robi? Jutro wyjeżdża.",
  "Pomyślała: „Jutro wyjeżdżam”.",
  "Postanowiła, że nazajutrz wyjedzie.",
]);
mc("g-jak", P3, "«Me trata como a un hermano»: Traktuje mnie jak ___.", "Yo soy el comparado.", [
  "brata",
  "brat",
  "bratem",
]);
mc("g-lepszych", P3, "«Jeden z lepszych filmów roku». ¿Qué dice el crítico?", "Falta naj-.", [
  "Que es bueno, sin ser de los mejores.",
  "Que es el mejor.",
  "Que es malo.",
]);
mc("g-order", P3, "¿Cómo se dice «Entró un hombre en la habitación»?", "Lo nuevo, al final.", [
  "Do pokoju wszedł mężczyzna.",
  "Mężczyzna wszedł do pokoju.",
  "Ten mężczyzna wszedł do pokoju.",
]);
mc("g-pole", P3, "En Cracovia te dicen «Chodźmy na pole». ¿Adónde vais?", "En Varsovia, na dwór.", [
  "Afuera, a la calle.",
  "A un campo de cultivo.",
  "A un partido.",
]);
mc("g-gdzies", P3, "«Gdzieś ty był?» significa…", "La terminación se ha mudado.", [
  "¿Dónde te habías metido?",
  "¿Estuviste en algún sitio?",
  "¿Alguien estuvo allí?",
]);
gap(
  "g-gap-norm",
  "Completa en la norma cuidada: ta (acusativo), el infinitivo de «wezmę», deadline (instrumental).",
  "Tres pruebas de norma.",
  "Daj mi ___ książkę, muszę ją ___ do domu przed ___.",
  [["tę"], ["wziąć"], ["deadline'em", "deadline’em"]],
);
mc("g-aspect", P3, "— Zdałaś egzamin? — Zdawałam. ¿Qué entiendes?", "Proceso sin meta.", [
  "Que se presentó, pero no aprobó.",
  "Que aprobó con nota.",
  "Que no fue al examen.",
]);
mc("g-address", P3, "A un matrimonio mayor: Niech ___, proszę.", "Tercera persona del plural.", [
  "państwo siadają",
  "państwo siada",
  "pan siadacie",
]);
mc("g-czyz", P3, "___ nie czekaliśmy dość długo?", "La respuesta va dentro.", [
  "Czyż",
  "Choć",
  "Oby",
]);
mc("g-distance", P3, "¿Quién duda más de la olla?", "Tres distancias.", [
  "Garnek rzekomo leczy.",
  "Garnek podobno leczy.",
  "Garnek leczy.",
]);
gap(
  "g-gap-data",
  "Completa: wynosi, stanowią, o.",
  "Cifra, parte del todo, diferencia.",
  "Średnia ___ trzy sztuki. Kobiety ___ większość. Liczba wzrosła ___ pięć, do dziesięciu.",
  [["wynosi"], ["stanowią"], ["o"]],
);
gap(
  "g-gap-merit",
  "Completa en el caso correcto: uwaga, polecenie.",
  "Acusativo tras na; genitivo tras godny.",
  "Ta książka zasługuje na ___. To debiut godny ___.",
  [["uwagę"], ["polecenia"]],
);
mc("g-mask", P3, "Escribe una mujer: Człowiek się ___ i nic z tego nie ma.", "La máscara manda.", [
  "napracował",
  "napracowała",
  "napracowało",
]);
mc("g-register", P3, "¿Qué frase encaja en una nota de servicio?", "Escala de verbos.", [
  "O godz. 23.00 patrol udał się na miejsce zdarzenia.",
  "Koło jedenastej przyjechały gliny.",
  "Dawno, dawno temu był sobie dzielny patrol.",
]);
x.ta(
  "pl-es-exam-c2-g-dodzwonic",
  "review",
  `${P3}Traduce con dodzwonić się: No consigo hablar contigo por teléfono. (empieza por Nie mogę się)`,
  "Preposición do y genitivo.",
  ["Nie mogę się do ciebie dodzwonić.", "Nie mogę się dodzwonić do ciebie."],
);
// PARTE 4 — ESCRITURA (2)
x.write(
  "pl-es-exam-c2-w1-report",
  "review",
  `${P4}Tarea 1: convierte el acta (texto 3) en un informe claro de una página en polaco (120–190 palabras).`,
  "Lista de control (6 puntos): recomendación al principio, datos con verbos de cifras, puntos porcentuales, valoración justa del argumento sobre las tiendas, recomendaciones con plazo, nada de relleno burocrático.",
  "Raport w sprawie wypożyczalni przedmiotów. // Zalecamy utrzymać wypożyczalnię bez kaucji i wysyłać przypomnienie w przeddzień terminu zwrotu. // Dane. Liczba wypożyczeń podwoiła się: z 320 do 640. Co czwarte dotyczyło wiertarki. Koszt wyniósł 19 200 zł, czyli 30 zł na jedno wypożyczenie; czwartą część wydano na naprawy. Odsetek spóźnionych zwrotów wzrósł o pięć punktów procentowych, do 15%. // Ocena. Wypożyczalnia rośnie, a z nią liczba zapominalskich. Usłyszeliśmy, że to przez nią zniknęły dwa sklepy z narzędziami. Fakty tego nie potwierdzają: jeden właściciel przeszedł na emeryturę, drugi sklep przeniósł się do większego lokalu. Kaucja w wysokości 100 zł być może ograniczyłaby spóźnienia, ale odstraszyłaby tych, którzy nie mają wolnych stu złotych, a więc właśnie tych, którzy najbardziej potrzebują pożyczonej wiertarki. // Zalecenia. Po pierwsze, wysyłać przypomnienia od 1 marca. Po drugie, kupić drugą wiertarkę przed latem. Po trzecie, sprawdzić dane we wrześniu. Jeśli spóźnienia nadal przekroczą 10%, warto wrócić do rozmowy o kaucji, ze zwolnieniem dla osób o niskich dochodach.",
  [
    "recomendación inicial",
    "datos",
    "puntos porcentuales",
    "valoración del argumento",
    "recomendaciones con plazo",
    "concisión",
  ],
  110,
  210,
  14,
);
x.write(
  "pl-es-exam-c2-w2-column",
  "review",
  `${P4}Tarea 2: responde a la columna (texto 2) con un felieton propio en defensa de los puntuales (150–230 palabras).`,
  "Lista de control (6 puntos): escena inicial, idea mayor que la anécdota, comentario de pasada, giro contra ti, imagen propia sin tópicos, cierre sin moraleja.",
  "Człowiek uczy się czekać pod kinem, z dwoma biletami w ręku i miną kogoś, o kim zapomniano. Jestem punktualna. Przyznaję się do tego jak do alergii. Przychodzę dziesięć minut wcześniej, żeby się nie spóźnić, a że druga strona przychodzi dziesięć minut później, spędziłam jakiś rok życia przed wystawami sklepów. Wiem bardzo dużo o butach. // Mówi się, że punktualni osądzają. Owszem, a co mają robić? Ale kto czeka, ten też widzi. Widziałam kelnera, który ćwiczył wyznanie miłości przed ekspresem do kawy. Widziałam dwoje obcych pod jednym parasolem: doszli do rogu i żegnali się tak, jakby ktoś emigrował. Miasto, nawiasem mówiąc, gra najlepiej dla tych, którzy stoją. // Tyle że w czwartek spóźniłam się ja. Siedem minut. Biegłam, wymyśliłam trzy wymówki, a na domiar złego przećwiczyłam je na głos. Moja siostra stała przed wystawą, tak spokojna, jak nigdy. „Już?”, zapytała. „Szkoda. Prawie zrozumiałam te buty”. // Od tej pory umawiamy się każda na inną godzinę, żeby żadnej nie zabrakło czekania. Ja na wszelki wypadek przyjdę wcześniej.",
  ["escena", "idea", "comentario de pasada", "giro", "imagen propia", "cierre"],
  130,
  250,
  16,
);
console.log("C2 exam", x.save(), "unit 12 total", renumber(12, PL));
