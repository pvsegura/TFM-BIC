// Polish for Spanish speakers — A2 final exam (own model inspired by the Polish certificate exams), unit 12B.
//   node infrastructure/content-authoring/pl-es-a2-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const x = kit(12, "pl-es-a2-unit-12-exam", 14000, PL);
const P1 = "Examen A2 · Parte 1 (lectura). ";
const P2 = "Examen A2 · Parte 2 (comprensión auditiva). ";
const P3 = "Examen A2 · Parte 3 (gramática). ";
const P4 = "Examen A2 · Parte 4 (expresión escrita). ";

// PARTE 1 — LECTURA (12)
x.mc(
  "pl-es-exam-a2-r1-how-long",
  "review",
  `${P1}Texto 1: ¿cuánto tiempo lleva Kasia en España?`,
  "Jestem w Hiszpanii już od tygodnia.",
  ["Una semana.", "Dos días.", "Un mes."],
);
x.mc(
  "pl-es-exam-a2-r1-hotel",
  "review",
  `${P1}Texto 1: ¿qué problema tuvo Kasia en el hotel?`,
  "Okno wychodziło na bardzo głośną ulicę i nie mogłam spać.",
  [
    "Había mucho ruido y no podía dormir.",
    "La habitación estaba sucia.",
    "No había agua caliente.",
  ],
);
x.mc(
  "pl-es-exam-a2-r1-today",
  "review",
  `${P1}Texto 1: ¿qué ha hecho Kasia esta mañana?`,
  "Dziś rano zwiedziłam Sagradę Familię.",
  [
    "Ha visitado la Sagrada Familia.",
    "Ha comprado regalos en el mercado.",
    "Ha ido en tren a Madrid.",
  ],
);
x.tf(
  "pl-es-exam-a2-r1-presents",
  "review",
  `${P1}Texto 1: Kasia ya ha comprado los regalos para sus amigos.`,
  "Jeszcze nie kupiłam prezentów: kupię je jutro.",
  false,
);
x.mc(
  "pl-es-exam-a2-r1-favour",
  "review",
  `${P1}Texto 1: ¿qué le pide Kasia a Tomek?`,
  "Mógłbyś odebrać mnie z lotniska?",
  ["Que la recoja en el aeropuerto.", "Que riegue sus plantas.", "Que le reserve un hotel."],
);
x.mc(
  "pl-es-exam-a2-r2-people",
  "review",
  `${P1}Texto 2: ¿cuántas personas vivían en el pueblo cuando Stanisław era niño?`,
  "We wsi mieszkało prawie tysiąc osób.",
  ["Casi mil.", "Unas doscientas.", "Más de cinco mil."],
);
x.mc(
  "pl-es-exam-a2-r2-evenings",
  "review",
  `${P1}Texto 2: ¿qué hacían las familias por la noche?`,
  "Rodziny siadały na ławce przed domem i rozmawiały z sąsiadami.",
  [
    "Se sentaban delante de casa y hablaban con los vecinos.",
    "Veían la televisión.",
    "Iban al cine.",
  ],
);
x.tf(
  "pl-es-exam-a2-r2-school",
  "review",
  `${P1}Texto 2: la escuela del pueblo sigue abierta.`,
  "Szkołę zamknięto dwadzieścia lat temu.",
  false,
);
x.mc(
  "pl-es-exam-a2-r2-now",
  "review",
  `${P1}Texto 2: ¿cómo es el pueblo ahora comparado con antes?`,
  "Wieś jest ładniejsza niż kiedyś, ale mieszka tam tylko około dwustu osób.",
  [
    "Más bonito, pero con menos habitantes.",
    "Más grande y más ruidoso.",
    "Más feo y vacío todo el año.",
  ],
);
x.mc(
  "pl-es-exam-a2-r3-contract",
  "review",
  `${P1}Texto 3: ¿para cuánto tiempo es el contrato?`,
  "Umowa na cztery miesiące, od czerwca do września.",
  ["Cuatro meses, de junio a septiembre.", "Un año.", "Solo agosto."],
);
x.mc(
  "pl-es-exam-a2-r3-requirements",
  "review",
  `${P1}Texto 3: ¿qué pide el restaurante?`,
  "Co najmniej rok doświadczenia i angielski na poziomie średnim.",
  [
    "Un año de experiencia e inglés intermedio.",
    "Un título de cocinero.",
    "Coche y carné de conducir.",
  ],
);
x.tf(
  "pl-es-exam-a2-r3-weekends",
  "review",
  `${P1}Texto 3: hay que poder trabajar los fines de semana.`,
  "Dyspozycyjność w weekendy.",
  true,
);
// PARTE 2 — COMPRENSIÓN AUDITIVA (8)
x.mc(
  "pl-es-exam-a2-l1-why",
  "review",
  `${P2}Grabación 1: ¿por qué devuelve la clienta la chaqueta?`,
  "Dostałam ją w prezencie, ale jest na mnie za mała.",
  ["Le queda pequeña.", "Tiene un agujero.", "No le gusta el color."],
);
x.mc(
  "pl-es-exam-a2-l1-offer",
  "review",
  `${P2}Grabación 1: ¿qué le ofrece el dependiente?`,
  "Mogę wymienić kurtkę na inny rozmiar albo dać pani bon.",
  [
    "Cambiarla por otra talla o darle un vale.",
    "Devolverle el dinero.",
    "Un descuento en la próxima compra.",
  ],
);
x.tf(
  "pl-es-exam-a2-l1-money",
  "review",
  `${P2}Grabación 1: al final la clienta recupera su dinero.`,
  "To poproszę większy rozmiar.",
  false,
);
x.mc(
  "pl-es-exam-a2-l2-eggs",
  "review",
  `${P2}Grabación 2: ¿cuántos huevos hacen falta para los placki?`,
  "Potrzebujecie dwóch jajek.",
  ["Dos.", "Cuatro.", "Seis."],
);
x.mc(
  "pl-es-exam-a2-l2-fry",
  "review",
  `${P2}Grabación 2: ¿cuánto tiempo se fríe cada lado?`,
  "Około trzech minut z każdej strony.",
  ["Unos tres minutos.", "Diez minutos.", "Una hora."],
);
x.tf(
  "pl-es-exam-a2-l2-serve",
  "review",
  `${P2}Grabación 2: los placki se sirven fríos, al día siguiente.`,
  "Podawajcie od razu.",
  false,
);
x.mc(
  "pl-es-exam-a2-l3-north",
  "review",
  `${P2}Grabación 3: ¿qué tiempo hará mañana en el norte?`,
  "Na północy kraju przez cały dzień będzie padać.",
  ["Lloverá todo el día.", "Hará sol y calor.", "Nublado por la mañana y sol por la tarde."],
);
x.mc(
  "pl-es-exam-a2-l3-sunday",
  "review",
  `${P2}Grabación 3: ¿qué tiempo hará el domingo?`,
  "W niedzielę w całym kraju utrzyma się ładna pogoda.",
  ["Bueno en todo el país.", "Lluvioso en la costa.", "Frío y con viento."],
);
// PARTE 3 — GRAMÁTICA Y VOCABULARIO (16)
x.mc(
  "pl-es-exam-a2-g-already",
  "review",
  `${P3}«Ya he leído este libro» (habla una mujer). ¿Qué eliges?`,
  "Resultado acabado: perfectivo przeczytać, femenino przeczytałam.",
  [
    "Już przeczytałam tę książkę.",
    "Już czytałam tę książkę codziennie.",
    "Już przeczytam tę książkę.",
  ],
);
x.mc(
  "pl-es-exam-a2-g-habit",
  "review",
  `${P3}«De pequeño, cada verano iba a casa de mi abuela.» ¿Qué eliges?`,
  "Costumbre en el pasado: imperfectivo jeździć.",
  [
    "Jako dziecko co roku latem jeździłem do babci.",
    "Jako dziecko co roku latem pojechałem do babci.",
    "Jako dziecko co roku latem pojadę do babci.",
  ],
);
x.gap(
  "pl-es-exam-a2-g-narration",
  "review",
  `${P3}Completa en pasado (habla un hombre): padać (ono), zostać, być (ono).`,
  "Descripción → imperfectivo; un hecho → perfectivo.",
  "Cały dzień ___, więc ___ w domu. To ___ bardzo nudna niedziela.",
  [["padało"], ["zostałem"], ["była"]],
);
x.mc(
  "pl-es-exam-a2-g-future-aspect",
  "review",
  `${P3}«Mañana escribiré el correo (y lo terminaré).» ¿Qué eliges?`,
  "Futuro con resultado: perfectivo napisać → napiszę.",
  ["Jutro napiszę maila.", "Jutro piszę maila wczoraj.", "Jutro napisałem maila."],
);
x.mc(
  "pl-es-exam-a2-g-od",
  "review",
  `${P3}«Llevo tres años estudiando polaco.» ¿Qué eliges?`,
  "Od + genitivo con el verbo en presente.",
  [
    "Uczę się polskiego od trzech lat.",
    "Uczyłem się polskiego od trzy lata.",
    "Uczę się polskiego trzy lata temu.",
  ],
);
x.mc(
  "pl-es-exam-a2-g-dative",
  "review",
  `${P3}«Le he regalado un libro a Marta.» ¿Qué eliges?`,
  "¿A quién? → dativo: Marcie.",
  ["Dałem Marcie książkę.", "Dałem Marta książkę.", "Dałem Martę książkę."],
);
x.mc(
  "pl-es-exam-a2-g-negation",
  "review",
  `${P3}«No tengo tiempo.» ¿Qué eliges?`,
  "Tras la negación, el complemento va en genitivo.",
  ["Nie mam czasu.", "Nie mam czas.", "Nie mam czasem."],
);
x.mc(
  "pl-es-exam-a2-g-comparative",
  "review",
  `${P3}«Este restaurante es mejor que aquel.» ¿Qué eliges?`,
  "Dobry → lepszy (irregular), con niż.",
  [
    "Ta restauracja jest lepsza niż tamta.",
    "Ta restauracja jest bardziej dobra niż tamta.",
    "Ta restauracja jest dobrzejsza niż tamta.",
  ],
);
x.mc(
  "pl-es-exam-a2-g-superlative",
  "review",
  `${P3}«Es la ciudad más bonita de Polonia.» ¿Qué eliges?`,
  "Naj- + comparativo: najładniejsze; w + locativo.",
  [
    "To najładniejsze miasto w Polsce.",
    "To najbardziej ładniejsze miasto w Polsce.",
    "To ładniejsze miasto w Polsce.",
  ],
);
x.mc(
  "pl-es-exam-a2-g-jesli",
  "review",
  `${P3}«Si mañana hace sol, iremos a la playa.» ¿Qué eliges?`,
  "Jeśli + futuro en las dos partes: będzie, pojedziemy.",
  [
    "Jeśli jutro będzie słonecznie, pojedziemy nad morze.",
    "Jeśli jutro jest słonecznie, jedziemy nad morze wczoraj.",
    "Jeśli jutro byłoby słonecznie, pojechaliśmy nad morze.",
  ],
);
x.gap(
  "pl-es-exam-a2-g-numbers",
  "review",
  `${P3}Completa: jabłko (5), gruszka (2), pomidor (3).`,
  "2–4 + nominativo plural; 5+ + genitivo plural.",
  "Kup pięć ___, dwie ___ i trzy ___.",
  [["jabłek"], ["gruszki"], ["pomidory"]],
);
x.mc(
  "pl-es-exam-a2-g-imperative",
  "review",
  `${P3}«¿Las patatas? Pélalas.» (a un amigo) ¿Qué eliges?`,
  "Imperativo irregular obierz + el pronombre detrás: je.",
  ["Ziemniaki? Obierz je.", "Ziemniaki? Je obierz.", "Ziemniaki? Obieraj ich."],
);
x.mc(
  "pl-es-exam-a2-g-za-duzo",
  "review",
  `${P3}Reclamación: «La sopa tiene demasiada sal.» ¿Qué eliges?`,
  "Za dużo + genitivo: soli.",
  ["W zupie jest za dużo soli.", "W zupie jest za dużo sól.", "W zupie jest bardzo sól."],
);
x.mc(
  "pl-es-exam-a2-g-conditional",
  "review",
  `${P3}Una mujer pregunta a su vecina: «¿Podría usted regar mis plantas?» ¿Qué eliges?`,
  "A una señora: mogłaby pani.",
  [
    "Czy mogłaby pani podlać moje kwiaty?",
    "Czy mógłby pani podlać moje kwiaty?",
    "Czy mogłabyś pani podlać moje kwiaty?",
  ],
);
x.match(
  "pl-es-exam-a2-g-match-polite",
  "review",
  `${P3}Relaciona la situación con la forma educada.`,
  "El condicional suaviza peticiones y consejos.",
  [
    ["Pides un favor a una vecina.", "Czy byłaby pani tak miła i podlała kwiaty?"],
    ["Pides permiso.", "Czy mogę otworzyć okno?"],
    ["Das un consejo a un amigo.", "Na twoim miejscu zarezerwowałbym od razu."],
    ["Rechazas con educación.", "Bardzo bym chciał, ale nie mogę."],
  ],
);
x.match(
  "pl-es-exam-a2-g-match-markers",
  "review",
  `${P3}Relaciona la expresión de tiempo con la forma que suele pedir.`,
  "Cada expresión encaja con una forma.",
  [
    ["w zeszłym roku (un viaje)", "pojechałem"],
    ["co roku, zawsze (antes)", "jeździłem"],
    ["w przyszłym roku", "pojadę"],
    ["od dwóch lat", "mieszkam"],
  ],
);
// PARTE 4 — EXPRESIÓN ESCRITA (2)
x.write(
  "pl-es-exam-a2-w1-job",
  "review",
  `${P4}Tarea 1: contesta al anuncio del texto 3 (40–70 palabras). Preséntate, cuenta tu experiencia y tus idiomas, di cuándo puedes trabajar y haz una pregunta.`,
  "Lista de control (6 puntos): saludo formal, quién eres, experiencia (pracowałem / od roku pracuję…), idiomas, disponibilidad, pregunta.",
  "Szanowni Państwo, nazywam się Lucía Pérez, jestem Hiszpanką i mam dwadzieścia cztery lata. Pracowałam dwa sezony jako kelnerka w hotelu w Walencji, a od roku pracuję w kawiarni w Warszawie. Mówię po hiszpańsku, angielsku i polsku. Mogę pracować od czerwca do września, także w weekendy. Czy restauracja oferuje zakwaterowanie? Z poważaniem, Lucía Pérez.",
  ["saludo formal", "quién eres", "experiencia", "idiomas", "disponibilidad", "pregunta"],
  40,
  80,
  7,
);
x.write(
  "pl-es-exam-a2-w2-reply",
  "review",
  `${P4}Tarea 2: contesta al correo de Kasia del texto 1 (60–100 palabras). Di si la recogerás en el aeropuerto, qué has hecho esta semana, cómo fue y qué haréis cuando vuelva.`,
  "Lista de control (6 puntos): saludo, respuesta sobre el aeropuerto, un hecho en perfectivo (zrobiłem…), una descripción en imperfectivo (było…, padało…), un plan en futuro, despedida.",
  "Cześć, Kasia! Ale ci zazdroszczę, Barcelona jest piękna! Oczywiście, że odbiorę cię z lotniska w niedzielę: będę tam o wpół do dziesiątej. W tym tygodniu dużo pracowałem i nie miałem czasu na nic. Ale w sobotę pojechałem z Javierem nad Wisłę: było ciepło i było mało ludzi. W poniedziałek pójdziemy razem na kolację i wszystko mi opowiesz. A spróbowałaś już paelli? Szczęśliwej podróży! Tomek.",
  [
    "saludo",
    "respuesta sobre el aeropuerto",
    "perfectivo",
    "imperfectivo",
    "plan en futuro",
    "despedida",
  ],
  60,
  110,
  9,
);
console.log("exam", x.save(), "unit 12 total", renumber(12, PL));
