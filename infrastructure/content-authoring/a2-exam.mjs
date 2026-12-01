// Spanish for Polish speakers — A2 final exam (own DELE-style model), unit 12B.
//   node infrastructure/content-authoring/a2-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const x = kit(12, "es-a2-unit-12-exam", 2000, A2);
const P1 = "Egzamin A2 · Część 1 (czytanie). ";
const P2 = "Egzamin A2 · Część 2 (słuchanie). ";
const P3 = "Egzamin A2 · Część 3 (gramatyka). ";
const P4 = "Egzamin A2 · Część 4 (pisanie). ";

// CZĘŚĆ 1 — CZYTANIE (12)
x.mc(
  "es-exam-a2-r1-how-long",
  "review",
  `${P1}Tekst 1: jak długo Ola jest już w Polsce?`,
  "Llevo ya una semana en Polonia.",
  ["Od tygodnia.", "Od dwóch dni.", "Od miesiąca."],
);
x.mc(
  "es-exam-a2-r1-hotel",
  "review",
  `${P1}Tekst 1: jaki problem miała Ola w hotelu?`,
  "La habitación daba a una calle muy ruidosa y no pude dormir.",
  ["W pokoju było za głośno i nie mogła spać.", "Pokój był brudny.", "Nie było ciepłej wody."],
);
x.mc(
  "es-exam-a2-r1-today",
  "review",
  `${P1}Tekst 1: co Ola robiła dziś rano?`,
  "Esta mañana he visitado la mina de sal de Wieliczka.",
  [
    "Zwiedzała kopalnię soli w Wieliczce.",
    "Kupowała prezenty na rynku.",
    "Jechała pociągiem do Warszawy.",
  ],
);
x.tf(
  "es-exam-a2-r1-presents",
  "review",
  `${P1}Tekst 1: Ola kupiła już prezenty dla przyjaciół.`,
  "Todavía no he comprado los regalos: lo haré mañana.",
  false,
);
x.mc(
  "es-exam-a2-r1-favour",
  "review",
  `${P1}Tekst 1: o co Ola prosi Martę?`,
  "¿Me podrías recoger en el aeropuerto?",
  ["Żeby odebrała ją z lotniska.", "Żeby podlała jej kwiaty.", "Żeby zarezerwowała jej hotel."],
);
x.mc(
  "es-exam-a2-r2-people",
  "review",
  `${P1}Tekst 2: ilu mieszkańców miała wieś, kiedy Antonio był dzieckiem?`,
  "En el pueblo vivían casi mil personas.",
  ["Prawie tysiąc.", "Około dwustu.", "Ponad pięć tysięcy."],
);
x.mc(
  "es-exam-a2-r2-evenings",
  "review",
  `${P1}Tekst 2: co robiły rodziny wieczorami?`,
  "Las familias se sentaban en la puerta de casa y hablaban con los vecinos.",
  ["Siadały przed domem i rozmawiały z sąsiadami.", "Oglądały telewizję.", "Chodziły do kina."],
);
x.tf(
  "es-exam-a2-r2-school",
  "review",
  `${P1}Tekst 2: szkoła we wsi nadal działa.`,
  "La escuela cerró hace veinte años.",
  false,
);
x.mc(
  "es-exam-a2-r2-now",
  "review",
  `${P1}Tekst 2: jaka jest wieś teraz w porównaniu z dawnymi czasami?`,
  "El pueblo está más bonito que antes, pero solo viven unas doscientas personas.",
  [
    "Ładniejsza, ale ma mniej mieszkańców.",
    "Większa i głośniejsza.",
    "Brzydsza i pusta przez cały rok.",
  ],
);
x.mc(
  "es-exam-a2-r3-contract",
  "review",
  `${P1}Tekst 3: na jak długo jest umowa?`,
  "Contrato de cuatro meses, de junio a septiembre.",
  ["Na cztery miesiące, od czerwca do września.", "Na rok.", "Tylko na sierpień."],
);
x.mc(
  "es-exam-a2-r3-requirements",
  "review",
  `${P1}Tekst 3: czego wymaga restauracja?`,
  "Experiencia mínima de un año y nivel intermedio de inglés.",
  ["Roku doświadczenia i średniego angielskiego.", "Dyplomu kucharza.", "Samochodu i prawa jazdy."],
);
x.tf(
  "es-exam-a2-r3-weekends",
  "review",
  `${P1}Tekst 3: trzeba być gotowym do pracy w weekendy.`,
  "Disponibilidad para trabajar los fines de semana.",
  true,
);
// CZĘŚĆ 2 — SŁUCHANIE (8)
x.mc(
  "es-exam-a2-l1-why",
  "review",
  `${P2}Nagranie 1: dlaczego klient oddaje spodnie?`,
  "Me los regalaron, pero me quedan pequeños.",
  ["Są na niego za małe.", "Mają dziurę.", "Nie podoba mu się kolor."],
);
x.mc(
  "es-exam-a2-l1-offer",
  "review",
  `${P2}Nagranie 1: co proponuje sprzedawczyni?`,
  "Se los puedo cambiar por otra talla o darle un vale.",
  ["Wymianę na inny rozmiar albo bon.", "Zwrot pieniędzy.", "Rabat na następne zakupy."],
);
x.tf(
  "es-exam-a2-l1-money",
  "review",
  `${P2}Nagranie 1: klient na końcu dostaje pieniądze.`,
  "Pues cámbiemelos por una talla más grande.",
  false,
);
x.mc(
  "es-exam-a2-l2-eggs",
  "review",
  `${P2}Nagranie 2: ile jajek potrzeba do tortilli?`,
  "Necesitáis seis huevos.",
  ["Sześć.", "Cztery.", "Dwa."],
);
x.mc(
  "es-exam-a2-l2-fry",
  "review",
  `${P2}Nagranie 2: jak długo smaży się ziemniaki z cebulą?`,
  "Freídlas con la cebolla unos veinte minutos.",
  ["Około dwudziestu minut.", "Pięć minut.", "Godzinę."],
);
x.tf(
  "es-exam-a2-l2-touch",
  "review",
  `${P2}Nagranie 2: podczas smażenia trzeba ciągle mieszać tortillę.`,
  "Mientras se hace, ¡no se toca!",
  false,
);
x.mc(
  "es-exam-a2-l3-north",
  "review",
  `${P2}Nagranie 3: jaka pogoda będzie jutro na północy?`,
  "En el norte lloverá durante todo el día.",
  ["Będzie padać cały dzień.", "Będzie słonecznie i gorąco.", "Rano pochmurno, potem słońce."],
);
x.mc(
  "es-exam-a2-l3-sunday",
  "review",
  `${P2}Nagranie 3: jaka pogoda będzie w niedzielę?`,
  "El domingo seguirá el buen tiempo en todo el país.",
  ["Ładna w całym kraju.", "Deszczowa na wybrzeżu.", "Zimna i wietrzna."],
);
// CZĘŚĆ 3 — GRAMATYKA I SŁOWNICTWO (16)
x.mc(
  "es-exam-a2-g-participle",
  "review",
  `${P3}Wybierz poprawną formę: Todavía no ___ los deberes.`,
  "Hacer ma nieregularny imiesłów: hecho.",
  ["he hecho", "he hacido", "he hizo"],
);
x.mc(
  "es-exam-a2-g-yesterday",
  "review",
  `${P3}Wybierz: Ayer ___ en casa de mis padres.`,
  "Z ayer: indefinido; estar → estuve.",
  ["estuve", "he estado", "estaba siempre"],
);
x.mc(
  "es-exam-a2-g-today",
  "review",
  `${P3}Wybierz: Esta mañana ___ temprano.`,
  "Esta mañana to okres, który jeszcze trwa: perfecto.",
  ["me he levantado", "me levantaba", "me levantaré ayer"],
);
x.gap(
  "es-exam-a2-g-narration",
  "review",
  `${P3}Uzupełnij: llover (imperfecto), salir (indefinido, nosotros), ser (imperfecto).`,
  "Opis tła → imperfecto; wydarzenie → indefinido.",
  "Cuando ___, no ___ de casa. ___ un domingo muy aburrido.",
  [["llovía"], ["salimos"], ["Era"]],
);
x.mc(
  "es-exam-a2-g-soler",
  "review",
  `${P3}„Zwykle jemy obiad o drugiej.” Co wybierasz?`,
  "Soler + bezokolicznik = zwykle coś robić.",
  ["Solemos comer a las dos.", "Solemos comemos a las dos.", "Soler comer a las dos."],
);
x.mc(
  "es-exam-a2-g-llevar",
  "review",
  `${P3}„Uczę się hiszpańskiego od trzech lat.” Co wybierasz?`,
  "Llevar + czas + gerundio.",
  [
    "Llevo tres años estudiando español.",
    "Llevo tres años estudio español.",
    "Estudio español hace tres años.",
  ],
);
x.mc(
  "es-exam-a2-g-se-lo",
  "review",
  `${P3}„Książka dla Marty? Dałem jej ją wczoraj.” Co wybierasz?`,
  "Le + lo → se lo (el libro).",
  [
    "¿El libro para Marta? Se lo di ayer.",
    "¿El libro para Marta? Le lo di ayer.",
    "¿El libro para Marta? Lo le di ayer.",
  ],
);
x.mc(
  "es-exam-a2-g-a-personal",
  "review",
  `${P3}Które zdanie jest poprawne?`,
  "Przed osobą w dopełnieniu bliższym stawiamy a.",
  [
    "Ayer vi a tu hermano en el mercado.",
    "Ayer vi tu hermano en el mercado.",
    "Ayer vi de tu hermano en el mercado.",
  ],
);
x.mc(
  "es-exam-a2-g-comparative",
  "review",
  `${P3}„Ta restauracja jest lepsza niż tamta.” Co wybierasz?`,
  "Bueno → mejor (nie más bueno), a porównanie robimy z que.",
  [
    "Este restaurante es mejor que ese.",
    "Este restaurante es más mejor que ese.",
    "Este restaurante es mejor de ese.",
  ],
);
x.mc(
  "es-exam-a2-g-isimo",
  "review",
  `${P3}„Ta zupa jest przepyszna.” Co wybierasz?`,
  "Rico + -ísimo → riquísimo (c → qu).",
  ["Esta sopa está riquísima.", "Esta sopa está ricísima.", "Esta sopa está muy riquísima."],
);
x.mc(
  "es-exam-a2-g-future",
  "review",
  `${P3}Wybierz: Si mañana hace sol, ___ a la playa.`,
  "Si + teraźniejszy, a w drugiej części futuro.",
  ["iremos", "iríamos ayer", "vamos a ir ayer"],
);
x.gap(
  "es-exam-a2-g-future-irr",
  "review",
  `${P3}Uzupełnij futuro: tener (yo), poder (nosotros), hacer (ellos).`,
  "Tendr-, podr-, har- + końcówki futuro.",
  "El año que viene ___ más tiempo, ___ viajar más y mis padres ___ una fiesta.",
  [["tendré"], ["podremos"], ["harán"]],
);
x.mc(
  "es-exam-a2-g-imperative",
  "review",
  `${P3}„Pomidory? Pokrój je w kostkę.” (do kolegi) Co wybierasz?`,
  "Zaimek dokleja się do imperativo: corta + los.",
  [
    "¿Los tomates? Córtalos en dados.",
    "¿Los tomates? Los corta en dados tú.",
    "¿Los tomates? Corta los en dados.",
  ],
);
x.mc(
  "es-exam-a2-g-demasiado",
  "review",
  `${P3}Reklamacja: „Jest za dużo soli w zupie.” Co wybierasz?`,
  "Demasiada zgadza się z rzeczownikiem sal (rodzaj żeński).",
  ["La sopa tiene demasiada sal.", "La sopa tiene demasiado sal.", "La sopa tiene muy sal."],
);
x.match(
  "es-exam-a2-g-match-polite",
  "review",
  `${P3}Połącz sytuację z grzeczną formą.`,
  "Condicional łagodzi prośby i rady.",
  [
    ["Prosisz sąsiadkę o przysługę.", "¿Le importaría regar mis plantas?"],
    ["Pytasz o pozwolenie.", "¿Te importa si abro la ventana?"],
    ["Dajesz radę koledze.", "Yo que tú reservaría ya."],
    ["Grzecznie odmawiasz.", "Me encantaría, pero es que no puedo."],
  ],
);
x.match(
  "es-exam-a2-g-match-markers",
  "review",
  `${P3}Połącz określenie czasu z czasem, którego zwykle wymaga.`,
  "Każde określenie czasu pasuje do jednego czasu.",
  [
    ["el año pasado", "indefinido (fui)"],
    ["alguna vez", "perfecto (he ido)"],
    ["de pequeño, siempre", "imperfecto (iba)"],
    ["el año que viene", "futuro (iré)"],
  ],
);
// CZĘŚĆ 4 — PISANIE (2)
x.write(
  "es-exam-a2-w1-job",
  "review",
  `${P4}Zadanie 1: odpowiedz na ogłoszenie z tekstu 3 (40–70 słów). Przedstaw się, opowiedz o swoim doświadczeniu i językach, powiedz, kiedy możesz pracować, i zadaj jedno pytanie.`,
  "Lista kontrolna (6 pkt): powitanie, kim jesteś, doświadczenie (llevo… / he trabajado…), języki, dostępność, pytanie.",
  "Estimados señores: me llamo Kasia Nowak, soy polaca y tengo veinticuatro años. He trabajado dos veranos como camarera en un hotel de Gdańsk y llevo un año trabajando en una cafetería en Valencia. Hablo polaco, inglés y español. Puedo trabajar de junio a septiembre, también los fines de semana. ¿El restaurante ofrece alojamiento? Un saludo, Kasia Nowak.",
  ["powitanie", "kim jesteś", "doświadczenie", "języki", "dostępność", "pytanie"],
  40,
  80,
  7,
);
x.write(
  "es-exam-a2-w2-reply",
  "review",
  `${P4}Zadanie 2: odpowiedz Oli na jej e-mail z tekstu 1 (70–100 słów). Napisz, czy odbierzesz ją z lotniska, co robiłeś/aś w tym tygodniu, jak było, i co zrobicie, kiedy wróci.`,
  "Lista kontrolna (6 pkt): powitanie, odpowiedź o lotnisku, perfecto (esta semana he…), indefinido + imperfecto (el sábado fui…, hacía…), plan w futuro, pożegnanie.",
  "¡Hola, Ola! ¡Qué envidia, Cracovia parece preciosa! Claro que te recojo en el aeropuerto el domingo: estaré allí a las nueve y media. Esta semana he trabajado muchísimo y no he tenido tiempo para nada. Pero el sábado fui a la playa con Piotr: hacía un tiempo estupendo y había muy poca gente. El lunes iremos a cenar juntas y me contarás todo. Por cierto, ¿has probado ya los pierogi? ¡Buen viaje! Un abrazo, Marta.",
  [
    "powitanie",
    "odpowiedź o lotnisku",
    "perfecto",
    "indefinido i imperfecto",
    "plan w futuro",
    "pożegnanie",
  ],
  70,
  110,
  9,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, A2));
