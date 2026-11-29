// Spanish for Polish speakers — A1 final exam (own DELE-style model), printed at the end of unit 12.
//   node infrastructure/content-authoring/a1-exam.mjs
import { kit, renumber } from "./ex-kit.mjs";

const x = kit(12, "es-unit-12-exam", 2000);
const P1 = "Egzamin A1 · Część 1 (czytanie). ";
const P2 = "Egzamin A1 · Część 2 (słuchanie). ";
const P3 = "Egzamin A1 · Część 3 (gramatyka). ";
const P4 = "Egzamin A1 · Część 4 (pisanie). ";

// CZĘŚĆ 1 — CZYTANIE (12)
x.mc(
  "es-exam-a1-r1-where",
  "review",
  `${P1}Tekst 1: gdzie jest mieszkanie?`,
  "En el barrio de Ruzafa, Valencia.",
  ["W dzielnicy Ruzafa w Walencji.", "W centrum Madrytu.", "Nad morzem w Barcelonie."],
);
x.mc(
  "es-exam-a1-r1-room",
  "review",
  `${P1}Tekst 1: jaki jest pokój?`,
  "La habitación es exterior, grande y tiene un balcón.",
  ["Duży, od ulicy, z balkonem.", "Mały, od podwórza.", "Duży, z własną łazienką."],
);
x.tf(
  "es-exam-a1-r1-smoke",
  "review",
  `${P1}Tekst 1: w mieszkaniu można palić.`,
  "No se puede fumar en casa.",
  false,
);
x.mc(
  "es-exam-a1-r1-price",
  "review",
  `${P1}Tekst 1: co jest wliczone w 380 euro?`,
  "Con internet, agua y luz incluidos.",
  ["Internet, woda i prąd.", "Tylko internet.", "Nic, opłaty są osobno."],
);
x.mc(
  "es-exam-a1-r1-call",
  "review",
  `${P1}Tekst 1: kiedy trzeba dzwonić do Marty?`,
  "Por la tarde, de seis a nueve.",
  ["Od 18:00 do 21:00.", "Rano, od 9:00 do 12:00.", "Zawsze, o każdej porze."],
);
x.mc(
  "es-exam-a1-r2-train",
  "review",
  `${P1}Tekst 2: o której pociąg Ani przyjeżdża do Sewilli?`,
  "Llega a las doce menos cuarto.",
  ["O 11:45.", "O 9:15.", "O 12:15."],
);
x.mc(
  "es-exam-a1-r2-saturday",
  "review",
  `${P1}Tekst 2: co Ania chce robić w sobotę wieczorem?`,
  "Por la noche vamos a ver un espectáculo de flamenco.",
  ["Iść na pokaz flamenco.", "Zwiedzić katedrę.", "Odpoczywać w hotelu."],
);
x.mc(
  "es-exam-a1-r2-sister",
  "review",
  `${P1}Tekst 2: co jest siostrze Ani?`,
  "Le duele la garganta desde hace dos días.",
  ["Od dwóch dni boli ją gardło.", "Ma gorączkę od tygodnia.", "Złamała nogę."],
);
x.tf(
  "es-exam-a1-r2-dinner",
  "review",
  `${P1}Tekst 2: Ania proponuje Pablowi kolację w poniedziałek.`,
  "¿Te apetece cenar conmigo el lunes?",
  true,
);
x.mc(
  "es-exam-a1-r3-included",
  "review",
  `${P1}Tekst 3: czego nie ma w cenie menu del día?`,
  "El café no está incluido: 1,50 euros.",
  ["Kawy.", "Napoju.", "Deseru."],
);
x.mc(
  "es-exam-a1-r3-vegetarian",
  "review",
  `${P1}Tekst 3: które drugie danie jest wegetariańskie?`,
  "Arroz con verduras (plato vegetariano).",
  ["Ryż z warzywami.", "Pieczony kurczak.", "Morszczuk z grilla."],
);
x.tf(
  "es-exam-a1-r3-weekend",
  "review",
  `${P1}Tekst 3: w sobotę też jest menu del día.`,
  "Los sábados y domingos no hay menú del día: hay carta.",
  false,
);

// CZĘŚĆ 2 — SŁUCHANIE (8)
x.mc(
  "es-exam-a1-l1-problem",
  "review",
  `${P2}Nagranie 1: co dolega klientowi?`,
  "Tengo tos y me duele un poco la cabeza.",
  ["Kaszel i lekki ból głowy.", "Ból brzucha.", "Gorączka i ból gardła."],
);
x.mc(
  "es-exam-a1-l1-dose",
  "review",
  `${P2}Nagranie 1: jak brać syrop?`,
  "Se toma tres veces al día, después de comer.",
  ["Trzy razy dziennie po jedzeniu.", "Raz dziennie przed snem.", "Co dwie godziny."],
);
x.mc(
  "es-exam-a1-l1-price",
  "review",
  `${P2}Nagranie 1: ile kosztuje syrop?`,
  "Son seis euros con cincuenta.",
  ["6,50 €", "5,60 €", "16,50 €"],
);
x.tf(
  "es-exam-a1-l2-saturday",
  "review",
  `${P2}Nagranie 2: Sara może iść do kina w sobotę.`,
  "El sábado no puedo, tengo que trabajar.",
  false,
);
x.mc(
  "es-exam-a1-l2-meet",
  "review",
  `${P2}Nagranie 2: kiedy i gdzie się spotykają?`,
  "El domingo a las seis y media en la puerta del cine.",
  [
    "W niedzielę o 18:30 przed kinem.",
    "W niedzielę o 19:00 w kawiarni.",
    "W sobotę o 18:30 przed kinem.",
  ],
);
x.mc(
  "es-exam-a1-l3-destination",
  "review",
  `${P2}Nagranie 3: dokąd jedzie pociąg?`,
  "El tren con destino a Barcelona.",
  ["Do Barcelony.", "Do Walencji.", "Do Sewilli."],
);
x.mc(
  "es-exam-a1-l3-track",
  "review",
  `${P2}Nagranie 3: z którego toru odjedzie pociąg?`,
  "Va a salir de la vía cinco.",
  ["Z toru 5.", "Z toru 15.", "Z toru 10."],
);
x.mc(
  "es-exam-a1-l3-delay",
  "review",
  `${P2}Nagranie 3: jakie jest opóźnienie?`,
  "Lleva un retraso de quince minutos.",
  ["15 minut.", "20 minut.", "5 minut."],
);

// CZĘŚĆ 3 — GRAMATYKA I SŁOWNICTWO (16)
x.gap(
  "es-exam-a1-g-ser-estar",
  "review",
  `${P3}Uzupełnij soy / estoy.`,
  "Pochodzenie → ser; stan i miejsce → estar.",
  "___ de Cracovia, pero ahora ___ en Madrid y ___ muy contenta.",
  [["soy"], ["estoy"], ["estoy"]],
);
x.mc("es-exam-a1-g-age", "review", `${P3}Jak powiesz „Mam dwadzieścia pięć lat”?`, "Wiek: tener.", [
  "Tengo veinticinco años.",
  "Soy veinticinco años.",
  "Estoy veinticinco años.",
]);
x.mc(
  "es-exam-a1-g-hay",
  "review",
  `${P3}Uzupełnij: En mi calle ___ una farmacia y dos bares.`,
  "Istnienie czegoś (una, dos): hay.",
  ["hay", "está", "es"],
);
x.mc(
  "es-exam-a1-g-gustan",
  "review",
  `${P3}Uzupełnij: A mi hermano le ___ mucho los coches.`,
  "Gustar zgadza się z rzeczą: los coches → gustan.",
  ["gustan", "gusta", "gusto"],
);
x.mc(
  "es-exam-a1-g-reflexive",
  "review",
  `${P3}Uzupełnij: Todos los días yo ___ a las siete.`,
  "Levantarse: yo me levanto.",
  ["me levanto", "levanto", "se levanto"],
);
x.mc(
  "es-exam-a1-g-tener-que",
  "review",
  `${P3}Jak powiesz „Muszę pracować w sobotę”?`,
  "Obowiązek: tener que + bezokolicznik.",
  ["Tengo que trabajar el sábado.", "Tengo trabajar el sábado.", "Debo de a trabajar el sábado."],
);
x.mc(
  "es-exam-a1-g-possessive",
  "review",
  `${P3}Uzupełnij: Ana y Pedro viven con ___ padres.`,
  "Ich (ellos) + rzeczownik w l.mn.: sus padres.",
  ["sus", "su", "suyos"],
);
x.mc(
  "es-exam-a1-g-comparative",
  "review",
  `${P3}Które zdanie jest poprawne?`,
  "Más + przymiotnik + que.",
  [
    "Madrid es más grande que Valencia.",
    "Madrid es más grande de Valencia.",
    "Madrid es más grande como Valencia.",
  ],
);
x.mc(
  "es-exam-a1-g-gerund",
  "review",
  `${P3}Dzwoni telefon, a ty właśnie gotujesz. Co mówisz?`,
  "Teraz, w tej chwili: estar + gerundio.",
  ["Ahora estoy cocinando.", "Ahora cocino siempre.", "Ahora voy a cocinado."],
);
x.mc(
  "es-exam-a1-g-ir-a",
  "review",
  `${P3}Uzupełnij: Mañana nosotros ___ visitar el museo.`,
  "Plan: ir a + bezokolicznik; nosotros → vamos a.",
  ["vamos a", "vamos", "van a"],
);
x.mc(
  "es-exam-a1-g-imperative",
  "review",
  `${P3}Mówisz do starszego pana (usted): „Proszę skręcić w lewo.”`,
  "Usted: girar → gire.",
  ["Gire a la izquierda.", "Gira a la izquierda.", "Giras a la izquierda."],
);
x.mc(
  "es-exam-a1-g-duele",
  "review",
  `${P3}Które zdanie jest poprawne?`,
  "Doler jak gustar; rodzajnik, nie zaimek dzierżawczy.",
  ["Me duelen los ojos.", "Me duele mis ojos.", "Me duelen mis ojo."],
);
x.gap(
  "es-exam-a1-g-prepositions",
  "review",
  `${P3}Uzupełnij przyimki.`,
  "Ir a + miejsce; en + pojazd; desde hace + okres.",
  "Voy ___ Toledo ___ tren. Estudio español desde ___ un año.",
  [["a"], ["en"], ["hace"]],
);
x.mc(
  "es-exam-a1-g-hour",
  "review",
  `${P3}Która jest godzina? Jest 8:45.`,
  "Za kwadrans dziewiąta: las nueve menos cuarto.",
  ["Son las nueve menos cuarto.", "Son las ocho menos cuarto.", "Es la nueve y cuarenta y cinco."],
);
x.match(
  "es-exam-a1-g-numbers",
  "review",
  `${P3}Połącz liczby.`,
  "Quince, cincuenta, quinientos — uważaj, żeby ich nie pomylić.",
  [
    ["15", "quince"],
    ["50", "cincuenta"],
    ["500", "quinientos"],
    ["1000", "mil"],
  ],
);
x.match(
  "es-exam-a1-g-vocabulary",
  "review",
  `${P3}Połącz słowa w pary tematyczne.`,
  "Pociąg — tor, apteka — syrop, hotel — pokój, restauracja — rachunek.",
  [
    ["el tren", "la vía"],
    ["la farmacia", "el jarabe"],
    ["el hotel", "la habitación"],
    ["el restaurante", "la cuenta"],
  ],
);

// CZĘŚĆ 4 — PISANIE (2)
x.write(
  "es-exam-a1-w1-flat",
  "review",
  `${P4}Zadanie 1: odpowiedz na ogłoszenie z tekstu 1 (30–50 słów). Przedstaw się, powiedz, skąd jesteś i czym się zajmujesz, opisz siebie i zadaj jedno pytanie.`,
  "Lista kontrolna (6 pkt): powitanie, kim jesteś, skąd, praca / nauka, jaki jesteś, pytanie.",
  "Hola, Marta: me llamo Kasia, soy polaca y tengo veintiséis años. Trabajo en una oficina en el centro. Soy tranquila y ordenada y no fumo. Me interesa mucho la habitación. ¿Puedo verla el jueves por la tarde? Un saludo, Kasia.",
  ["powitanie", "kim jesteś", "skąd jesteś", "praca lub nauka", "jaki / jaka jesteś", "pytanie"],
  30,
  60,
  6,
);
x.write(
  "es-exam-a1-w2-email",
  "review",
  `${P4}Zadanie 2: odpowiedz Ani na jej e-mail z tekstu 2 (50–80 słów). Napisz, co będziesz robić w weekend, czy możesz zjeść z nią kolację w poniedziałek (o której i gdzie) i życz zdrowia jej siostrze.`,
  "Lista kontrolna (6 pkt): powitanie, plan na weekend (ir a), odpowiedź na zaproszenie, godzina i miejsce, życzenia dla siostry, pożegnanie.",
  "¡Hola, Ania! ¡Qué bien, Sevilla es preciosa! Este fin de semana voy a estar en casa: el sábado voy a limpiar el piso y el domingo voy a comer con mis padres. El lunes puedo cenar contigo, ¡me apetece mucho! ¿Quedamos a las nueve en el restaurante La Huerta? ¡Que tu hermana se mejore! Un beso, Pablo.",
  [
    "powitanie",
    "plan na weekend",
    "odpowiedź na zaproszenie",
    "godzina i miejsce",
    "życzenia dla siostry",
    "pożegnanie",
  ],
  50,
  100,
  8,
);
console.log("exam", x.save(), "unit 12 total", renumber(12));
