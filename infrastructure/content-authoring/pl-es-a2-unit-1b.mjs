// Polish for Spanish speakers — A2 unit 1B (Już skończyłeś?) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-1b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(1, "pl-es-a2-unit-1-today", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u1b-listen-morning",
  "perceive",
  "Diálogo: ¿qué ha hecho Javier esta mañana?",
  "Dziś rano zarezerwowałem salę i skończyłem prezentację.",
  [
    "Ha reservado la sala y ha terminado la presentación.",
    "Ha reservado el hotel y la mesa.",
    "Ha enviado las facturas y ha llamado a Valencia.",
  ],
);
b.tf(
  "pl-es-a2-u1b-listen-program",
  "perceive",
  "Diálogo: los clientes ya han contestado al programa.",
  "Tak, już wysłałem. I już odpisali: wszystko w porządku.",
  true,
);
b.mc(
  "pl-es-a2-u1b-listen-hotel",
  "perceive",
  "Diálogo: ¿por qué Javier todavía no ha reservado el hotel?",
  "Dzwoniłem dwa razy, ale ciągle zajęte.",
  ["El teléfono siempre comunica.", "El hotel está lleno.", "La jefa no ha decidido."],
);
b.mc(
  "pl-es-a2-u1b-listen-dinner",
  "perceive",
  "Diálogo: ¿a qué hora es la cena con los clientes?",
  "Właśnie zarezerwowałem stolik… dla sześciu osób, na osiemnastą.",
  ["A las seis de la tarde (18:00).", "A las nueve de la noche.", "A las dos."],
);
b.tf(
  "pl-es-a2-u1b-listen-left",
  "perceive",
  "Diálogo: hoy Javier ha salido de la oficina a las seis.",
  "Dziś wyszedłem z biura o szesnastej.",
  false,
);
b.mc(
  "pl-es-a2-u1b-listen-bike",
  "perceive",
  "Diálogo: ¿qué se ha comprado Kasia esta tarde?",
  "A dziś po południu kupiłam rower!",
  ["Una bici.", "Un móvil nuevo.", "Entradas para un concierto."],
);
b.mc(
  "pl-es-a2-u1b-listen-early",
  "perceive",
  "Diálogo: ¿por qué Javier no quiere salir muy temprano?",
  "W tym miesiącu prawie codziennie wstawałem o szóstej.",
  [
    "Este mes se ha levantado a las seis casi cada día.",
    "No le gusta montar en bici.",
    "Por la mañana tiene una reunión.",
  ],
);
// CONECTAR
b.match(
  "pl-es-a2-u1b-match-office",
  "connect",
  "Une cada expresión con su traducción.",
  "Wysłać = enviar; podpisać = firmar; termin = el plazo.",
  [
    ["wysłać maila", "enviar un correo"],
    ["podpisać umowę", "firmar un contrato"],
    ["wydrukować dokument", "imprimir un documento"],
    ["termin", "el plazo"],
    ["zebranie", "la reunión"],
  ],
);
b.match(
  "pl-es-a2-u1b-match-time",
  "connect",
  "Une cada expresión de tiempo con su traducción.",
  "W tym + locativo: w tym tygodniu, w tym miesiącu, w tym roku.",
  [
    ["dziś rano", "esta mañana"],
    ["w tym tygodniu", "esta semana"],
    ["w tym roku", "este año"],
    ["ostatnio", "últimamente"],
  ],
);
b.mc(
  "pl-es-a2-u1b-mc-termin",
  "connect",
  "¿Qué significa termin en «termin oddania raportu»?",
  "Termin es un falso amigo: el plazo o la fecha, no «término».",
  ["El plazo.", "El final del informe.", "El término técnico."],
);
b.mc(
  "pl-es-a2-u1b-mc-zajete",
  "connect",
  "Llamas y el teléfono comunica. ¿Qué dices?",
  "Zajęte: la línea está ocupada.",
  ["Zajęte.", "Wolne.", "Zamknięte."],
);
b.ta(
  "pl-es-a2-u1b-ta-word-solve",
  "connect",
  "Escribe en polaco: resolver un problema.",
  "Rozwiązać problem.",
  ["rozwiązać problem"],
);
// ESTRUCTURAR
b.match(
  "pl-es-a2-u1b-match-pairs",
  "structure",
  "Une cada verbo imperfectivo con su pareja perfectiva.",
  "El perfectivo suele llevar prefijo: z-, na-, prze-, s-, za-.",
  [
    ["robić", "zrobić"],
    ["pisać", "napisać"],
    ["czytać", "przeczytać"],
    ["kończyć", "skończyć"],
    ["dzwonić", "zadzwonić"],
  ],
);
b.gap(
  "pl-es-a2-u1b-gap-done",
  "structure",
  "Completa con el pasado perfectivo (habla un hombre).",
  "Tarea terminada → perfectivo: wysłałem, skończyłem, kupiłem.",
  "Już ___ (wysłać) program. Dziś rano ___ (skończyć) prezentację. Wczoraj ___ (kupić) bilety.",
  [["wysłałem"], ["skończyłem"], ["kupiłem"]],
);
b.gap(
  "pl-es-a2-u1b-gap-woman",
  "structure",
  "Completa con el pasado perfectivo (habla una mujer).",
  "Mujer: -łam: napisałam, zarezerwowałam.",
  "Już ___ (napisać) maila i ___ (zarezerwować) salę.",
  [["napisałam"], ["zarezerwowałam"]],
);
b.mc(
  "pl-es-a2-u1b-mc-jeszcze",
  "structure",
  "Quieres decir «Todavía no he terminado el informe». ¿Qué eliges?",
  "Todavía no = jeszcze nie; ya no = już nie. Tras la negación, genitivo: raportu.",
  [
    "Jeszcze nie skończyłem raportu.",
    "Już nie skończyłem raportu.",
    "Jeszcze nie skończyłem raport.",
  ],
);
b.mc(
  "pl-es-a2-u1b-mc-wlasnie",
  "structure",
  "¿Qué frase significa «Acabo de llegar a casa» (habla una mujer)?",
  "Acabo de + infinitivo = właśnie + pasado perfectivo.",
  ["Właśnie wróciłam do domu.", "Właśnie wrócę do domu.", "Właśnie wracam do domu."],
);
b.mc(
  "pl-es-a2-u1b-mc-aspect",
  "structure",
  "El correo ya está terminado y enviado. ¿Qué dices?",
  "Resultado → perfectivo: napisałem, wysłałem.",
  [
    "Już napisałem i wysłałem maila.",
    "Już pisałem i wysyłałem maila.",
    "Już piszę i wysyłam maila.",
  ],
);
b.gap(
  "pl-es-a2-u1b-gap-imperfective",
  "structure",
  "Completa con el imperfectivo: actividad o repetición (habla un hombre).",
  "Dzwoniłem dwa razy (sin éxito); pracowałem toda la semana; wstawałem cada día.",
  "___ (dzwonić) dwa razy, ale było zajęte. W tym tygodniu dużo ___ (pracować). Codziennie ___ (wstawać) o szóstej.",
  [["Dzwoniłem"], ["pracowałem"], ["wstawałem"]],
);
b.gap(
  "pl-es-a2-u1b-gap-wyjsc",
  "structure",
  "Completa con el pasado de wyjść.",
  "Wyjść: wyszedłem (hombre), wyszłam (mujer), wyszli (grupo con hombres).",
  "Javier ___ z biura o szesnastej, Kasia ___ wcześniej, a klienci ___ o osiemnastej.",
  [["wyszedł"], ["wyszła"], ["wyszli"]],
);
b.order(
  "pl-es-a2-u1b-order-not-yet",
  "structure",
  "Ordena: Todavía no he reservado el hotel.",
  "Jeszcze nie + zarezerwowałem + hotelu (genitivo tras la negación).",
  ["Jeszcze", "nie", "zarezerwowałem", "hotelu."],
);
b.order(
  "pl-es-a2-u1b-order-just",
  "structure",
  "Ordena: Acabo de reservar una mesa para seis personas.",
  "Właśnie + zarezerwowałem + stolik + dla sześciu osób.",
  ["Właśnie", "zarezerwowałem", "stolik", "dla sześciu osób."],
);
// SONAR
b.mc(
  "pl-es-a2-u1b-sound-final-e",
  "sound",
  "¿Cómo suena normalmente napiszę?",
  "La ę final casi pierde la nasal: [napisze].",
  ["[napisze]", "[napiszen]", "[napiszon]"],
);
b.tf(
  "pl-es-a2-u1b-sound-final-a",
  "sound",
  "La ą final (piszą, idą) también pierde la nasal.",
  "No: la ą final se mantiene nasal, por eso piszę y piszą se distinguen.",
  false,
);
b.mc(
  "pl-es-a2-u1b-sound-sie",
  "sound",
  "¿Cómo suena się en el habla normal?",
  "Con la ę final como e: [śe].",
  ["[śe]", "[sie] con s española", "[śen]"],
);
// CULTURA
b.mc(
  "pl-es-a2-u1b-culture-hours",
  "culture",
  "Cultura: ¿qué horario tienen muchas oficinas en Polonia?",
  "De ocho a cuatro, con una pausa corta para comer algo.",
  ["De 8:00 a 16:00.", "De 10:00 a 19:00 con siesta.", "De 9:00 a 14:00 y de 17:00 a 20:00."],
);
b.mc(
  "pl-es-a2-u1b-culture-vocative",
  "culture",
  "Cultura: ¿cómo empieza un correo semiformal a la señora Anna?",
  "Con el nombre en vocativo: Dzień dobry, Pani Anno.",
  ["Dzień dobry, Pani Anno,", "Cześć Anna!", "Hej, Pani Anna,"],
);
b.tf(
  "pl-es-a2-u1b-culture-wigilia",
  "culture",
  "Cultura: la wigilia firmowa es una cena de Navidad con los compañeros de trabajo.",
  "Sí: en diciembre, con opłatek y buenos deseos.",
  true,
);
b.tf(
  "pl-es-a2-u1b-reading-invoices",
  "culture",
  "Lectura: Javier ha resuelto esta semana el problema de las facturas.",
  "Rozwiązałem też problem z fakturami z października.",
  true,
);
b.mc(
  "pl-es-a2-u1b-reading-room",
  "culture",
  "Lectura: ¿para cuándo ha reservado Javier la sala?",
  "Zarezerwowałem salę na poniedziałek na dziesiątą.",
  ["Para el lunes a las diez.", "Para el viernes a las cuatro.", "Para el martes a las nueve."],
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u1b-translate-sent",
  "transform",
  "Escribe en polaco (a una amiga): ¿Ya has enviado el correo?",
  "Wysłałaś już maila?",
  ["Wysłałaś już maila?", "Już wysłałaś maila?", "Czy wysłałaś już maila?"],
);
b.ta(
  "pl-es-a2-u1b-translate-not-yet",
  "transform",
  "Escribe en polaco (habla un hombre): Todavía no he terminado el informe.",
  "Jeszcze nie skończyłem raportu.",
  ["Jeszcze nie skończyłem raportu."],
);
b.ta(
  "pl-es-a2-u1b-translate-just",
  "transform",
  "Escribe en polaco (habla una mujer): Acabo de volver a casa.",
  "Właśnie wróciłam do domu.",
  ["Właśnie wróciłam do domu."],
);
b.ta(
  "pl-es-a2-u1b-translate-week",
  "transform",
  "Escribe en polaco (habla un hombre): Esta semana he trabajado mucho.",
  "W tym tygodniu dużo pracowałem.",
  [
    "W tym tygodniu dużo pracowałem.",
    "W tym tygodniu pracowałem dużo.",
    "Dużo pracowałem w tym tygodniu.",
  ],
);
b.ta(
  "pl-es-a2-u1b-translate-left",
  "transform",
  "Escribe en polaco (habla una mujer): Hoy he salido del trabajo a las cuatro.",
  "Dziś wyszłam z pracy o szesnastej.",
  [
    "Dziś wyszłam z pracy o szesnastej.",
    "Dzisiaj wyszłam z pracy o szesnastej.",
    "Dziś wyszłam z pracy o czwartej.",
  ],
);
// EXPRESAR
b.write(
  "pl-es-a2-u1b-write-email",
  "express",
  "Escribe un correo a tu jefe o a una compañera con el resumen de la semana: qué has hecho, qué todavía no y qué acabas de hacer.",
  "Comprueba: W tym tygodniu…, dziś rano…, już…, jeszcze nie… (genitivo), właśnie…, verbos perfectivos.",
  "Dzień dobry, Pani Ewo, w tym tygodniu przygotowałam ofertę i rozmawiałam z dostawcami. Dziś rano podpisałam umowę z firmą z Poznania. Jeszcze nie wydrukowałam dokumentów na zebranie, ale właśnie zarezerwowałam salę. Miłego weekendu! Lucía",
  ["tres cosas hechas (perfectivo)", "jeszcze nie", "właśnie", "expresiones con dziś / w tym"],
  30,
  100,
  8,
);
b.write(
  "pl-es-a2-u1b-write-day",
  "express",
  "Describe tu día de hoy desde la mañana: a qué hora te has levantado, qué has hecho por la mañana y por la tarde y qué no has hecho todavía.",
  "Dziś wstałem / wstałam…, rano…, po południu…, jeszcze nie…",
  "Dziś wstałem o siódmej i wziąłem prysznic. Rano pracowałem w domu i miałem dwa zebrania. Zjadłem obiad z siostrą, a po południu poszedłem do sklepu. Jeszcze nie zrobiłem kolacji i nie zadzwoniłem do mamy.",
  ["pasado en tu género", "rano / po południu", "jeszcze nie"],
  25,
  90,
  8,
);
console.log("1B", b.save(), "unit 1 total", renumber(1, PL));

planImages([
  {
    asset: "a2-pl-u1-office.webp",
    prompt:
      "a young man sitting at an office desk with a laptop shows a checklist on a sheet of paper to his middle-aged female boss who stands next to him holding a mug, bright modern office with plants and a big window, winter light, friendly mood, no text, no letters, no numbers, no signs, no labels, no logos, blank paper",
  },
]);
