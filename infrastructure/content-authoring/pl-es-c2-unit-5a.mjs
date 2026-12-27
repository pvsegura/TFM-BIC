// Polish for Spanish speakers — C2 unit 5A (Halo, słychać mnie?: fast speech, clipped forms, chat abbreviations,
// ethical dative, spoken particles) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-5a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u5-train-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(5, "pl-es-c2-unit-5-fast-speech", 0, PL);
// PERCIBIR
b.mc("pl-es-c2-u5a-listen-need", "perceive", "Diálogo: ¿qué necesita Kuba al llegar?", "Z kasą.", [
  "Que Kasia lleve dinero a la estación",
  "Que alguien le compre un móvil",
  "Que le busquen un hotel",
]);
b.mc(
  "pl-es-c2-u5a-listen-ticket",
  "perceive",
  "Diálogo: ¿por qué tuvo que comprar otro billete?",
  "Trzy procent.",
  [
    "Se le acababa la batería con el billete dentro.",
    "Se había equivocado de tren.",
    "Había perdido la cartera.",
  ],
);
b.mc(
  "pl-es-c2-u5a-listen-sweat",
  "perceive",
  "Diálogo: ¿qué entiende mal Lucía?",
  "Komu się spociłeś?",
  ["Un ci que no significa «a ti»", "El precio del billete", "El nombre de la señora"],
);
b.mc(
  "pl-es-c2-u5a-listen-lady",
  "perceive",
  "Diálogo: ¿quién le prestó el dinero?",
  "Siedzi naprzeciwko.",
  ["Una pasajera desconocida", "El revisor", "Una prima"],
);
b.mc(
  "pl-es-c2-u5a-listen-reproach",
  "perceive",
  "Diálogo: ¿qué le reprocha Kasia?",
  "Też mi coś!",
  ["Que solo llame para pedir", "Que viaje sin maleta", "Que hable con extraños"],
);
b.tf(
  "pl-es-c2-u5a-listen-tunnel",
  "perceive",
  "Diálogo: Kasia cree de verdad que el corte es casual.",
  "Ma ten tunel nagrany.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u5a-match-clipped",
  "connect",
  "Une el recorte con la forma completa.",
  "Tijera por detrás.",
  [
    ["nara", "na razie"],
    ["impra", "impreza"],
    ["w porzo", "w porządku"],
    ["matma", "matematyka"],
  ],
);
b.match(
  "pl-es-c2-u5a-match-chat",
  "connect",
  "Une la abreviatura del chat con su sentido.",
  "Solo consonantes.",
  [
    ["wgl", "w ogóle"],
    ["nwm", "nie wiem"],
    ["zw", "zaraz wracam"],
    ["nmzc", "nie ma za co"],
  ],
);
b.mc("pl-es-c2-u5a-hundred", "connect", "Kosztowało trzy stówy. ¿Cuánto?", "Dinero coloquial.", [
  "Trescientos złotys",
  "Tres złotys",
  "Tres mil złotys",
]);
b.mc(
  "pl-es-c2-u5a-tezmi",
  "connect",
  "—Wygrał pięć złotych. —Też mi coś! ¿Qué piensa quien responde?",
  "Palabra a palabra engaña.",
  ["Que no es para tanto", "Que quiere su parte", "Que se alegra muchísimo"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u5a-ci", "structure", "Ale ci on śpiewa! ¿Qué aporta ci?", "No hay destinatario.", [
  "Implica al oyente: «no veas cómo»",
  "Dice que canta para ti",
  "Hace la frase más formal",
]);
b.mc(
  "pl-es-c2-u5a-mi",
  "structure",
  "«¡No te me pongas enfermo!»: Tylko ___ nie zachoruj!",
  "Afecta al hablante.",
  ["mi", "mnie", "ja"],
);
b.mc(
  "pl-es-c2-u5a-saying",
  "structure",
  "Pytam o cenę, a ona ___: „Drogo”.",
  "Relato sin verbo de decir.",
  ["mi tu", "tu mnie", "mi ci"],
);
b.mc(
  "pl-es-c2-u5a-nobo",
  "structure",
  "—Czemu nie przyszedłeś? —___ padało.",
  "Justificación oral.",
  ["No bo", "A co", "Co nie"],
);
b.mc("pl-es-c2-u5a-aco", "structure", "Zjadłem cały tort, ___!", "Desafío alegre.", [
  "a co",
  "no bo",
  "no to",
]);
b.mc(
  "pl-es-c2-u5a-se",
  "structure",
  "¿Dónde está fuera de lugar Kupiłem se rower?",
  "No normativo.",
  ["En una redacción de examen", "En una charla con un primo", "En un mensaje a un amigo"],
);
b.mc("pl-es-c2-u5a-topic", "structure", "«¿Y el gato? Dormido»: ___ Śpi.", "Tema y pregunta.", [
  "A kot co?",
  "Co kot a?",
  "A co kota?",
]);
b.mc(
  "pl-es-c2-u5a-abbr",
  "structure",
  "¿Qué serie está bien puntuada?",
  "¿Conserva la última letra?",
  ["dr, nr, np., itd.", "dr., nr., np, itd", "dr, nr., np, itd."],
);
b.match(
  "pl-es-c2-u5a-match-particles",
  "structure",
  "Une la partícula con su función.",
  "Arranque y cierre.",
  [
    ["no to", "arranca o concluye"],
    ["no weź", "protesta con cariño"],
    ["co nie?", "busca acuerdo"],
    ["no bo", "da una excusa"],
  ],
);
b.gap(
  "pl-es-c2-u5a-gap-datives",
  "structure",
  "Completa con ci o mi de adorno.",
  "¿Implica al oyente o al hablante?",
  "Ale ___ była kolejka, mówię poważnie! I pamiętaj: tylko ___ nie zgub paragonu, bo się zdenerwuję.",
  [["ci"], ["mi"]],
);
b.gap(
  "pl-es-c2-u5a-gap-full",
  "structure",
  "Escribe la forma completa de lo que oyes: [cheba], [vogle], [pshpañi].",
  "Reconstruye los grupos.",
  "___ poczekać. ___ się nie spieszę, ___.",
  [["Trzeba"], ["W ogóle"], ["proszę pani"]],
);
b.tf(
  "pl-es-c2-u5a-suspended",
  "structure",
  "Taki był głodny, że… puede quedar sin terminar en una conversación.",
  "Completa quien escucha.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u5a-to-written-1",
  "transform",
  "Pásalo a polaco escrito: Siedzę se w domu.",
  "Forma normativa del pronombre.",
  ["Siedzę sobie w domu."],
);
b.ta(
  "pl-es-c2-u5a-to-written-2",
  "transform",
  "Escribe el mensaje completo, con mayúscula y signos: nwm",
  "Dos palabras.",
  ["Nie wiem."],
);
b.ta(
  "pl-es-c2-u5a-to-written-3",
  "transform",
  "Pásalo a estilo indirecto con odpowiedział: A on mi tu: „Nie mam czasu”.",
  "Verbo de decir + że.",
  [
    "Odpowiedział mi, że nie ma czasu.",
    "On odpowiedział mi, że nie ma czasu.",
    "Odpowiedział, że nie ma czasu.",
  ],
);
b.ta(
  "pl-es-c2-u5a-to-spoken-1",
  "transform",
  "Hazlo vivo, con Ale ci: Bardzo mocno wiało.",
  "Tres palabras.",
  ["Ale ci wiało!"],
);
b.ta(
  "pl-es-c2-u5a-to-spoken-2",
  "transform",
  "Añade el mi de quien se preocupa: Tylko nie upadnij!",
  "Detrás de tylko.",
  ["Tylko mi nie upadnij!"],
);
b.ta(
  "pl-es-c2-u5a-to-full",
  "transform",
  "Escribe completo y cortés: Dobry! Pozdro!",
  "Saludo y verbo en primera persona.",
  ["Dzień dobry! Pozdrawiam!", "Dzień dobry! Pozdrawiam."],
);
// SONAR
b.mc("pl-es-c2-u5a-sound-six", "sound", "Oyes [SHEI-set]. ¿Qué número es?", "Grupo simplificado.", [
  "600",
  "60",
  "160",
]);
b.mc(
  "pl-es-c2-u5a-sound-anchor",
  "sound",
  "¿Qué parte de la palabra casi nunca desaparece?",
  "Tu ancla.",
  ["La sílaba acentuada", "La última consonante", "El prefijo"],
);
b.tf(
  "pl-es-c2-u5a-sound-apple",
  "sound",
  "En jabłko, la ł suele pronunciarse con claridad.",
  "Japko.",
  false,
);
// CULTURA
b.mc(
  "pl-es-c2-u5a-culture-capital",
  "culture",
  "Czat: ¿qué excusa da Kuba para escribir sin mayúsculas?",
  "1%.",
  ["La batería", "El túnel", "La prisa de Halina"],
);
b.mc(
  "pl-es-c2-u5a-culture-nara",
  "culture",
  "Czat: ¿por qué no le perdona Kasia el «Nara»?",
  "Emerytowana polonistka.",
  [
    "Porque desentona con la despedida cuidada de Halina",
    "Porque es una palabrota",
    "Porque no pagó la deuda",
  ],
);
b.tf(
  "pl-es-c2-u5a-culture-hear",
  "culture",
  "Pedir que repitan con Przepraszam, nie dosłyszałam es normal también entre polacos.",
  "El habla rápida deja fuera a todos.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c2-u5a-write-story",
  "express",
  "Escribe en polaco, como si hablaras, una anécdota de viaje. Usa a on mi tu…, un ci y un mi de adorno, no bo y una frase sin terminar.",
  "Comprueba: suena oral, se entiende el orden de los hechos, sin se en exceso.",
  "No to słuchaj. Stoję na lotnisku, spokojnie, kawka, gazeta. A kolejka co? Do samych drzwi. Podchodzę, a on mi tu: „Bramka zamknięta”. Jak zamknięta, przecież samolot stoi! Ale ci biegłam! Buty w ręku, no bo obcasy, szalik gdzieś za mną… Pani z obsługi tylko krzyknęła: „Tylko mi się pani nie przewróci!”. I co? Przewróciłam się. Prosto na pilota. A on taki zaskoczony, że… No i zaczekali. Pierwszy raz w życiu ktoś mnie wniósł do samolotu. Drugi raz dziękuję, wolę pociąg.",
  ["oralidad", "partículas", "claridad"],
  50,
  150,
  10,
);
b.write(
  "pl-es-c2-u5a-write-mail",
  "express",
  "Convierte este chat en un correo cortés a la señora Halina: «hej, kasa oddana? wgl dzieki za pomoc, bateria padla, pozdro». Añade una invitación.",
  "Comprueba: Pani con mayúscula, diacríticos, frases completas, agradecimiento concreto.",
  "Szanowna Pani Halino, chciałbym raz jeszcze serdecznie podziękować za pomoc w pociągu. Gdyby nie Pani, dojechałbym najwyżej do Poznania. Mam nadzieję, że koleżanka oddała Pani całą kwotę i że podróż do domu minęła spokojnie. Telefon jest już naładowany, zgodnie z Pani zaleceniem. Jeśli będzie Pani miała ochotę, chcielibyśmy zaprosić Panią w niedzielę na kawę i sernik. Obiecuję mówić powoli i używać wielkich liter. Z wyrazami szacunku, Jakub",
  ["registro", "corrección", "cortesía"],
  45,
  130,
  9,
);
planImages([
  {
    asset: "c2-u5-train-pl.webp",
    prompt:
      "Inside a modern Polish intercity train at dusk: a dishevelled young man in his twenties talks into a phone with panic and a guilty smile, a neat elderly lady with glasses and a book sits opposite and watches him over the book with stern amusement, a train conductor walks away down the aisle, blurred landscape in the window, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 5A", b.save(), "unit 5 total", renumber(5, PL));
