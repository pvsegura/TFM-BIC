// Writes vocabulary beyond the first A1 lists, for both courses:
//   - content/languages/es/vocabulary/<id>.json — Spanish A2 for Polish speakers;
//   - content/languages/pl/vocabulary/es-<id>.json — Polish A1 topics the Spanish course already had
//     (body, health, clothes, home, weather, travel, restaurant, adjectives, verbs) and Polish A2,
//     for Spanish speakers.
// Each line: "lemma|translation|pos[:gender]|note". In Spanish, a noun with el/la/los/las needs no
// pos: its article gives it. pos: n, v, adj, adv, prep, conj, ph; gender: m, f, n (omit it for
// plural-only nouns). A word that another category already teaches is an error, not a duplicate.
//   node infrastructure/content-authoring/vocabulary-a2.mjs
import fs from "node:fs";

const POS = {
  n: "noun",
  v: "verb",
  adj: "adjective",
  adv: "adverb",
  prep: "preposition",
  conj: "conjunction",
  ph: "phrase",
};
const GENDER = { m: "masculine", f: "feminine", n: "neuter" };
const COURSES = {
  es: { dir: "content/languages/es/vocabulary", prefix: "es-", instruction: "pl", file: "" },
  pl: { dir: "content/languages/pl/vocabulary", prefix: "pl-es-", instruction: "es", file: "es-" },
};
const categories = [];
const category = (language, level, id, order, title, description, text) =>
  categories.push({
    language,
    level,
    id: COURSES[language].file + id,
    order,
    title,
    description,
    lines: text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  });

// ── Spanish A2, translated into Polish ───────────────────────────────────────────────────────

category(
  "es",
  "a2",
  "work-and-office",
  310,
  "Praca i biuro",
  "Rozmowa o pracę, zespół i codzienność w biurze.",
  `
  el puesto|stanowisko
  el currículum|CV, życiorys
  la entrevista de trabajo|rozmowa kwalifikacyjna
  el contrato|umowa
  el sueldo|pensja, wynagrodzenie
  el jefe / la jefa|szef / szefowa
  el compañero / la compañera|kolega / koleżanka z pracy
  la reunión|spotkanie, zebranie
  el horario flexible|elastyczne godziny pracy
  la jornada completa|pełny etat
  la media jornada|pół etatu
  las prácticas|praktyki, staż
  la experiencia|doświadczenie
  el teletrabajo|praca zdalna
  el cliente / la clienta|klient / klientka
  el informe|raport, sprawozdanie
  la nómina|pasek wynagrodzenia
  solicitar un puesto|ubiegać się o stanowisko|ph
  contratar|zatrudnić|v
  despedir|zwolnić z pracy|v|Zmienia temat: despido.
  jubilarse|przejść na emeryturę|v
  estar de baja|być na zwolnieniu lekarskim|ph
  hacer horas extra|robić nadgodziny|ph
  `,
);

category(
  "es",
  "a2",
  "emotions",
  320,
  "Emocje i charakter",
  "Jak się czujesz i jacy są inni.",
  `
  alegre|wesoły, radosny|adj
  nervioso / nerviosa|zdenerwowany / zdenerwowana|adj
  preocupado / preocupada|zmartwiony / zmartwiona|adj
  enfadado / enfadada|zły / zła, rozgniewany|adj|Z estar: Estoy enfadado contigo.
  sorprendido / sorprendida|zaskoczony / zaskoczona|adj
  orgulloso / orgullosa|dumny / dumna|adj
  avergonzado / avergonzada|zawstydzony / zawstydzona|adj|Nie „embarazada”: to znaczy „w ciąży”.
  tranquilo / tranquila|spokojny / spokojna|adj
  simpático / simpática|sympatyczny / sympatyczna|adj
  tímido / tímida|nieśmiały / nieśmiała|adj
  amable|uprzejmy, miły|adj
  generoso / generosa|hojny / hojna|adj
  sincero / sincera|szczery / szczera|adj
  perezoso / perezosa|leniwy / leniwa|adj
  trabajador / trabajadora|pracowity / pracowita|adj
  la alegría|radość
  el miedo|strach
  la vergüenza|wstyd
  la confianza|zaufanie
  tener miedo de|bać się czegoś|ph
  tener ganas de|mieć ochotę na|ph
  echar de menos|tęsknić za|ph|Te echo de menos: tęsknię za tobą.
  llevarse bien|dobrze się dogadywać|ph|Me llevo bien con mi hermana.
  ponerse nervioso|zdenerwować się|ph
  reír|śmiać się|v
  llorar|płakać|v
  `,
);

category(
  "es",
  "a2",
  "technology",
  330,
  "Telefon i internet",
  "Komputer, aplikacje i wiadomości.",
  `
  el móvil|telefon komórkowy|n:m|W Ameryce Łacińskiej: el celular.
  el ordenador|komputer|n:m|W Ameryce Łacińskiej: la computadora.
  el portátil|laptop
  la pantalla|ekran
  el teclado|klawiatura
  el ratón|myszka
  el cargador|ładowarka
  la batería|bateria
  los auriculares|słuchawki
  la aplicación|aplikacja
  el archivo|plik
  la carpeta|folder
  el enlace|link
  la página web|strona internetowa
  el correo electrónico|poczta elektroniczna, e-mail
  el usuario / la usuaria|użytkownik / użytkowniczka
  las redes sociales|media społecznościowe
  la cobertura|zasięg|n:f|No tengo cobertura: nie mam zasięgu.
  descargar|pobrać, ściągnąć|v
  subir una foto|wrzucić zdjęcie|ph
  enviar un mensaje|wysłać wiadomość|ph
  borrar|usunąć, skasować|v
  guardar|zapisać|v
  cargar el móvil|naładować telefon|ph
  apagar|wyłączyć|v
  encender|włączyć|v|Zmienia temat: enciendo.
  `,
);

category(
  "es",
  "a2",
  "nature-and-animals",
  340,
  "Przyroda i zwierzęta",
  "Krajobraz, rośliny i zwierzęta.",
  `
  el bosque|las
  el río|rzeka
  el lago|jezioro
  la isla|wyspa
  el campo|wieś, pole
  el valle|dolina
  el cielo|niebo
  la estrella|gwiazda
  la luna|księżyc
  el sol|słońce
  la tierra|ziemia
  el árbol|drzewo
  la flor|kwiat|n:f|Kwiat po polsku jest męski, la flor żeńska.
  la hierba|trawa
  la hoja|liść; kartka
  el perro / la perra|pies / suka
  el gato / la gata|kot / kotka
  el pájaro|ptak
  el caballo|koń
  la vaca|krowa
  el cerdo|świnia
  la gallina|kura
  la oveja|owca
  el pez|ryba (żywa)|n:m|Na talerzu: el pescado.
  la mosca|mucha
  el medio ambiente|środowisko naturalne
  reciclar|segregować i przetwarzać odpady|v
  `,
);

category(
  "es",
  "a2",
  "kitchen",
  350,
  "W kuchni",
  "Naczynia, gotowanie i przepisy.",
  `
  el plato|talerz; danie
  el vaso|szklanka
  la taza|filiżanka, kubek
  la copa|kieliszek
  la cuchara|łyżka
  el tenedor|widelec
  el cuchillo|nóż
  la servilleta|serwetka
  la olla|garnek
  la sartén|patelnia
  el horno|piekarnik
  la nevera|lodówka
  el ajo|czosnek
  la harina|mąka
  la mantequilla|masło
  la pimienta|pieprz
  el vinagre|ocet
  la receta|przepis; recepta
  el ingrediente|składnik
  cocinar|gotować|v
  cortar|kroić|v
  pelar|obierać|v
  freír|smażyć|v|Nieregularny: frío, imiesłów frito.
  hervir|gotować we wrzątku|v|Zmienia temat: hiervo.
  añadir|dodać|v
  mezclar|wymieszać|v
  probar|spróbować|v|Zmienia temat: pruebo.
  poner la mesa|nakryć do stołu|ph
  fregar los platos|zmywać naczynia|ph
  `,
);

category(
  "es",
  "a2",
  "shopping-and-money",
  360,
  "Zakupy i pieniądze",
  "Płacenie, zwroty i reklamacje.",
  `
  el dinero|pieniądze
  la moneda|moneta; waluta
  el efectivo|gotówka
  el cajero automático|bankomat
  la cuenta bancaria|konto bankowe
  la transferencia|przelew
  el recibo|paragon, pokwitowanie
  la factura|faktura; rachunek (za prąd)
  el descuento|zniżka
  las rebajas|wyprzedaże
  la oferta|oferta, promocja
  el probador|przymierzalnia
  la caja|kasa; pudełko
  la cola|kolejka
  la garantía|gwarancja
  la devolución|zwrot
  gastar|wydawać (pieniądze)|v
  ahorrar|oszczędzać|v
  pagar a plazos|płacić na raty|ph
  devolver|zwrócić, oddać|v|Zmienia temat: devuelvo.
  cambiar por otra talla|wymienić na inny rozmiar|ph
  probarse|przymierzyć|v|Me pruebo los zapatos.
  quedar bien|dobrze leżeć, pasować|ph|¿Me queda bien?
  pedir prestado|pożyczyć od kogoś|ph
  prestar|pożyczyć komuś|v
  `,
);

category(
  "es",
  "a2",
  "services-and-paperwork",
  370,
  "Urzędy i formalności",
  "Wynajem, dokumenty i sprawy do załatwienia w Hiszpanii.",
  `
  el ayuntamiento|urząd miasta
  la comisaría|komisariat
  Correos|poczta (hiszpański operator)|n
  el formulario|formularz
  la solicitud|wniosek
  la firma|podpis
  la copia|kopia, ksero
  el documento de identidad|dowód tożsamości
  el permiso de conducir|prawo jazdy
  el empadronamiento|zameldowanie w gminie
  la cita previa|wcześniej umówiona wizyta
  el alquiler|wynajem; czynsz
  la fianza|kaucja
  el propietario / la propietaria|właściciel / właścicielka
  el inquilino / la inquilina|lokator / lokatorka
  el vecino / la vecina|sąsiad / sąsiadka
  la luz|światło; prąd
  la avería|awaria
  el fontanero / la fontanera|hydraulik / hydrauliczka
  el seguro|ubezpieczenie
  rellenar un formulario|wypełnić formularz|ph
  firmar|podpisać|v
  pedir cita|umówić się na wizytę|ph
  hacer un trámite|załatwić sprawę urzędową|ph
  poner una denuncia|zgłosić przestępstwo na policji|ph
  mudarse|przeprowadzić się|v
  `,
);

category(
  "es",
  "a2",
  "conversation",
  380,
  "Rozmowa bez zacięcia",
  "Słowa łączące zdania, opinie i reakcje.",
  `
  además|poza tym, ponadto|adv
  sin embargo|jednak|adv
  por eso|dlatego|adv
  entonces|więc; wtedy|adv
  aunque|chociaż|conj
  porque|ponieważ|conj
  mientras|podczas gdy|conj
  primero|najpierw|adv
  después|potem|adv
  al final|w końcu, na końcu|adv
  por un lado|z jednej strony|adv
  por otro lado|z drugiej strony|adv
  es decir|to znaczy, czyli|ph
  o sea|czyli (potocznie)|ph
  en mi opinión|moim zdaniem|ph
  creo que sí|myślę, że tak|ph
  depende|to zależy|ph
  tienes razón|masz rację|ph
  no estoy de acuerdo|nie zgadzam się|ph
  ¡Qué bien!|Jak dobrze! Świetnie!|ph
  ¡Qué pena!|Jaka szkoda!|ph
  ¿En serio?|Naprawdę? Poważnie?|ph
  no pasa nada|nic się nie stało|ph
  vale|okej, dobrze|ph|Bardzo częste w Hiszpanii.
  a lo mejor|być może|ph
  ¿Qué significa…?|Co znaczy…?|ph
  ¿Cómo se dice…?|Jak się mówi…?|ph
  más despacio, por favor|wolniej, proszę|ph
  `,
);

// ── Polish A1 topics the Spanish course already had, translated into Spanish ─────────────────

category(
  "pl",
  "a1",
  "body",
  1160,
  "El cuerpo",
  "Las partes del cuerpo, para describir y para ir al médico.",
  `
  głowa|la cabeza|n:f
  twarz|la cara|n:f
  oko|el ojo|n:n|Plural irregular: oczy.
  ucho|la oreja, el oído|n:n|Plural irregular: uszy.
  nos|la nariz|n:m
  usta|la boca|n|Solo plural.
  ząb|el diente, la muela|n:m|Plural: zęby.
  włosy|el pelo|n|Normalmente en plural.
  szyja|el cuello|n:f
  gardło|la garganta|n:n
  ramię|el hombro; el brazo|n:n|Plural: ramiona.
  ręka|la mano; el brazo|n:f|Plural irregular: ręce.
  palec|el dedo|n:m|Plural: palce.
  plecy|la espalda|n|Solo plural.
  brzuch|la barriga, el vientre|n:m
  żołądek|el estómago|n:m
  serce|el corazón|n:n
  noga|la pierna|n:f
  kolano|la rodilla|n:n
  stopa|el pie|n:f
  skóra|la piel|n:f
  krew|la sangre|n:f
  `,
);

category(
  "pl",
  "a1",
  "health",
  1170,
  "La salud y la farmacia",
  "Explicar qué te pasa y entender al médico.",
  `
  zdrowie|la salud|n:n|Na zdrowie!: ¡salud!
  chory|enfermo|adj
  zdrowy|sano|adj
  choroba|la enfermedad|n:f
  ból|el dolor|n:m
  boli mnie|me duele|ph|Boli mnie głowa: me duele la cabeza.
  bolą mnie|me duelen|ph|Bolą mnie nogi: me duelen las piernas.
  gorączka|la fiebre|n:f
  kaszel|la tos|n:m
  katar|el resfriado, los mocos|n:m
  przeziębienie|el catarro, el resfriado|n:n
  grypa|la gripe|n:f
  lek|el medicamento|n:m
  tabletka|la pastilla|n:f
  syrop|el jarabe|n:m
  recepta|la receta médica|n:f
  wizyta|la consulta, la visita|n:f
  badanie|la prueba, el examen médico|n:n
  pogotowie|la ambulancia, las urgencias|n:n
  ubezpieczenie|el seguro|n:n
  źle się czuję|me siento mal|ph
  proszę odpoczywać|descanse, por favor|ph
  na receptę|con receta|ph
  `,
);

category(
  "pl",
  "a1",
  "clothes",
  1180,
  "La ropa y los colores",
  "Comprar ropa y decir de qué color la quieres.",
  `
  ubranie|la ropa, la prenda|n:n
  koszula|la camisa|n:f
  koszulka|la camiseta|n:f
  spodnie|los pantalones|n|Solo plural.
  dżinsy|los vaqueros|n|Solo plural.
  spódnica|la falda|n:f
  sukienka|el vestido|n:f
  sweter|el jersey|n:m
  kurtka|la chaqueta, la cazadora|n:f
  płaszcz|el abrigo|n:m
  buty|los zapatos|n|Singular: but.
  skarpetki|los calcetines|n|Singular: skarpetka.
  czapka|el gorro, la gorra|n:f
  szalik|la bufanda|n:m
  rękawiczki|los guantes|n|Singular: rękawiczka.
  rozmiar|la talla|n:m
  przymierzalnia|el probador|n:f
  czarny|negro|adj
  biały|blanco|adj
  czerwony|rojo|adj
  niebieski|azul|adj
  zielony|verde|adj
  żółty|amarillo|adj
  szary|gris|adj
  brązowy|marrón|adj
  nosić|llevar puesto (de costumbre)|v
  przymierzyć|probarse|v
  `,
);

category(
  "pl",
  "a1",
  "home",
  1190,
  "La casa y los muebles",
  "Habitaciones, muebles y vivir de alquiler.",
  `
  dom|la casa|n:m
  blok|el bloque de pisos|n:m
  salon|el salón|n:m
  sypialnia|el dormitorio|n:f
  przedpokój|el recibidor|n:m
  balkon|el balcón|n:m
  ogród|el jardín|n:m
  okno|la ventana|n:n
  drzwi|la puerta|n|Solo plural.
  ściana|la pared|n:f
  podłoga|el suelo|n:f
  stół|la mesa|n:m
  krzesło|la silla|n:n
  fotel|el sillón|n:m
  kanapa|el sofá|n:f
  szafa|el armario|n:f
  biurko|el escritorio|n:n
  lampa|la lámpara|n:f
  lustro|el espejo|n:n
  dywan|la alfombra|n:m
  lodówka|la nevera|n:f
  pralka|la lavadora|n:f
  piekarnik|el horno|n:m
  ogrzewanie|la calefacción|n:n
  wynajmować|alquilar|v
  przeprowadzać się|mudarse|v
  `,
);

category(
  "pl",
  "a1",
  "weather",
  1200,
  "El tiempo y las estaciones",
  "Qué tiempo hace en Polonia a lo largo del año.",
  `
  pogoda|el tiempo (meteorológico)|n:f|El tiempo que pasa es czas.
  wiosna|la primavera|n:f|Wiosną: en primavera.
  lato|el verano|n:n|Latem: en verano.
  jesień|el otoño|n:f|Jesienią: en otoño.
  zima|el invierno|n:f|Zimą: en invierno.
  słońce|el sol|n:n
  deszcz|la lluvia|n:m
  śnieg|la nieve|n:m
  wiatr|el viento|n:m
  burza|la tormenta|n:f
  mgła|la niebla|n:f
  chmura|la nube|n:f
  mróz|la helada, el frío bajo cero|n:m
  upał|el calor fuerte|n:m
  temperatura|la temperatura|n:f
  stopień|el grado|n:m|Plural: stopnie; pięć stopni.
  ciepło|hace calor (agradable)|adv
  zimno|hace frío|adv
  gorąco|hace mucho calor|adv
  słonecznie|hace sol|adv
  pada deszcz|está lloviendo|ph
  pada śnieg|está nevando|ph
  świeci słońce|brilla el sol|ph
  parasol|el paraguas|n:m
  `,
);

category(
  "pl",
  "a1",
  "travel",
  1210,
  "De viaje",
  "El aeropuerto, el tren y las vacaciones.",
  `
  podróż|el viaje|n:f
  wakacje|las vacaciones|n|Solo plural.
  urlop|las vacaciones del trabajo|n:m
  wycieczka|la excursión|n:f
  lotnisko|el aeropuerto|n:n
  samolot|el avión|n:m
  lot|el vuelo|n:m
  walizka|la maleta|n:f
  plecak|la mochila|n:m
  bagaż|el equipaje|n:m
  peron|el andén|n:m
  tor|la vía|n:m
  wagon|el vagón|n:m
  miejsce|el asiento; el lugar|n:n
  rozkład jazdy|el horario (de trenes, buses)|n:m
  opóźnienie|el retraso|n:n
  bilet w jedną stronę|el billete de ida|n:m
  bilet powrotny|el billete de vuelta; ida y vuelta|n:m
  granica|la frontera|n:f
  plaża|la playa|n:f
  jezioro|el lago|n:n
  zamek|el castillo|n:m
  mapa|el mapa|n:f
  turysta|el turista|n:m|Masculino aunque termine en -a.
  zwiedzać|visitar (un lugar)|v
  lecieć|ir en avión|v
  szczęśliwej podróży!|¡buen viaje!|ph
  za granicą|en el extranjero|ph
  `,
);

category(
  "pl",
  "a1",
  "restaurant",
  1220,
  "En el restaurante",
  "Reservar, pedir y pagar.",
  `
  menu|la carta|n:n|Invariable. También se dice karta.
  stolik|la mesa (de un restaurante)|n:m
  danie|el plato (comida)|n:n
  przystawka|el entrante|n:f
  danie główne|el plato principal|n:n
  deser|el postre|n:m
  napój|la bebida|n:m
  talerz|el plato (vajilla)|n:m
  szklanka|el vaso|n:f
  kieliszek|la copa|n:m
  filiżanka|la taza|n:f
  łyżka|la cuchara|n:f
  widelec|el tenedor|n:m
  nóż|el cuchillo|n:m
  serwetka|la servilleta|n:f
  sól|la sal|n:f
  pieprz|la pimienta|n:m
  sos|la salsa|n:m
  frytki|las patatas fritas|n|Solo plural.
  sałatka|la ensalada|n:f
  makaron|la pasta|n:m
  ryż|el arroz|n:m
  wegetariański|vegetariano|adj
  zamawiać|pedir (imperfectivo)|v
  zamówić|pedir (perfectivo)|v
  polecać|recomendar|v
  czy mogę prosić o rachunek?|¿me trae la cuenta?|ph
  co pan poleca?|¿qué recomienda? (a un hombre)|ph
  `,
);

category(
  "pl",
  "a1",
  "adjectives",
  1230,
  "Adjetivos por parejas",
  "Los opuestos más útiles, en masculino singular.",
  `
  nowy|nuevo|adj
  dobry|bueno|adj
  zły|malo; enfadado|adj
  szybki|rápido|adj
  ciepły|cálido, templado|adj
  zimny|frío|adj
  gorący|muy caliente|adj
  czysty|limpio|adj
  brudny|sucio|adj
  otwarty|abierto|adj
  zamknięty|cerrado|adj
  pełny|lleno|adj
  pusty|vacío|adj
  długi|largo|adj
  krótki|corto|adj
  ciężki|pesado|adj
  lekki|ligero|adj
  mocny|fuerte|adj
  słaby|débil, flojo|adj
  ciekawy|interesante; curioso|adj
  nudny|aburrido (que aburre)|adj
  ważny|importante; válido|adj
  cichy|silencioso|adj
  głośny|ruidoso|adj
  szczęśliwy|feliz|adj
  smutny|triste|adj
  głodny|con hambre|adj|Jestem głodny: tengo hambre.
  gotowy|listo, preparado|adj
  `,
);

category(
  "pl",
  "a1",
  "core-verbs",
  1240,
  "Verbos de todos los días",
  "Imperfectivo y, en la nota, su pareja perfectiva.",
  `
  być|ser; estar|v
  mieć|tener|v
  robić|hacer|v|Perfectivo: zrobić.
  chcieć|querer|v
  widzieć|ver|v|Perfectivo: zobaczyć.
  słyszeć|oír|v|Perfectivo: usłyszeć.
  rozumieć|entender|v|Perfectivo: zrozumieć.
  myśleć|pensar|v|Perfectivo: pomyśleć.
  pamiętać|recordar|v|Perfectivo: zapamiętać (memorizar).
  zapominać|olvidar|v|Perfectivo: zapomnieć.
  pytać|preguntar|v|Perfectivo: zapytać.
  odpowiadać|responder|v|Perfectivo: odpowiedzieć.
  dawać|dar|v|Perfectivo: dać.
  brać|coger, tomar|v|Perfectivo: wziąć.
  kupować|comprar|v|Perfectivo: kupić.
  sprzedawać|vender|v|Perfectivo: sprzedać.
  szukać|buscar|v|Perfectivo: poszukać. Pide genitivo.
  znajdować|encontrar|v|Perfectivo: znaleźć.
  czekać|esperar|v|Perfectivo: poczekać. Czekać na + acusativo.
  pomagać|ayudar|v|Perfectivo: pomóc. Pide dativo.
  uczyć się|estudiar, aprender|v|Perfectivo: nauczyć się.
  pisać|escribir|v|Perfectivo: napisać.
  dzwonić|llamar por teléfono|v|Perfectivo: zadzwonić. Dzwonić do + genitivo.
  otwierać|abrir|v|Perfectivo: otworzyć.
  zamykać|cerrar|v|Perfectivo: zamknąć.
  zaczynać|empezar|v|Perfectivo: zacząć.
  spać|dormir|v
  siedzieć|estar sentado|v
  stać|estar de pie|v
  `,
);

// ── Polish A2, translated into Spanish ───────────────────────────────────────────────────────

category(
  "pl",
  "a2",
  "office",
  1310,
  "La oficina y la búsqueda de empleo",
  "La entrevista, el contrato y el día a día en la empresa.",
  `
  firma|la empresa|n:f
  stanowisko|el puesto|n:n
  życiorys|el currículum|n:m|En la práctica se dice CV.
  rozmowa kwalifikacyjna|la entrevista de trabajo|n:f
  umowa|el contrato|n:f
  umowa o pracę|el contrato laboral|n:f
  wynagrodzenie|la remuneración|n:n
  pensja|el sueldo|n:f
  doświadczenie|la experiencia|n:n
  wykształcenie|la formación, los estudios|n:n
  spotkanie|la reunión; el encuentro|n:n
  zebranie|la reunión (de trabajo)|n:n
  zespół|el equipo|n:m
  klient|el cliente|n:m
  pracownik|el empleado|n:m
  pracodawca|el empleador|n:m
  dział|el departamento|n:m
  termin|el plazo; la cita|n:m
  praca zdalna|el teletrabajo|n:f
  pełny etat|la jornada completa|n:m
  pół etatu|media jornada|ph
  zwolnienie lekarskie|la baja médica|n:n
  zatrudnić|contratar|v|Perfectivo; imperfectivo: zatrudniać.
  zwolnić|despedir|v|Perfectivo; imperfectivo: zwalniać.
  zarabiać|ganar (dinero)|v|Perfectivo: zarobić.
  szukać pracy|buscar trabajo|ph
  bezrobotny|desempleado|adj
  `,
);

category(
  "pl",
  "a2",
  "emotions",
  1320,
  "Emociones y carácter",
  "Cómo te sientes y cómo son los demás.",
  `
  radość|la alegría|n:f
  smutek|la tristeza|n:m
  strach|el miedo|n:m
  złość|el enfado|n:f
  miłość|el amor|n:f
  nadzieja|la esperanza|n:f
  zdenerwowany|nervioso, enfadado|adj
  zmartwiony|preocupado|adj
  zaskoczony|sorprendido|adj
  zadowolony|contento, satisfecho|adj
  dumny|orgulloso|adj
  zakochany|enamorado|adj
  samotny|solo, solitario|adj
  zazdrosny|celoso|adj
  nieśmiały|tímido|adj
  uprzejmy|amable, cortés|adj
  szczery|sincero|adj
  leniwy|vago, perezoso|adj
  pracowity|trabajador|adj
  cierpliwy|paciente|adj
  bać się|tener miedo|v|Pide genitivo: boję się psa.
  cieszyć się|alegrarse|v|Cieszę się, że jesteś.
  martwić się|preocuparse|v|Nie martw się!: ¡no te preocupes!
  denerwować się|ponerse nervioso|v
  tęsknić|echar de menos|v|Tęsknić za + instrumental.
  śmiać się|reírse|v
  płakać|llorar|v
  mieć ochotę na|tener ganas de|ph|Con acusativo: mam ochotę na kawę.
  `,
);

category(
  "pl",
  "a2",
  "technology",
  1330,
  "El móvil e internet",
  "Ordenador, aplicaciones y mensajes.",
  `
  telefon komórkowy|el teléfono móvil|n:m
  komputer|el ordenador|n:m
  laptop|el portátil|n:m
  ekran|la pantalla|n:m
  klawiatura|el teclado|n:f
  myszka|el ratón|n:f
  ładowarka|el cargador|n:f
  słuchawki|los auriculares|n|Se usa en plural.
  aplikacja|la aplicación|n:f
  strona internetowa|la página web|n:f
  hasło|la contraseña|n:n
  użytkownik|el usuario|n:m
  plik|el archivo|n:m
  wiadomość|el mensaje; la noticia|n:f
  załącznik|el archivo adjunto|n:m
  sieć|la red|n:f
  zasięg|la cobertura|n:m
  media społecznościowe|las redes sociales|n
  włączyć|encender|v|Perfectivo; imperfectivo: włączać.
  wyłączyć|apagar|v|Perfectivo; imperfectivo: wyłączać.
  wysłać|enviar|v|Perfectivo; imperfectivo: wysyłać.
  pobrać|descargar|v|Perfectivo; imperfectivo: pobierać.
  zapisać|guardar; apuntar|v|Perfectivo; imperfectivo: zapisywać.
  usunąć|borrar|v|Perfectivo; imperfectivo: usuwać.
  zalogować się|iniciar sesión|v|Perfectivo; imperfectivo: logować się.
  nie działa|no funciona|ph
  `,
);

category(
  "pl",
  "a2",
  "nature",
  1340,
  "Naturaleza y animales",
  "Paisaje, plantas y animales.",
  `
  przyroda|la naturaleza|n:f
  rzeka|el río|n:f
  wyspa|la isla|n:f
  wieś|el pueblo, el campo|n:f|Na wsi: en el campo.
  pole|el campo de cultivo|n:n
  dolina|el valle|n:f
  niebo|el cielo|n:n
  gwiazda|la estrella|n:f
  księżyc|la luna|n:m
  ziemia|la tierra|n:f
  drzewo|el árbol|n:n
  kwiat|la flor|n:m
  trawa|la hierba|n:f
  liść|la hoja|n:m|Plural: liście.
  zwierzę|el animal|n:n|Plural: zwierzęta.
  pies|el perro|n:m|Genitivo: psa.
  kot|el gato|n:m
  ptak|el pájaro|n:m
  koń|el caballo|n:m
  krowa|la vaca|n:f
  świnia|el cerdo|n:f
  kura|la gallina|n:f
  owca|la oveja|n:f
  bocian|la cigüeña|n:m
  niedźwiedź|el oso|n:m
  żubr|el bisonte europeo|n:m
  komar|el mosquito|n:m
  środowisko|el medio ambiente|n:n
  `,
);

category(
  "pl",
  "a2",
  "kitchen",
  1350,
  "Cocinar",
  "Ingredientes, utensilios y verbos de receta.",
  `
  przepis|la receta de cocina; la norma|n:m
  składnik|el ingrediente|n:m
  garnek|la olla|n:m
  patelnia|la sartén|n:f
  miska|el bol, el cuenco|n:f
  mąka|la harina|n:f
  olej|el aceite (de girasol, de colza)|n:m
  oliwa|el aceite de oliva|n:f
  ocet|el vinagre|n:m
  śmietana|la nata agria|n:f
  twaróg|el queso fresco polaco|n:m
  cebula|la cebolla|n:f
  czosnek|el ajo|n:m
  marchewka|la zanahoria|n:f
  ogórek|el pepino|n:m
  pomidor|el tomate|n:m
  papryka|el pimiento; el pimentón|n:f
  buraki|la remolacha|n|Singular: burak.
  jabłko|la manzana|n:n
  truskawka|la fresa|n:f
  kroić|cortar|v|Perfectivo: pokroić.
  obierać|pelar|v|Perfectivo: obrać.
  smażyć|freír|v|Perfectivo: usmażyć.
  piec|hornear, asar|v|Perfectivo: upiec.
  dodawać|añadir|v|Perfectivo: dodać.
  mieszać|mezclar, remover|v|Perfectivo: wymieszać.
  próbować|probar; intentar|v|Perfectivo: spróbować.
  świeży|fresco|adj
  `,
);

category(
  "pl",
  "a2",
  "money",
  1360,
  "Compras y dinero",
  "Pagar, devolver y reclamar.",
  `
  pieniądze|el dinero|n|Genitivo: pieniędzy.
  moneta|la moneda|n:f
  banknot|el billete (de dinero)|n:m
  konto|la cuenta (bancaria)|n:n
  przelew|la transferencia|n:m
  paragon|el tique de compra|n:m
  faktura|la factura|n:f
  cena|el precio|n:f|No es «la cena»: eso es kolacja.
  zniżka|el descuento|n:f
  promocja|la oferta|n:f
  wyprzedaż|las rebajas|n:f
  kasa|la caja|n:f
  kolejka|la cola|n:f
  koszyk|la cesta|n:m
  torba|la bolsa|n:f
  zakupy|las compras|n|Solo plural: robić zakupy.
  zwrot|la devolución|n:m
  reklamacja|la reclamación|n:f
  gwarancja|la garantía|n:f
  wydawać|gastar|v|Perfectivo: wydać.
  oszczędzać|ahorrar|v|Perfectivo: zaoszczędzić.
  pożyczać|prestar; pedir prestado|v|Perfectivo: pożyczyć.
  oddać|devolver|v|Perfectivo; imperfectivo: oddawać.
  wymienić|cambiar|v|Perfectivo; imperfectivo: wymieniać.
  ile to kosztuje?|¿cuánto cuesta esto?|ph
  czy mogę zapłacić kartą?|¿puedo pagar con tarjeta?|ph
  `,
);

category(
  "pl",
  "a2",
  "paperwork",
  1370,
  "Papeleo y servicios",
  "Trámites de quien se instala en Polonia.",
  `
  urząd|la oficina pública|n:m
  urząd miasta|el ayuntamiento (oficinas)|n:m
  policja|la policía|n:f
  dokument|el documento|n:m
  formularz|el formulario|n:m
  wniosek|la solicitud|n:m
  podpis|la firma|n:m
  zaświadczenie|el certificado|n:n
  meldunek|el empadronamiento|n:m
  numer PESEL|el número de identificación polaco|n:m
  prawo jazdy|el permiso de conducir|n:n
  czynsz|la cuota mensual o el alquiler del piso|n:m
  kaucja|la fianza|n:f
  właściciel|el propietario|n:m
  lokator|el inquilino|n:m
  prąd|la electricidad|n:m
  awaria|la avería|n:f
  hydraulik|el fontanero|n:m
  paczka|el paquete|n:f
  paczkomat|la taquilla de paquetería|n:m
  znaczek|el sello|n:m
  wypełnić|rellenar|v|Perfectivo; imperfectivo: wypełniać.
  podpisać|firmar|v|Perfectivo; imperfectivo: podpisywać.
  załatwić|resolver, gestionar|v|Perfectivo; imperfectivo: załatwiać.
  umówić się|quedar; pedir cita|v|Perfectivo; imperfectivo: umawiać się.
  proszę wziąć numerek|coja un número, por favor|ph
  `,
);

category(
  "pl",
  "a2",
  "conversation",
  1380,
  "Conversar con soltura",
  "Conectores, opiniones y reacciones.",
  `
  więc|así que, entonces|conj
  ponieważ|porque (más formal)|conj
  bo|porque (coloquial)|conj
  dlatego|por eso|adv
  chociaż|aunque|conj
  jednak|sin embargo|conj
  najpierw|primero|adv
  potem|después|adv
  w końcu|por fin, al final|adv
  na przykład|por ejemplo|ph
  poza tym|además|ph
  z jednej strony|por un lado|ph
  z drugiej strony|por otro lado|ph
  moim zdaniem|en mi opinión|ph
  wydaje mi się, że|me parece que|ph
  to zależy|depende|ph
  masz rację|tienes razón|ph
  zgadzam się|estoy de acuerdo|ph
  oczywiście|por supuesto|adv
  naprawdę?|¿de verdad?|ph
  jaka szkoda!|¡qué pena!|ph
  super!|¡genial!|ph
  nic się nie stało|no pasa nada|ph
  może|quizá|adv
  prawdopodobnie|probablemente|adv
  co to znaczy?|¿qué significa?|ph
  jak się mówi…?|¿cómo se dice…?|ph
  proszę mówić wolniej|hable más despacio, por favor|ph
  nie rozumiem|no entiendo|ph
  `,
);

// ── Writing ──────────────────────────────────────────────────────────────────────────────────

const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[łŁ]/g, "l")
    .toLowerCase()
    .replace(/^(el|la|los|las) /, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

for (const [language, course] of Object.entries(COURSES)) {
  const mine = categories.filter((c) => c.language === language);
  const ids = new Set();
  const lemmas = new Map();
  for (const f of fs.readdirSync(course.dir)) {
    if (!f.endsWith(".json")) continue;
    const j = JSON.parse(fs.readFileSync(`${course.dir}/${f}`, "utf8"));
    if (mine.some((c) => c.id === j.id)) continue;
    for (const item of j.items) {
      ids.add(item.id);
      lemmas.set(item.lemma, j.id);
    }
  }
  for (const c of mine) {
    const items = c.lines.map((line, i) => {
      const [lemma, translation, posField = "", note] = line.split("|");
      if (lemmas.has(lemma)) throw new Error(`${c.id}: "${lemma}" is in ${lemmas.get(lemma)}`);
      lemmas.set(lemma, c.id);
      const article = language === "es" ? /^(el|la|los|las) /.exec(lemma)?.[1] : undefined;
      let [p, g] = posField.split(":");
      if (p === "" && article) p = "n";
      if (p === "n" && !g && article && !lemma.includes(" / "))
        g = article === "el" || article === "los" ? "m" : "f";
      if (!POS[p] || !translation) throw new Error(`bad line: ${line}`);
      if (g && !GENDER[g]) throw new Error(`bad gender: ${line}`);
      let id = course.prefix + slug(lemma);
      if (ids.has(id)) id = `${course.prefix}${c.id.replace(/^es-/, "")}-${slug(lemma)}`;
      if (ids.has(id)) throw new Error(`duplicate id ${id}`);
      ids.add(id);
      return {
        id,
        status: "published",
        order: (i + 1) * 10,
        lemma,
        translation,
        levelId: c.level,
        partOfSpeech: POS[p],
        ...(g ? { gender: GENDER[g] } : {}),
        ...(note ? { note } : {}),
      };
    });
    const file = {
      schemaVersion: 1,
      id: c.id,
      languageId: language,
      status: "published",
      order: c.order,
      instructionLanguage: course.instruction,
      title: c.title,
      description: c.description,
      items,
    };
    fs.writeFileSync(`${course.dir}/${c.id}.json`, `${JSON.stringify(file, null, 2)}\n`);
    console.log(c.id, items.length);
  }
}
