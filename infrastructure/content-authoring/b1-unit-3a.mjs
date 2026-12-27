// Spanish for Polish speakers — B1 unit 3A (Te recomiendo que… advice, es mejor + inf. / que + subjunctive) exercises.
//   node infrastructure/content-authoring/b1-unit-3a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u3-advice.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(3, "es-b1-unit-3-advice", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u3a-listen-problem",
  "perceive",
  "Dialog: jaki kłopot ma Piotr?",
  "Me acuesto a las doce y a las cuatro sigo mirando el techo.",
  ["Nie może zasnąć.", "Śpi za długo.", "Boli go głowa."],
);
b.mc(
  "es-b1-u3a-listen-coffee",
  "perceive",
  "Dialog: co Ola uważa za przyczynę?",
  "Es importante que no tomes café después de comer.",
  ["Za dużo kawy.", "Za mało sportu.", "Hałas u sąsiadów."],
);
b.mc(
  "es-b1-u3a-listen-sport",
  "perceive",
  "Dialog: w czym Ola i Javier się nie zgadzają?",
  "¿Por la noche? ¡Pero si eso te despierta!",
  ["O jakiej porze uprawiać sport.", "Czy czytać przed snem.", "Czy iść do lekarza."],
);
b.tf(
  "es-b1-u3a-listen-sheep",
  "perceive",
  "Dialog: Piotr jeszcze nie próbował liczyć owiec.",
  "Ya lo he intentado. Llegué a dos mil trescientas.",
  false,
);
b.mc(
  "es-b1-u3a-listen-washing",
  "perceive",
  "Dialog: co Javier czyta do snu?",
  "Yo leo las instrucciones de la lavadora.",
  ["Instrukcję obsługi pralki.", "Powieść kryminalną.", "Wiadomości w telefonie."],
);
b.mc(
  "es-b1-u3a-listen-end",
  "perceive",
  "Dialog: co w końcu podziałało?",
  "¡Nuestros consejos son aburridísimos!",
  ["Nudna rozmowa Oli i Javiera.", "Herbata z lipy.", "Bieganie wieczorem."],
);
// CONECTAR
b.match(
  "es-b1-u3a-match-problems",
  "connect",
  "Połącz kłopot z radą.",
  "Zastanów się, co realnie pomoże.",
  [
    ["No puedo dormir.", "Tómate una tila."],
    ["No llego a fin de mes.", "Apunta tus gastos."],
    ["Me duele la espalda.", "Estírate cada hora."],
    ["He discutido con mi hermana.", "Habla con ella con calma."],
  ],
);
b.match(
  "es-b1-u3a-match-replies",
  "connect",
  "Połącz reakcje z tłumaczeniem.",
  "Tak odpowiada się na radę.",
  [
    ["Ya lo he intentado.", "Już próbowałem."],
    ["Lo tendré en cuenta.", "Wezmę to pod uwagę."],
    ["Tienes razón.", "Masz rację."],
    ["Lo voy a probar.", "Spróbuję."],
  ],
);
b.mc(
  "es-b1-u3a-mala-cara",
  "connect",
  "Kolega mówi ci: Tienes mala cara. Co ma na myśli?",
  "Mowa o zmęczeniu albo chorobie, nie o urodzie.",
  ["Źle wyglądasz, co ci jest?", "Masz brzydką twarz.", "Jesteś niemiły."],
);
b.gap(
  "es-b1-u3a-gap-vocab",
  "connect",
  "Uzupełnij: agobiada, descanso, gastos, cara.",
  "Przytłoczenie, przerwa, wydatki i wygląd.",
  "Tengo demasiado trabajo, estoy ___. Necesitas tomarte un ___. Cada noche apunto mis ___. Tienes mala ___, ¿estás enfermo?",
  [["agobiada"], ["descanso"], ["gastos"], ["cara"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u3a-gap-subjunctive",
  "structure",
  "Uzupełnij subjuntivo: dormir (tú), ir (usted), hacer (vosotros), beber (ellos).",
  "Zaimek przed recomendar i aconsejar podpowiada osobę.",
  "Te recomiendo que ___ ocho horas. Le aconsejo que ___ al médico. Os sugiero que ___ una lista. Les recomiendo que ___ más agua.",
  [["duermas"], ["vaya"], ["hagáis"], ["beban"]],
);
b.gap(
  "es-b1-u3a-gap-pronouns",
  "structure",
  "Uzupełnij zaimkiem: te, le, os, nos.",
  "Spójrz na osobę czasownika po que.",
  "___ recomiendo que descanses. ___ aconsejo que hable con su jefe, señora. ___ sugiero que salgáis antes. El médico ___ recomienda que comamos más fruta.",
  [["Te"], ["Le"], ["Os"], ["nos"]],
);
b.mc(
  "es-b1-u3a-recommend",
  "structure",
  "„Radzę ci odstawić kawę.” Co wybierasz?",
  "Krótki zaimek jest obowiązkowy, a po que stoi subjuntivo.",
  [
    "Te recomiendo que dejes el café.",
    "Te recomiendo que dejas el café.",
    "Recomiendo a ti que dejes el café.",
  ],
);
b.mc(
  "es-b1-u3a-general",
  "structure",
  "„Ważne jest, żeby dobrze spać.” (w ogóle, dla wszystkich) Co wybierasz?",
  "Nie ma konkretnej osoby, więc que nie jest potrzebne.",
  [
    "Es importante dormir bien.",
    "Es importante que dormir bien.",
    "Es importante que duermes bien.",
  ],
);
b.mc(
  "es-b1-u3a-personal",
  "structure",
  "„Lepiej, żebyś porozmawiała z nią jutro.” Co wybierasz?",
  "Rada dla konkretnej osoby.",
  [
    "Es mejor que hables con ella mañana.",
    "Es mejor que hablar con ella mañana.",
    "Es mejor que hablas con ella mañana.",
  ],
);
b.gap(
  "es-b1-u3a-gap-choose",
  "structure",
  "Uzupełnij czasownikiem descansar albo salir: bezokolicznik czy subjuntivo (tú)?",
  "Jest que: subjuntivo. Nie ma que: bezokolicznik.",
  "Es bueno ___ después del trabajo. Es bueno que ___ un poco, trabajas demasiado. Conviene ___ temprano para no encontrar tráfico. Conviene que ___ temprano, tu tren es a las siete.",
  [["descansar"], ["descanses"], ["salir"], ["salgas"]],
);
b.match(
  "es-b1-u3a-match-strength",
  "structure",
  "Połącz radę z jej siłą.",
  "Condicional łagodzi, tener que naciska.",
  [
    ["Podrías ir al médico.", "łagodna propozycja"],
    ["Te aconsejo que vayas al médico.", "wyraźna rada"],
    ["Tienes que ir al médico.", "niemal polecenie"],
    ["¿Me recomiendas un médico?", "prośba o polecenie kogoś"],
  ],
);
b.gap(
  "es-b1-u3a-gap-present",
  "structure",
  "Uzupełnij w indicativo: recomendar (yo), recomendar (nosotros), sugerir (ella), aconsejar (ellos).",
  "Samogłoska zmienia się pod akcentem, więc w nosotros nie.",
  "Te ___ este hotel. Os ___ que reservéis pronto. Mi hermana me ___ que cambie de trabajo. Los médicos ___ andar treinta minutos al día.",
  [["recomiendo"], ["recomendamos"], ["sugiere"], ["aconsejan"]],
);
b.mc(
  "es-b1-u3a-thing",
  "structure",
  "„Polecasz mi jakiś film?” Co wybierasz?",
  "Polecaną rzecz podajesz bez que.",
  [
    "¿Me recomiendas alguna película?",
    "¿Me recomiendas que alguna película?",
    "¿Recomiendas a mí de película?",
  ],
);
b.mc(
  "es-b1-u3a-negative",
  "structure",
  "„Lepiej, żebyś nie pił kawy wieczorem.” Co wybierasz?",
  "Przeczenie stoi przed czasownikiem w subjuntivo.",
  [
    "Es mejor que no tomes café por la noche.",
    "Es mejor que no tomas café por la noche.",
    "No es mejor que tomes café por la noche.",
  ],
);
b.order(
  "es-b1-u3a-order-best",
  "structure",
  "Ułóż: Najlepiej, żebyś zostawił telefon w kuchni.",
  "Lo mejor es que + subjuntivo.",
  ["Lo mejor", "es que", "dejes", "el móvil", "en la cocina."],
);
b.mc(
  "es-b1-u3a-force",
  "structure",
  "Nowa koleżanka nie prosiła cię o radę. Która forma jest najłagodniejsza?",
  "Condicional niczego nie narzuca.",
  [
    "Yo que tú hablaría con ella.",
    "Tienes que hablar con ella.",
    "Es necesario que hables con ella.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u3a-from-inf",
  "transform",
  "Powiedz to samo z que: Te aconsejo salir antes.",
  "Salir → salgas.",
  ["Te aconsejo que salgas antes."],
);
b.ta(
  "es-b1-u3a-to-advice",
  "transform",
  "Zamień na radę z Te recomiendo que: Haz ejercicio.",
  "Haz → hagas.",
  ["Te recomiendo que hagas ejercicio."],
);
b.ta(
  "es-b1-u3a-to-personal",
  "transform",
  "Skieruj radę do konkretnej osoby (tú): Es necesario tener paciencia.",
  "Dodaj que i odmień tener.",
  ["Es necesario que tengas paciencia."],
);
b.ta(
  "es-b1-u3a-to-general",
  "transform",
  "Zamień na radę dla wszystkich: Es mejor que comas despacio.",
  "Znika que i osoba.",
  ["Es mejor comer despacio."],
);
b.ta(
  "es-b1-u3a-translate-doctor",
  "transform",
  "Napisz po hiszpańsku (usted): Radzę pani pójść do lekarza. (użyj aconsejar)",
  "Le + aconsejo; ir w subjuntivo albo w bezokoliczniku.",
  ["Le aconsejo que vaya al médico.", "Le aconsejo ir al médico."],
);
b.ta(
  "es-b1-u3a-translate-important",
  "transform",
  "Napisz po hiszpańsku: Ważne, żebyście byli na czas. (vosotros, llegar a tiempo)",
  "Es importante que + llegar; uważaj na gu.",
  ["Es importante que lleguéis a tiempo."],
);
// SONAR
b.mc(
  "es-b1-u3a-sound-soft",
  "sound",
  "W którym słowie b lub v jest miękkie?",
  "Miękkie jest między samogłoskami.",
  ["abuela", "un beso", "también"],
);
b.mc(
  "es-b1-u3a-sound-how",
  "sound",
  "Jak powstaje miękkie g w agua?",
  "Powietrze cały czas płynie.",
  [
    "Język zbliża się do podniebienia, ale go nie dotyka.",
    "Język mocno zamyka przepływ powietrza.",
    "Drży czubek języka.",
  ],
);
b.tf(
  "es-b1-u3a-sound-tengo",
  "sound",
  "W tengo g jest równie słabe jak w luego.",
  "Po n głoska g jest mocna.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u3a-culture-siesta",
  "culture",
  "Ilu Hiszpanów mówi w badaniach, że nigdy nie śpi w porze siesty?",
  "Stereotyp nie zgadza się z liczbami.",
  ["Prawie sześciu na dziesięciu.", "Jeden na dziesięciu.", "Prawie nikt."],
);
b.mc(
  "es-b1-u3a-read-first",
  "culture",
  "Tekst Consultorio: co radzi Valeria, gdy ktoś prosi o przysługę?",
  "Es mejor que no contestes enseguida.",
  ["Dać sobie czas na odpowiedź.", "Od razu odmówić.", "Zgodzić się i poprosić o coś w zamian."],
);
b.tf(
  "es-b1-u3a-read-explain",
  "culture",
  "Tekst Consultorio: odmawiając, trzeba długo się tłumaczyć.",
  "No es necesario que des muchas explicaciones.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u3a-write-reply",
  "express",
  "Znajomy napisał: „Uczę się hiszpańskiego od roku, rozumiem dużo, ale boję się mówić”. Napisz mu odpowiedź z radami.",
  "Sprawdź: jedna rada ogólna z bezokolicznikiem, co najmniej trzy z que + subjuntivo, jedna z yo que tú… albo podrías….",
  "¡Hola, Adam! Te entiendo muy bien, porque a mí me pasaba lo mismo. Es normal tener miedo, pero es importante practicar cada día. Te recomiendo que hables solo en casa: describe lo que haces mientras cocinas. También te aconsejo que busques a un español que quiera aprender polaco. Es mejor hablar con errores que no hablar, y es importante que no te rindas. Yo que tú grabaría un mensaje de voz a la semana y lo escucharía un mes después. Seguro que notas la diferencia. ¡Ánimo!",
  ["rada ogólna", "trzy rady z que + subjuntivo", "jedna łagodna rada", "zachęta na koniec"],
  60,
  140,
  10,
);
b.write(
  "es-b1-u3a-write-dialogue",
  "express",
  "Napisz dialog: ktoś narzeka, że nie starcza mu do pierwszego, a dwoje przyjaciół daje sprzeczne rady.",
  "Sprawdź: te recomiendo que…, es mejor que…, reakcja ya lo he intentado albo es que…, zabawne zakończenie.",
  "— No llego a fin de mes. — Te recomiendo que apuntes todos tus gastos. — ¡Qué aburrido! Es mejor que busques otro trabajo. — Ya lo he intentado. — Entonces es importante que cocines en casa. — ¿En casa? Lo mejor es que cenes en la mía: mi madre siempre hace comida para diez. — ¡Ese consejo sí que me gusta! ¿A qué hora voy?",
  ["dwie sprzeczne rady", "que + subjuntivo", "reakcja na radę", "zakończenie"],
  40,
  110,
  9,
);
console.log("B1 3A", b.save(), "unit 3 total", renumber(3, B1));

planImages([
  {
    asset: "b1-u3-advice.webp",
    prompt:
      "A tired young man asleep on a living room sofa with his mouth slightly open and dark circles under his eyes, several empty coffee cups on the table in front of him, next to him a young woman and another young man arguing cheerfully with lively hand gestures and not noticing he has fallen asleep, cosy apartment, daylight, humorous mood, photorealistic colour photograph, no text, no letters, no numbers, no logos on the cups",
  },
]);
