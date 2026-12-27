// Spanish for Polish speakers — B2 unit 6B (Está negra con la impresora: ser / estar with meaning-changing adjectives,
// estar for impressions, ser for the place of events, estar de + noun) exercises.
//   node infrastructure/content-authoring/b2-unit-6b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u6-office.webp arrives
// (b2-u6-office-pl.webp is the pl-es 6B photo, kept here so all B2 prompts live in plan.json).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(6, "es-b2-unit-6-ser-estar", 400, B2);
// PERCIBIR
b.mc(
  "es-b2-u6b-listen-nuria",
  "perceive",
  "Dialog: co zrobiła Nuria pierwszego dnia?",
  "Es muy atenta…",
  [
    "Przyniosła Marcie kawę i pokazała jej biuro.",
    "Spóźniła się na spotkanie.",
    "Poprosiła Martę o tłumaczenie.",
  ],
);
b.mc(
  "es-b2-u6b-listen-carlos",
  "perceive",
  "Dialog: dlaczego Carlosa nie ma w biurze?",
  "Está de baja…",
  ["Jest na zwolnieniu, bo złamał stopę.", "Jest na urlopie w górach.", "Pracuje z domu."],
);
b.mc("es-b2-u6b-listen-amparo", "perceive", "Dialog: dlaczego Amparo jest zła?", "Está negra…", [
  "Drukarka ciągle się zacina.",
  "Ktoś zjadł jej obiad.",
  "Szef jej nie słucha.",
]);
b.mc(
  "es-b2-u6b-listen-becario",
  "perceive",
  "Dialog: jaki błąd popełnił stażysta?",
  "Sin adjunto…",
  ["Wysłał maila do klienta bez załącznika.", "Pomylił datę spotkania.", "Usunął ważny plik."],
);
b.tf(
  "es-b2-u6b-listen-andres",
  "perceive",
  "Dialog: Andrés zawsze bardzo uważa na spotkaniach.",
  "No siempre está atento.",
  false,
);
b.mc("es-b2-u6b-listen-dinner", "perceive", "Dialog: gdzie jest kolacja firmowa?", "Es en…", [
  "Na tarasie hotelu w porcie.",
  "W biurze.",
  "Na plaży Malvarrosa.",
]);
// CONECTAR
b.match(
  "es-b2-u6b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el becario", "stażysta"],
    ["el adjunto", "załącznik"],
    ["atascarse", "zaciąć się"],
    ["cada dos por tres", "co chwilę"],
  ],
);
b.mc("es-b2-u6b-sol", "connect", "Co znaczy Nuria es un sol?", "Komplement.", [
  "Nuria jest kochana, to złoty człowiek.",
  "Nuria jest opalona.",
  "Nuria zawsze się spóźnia.",
]);
b.mc(
  "es-b2-u6b-estar-de",
  "connect",
  "Twoja koleżanka jest teraz w Rzymie na urlopie. Co mówisz?",
  "Estar de + rzeczownik.",
  ["Está de vacaciones en Roma.", "Es de vacaciones en Roma.", "Está en vacaciones de Roma."],
);
b.tf("es-b2-u6b-encantador", "connect", "Encantador znaczy „przemiły, uroczy”.", "Encantar.", true);
// ESTRUCTURAR
b.mc(
  "es-b2-u6b-atento",
  "structure",
  "„Uważaj, bo wyjaśniam tylko raz.” Co wybierasz?",
  "Uwaga w tej chwili.",
  [
    "Estad atentos, que solo lo explico una vez.",
    "Sed atentos, que solo lo explico una vez.",
    "Estad atentas de que solo lo explico una vez.",
  ],
);
b.mc(
  "es-b2-u6b-despierto",
  "structure",
  "„To bardzo bystra dziewczynka: wszystko rozumie od razu.” Co wybierasz?",
  "Cecha.",
  [
    "Es una niña muy despierta: lo entiende todo enseguida.",
    "Está una niña muy despierta: lo entiende todo enseguida.",
    "Es una niña muy despertada: lo entiende todo enseguida.",
  ],
);
b.mc(
  "es-b2-u6b-verde",
  "structure",
  "„Te pomidory są jeszcze niedojrzałe.” Co wybierasz?",
  "Stan.",
  [
    "Estos tomates todavía están verdes.",
    "Estos tomates todavía son verdes.",
    "Estos tomates todavía se ponen verdes.",
  ],
);
b.match("es-b2-u6b-match-pairs", "structure", "Połącz zdanie ze znaczeniem.", "Ser czy estar?", [
  ["Es muy interesado.", "Jest wyrachowany."],
  ["Está muy interesado.", "Jest bardzo zainteresowany."],
  ["Es delicado.", "Jest wrażliwy, delikatny."],
  ["Está delicado.", "Ma słabe zdrowie (teraz)."],
]);
b.gap(
  "es-b2-u6b-gap-pairs",
  "structure",
  "Uzupełnij formą ser albo estar w czasie teraźniejszym.",
  "Cecha czy stan?",
  "Mi abuelo ___ muy vivo: nadie lo engaña. Mi jefe ___ negro con el nuevo programa. Mis padres ___ muy orgullosos de mí.",
  [["es"], ["está"], ["están"]],
);
b.mc("es-b2-u6b-event", "structure", "„Wesele jest w Sewilli.” Co wybierasz?", "Wydarzenie.", [
  "La boda es en Sevilla.",
  "La boda está en Sevilla.",
  "La boda hay en Sevilla.",
]);
b.mc("es-b2-u6b-place", "structure", "„Hotel jest w porcie.” Co wybierasz?", "Budynek.", [
  "El hotel está en el puerto.",
  "El hotel es en el puerto.",
  "El hotel hay en el puerto.",
]);
b.mc(
  "es-b2-u6b-impression",
  "structure",
  "Nie widziałaś siostrzeńca od roku. „Ale urosłeś!” Co mówisz?",
  "Wrażenie, zmiana.",
  ["¡Qué alto estás!", "¡Qué alto eres!", "¡Qué alto te has puesto!"],
);
b.gap(
  "es-b2-u6b-gap-mixed",
  "structure",
  "Uzupełnij formą ser albo estar (czas teraźniejszy albo przeszły, według sensu).",
  "Wydarzenie, sytuacja, wrażenie.",
  "La reunión de ayer ___ en la sala 3. Carlos ___ de baja desde el lunes. ¡Esta paella ___ buenísima!",
  [["fue"], ["está"], ["está"]],
);
b.tf(
  "es-b2-u6b-orgulloso",
  "structure",
  "Es muy orgulloso de su hija to poprawny sposób powiedzenia „Jest bardzo dumny z córki”.",
  "Dumny z kogoś.",
  false,
);
b.order(
  "es-b2-u6b-order-verde",
  "structure",
  "Ułóż: Jest bardzo bystry, ale jeszcze bardzo zielony.",
  "Ser i estar.",
  ["Es muy despierto,", "pero todavía", "está muy verde."],
);
b.order(
  "es-b2-u6b-order-cena",
  "structure",
  "Ułóż: Kolacja firmowa jest na tarasie hotelu.",
  "Ser dla wydarzeń.",
  ["La cena de empresa", "es en la terraza", "de un hotel."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u6b-translate-awake",
  "transform",
  "Powiedz po hiszpańsku: Jeszcze nie śpisz? Jest trzecia w nocy!",
  "Estar despierto.",
  [
    "¿Todavía estás despierto? ¡Son las tres de la mañana!",
    "¿Todavía estás despierta? ¡Son las tres de la mañana!",
    "¿Aún estás despierto? ¡Son las tres de la mañana!",
    "¿Todavía estás despierto? ¡Son las tres de la madrugada!",
  ],
);
b.ta(
  "es-b2-u6b-translate-proud",
  "transform",
  "Powiedz po hiszpańsku: Jestem z ciebie bardzo dumna.",
  "Estar orgulloso de.",
  ["Estoy muy orgullosa de ti."],
);
b.ta(
  "es-b2-u6b-translate-interested",
  "transform",
  "Powiedz po hiszpańsku: Jesteśmy zainteresowani tym mieszkaniem.",
  "Estar interesado en.",
  [
    "Estamos interesados en este piso.",
    "Estamos interesadas en este piso.",
    "Estamos interesados en ese piso.",
  ],
);
b.ta(
  "es-b2-u6b-translate-baja",
  "transform",
  "Powiedz po hiszpańsku: Moja szefowa jest na zwolnieniu od poniedziałku.",
  "Estar de baja.",
  ["Mi jefa está de baja desde el lunes."],
);
b.ta(
  "es-b2-u6b-translate-concert",
  "transform",
  "Powiedz po hiszpańsku: Koncert jest w porcie o dziesiątej.",
  "Wydarzenie.",
  ["El concierto es en el puerto a las diez."],
);
b.ta(
  "es-b2-u6b-fix-error",
  "transform",
  "Popraw błąd: La fiesta está en casa de Nuria.",
  "Wydarzenie.",
  ["La fiesta es en casa de Nuria."],
);
// SONAR
b.mc(
  "es-b2-u6b-sound-esta",
  "sound",
  "Jak usłyszeć różnicę między es atento i está atento?",
  "Mocna sylaba.",
  [
    "W está jest wyraźne, mocne TA.",
    "Es atento mówi się wolniej.",
    "Nie ma żadnej różnicy w wymowie.",
  ],
);
b.mc(
  "es-b2-u6b-sound-guapa",
  "sound",
  "Gdzie głos idzie wysoko w ¡Qué guapa estás!?",
  "Wykrzyknienie.",
  ["Na QUÉ i na TÁS.", "Tylko na GUA.", "Na końcu, na S."],
);
b.tf(
  "es-b2-u6b-sound-link",
  "sound",
  "W es atento s łączy się z następną samogłoską: [e-sa-TEN-to].",
  "Łączenie.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u6b-culture-intensiva",
  "culture",
  "Tekst: co to jest jornada intensiva?",
  "En julio y agosto…",
  [
    "Letni grafik: praca rano bez długiej przerwy i wyjście około 15.",
    "Praca w weekendy.",
    "Nadgodziny przed świętami.",
  ],
);
b.mc(
  "es-b2-u6b-culture-sick",
  "culture",
  "Tekst: co robi się w Hiszpanii, gdy ktoś jest chory?",
  "Si estás mal…",
  [
    "Idzie się do lekarza i, jeśli trzeba, jest się na zwolnieniu.",
    "I tak idzie się do pracy.",
    "Bierze się urlop wypoczynkowy.",
  ],
);
b.tf(
  "es-b2-u6b-culture-convenio",
  "culture",
  "Zasady jornada intensiva zależą od firmy i umowy zbiorowej (convenio).",
  "Convenio.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u6b-write-colleagues",
  "express",
  "Opisz trzech współpracowników albo kolegów: jacy są (ser) i co się z nimi dzieje teraz (estar).",
  "Sprawdź: pary ser / estar (atento, despierto, verde, negro, orgulloso), estar de + rzeczownik, ser dla wydarzeń.",
  "En mi oficina hay gente muy distinta. Lucía es muy atenta: siempre se acuerda de los cumpleaños. Ahora está de vacaciones en Asturias y la echamos de menos. Pablo es despierto y divertido, pero esta semana está negro porque su ordenador no funciona. El becario nuevo todavía está verde, aunque aprende rápido. El viernes es la comida de equipo, que es en un restaurante del centro. ¡Estoy muy contenta con mis compañeros!",
  ["ser atento / despierto", "estar negro / verde", "estar de vacaciones", "ser + lugar de evento"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u6b-write-visit",
  "express",
  "Wracasz do rodzinnego miasta po roku. Opisz, jak znalazłeś rodzinę i znajomych (wrażenia z estar).",
  "Sprawdź: ¡Qué alto estás!, está más delgada, está delicado, sigue siendo…, estar orgulloso de, ser para wydarzeń.",
  "Volví a mi pueblo después de un año. Mi sobrino está altísimo: casi no lo reconozco. Mi abuela está un poco delicada, pero sigue siendo muy despierta y lo recuerda todo. Mi hermana está muy guapa y muy contenta, porque se casa en septiembre; la boda es en la iglesia del pueblo. Mis padres están orgullosos de que yo viva en Valencia, aunque dicen que estoy demasiado morena.",
  [
    "estar + impresión",
    "ser despierto / estar delicado",
    "estar orgulloso de",
    "ser + lugar de evento",
  ],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u6-office.webp",
    prompt:
      "A bright modern translation agency office in Valencia in summer: a young dark-haired Spanish woman at her desk laughing while a middle-aged colleague glares at a jammed office printer with paper sticking out, a young intern in the background looking at his laptop with a worried face; large windows with sunlight and palm trees outside, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
  {
    asset: "b2-u6-office-pl.webp",
    prompt:
      "A modern open-plan office in Warsaw in summer: a young blonde Polish woman at her desk smiling as an older male boss in a light shirt pats her on the shoulder, a colleague in the background with headphones and an empty desk, large windows with a view of Warsaw glass towers, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
]);
console.log("B2 6B", b.save(), "unit 6 total", renumber(6, B2));
