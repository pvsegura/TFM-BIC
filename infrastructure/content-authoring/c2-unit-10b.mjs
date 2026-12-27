// Spanish for Polish speakers — C2 unit 10B (La paella fugitiva: one event in five registers, police-report style,
// va y + verb, proceder a, dicho / el citado, hiding or showing the agent) exercises.
//   node infrastructure/content-authoring/c2-unit-10b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u10-paella.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(10, "es-c2-unit-10-registers", 400, C2);
// PERCIBIR
b.mc("es-c2-u10b-listen-what", "perceive", "Dialog: co się wydarzyło?", "Se me fue.", [
  "Wielka patelnia stoczyła się z rampy.",
  "Ktoś ukradł patelnię.",
  "Przypaliła się paella dla dwustu osób.",
]);
b.mc(
  "es-c2-u10b-listen-why",
  "perceive",
  "Dialog: dlaczego Carlos puścił patelnię?",
  "Un segundo.",
  ["Żeby pomachać szwagrowi", "Bo była gorąca", "Bo zadzwonił telefon"],
);
b.mc("es-c2-u10b-listen-damage", "perceive", "Dialog: co naprawdę ucierpiało?", "Panadería.", [
  "Markiza piekarni",
  "Samochód policji",
  "Noga szwagra",
]);
b.mc(
  "es-c2-u10b-listen-box",
  "perceive",
  "Dialog: na co „no tiene casilla” notatka?",
  "Formularz.",
  ["Na urażoną godność Carlosa", "Na godzinę zdarzenia", "Na nazwisko świadka"],
);
b.mc(
  "es-c2-u10b-listen-same",
  "perceive",
  "Dialog: co znaczy „Lo mismo, sí. Igual, no”?",
  "Treść i forma.",
  [
    "Fakty zostają, sposób mówienia się zmienia.",
    "Trzeba kłamać dziennikarzowi.",
    "Lepiej nic nie mówić.",
  ],
);
b.tf(
  "es-c2-u10b-listen-full",
  "perceive",
  "Wprowadzenie i dialog: patelnia była pełna ryżu.",
  "Pusta.",
  false,
);
// CONECTAR
b.match("es-c2-u10b-match-words", "connect", "Połącz słowo z definicją.", "Słownik komisariatu.", [
  ["atestado", "protokół policji"],
  ["compareciente", "osoba składająca oświadczenie"],
  ["vía pública", "ulica w języku urzędu"],
  ["toldo", "osłona nad witryną"],
]);
b.mc(
  "es-c2-u10b-manifestar",
  "connect",
  "La vecina manifiesta que no oyó nada. Co robi?",
  "W protokole.",
  ["Oświadcza", "Demonstruje na ulicy", "Zaprzecza faktom"],
);
b.mc("es-c2-u10b-lio", "connect", "¡La que se lió en la boda! Co usłyszymy dalej?", "Zapowiedź.", [
  "Opowieść o wielkim zamieszaniu",
  "Listę gości",
  "Nudny opis menu",
]);
b.mc(
  "es-c2-u10b-personal",
  "connect",
  "Sin daños personales. Co to znaczy?",
  "Fałszywy przyjaciel.",
  ["Nikt nie został ranny.", "Nikt się nie obraził.", "Nie zginęły rzeczy osobiste."],
);
// ESTRUCTURAR
b.mc("es-c2-u10b-proceder", "structure", "Se procedió ___ la zona.", "Czasownik i jego przyimek.", [
  "a cortar",
  "de cortar",
  "cortando",
]);
b.mc("es-c2-u10b-dicho", "structure", "___ vehículo carecía de seguro.", "Bez rodzajnika.", [
  "Dicho",
  "El dicho",
  "Dicha",
]);
b.mc(
  "es-c2-u10b-citado",
  "structure",
  "___ vivienda se hallaba vacía.",
  "Tu rodzajnik jest potrzebny.",
  ["La citada", "Citada", "El citado"],
);
b.mc("es-c2-u10b-hallarse", "structure", "El bolso se ___ bajo el asiento.", "Urzędowe estar.", [
  "hallaba",
  "estaba hallado",
  "era",
]);
b.mc(
  "es-c2-u10b-vay",
  "structure",
  "Estoy tan tranquilo, va y me ___ el jefe.",
  "Potoczna niespodzianka.",
  ["llama", "llamar", "llamara"],
);
b.mc("es-c2-u10b-agent", "structure", "Które zdanie całkiem ukrywa sprawcę?", "Szukaj osoby.", [
  "Se produjo una pérdida de control.",
  "Se me escapó.",
  "La solté sin querer.",
]);
b.mc("es-c2-u10b-apology", "structure", "Które przeprosiny przyjmie sąsiadka?", "Kto to zrobił?", [
  "Te he manchado la pared y mañana la pinto.",
  "Se ha producido una mancha en su pared.",
  "Las paredes, ya se sabe, se manchan.",
]);
b.mc(
  "es-c2-u10b-intruder",
  "structure",
  "Które słowo nie pasuje? „La patrulla se personó en el lugar y habló con el chaval”.",
  "Obcy świat.",
  ["chaval", "patrulla", "lugar"],
);
b.match("es-c2-u10b-match-register", "structure", "Połącz zdanie z rejestrem.", "Pięć głosów.", [
  ["Flipas: el perro se me comió la tarta.", "rozmowa ze znajomym"],
  ["El animal ingirió el alimento en su totalidad.", "protokół"],
  ["Un perro devora la tarta nupcial en plena boda.", "nagłówek"],
  ["Había una vez un perro que soñaba con merengue.", "bajka"],
]);
b.gap(
  "es-c2-u10b-gap-report",
  "structure",
  "Uzupełnij: sobre, personó, procedió.",
  "Protokół.",
  "___ las 9:15 horas se ___ una patrulla y se ___ a abrir la puerta.",
  [["Sobre"], ["personó"], ["procedió"]],
);
b.gap(
  "es-c2-u10b-gap-story",
  "structure",
  "Uzupełnij: érase, echó.",
  "Bajka.",
  "___ una vez un queso muy redondo que un día ___ a rodar.",
  [["Érase"], ["echó"]],
);
b.tf(
  "es-c2-u10b-levers",
  "structure",
  "Żeby zmienić rejestr, zwykle wystarczy podmienić jedno słowo na mądrzejsze.",
  "Cztery dźwignie naraz.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u10b-to-police",
  "transform",
  "Na język protokołu (personarse, una patrulla): Vino la poli.",
  "Se + czasownik na początku.",
  ["Se personó una patrulla."],
);
b.ta(
  "es-c2-u10b-to-proceder",
  "transform",
  "Zapisz z Se procedió a + bezokolicznik: Retiraron el objeto.",
  "Bezosobowo.",
  ["Se procedió a retirar el objeto."],
);
b.ta(
  "es-c2-u10b-to-colloquial",
  "transform",
  "Na potoczne, z se me i escapar: Perdí el control del perro.",
  "Podmiotem jest pies.",
  ["Se me escapó el perro.", "El perro se me escapó."],
);
b.ta(
  "es-c2-u10b-to-neutral",
  "transform",
  "Na neutralne, z nadie i resultar: No se registraron daños personales.",
  "Imiesłów herido.",
  ["Nadie resultó herido."],
);
b.ta(
  "es-c2-u10b-to-agent",
  "transform",
  "Ujawnij sprawcę (yo, pretérito perfecto, do przyjaciela, tu): Se ha roto el jarrón.",
  "Bez se.",
  ["He roto el jarrón.", "He roto tu jarrón.", "Yo he roto el jarrón."],
);
b.ta(
  "es-c2-u10b-fix-dicha",
  "transform",
  "Popraw: La dicha puerta se hallaba abierta.",
  "O jedno słowo mniej.",
  ["Dicha puerta se hallaba abierta."],
);
// SONAR
b.mc("es-c2-u10b-sound-report", "sound", "Jaka melodia pasuje do protokołu?", "Bez emocji.", [
  "Równa, z opadającymi końcami grup",
  "Skacząca, z długimi samogłoskami",
  "Kołysząca, z powtórzeniami",
]);
b.mc(
  "es-c2-u10b-sound-lio",
  "sound",
  "Którą samogłoskę przeciąga się w La que se lió?",
  "Akcent.",
  ["Końcowe ó", "Pierwsze a", "e w que"],
);
b.tf(
  "es-c2-u10b-sound-sorry",
  "sound",
  "Przeprosiny najlepiej wypowiedzieć szybko i bez pauz.",
  "Daj im wybrzmieć.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u10b-culture-blame",
  "culture",
  "Lektura: kto „zawinił” w wersji dla dzieci?",
  "Quería ver el mar.",
  ["Patelnia", "Szwagier", "Policjantka"],
);
b.mc("es-c2-u10b-culture-queneau", "culture", "Na czym polegają „Ejercicios de estilo”?", "99.", [
  "Jedna scena opowiedziana na wiele sposobów",
  "99 przepisów na paellę",
  "Zbiór protokołów policyjnych",
]);
b.tf(
  "es-c2-u10b-culture-pan",
  "culture",
  "Po walencku paella to także nazwa samego naczynia.",
  "Danie od patelni.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u10b-write-three",
  "express",
  "Fakty: wtorek, 8:40, winda, pies sąsiada, twoje drugie śniadanie, nikt nie ucierpiał. Opowiedz to trzy razy: wiadomość do przyjaciela, notatka administratora, początek bajki.",
  "Sprawdź: te same fakty, trzy różne czasowniki główne, żadnego obcego słowa.",
  "Tía, no te lo vas a creer. Me subo al ascensor con el bocata en la mano, entra el perro del quinto, me mira, lo miro, y va y se lo zampa. Entero. Con papel. ¡Y el dueño diciéndome que no hace nada! // El martes, sobre las 8:40 horas, en el ascensor del inmueble, un perro propiedad de un vecino de la quinta planta ingirió el almuerzo de otra residente. No hubo daños personales. Se recuerda que los animales deben viajar atados. // Érase una vez un perro que vivía en un quinto y nunca había probado el jamón. Una mañana, las puertas del castillo se abrieron y apareció una princesa con prisa y un tesoro envuelto en papel de plata.",
  ["trzy rejestry", "stałe fakty", "spójność"],
  80,
  200,
  15,
);
b.write(
  "es-c2-u10b-write-sorry",
  "express",
  "Zalałeś mieszkanie starszej sąsiadki. Administrator napisał: „Se ha producido una filtración”. Napisz do niej własny liścik: kto zawinił, co zrobisz i kiedy, jedno ciepłe zdanie.",
  "Sprawdź: „ja” w pierwszym zdaniu, konkretny termin, bez wymówek.",
  "Doña Elvira: he sido yo. Dejé el grifo abierto y me fui a comprar. Sé que tiene el techo del baño hecho un mapa y que ayer tuvo que poner cubos a medianoche. El jueves a las nueve va un pintor de confianza y lo pago yo, no el seguro. Mientras tanto, si quiere, use mi baño: le dejo la llave en el sobre. Lo siento mucho. Y gracias por llamar al timbre antes que a los bomberos. Carlos, el del cuarto",
  ["sprawca", "konkret", "ton"],
  45,
  130,
  9,
);
planImages([
  {
    asset: "c2-u10-paella.webp",
    prompt:
      "A giant empty paella pan two metres wide rolls on its edge down a gentle ramp into a sunny neighbourhood street party in Valencia, a man in his late forties in an apron runs after it with his arms outstretched, neighbours step aside laughing and surprised, a small bakery with a striped awning waits at the end of the street, bunting overhead, nobody in danger, dynamic comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 10B", b.save(), "unit 10 total", renumber(10, C2));
