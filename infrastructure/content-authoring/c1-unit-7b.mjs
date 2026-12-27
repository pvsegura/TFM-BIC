// Spanish for Polish speakers — C1 unit 7B (Restablecida la luz: news-chronicle style — resultar herido, quedar
// atrapado, verse obligado a, participio absoluto, una vez + participle) exercises.
//   node infrastructure/content-authoring/c1-unit-7b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u7-lift.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(7, "es-c1-unit-7-blackout", 400, C1);
// PERCIBIR
b.mc("es-c1-u7b-listen-lift", "perceive", "Dialog: kto był w windzie?", "Carlos poprawia gazetę.", [
  "Cztery osoby i pies.",
  "Tylko Carlos i jego żona.",
  "Czterech strażaków.",
]);
b.mc("es-c1-u7b-listen-time", "perceive", "Dialog: ile czasu tam spędzili?", "Hora y media.", [
  "Półtorej godziny.",
  "Pół godziny.",
  "Do jedenastej rano.",
]);
b.mc(
  "es-c1-u7b-listen-cake",
  "perceive",
  "Dialog: co stało się z tortem?",
  "Perdida toda esperanza…",
  ["Zjedli go w windzie.", "Carlos dowiózł go Rosie.", "Zjedli go strażacy."],
);
b.tf(
  "es-c1-u7b-listen-calm",
  "perceive",
  "Dialog: według Carlosa w windzie przez cały czas panował spokój.",
  "Gazeta mówi jedno, Carlos drugie.",
  false,
);
b.mc(
  "es-c1-u7b-listen-doctor",
  "perceive",
  "Dialog: co lekarz wziął za alergię?",
  "Hasta en las orejas.",
  ["Lody na twarzy Carlosa.", "Ugryzienie psa.", "Poparzenie słoneczne."],
);
b.mc(
  "es-c1-u7b-listen-rosa",
  "perceive",
  "Dialog: dlaczego Rosa nie odzywa się do Carlosa?",
  "Se quedó sin…",
  [
    "Bo nie miała tortu na urodziny.",
    "Bo zapomniał o jej urodzinach.",
    "Bo nie zadzwonił z windy.",
  ],
);
// CONECTAR
b.match(
  "es-c1-u7b-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["un apagón", "awaria prądu"],
    ["ileso", "bez szwanku"],
    ["rescatar", "uratować"],
    ["el ascensor", "winda"],
  ],
);
b.mc(
  "es-c1-u7b-luz",
  "connect",
  "Sąsiad dzwoni: ¿A ti también se te ha ido la luz? O co pyta?",
  "Luz w domu.",
  [
    "Czy u ciebie też nie ma prądu.",
    "Czy też zgasiłeś lampę przed snem.",
    "Czy też widziałeś to światło.",
  ],
);
b.mc(
  "es-c1-u7b-atender",
  "connect",
  "Co znaczy Me atendió una enfermera muy amable?",
  "Fałszywy przyjaciel.",
  [
    "Zajęła się mną bardzo miła pielęgniarka.",
    "Czekała na mnie bardzo miła pielęgniarka.",
    "Słuchała mnie uważnie bardzo miła pielęgniarka.",
  ],
);
b.tf(
  "es-c1-u7b-leve",
  "connect",
  "Herido leve to ktoś ranny lekko, a herido grave – ciężko.",
  "Bilans wypadku.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u7b-resultar",
  "structure",
  "„W wypadku ranne zostały dwie kobiety.” Co napisze kronikarz?",
  "Skutek + zgoda.",
  [
    "Dos mujeres resultaron heridas en el accidente.",
    "Dos mujeres resultaron herido en el accidente.",
    "Dos mujeres se vieron heridas el accidente.",
  ],
);
b.mc(
  "es-c1-u7b-quedar",
  "structure",
  "„Po burzy droga była zamknięta przez tydzień.” Co wybierasz?",
  "Stan, który trwa.",
  [
    "La carretera quedó cerrada una semana.",
    "La carretera resultó cerrada una semana.",
    "La carretera quedó cerrado una semana.",
  ],
);
b.mc(
  "es-c1-u7b-verse",
  "structure",
  "„Musieliśmy odwołać koncert, nie mieliśmy wyboru.” Co wybierasz?",
  "Imiesłów i przyimek.",
  [
    "Nos vimos obligados a cancelar el concierto.",
    "Nos vimos obligados cancelar el concierto.",
    "Nos vimos obligado a cancelar el concierto.",
  ],
);
b.mc(
  "es-c1-u7b-absolute-agree",
  "structure",
  "„Po podpisaniu umów pojechali na obiad.” Co wybierasz?",
  "Rodzaj i liczba rzeczownika.",
  [
    "Firmados los contratos, se fueron a comer.",
    "Firmado los contratos, se fueron a comer.",
    "Los contratos firmados, se fueron a comer.",
  ],
);
b.mc(
  "es-c1-u7b-absolute-order",
  "structure",
  "Które zdanie zawiera participio absoluto?",
  "Co stoi najpierw?",
  [
    "Abierta la caja, encontramos las cartas.",
    "La caja abierta estaba en el suelo.",
    "Hemos abierto la caja esta mañana.",
  ],
);
b.mc(
  "es-c1-u7b-absolute-meaning",
  "structure",
  "Co znaczy Vista la película, entendí el libro?",
  "Najpierw jedno, potem drugie.",
  [
    "Kiedy obejrzałem film, zrozumiałem książkę.",
    "Chociaż nie widziałem filmu, zrozumiałem książkę.",
    "Zanim obejrzałem film, zrozumiałem książkę.",
  ],
);
b.mc(
  "es-c1-u7b-ser-agent",
  "structure",
  "Podajesz sprawcę czynności. Które zdanie jest najlepsze?",
  "Kto ich uratował?",
  [
    "Los vecinos fueron rescatados por los bomberos.",
    "Los vecinos resultaron rescatados a los bomberos.",
    "Los vecinos se vieron rescatado de los bomberos.",
  ],
);
b.match(
  "es-c1-u7b-match-verbs",
  "structure",
  "Połącz początek zdania z zakończeniem.",
  "Typowe połączenia.",
  [
    ["El conductor resultó", "ileso."],
    ["Las calles quedaron", "inundadas."],
    ["La empresa se vio", "obligada a cerrar."],
    ["Los niños fueron", "atendidos por un médico."],
  ],
);
b.gap(
  "es-c1-u7b-gap-participles",
  "structure",
  "Uzupełnij imiesłowami: terminar, hacer, decir.",
  "Zgoda i formy nieregularne.",
  "___ la clase, los alumnos salieron. ___ las maletas, llamamos un taxi. ___ esto, se levantó y se fue.",
  [["Terminada"], ["Hechas"], ["Dicho"]],
);
b.gap(
  "es-c1-u7b-gap-verbs",
  "structure",
  "Uzupełnij w indefinido: resultar, quedar, verse.",
  "Bilans, stan, przymus.",
  "Tres personas ___ heridas. El museo ___ cerrado hasta el lunes. El alcalde ___ obligado a dimitir.",
  [["resultaron"], ["quedó"], ["se vio"]],
);
b.tf(
  "es-c1-u7b-register",
  "structure",
  "Participio absoluto jest typowe dla języka pisanego; w rozmowie zwykle mówi się cuando + czasownik.",
  "Rejestr.",
  true,
);
b.order(
  "es-c1-u7b-order-absolute",
  "structure",
  "Ułóż: Gdy już ich uwolniono, sąsiedzi wypili szklankę wody.",
  "Una vez + imiesłów na początku.",
  ["Una vez rescatados,", "los vecinos", "bebieron", "un vaso de agua."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u7b-to-absolute-exam",
  "transform",
  "Skróć do participio absoluto: Cuando terminó el examen, fuimos a la playa.",
  "Imiesłów + rzeczownik + przecinek.",
  ["Terminado el examen, fuimos a la playa.", "Una vez terminado el examen, fuimos a la playa."],
);
b.ta(
  "es-c1-u7b-to-absolute-doors",
  "transform",
  "Skróć do participio absoluto: Cuando se abrieron las puertas, entró el público.",
  "Imiesłów nieregularny.",
  ["Abiertas las puertas, entró el público.", "Una vez abiertas las puertas, entró el público."],
);
b.ta(
  "es-c1-u7b-to-cuando",
  "transform",
  "Powiedz to zwyczajnie, zaczynając od Cuando volvió: Restablecida la luz, encendimos la tele.",
  "Luz w rozmowie „wraca”.",
  ["Cuando volvió la luz, encendimos la tele."],
);
b.ta(
  "es-c1-u7b-to-verse",
  "transform",
  "Przepisz z verse obligado: Tuvimos que dormir en el aeropuerto. (mówi grupa mieszana)",
  "Verse + imiesłów + przyimek.",
  ["Nos vimos obligados a dormir en el aeropuerto."],
);
b.ta(
  "es-c1-u7b-fix-agreement",
  "transform",
  "Popraw błąd: Resuelto las dudas, votamos.",
  "Las dudas: rodzaj i liczba.",
  ["Resueltas las dudas, votamos."],
);
b.ta(
  "es-c1-u7b-translate-stuck",
  "transform",
  "Powiedz po hiszpańsku (indefinido, quedar): Dwie dziewczynki utknęły w windzie.",
  "Liczba mnoga, rodzaj żeński.",
  ["Dos niñas quedaron atrapadas en el ascensor.", "Dos niñas quedaron atrapadas en un ascensor."],
);
// SONAR
b.mc(
  "es-c1-u7b-sound-intonation",
  "sound",
  "Jak czytasz Restablecida la luz, el barrio…?",
  "Zdanie jeszcze się nie skończyło.",
  [
    "Głos rośnie do przecinka, potem krótka pauza.",
    "Głos opada przed przecinkiem jak na końcu zdania.",
    "Bez pauzy, jednym tchem.",
  ],
);
b.mc(
  "es-c1-u7b-sound-ado",
  "sound",
  "Słyszysz w barze: Me he quedao atrapao. Jak to zapiszesz?",
  "Znikające d.",
  ["Me he quedado atrapado.", "Me he quedo atrapo.", "Me ha quedado atrapada."],
);
b.tf(
  "es-c1-u7b-sound-herido",
  "sound",
  "W resultó herido słychać wyraźne h między słowami.",
  "Litera h jest niema.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u7b-culture-street",
  "culture",
  "Tekst: co robili ludzie bez prądu?",
  "Apagadas las pantallas…",
  [
    "Siedzieli razem na ulicy i jedli lody.",
    "Protestowali przed ratuszem.",
    "Od razu poszli spać.",
  ],
);
b.mc(
  "es-c1-u7b-culture-lights",
  "culture",
  "Tekst: co działo się z sygnalizacją świetlną?",
  "Los semáforos…",
  ["Nie działała.", "Działała na baterie.", "Świeciła tylko na czerwono."],
);
b.tf(
  "es-c1-u7b-culture-2025",
  "culture",
  "W kwietniu 2025 roku awaria pozbawiła prądu prawie całą kontynentalną Hiszpanię i Portugalię.",
  "El apagón.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u7b-write-chronicle",
  "express",
  "Napisz kronikę do lokalnej gazety o burzy, która przerwała letni koncert w parku. Użyj resultar, quedar, verse oraz dwóch konstrukcji participio absoluto.",
  "Sprawdź: zgoda imiesłowów, a po verse obligado, przecinek po participio absoluto, brak pierwszej osoby.",
  "Una tormenta interrumpió anoche el concierto del parque. Los músicos se vieron obligados a dejar el escenario a los veinte minutos y los instrumentos quedaron empapados. Un espectador resultó herido leve al resbalar en la hierba. Pasada la tormenta, unas cien personas seguían allí. Recogidas las sillas, el grupo tocó tres canciones sin micrófono. Una vez terminado el concierto, el público aplaudió durante cinco minutos.",
  ["trzy czasowniki", "participio absoluto", "styl kroniki"],
  45,
  110,
  9,
);
b.write(
  "es-c1-u7b-write-friend",
  "express",
  "Ta sama burza, ale opowiadasz o niej przyjaciółce w wiadomości. Zamień styl kroniki na zwykłą rozmowę: cuando, tener que, mucho y dużo emocji.",
  "Sprawdź: żadnego participio absoluto, cuando + indefinido, tener que zamiast verse obligado, pierwsza osoba.",
  "¡No sabes lo de anoche! Estábamos en el concierto y de repente empezó a llover a cántaros. Los músicos tuvieron que salir corriendo y un chico se cayó delante de mí, pero no fue nada. Cuando paró la lluvia, todavía quedábamos unos cien. Y entonces salieron y tocaron tres canciones sin micrófono. ¡Fue lo mejor de la noche! Llegué a casa empapada y feliz.",
  ["zmiana rejestru", "czasy przeszłe", "emocje"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u7-lift.webp",
    prompt:
      "Inside a small stopped lift lit only by a phone torch during a blackout in Spain on a hot summer evening: a man in his late forties holds a melting ice cream cake in its open box, a younger man cuts it with a plastic card, an elderly lady with a rosary and a teenager laugh with ice cream on their faces, a small dog looks up hopefully, warm comic mood, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 7B", b.save(), "unit 7 total", renumber(7, C1));
