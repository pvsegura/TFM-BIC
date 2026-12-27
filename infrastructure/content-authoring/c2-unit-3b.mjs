// Spanish for Polish speakers — C2 unit 3B (Ahorita te lo mando: Mexican hasta without negation, ahorita, softening,
// Caribbean word order and sound) exercises.
//   node infrastructure/content-authoring/c2-unit-3b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u3-videocall.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(3, "es-c2-unit-3-mexico-caribbean", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u3b-listen-wait",
  "perceive",
  "Dialog: jak Ola rozumie obietnicę ahorita se lo mando?",
  "Czeka na linii.",
  ["Że plik przyjdzie natychmiast", "Że plik przyjdzie nazajutrz", "Że Lupe odmawia"],
);
b.mc(
  "es-c2-u3b-listen-yoel",
  "perceive",
  "Dialog: co Yoel mówi o kubańskim ahorita?",
  "Merendar.",
  [
    "Że zdążysz w tym czasie coś zjeść",
    "Że oznacza „ani sekundy dłużej”",
    "Że nikt go tam nie używa",
  ],
);
b.mc(
  "es-c2-u3b-listen-until",
  "perceive",
  "Dialog: kiedy otwiera się biuro Lupe?",
  "Tłumaczy Yoel.",
  ["Dopiero o jedenastej", "Rano, i działa do jedenastej", "Tego dnia wcale"],
);
b.mc(
  "es-c2-u3b-listen-bad-news",
  "perceive",
  "Dialog: jaką wiadomość wprowadza Lupe słowami Fíjese que…?",
  "Uprzejme opakowanie.",
  ["Że pliku na razie nie będzie", "Że logo jest piękne", "Że podnosi cenę"],
);
b.mc("es-c2-u3b-listen-carlos", "perceive", "Dialog: co Carlos przyznaje o sobie?", "Tan ancho.", [
  "Że krótkie „espera” go nie rusza",
  "Że zawsze się spóźnia",
  "Że jest bardzo uprzejmy",
]);
b.tf(
  "es-c2-u3b-listen-no",
  "perceive",
  "Dialog: Lupe mówi Oli wprost, że nie ma pliku.",
  "Owija w bawełnę.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u3b-match-lexis",
  "connect",
  "Połącz słowo z Meksyku ze słowem z Hiszpanii.",
  "Ta sama rzecz, inny kraj.",
  [
    ["la computadora", "el ordenador"],
    ["la alberca", "la piscina"],
    ["platicar", "charlar"],
    ["¡qué padre!", "¡qué guay!"],
  ],
);
b.mc(
  "es-c2-u3b-truck",
  "connect",
  "Meksykanka mówi: Me vine en camión. Czym przyjechała?",
  "Nie prowadziła ciężarówki.",
  ["Autobusem", "Ciężarówką z meblami", "Taksówką"],
);
b.mc(
  "es-c2-u3b-guagua",
  "connect",
  "W Hawanie słyszysz: Ahí viene la guagua. Co nadjeżdża?",
  "W Chile płakałoby w wózku.",
  ["Autobus", "Karetka", "Wózek z dzieckiem"],
);
b.mc(
  "es-c2-u3b-phone",
  "connect",
  "Dzwonisz do Meksyku i słyszysz: ¿Bueno? Co to znaczy?",
  "Nikt nie ocenia.",
  ["Halo?", "Czy to dobre?", "No dobrze, koniec."],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u3b-arrive",
  "structure",
  "Lupe pisze: El jefe llega hasta el jueves. Kiedy będzie szef?",
  "Czasownik punktowy.",
  ["Dopiero w czwartek", "Codziennie aż do czwartku", "Najpóźniej w środę"],
);
b.mc(
  "es-c2-u3b-work",
  "structure",
  "Lupe pisze: Hoy trabajo hasta las ocho. Co to znaczy?",
  "Czasownik trwania.",
  ["Pracuje do ósmej.", "Zaczyna dopiero o ósmej.", "Dziś ma wolne."],
);
b.mc(
  "es-c2-u3b-neutral",
  "structure",
  "Które zdanie zrozumieją tak samo w Madrycie i w Meksyku?",
  "Bez pułapki.",
  ["La tienda abre a las diez.", "La tienda abre hasta las diez.", "La tienda ahorita abre."],
);
b.mc("es-c2-u3b-le", "structure", "¡Échale ganas! Kogo zastępuje le?", "Sama energia.", [
  "Nikogo konkretnego",
  "Szefa",
  "Rozmówcę na usted",
]);
b.mc("es-c2-u3b-order", "structure", "Które pytanie zdradza Karaiby?", "Miejsce podmiotu.", [
  "¿Dónde tú vives?",
  "¿Dónde vives tú?",
  "¿Dónde vivís vosotros?",
]);
b.mc(
  "es-c2-u3b-diminutive",
  "structure",
  "¿Me hace un favorcito? Co robi zdrobnienie?",
  "Nie chodzi o rozmiar.",
  ["Łagodzi prośbę", "Obiecuje, że sprawa jest pilna", "Wyśmiewa rozmówcę"],
);
b.mc("es-c2-u3b-how", "structure", "Meksyk: ¿___ lejos queda el centro?", "Pytanie o stopień.", [
  "Qué tan",
  "Cuánto de",
  "Cómo que",
]);
b.match(
  "es-c2-u3b-match-decode",
  "structure",
  "Połącz uprzejme zdanie z konkretem.",
  "Tłumaczenie z grzeczności.",
  [
    ["Fíjese que se descompuso.", "Zepsute, dziś nic z tego."],
    ["Yo le aviso.", "Proszę nie dzwonić, odezwę się."],
    ["Le encargo la cuenta.", "Poproszę rachunek."],
    ["¿Mande?", "Proszę powtórzyć."],
  ],
);
b.gap(
  "es-c2-u3b-gap-until",
  "structure",
  "Przepisz na hiszpański z Hiszpanii, wstawiając no albo zostawiając a.",
  "Dwa sposoby na „dopiero”.",
  "Abre hasta las once → ___ abre hasta las once. Albo prościej: abre ___ las once.",
  [["No", "no"], ["a"]],
);
b.gap(
  "es-c2-u3b-gap-three",
  "structure",
  "Wstaw nazwę autobusu: Meksyk, Kuba, Hiszpania.",
  "Jeden pojazd, trzy przystanki.",
  "En Puebla tomas el ___, en La Habana coges la ___ y en Valencia, el ___.",
  [["camión"], ["guagua"], ["autobús", "bus"]],
);
b.tf(
  "es-c2-u3b-ahorita-exact",
  "structure",
  "Ahorita wszędzie w Ameryce oznacza dokładnie „w tej sekundzie”.",
  "Każdy ma własny zegarek.",
  false,
);
b.order(
  "es-c2-u3b-order-news",
  "structure",
  "Ułóż złą wiadomość po meksykańsku: powitanie, zapowiedź, przyczyna, pocieszenie.",
  "Najpierw ciepło, potem kłopot.",
  [
    "Buen día, espero que se encuentre muy bien.",
    "Fíjese que hubo un problemita con su pedido.",
    "Se nos descompuso el horno.",
    "Pero no se apure, mañana se lo llevo yo misma.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-c2-u3b-to-spain",
  "transform",
  "Przepisz tak, by zrozumiano w Hiszpanii, z no: Mi hermana llega hasta el martes.",
  "Jedno słowo więcej.",
  ["Mi hermana no llega hasta el martes."],
);
b.ta(
  "es-c2-u3b-to-neutral-q",
  "transform",
  "Przepisz neutralnie, bez zaimka: ¿Qué tú dices?",
  "Zostają dwa słowa.",
  ["¿Qué dices?"],
);
b.ta(
  "es-c2-u3b-to-caribbean",
  "transform",
  "Przepisz po karaibsku, z tú przed czasownikiem: ¿Cómo te llamas?",
  "Zaimek przeskakuje do przodu.",
  ["¿Cómo tú te llamas?"],
);
b.ta(
  "es-c2-u3b-to-only",
  "transform",
  "Przetłumacz na hiszpański ogólny, z no: Zebranie zaczyna się dopiero w poniedziałek. (la reunión, empezar)",
  "Dopiero = no… hasta.",
  ["La reunión no empieza hasta el lunes."],
);
b.ta(
  "es-c2-u3b-to-soft",
  "transform",
  "Złagodź zdrobnieniem: ¿Me espera un momento?",
  "Rzeczownik na -ito.",
  ["¿Me espera un momentito?"],
);
b.ta(
  "es-c2-u3b-to-bus",
  "transform",
  "Przepisz słownictwem z Hiszpanii: Dejé la computadora en el carro.",
  "Dwa rzeczowniki.",
  ["Dejé el ordenador en el coche."],
);
// SONAR
b.mc("es-c2-u3b-sound-s", "sound", "Co dzieje się na Kubie z s w estamos?", "Koniec sylaby.", [
  "Słabnie do h albo znika",
  "Zmienia się w „sz”",
  "Wydłuża się",
]);
b.mc("es-c2-u3b-sound-d", "sound", "Słyszysz [kan-SA-o]. Jakie to słowo?", "Zgubiona spółgłoska.", [
  "cansado",
  "casado",
  "canso",
]);
b.tf(
  "es-c2-u3b-sound-mexico",
  "sound",
  "W mieście Meksyk częściej słabną nieakcentowane samogłoski niż s.",
  "Odwrotnie niż na Karaibach.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u3b-culture-mail",
  "culture",
  "Mail Lupe: na czym polega żart w postscriptum?",
  "P. D.",
  [
    "Pliku znów nie ma, a obietnica brzmi tak samo.",
    "Lupe wysłała plik dwa razy.",
    "Lupe pomyliła adresatkę.",
  ],
);
b.mc(
  "es-c2-u3b-culture-house",
  "culture",
  "Está usted en su casa, bez daty. Jak to rozumieć?",
  "Serdeczność, nie termin.",
  [
    "Jako ciepły gest, na razie bez konkretu",
    "Jako zaproszenie na dziś wieczór",
    "Jako prośbę o wynajem",
  ],
);
b.tf(
  "es-c2-u3b-culture-speakers",
  "culture",
  "Krajem z największą liczbą rodzimych użytkowników hiszpańskiego jest Hiszpania.",
  "Spójrz za ocean.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u3b-write-reply",
  "express",
  "Odpisz Lupe w imieniu Oli: podziękuj równie ciepło, zażartuj z hasta i ahorita, a mimo to wyegzekwuj konkretny termin przesłania pliku.",
  "Sprawdź: usted, ciepłe powitanie, żart bez kpiny, jednoznaczna data i godzina.",
  "Estimada Lupe: Buenos días. Le agradezco mucho su mensaje y me alegro de que el letrero ya hable también para las polacas. Aquí seguimos riéndonos de mi «que corra, que cierran». Le cuento que el archivo todavía no ha llegado, seguramente porque aún viaja en camión. ¿Le parece si lo dejamos para mañana, a más tardar a las cinco de la tarde, hora de México? Así la imprenta puede empezar el jueves. Y si sale ahorita, mejor todavía. Un abrazo desde Valencia, y gracias por la invitación: la apunto en serio, y sin fecha. Ola",
  ["uprzejmość", "konkret", "rejestr"],
  60,
  160,
  10,
);
b.write(
  "es-c2-u3b-write-note",
  "express",
  "Napisz krótki tekst dla polskich kolegów, po hiszpańsku: trzy zasady, które oszczędzą im nieporozumień z klientami z Meksyku i Karaibów. Do każdej dodaj przykład.",
  "Sprawdź: trzy zasady, konkretne przykłady, żadnych stereotypów o „leniwych” ludziach.",
  "Primera regla: si alguien le dice «abrimos hasta las diez», no corra; en México puede significar que antes de las diez no hay nadie. Pregunte: «¿A qué hora abren?». Segunda: «ahorita» expresa buena voluntad, no minutos. Si necesita una hora, pídala con cariño: «¿Como a qué hora, más o menos?». Tercera: cuando oiga «fíjese que…», escuche hasta el final, porque el problema llega después de la coma. No es falta de seriedad, es cuidado: le están dando la mala noticia con cojín. Haga usted lo mismo.",
  ["jasność", "przykłady", "szacunek"],
  60,
  160,
  10,
);
planImages([
  {
    asset: "c2-u3-videocall.webp",
    prompt:
      "Morning in a small traditional bakery in Valencia: a young blonde woman sits at a little table with a laptop on a video call (screen seen from behind), looking at her watch with a puzzled smile, a cheerful Cuban man in his thirties in a baker's apron places a coffee and a pastry in front of her as if she will need it, a man in his late forties leans on the counter amused, a wall clock behind them, warm light, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 3B", b.save(), "unit 3 total", renumber(3, C2));
