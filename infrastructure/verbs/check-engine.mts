/**
 * Known forms the engine must reproduce — checked on every generator run before anything is
 * written. Forms verified against the RAE/DLE conjugation tables.
 */
import { conjugate, type Tense, type VerbSpec } from "./conjugate.mts";
import { pronounce } from "./pronounce.mts";

type Expectation = [infinitive: string, tense: Tense | "gerundio" | "participio", forms: string];

const EXPECTED: Expectation[] = [
  ["hablar", "presente", "hablo hablas habla hablamos habláis hablan"],
  ["comer", "indefinido", "comí comiste comió comimos comisteis comieron"],
  ["vivir", "imperfecto", "vivía vivías vivía vivíamos vivíais vivían"],
  ["hablar", "subjuntivoImperfecto", "hablara hablaras hablara habláramos hablarais hablaran"],
  ["buscar", "indefinido", "busqué buscaste buscó buscamos buscasteis buscaron"],
  ["llegar", "subjuntivo", "llegue llegues llegue lleguemos lleguéis lleguen"],
  ["coger", "presente", "cojo coges coge cogemos cogéis cogen"],
  ["vencer", "subjuntivo", "venza venzas venza venzamos venzáis venzan"],
  ["distinguir", "presente", "distingo distingues distingue distinguimos distinguís distinguen"],
  [
    "distinguir",
    "indefinido",
    "distinguí distinguiste distinguió distinguimos distinguisteis distinguieron",
  ],
  ["ser", "subjuntivoImperfecto", "fuera fueras fuera fuéramos fuerais fueran"],
  ["ir", "imperativo", "- ve vaya vamos id vayan"],
  ["ir", "gerundio", "yendo"],
  ["estar", "indefinido", "estuve estuviste estuvo estuvimos estuvisteis estuvieron"],
  ["tener", "presente", "tengo tienes tiene tenemos tenéis tienen"],
  ["tener", "subjuntivo", "tenga tengas tenga tengamos tengáis tengan"],
  ["tener", "futuro", "tendré tendrás tendrá tendremos tendréis tendrán"],
  ["tener", "imperativo", "- ten tenga tengamos tened tengan"],
  ["hacer", "indefinido", "hice hiciste hizo hicimos hicisteis hicieron"],
  ["hacer", "participio", "hecho"],
  ["decir", "presente", "digo dices dice decimos decís dicen"],
  ["decir", "indefinido", "dije dijiste dijo dijimos dijisteis dijeron"],
  ["decir", "gerundio", "diciendo"],
  ["decir", "imperativo", "- di diga digamos decid digan"],
  ["poder", "presente", "puedo puedes puede podemos podéis pueden"],
  ["poder", "gerundio", "pudiendo"],
  ["querer", "condicional", "querría querrías querría querríamos querríais querrían"],
  ["saber", "presente", "sé sabes sabe sabemos sabéis saben"],
  ["saber", "subjuntivo", "sepa sepas sepa sepamos sepáis sepan"],
  ["venir", "indefinido", "vine viniste vino vinimos vinisteis vinieron"],
  ["venir", "gerundio", "viniendo"],
  ["dar", "subjuntivo", "dé des dé demos deis den"],
  ["ver", "subjuntivo", "vea veas vea veamos veáis vean"],
  ["ver", "imperfecto", "veía veías veía veíamos veíais veían"],
  ["traer", "indefinido", "traje trajiste trajo trajimos trajisteis trajeron"],
  ["traer", "gerundio", "trayendo"],
  ["caer", "indefinido", "caí caíste cayó caímos caísteis cayeron"],
  ["oír", "presente", "oigo oyes oye oímos oís oyen"],
  ["oír", "indefinido", "oí oíste oyó oímos oísteis oyeron"],
  ["oír", "futuro", "oiré oirás oirá oiremos oiréis oirán"],
  ["oír", "imperativo", "- oye oiga oigamos oíd oigan"],
  ["leer", "indefinido", "leí leíste leyó leímos leísteis leyeron"],
  ["leer", "participio", "leído"],
  ["construir", "presente", "construyo construyes construye construimos construís construyen"],
  [
    "construir",
    "indefinido",
    "construí construiste construyó construimos construisteis construyeron",
  ],
  ["construir", "subjuntivo", "construya construyas construya construyamos construyáis construyan"],
  ["construir", "participio", "construido"],
  ["pensar", "presente", "pienso piensas piensa pensamos pensáis piensan"],
  ["pensar", "subjuntivo", "piense pienses piense pensemos penséis piensen"],
  ["empezar", "indefinido", "empecé empezaste empezó empezamos empezasteis empezaron"],
  ["empezar", "subjuntivo", "empiece empieces empiece empecemos empecéis empiecen"],
  ["sentir", "indefinido", "sentí sentiste sintió sentimos sentisteis sintieron"],
  ["sentir", "subjuntivo", "sienta sientas sienta sintamos sintáis sientan"],
  ["sentir", "gerundio", "sintiendo"],
  ["dormir", "indefinido", "dormí dormiste durmió dormimos dormisteis durmieron"],
  ["dormir", "subjuntivo", "duerma duermas duerma durmamos durmáis duerman"],
  ["volver", "participio", "vuelto"],
  ["jugar", "presente", "juego juegas juega jugamos jugáis juegan"],
  ["jugar", "indefinido", "jugué jugaste jugó jugamos jugasteis jugaron"],
  ["pedir", "presente", "pido pides pide pedimos pedís piden"],
  ["pedir", "subjuntivo", "pida pidas pida pidamos pidáis pidan"],
  ["pedir", "subjuntivoImperfecto", "pidiera pidieras pidiera pidiéramos pidierais pidieran"],
  ["seguir", "presente", "sigo sigues sigue seguimos seguís siguen"],
  ["seguir", "subjuntivo", "siga sigas siga sigamos sigáis sigan"],
  ["seguir", "indefinido", "seguí seguiste siguió seguimos seguisteis siguieron"],
  ["elegir", "presente", "elijo eliges elige elegimos elegís eligen"],
  ["conocer", "presente", "conozco conoces conoce conocemos conocéis conocen"],
  ["conocer", "subjuntivo", "conozca conozcas conozca conozcamos conozcáis conozcan"],
  ["conducir", "indefinido", "conduje condujiste condujo condujimos condujisteis condujeron"],
  ["caber", "presente", "quepo cabes cabe cabemos cabéis caben"],
  ["enviar", "presente", "envío envías envía enviamos enviáis envían"],
  ["enviar", "subjuntivo", "envíe envíes envíe enviemos enviéis envíen"],
  ["continuar", "presente", "continúo continúas continúa continuamos continuáis continúan"],
  ["prohibir", "presente", "prohíbo prohíbes prohíbe prohibimos prohibís prohíben"],
  ["reír", "presente", "río ríes ríe reímos reís ríen"],
  ["reír", "participio", "reído"],
  ["adquirir", "presente", "adquiero adquieres adquiere adquirimos adquirís adquieren"],
  ["adquirir", "gerundio", "adquiriendo"],
  ["oler", "presente", "huelo hueles huele olemos oléis huelen"],
  ["proponer", "imperativo", "- propón proponga propongamos proponed propongan"],
  ["deshacer", "indefinido", "deshice deshiciste deshizo deshicimos deshicisteis deshicieron"],
  ["almorzar", "indefinido", "almorcé almorzaste almorzó almorzamos almorzasteis almorzaron"],
  [
    "hablar",
    "perfecto",
    "he hablado|has hablado|ha hablado|hemos hablado|habéis hablado|han hablado",
  ],
  ["hablar", "imperativoNegativo", "-|no hables|no hable|no hablemos|no habléis|no hablen"],
];

const PRONUNCIATION: [string, string][] = [
  ["hacer", "[aˈθeɾ]"],
  ["hago", "[ˈago]"],
  ["gracias", "[ˈgɾaθjas]"],
  ["estoy aprendiendo", "[esˈtoj apɾenˈdjendo]"],
  ["quiero", "[ˈkjeɾo]"],
  ["guerra", "[ˈgera]"],
  ["oír", "[oˈiɾ]"],
  ["leíste", "[leˈiste]"],
  ["construyo", "[konsˈtɾuʝo]"],
  ["conozco", "[koˈnoθko]"],
  ["ciudad", "[θjuˈdad]"],
  ["hay", "[aj]"],
  ["habéis", "[aˈbejs]"],
  ["llegué", "[ʝeˈge]"],
  ["actúo", "[akˈtuo]"],
  ["soñar", "[soˈɲaɾ]"],
  ["jugar", "[xuˈgaɾ]"],
  ["voy corriendo", "[boj koˈrjendo]"],
  ["examinar", "[eksamiˈnaɾ]"],
  ["no hables", "[no ˈables]"],
];

export function checkEngine(specs: readonly VerbSpec[]): void {
  const byInf = new Map(specs.map((s) => [s.inf, s]));
  const problems: string[] = [];
  for (const [inf, what, expected] of EXPECTED) {
    const spec = byInf.get(inf);
    if (!spec) {
      problems.push(`check refers to "${inf}", which is not in the verb lists`);
      continue;
    }
    const c = conjugate(spec);
    const actual =
      what === "gerundio" || what === "participio"
        ? [c[what]]
        : (c.tenses[what] ?? []).map((f) => f ?? "-");
    const wanted = expected.includes("|") ? expected.split("|") : expected.split(" ");
    if (actual.join("|") !== wanted.join("|")) {
      problems.push(`${inf} ${what}: expected ${wanted.join(", ")} — got ${actual.join(", ")}`);
    }
  }
  for (const [text, expected] of PRONUNCIATION) {
    const actual = pronounce(text);
    if (actual !== expected)
      problems.push(`pronounce("${text}"): expected ${expected}, got ${actual}`);
  }
  if (problems.length > 0) {
    throw new Error(`Verb engine check failed:\n  ${problems.join("\n  ")}`);
  }
}
