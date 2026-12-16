/**
 * Known forms the Polish engine must reproduce — checked on every generator run before anything
 * is written. Forms as in the Słownik języka polskiego PWN / Wielki słownik języka polskiego.
 */
import { conjugateAspect, type AspectSpec } from "./conjugate-pl.mts";
import { pronounce } from "./pronounce-pl.mts";

type Expectation = [
  spec: AspectSpec,
  what: "present" | "past" | "imp" | "pp" | "cond",
  forms: string,
];

const A = (inf: string, o: Omit<AspectSpec, "inf"> = {}): AspectSpec => ({ inf, ...o });

const EXPECTED: Expectation[] = [
  [A("czytać"), "present", "czytam czytasz czyta czytamy czytacie czytają"],
  [A("czytać"), "imp", "czytaj"],
  [A("czytać"), "pp", "czytany"],
  [A("kupować"), "present", "kupuję kupujesz kupuje kupujemy kupujecie kupują"],
  [A("kupować"), "imp", "kupuj"],
  [A("kupować"), "past", "kupowałem / kupowałam|kupował / kupowała / kupowało|kupowali / kupowały"],
  [A("robić", { imp: "rób" }), "present", "robię robisz robi robimy robicie robią"],
  [A("prosić", { imp: "proś" }), "present", "proszę prosisz prosi prosimy prosicie proszą"],
  [A("prosić", { imp: "proś" }), "pp", "proszony"],
  [A("chodzić", { imp: "chodź" }), "present", "chodzę chodzisz chodzi chodzimy chodzicie chodzą"],
  [A("płacić"), "present", "płacę płacisz płaci płacimy płacicie płacą"],
  [A("płacić"), "imp", "płać"],
  [A("jeździć"), "present", "jeżdżę jeździsz jeździ jeździmy jeździcie jeżdżą"],
  [A("jeździć"), "imp", "jeźdź"],
  [A("czyścić"), "present", "czyszczę czyścisz czyści czyścimy czyścicie czyszczą"],
  [A("uczyć"), "present", "uczę uczysz uczy uczymy uczycie uczą"],
  [A("uczyć"), "imp", "ucz"],
  [A("widzieć"), "present", "widzę widzisz widzi widzimy widzicie widzą"],
  [A("widzieć"), "past", "widziałem / widziałam|widział / widziała / widziało|widzieli / widziały"],
  [A("słyszeć"), "present", "słyszę słyszysz słyszy słyszymy słyszycie słyszą"],
  [A("myśleć"), "present", "myślę myślisz myśli myślimy myślicie myślą"],
  [A("myśleć"), "past", "myślałem / myślałam|myślał / myślała / myślało|myśleli / myślały"],
  [A("musieć"), "present", "muszę musisz musi musimy musicie muszą"],
  [A("lecieć"), "imp", "leć"],
  [A("zmienić"), "imp", "zmień"],
  [A("zmienić"), "pp", "zmieniony"],
  [
    A("pisać", { pres: "piszę piszesz", imp: "pisz" }),
    "present",
    "piszę piszesz pisze piszemy piszecie piszą",
  ],
  [
    A("brać", { pres: "biorę bierzesz", imp: "bierz" }),
    "present",
    "biorę bierzesz bierze bierzemy bierzecie biorą",
  ],
  [
    A("rozumieć", { pres: "rozumiem rozumiesz" }),
    "present",
    "rozumiem rozumiesz rozumie rozumiemy rozumiecie rozumieją",
  ],
  [
    A("mieć", { pres: "mam masz", imp: "miej" }),
    "past",
    "miałem / miałam|miał / miała / miało|mieli / miały",
  ],
  [
    A("iść", { pres: "idę idziesz", past: "szedł szła szli szedłem", imp: "idź" }),
    "past",
    "szedłem / szłam|szedł / szła / szło|szli / szły",
  ],
  [
    A("móc", { pres: "mogę możesz", past: "mógł mogła mogli mogłem", imp: "-" }),
    "present",
    "mogę możesz może możemy możecie mogą",
  ],
  [
    A("móc", { pres: "mogę możesz", past: "mógł mogła mogli mogłem", imp: "-" }),
    "cond",
    "mógłbym / mogłabym|mógłby / mogłaby / mogłoby|mogliby / mogłyby",
  ],
  [
    A("wziąć", { pres: "wezmę weźmiesz", imp: "weź" }),
    "past",
    "wziąłem / wzięłam|wziął / wzięła / wzięło|wzięli / wzięły",
  ],
  [A("wziąć", { pres: "wezmę weźmiesz", imp: "weź" }), "pp", "wzięty"],
  [A("zamknąć", { pres: "zamknę zamkniesz", imp: "zamknij" }), "pp", "zamknięty"],
  [A("pić", { pres: "piję pijesz", imp: "pij" }), "pp", "pity"],
  [A("pisać", { pres: "piszę piszesz", imp: "pisz" }), "pp", "pisany"],
  [
    A("zrobić", { imp: "zrób" }),
    "cond",
    "zrobiłbym / zrobiłabym|zrobiłby / zrobiłaby / zrobiłoby|zrobiliby / zrobiłyby",
  ],
];

const PRONUNCIATIONS: [string, string][] = [
  ["robić", "[ˈrɔbit͡ɕ]"],
  ["zrobić", "[ˈzrɔbit͡ɕ]"],
  ["robiliśmy", "[rɔˈbiliɕmɨ]"],
  ["zrobiłabym", "[zrɔˈbiwabɨm]"],
  ["zrobiłbym", "[zrɔˈbiwbɨm]"],
  ["przyszedłem", "[pʂɨˈʂɛdwɛm]"],
  ["wziąć", "[vʑɔɲt͡ɕ]"],
  ["będę", "[ˈbɛndɛ]"],
  ["chcę", "[xt͡sɛ]"],
  ["idź", "[it͡ɕ]"],
  ["jeść", "[jɛɕt͡ɕ]"],
  ["się", "[ɕɛ]"],
  ["mówię", "[ˈmuvjɛ]"],
  ["biorę", "[ˈbjɔrɛ]"],
  ["dzwonię", "[ˈd͡zvɔɲɛ]"],
  ["podziękować", "[pɔd͡ʑɛŋˈkɔvat͡ɕ]"],
  ["przy", "[pʂɨ]"],
  ["robiony", "[rɔˈbjɔnɨ]"],
  ["zapłacić", "[zaˈpwat͡ɕit͡ɕ]"],
  ["wszystko", "[ˈfʂɨstkɔ]"],
  ["mógł", "[muɡw]"],
  ["czytają", "[t͡ʂɨˈtajɔ̃]"],
  ["mieliśmy", "[ˈmjɛliɕmɨ]"],
  ["chcielibyśmy", "[ˈxt͡ɕɛlibɨɕmɨ]"],
  ["będę robić / zrobię", "[ˈbɛndɛ ˈrɔbit͡ɕ / ˈzrɔbjɛ]"],
];

function render(spec: AspectSpec, what: Expectation[1]): string {
  const f = conjugateAspect(spec, "impf", what === "pp");
  const pick = (cells: (string[] | null)[]) =>
    [cells[0], cells[2], cells[5]].map((c) => c!.join(" / ")).join("|");
  switch (what) {
    case "present":
      return f.present.join(" ");
    case "past":
      return pick(f.past);
    case "cond":
      return pick(f.conditional);
    case "imp":
      return f.imperative[1]?.[0] ?? "-";
    case "pp":
      return f.passive ?? "-";
  }
}

export function checkPolishEngine(): void {
  const failures: string[] = [];
  for (const [spec, what, expected] of EXPECTED) {
    let got: string;
    try {
      got = render(spec, what);
    } catch (error) {
      got = String(error);
    }
    if (got !== expected)
      failures.push(`${spec.inf} ${what}: expected "${expected}", got "${got}"`);
  }
  for (const [text, expected] of PRONUNCIATIONS) {
    const got = pronounce(text);
    if (got !== expected) failures.push(`pronounce ${text}: expected ${expected}, got ${got}`);
  }
  if (failures.length > 0) {
    throw new Error(`The Polish engine is wrong:\n${failures.join("\n")}`);
  }
}
