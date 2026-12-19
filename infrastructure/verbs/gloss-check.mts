/** Lists every Spanish verb whose Polish gloss cannot be derived yet. Offline only. */
import { glossForVerb } from "./gloss-pl.mts";
import { IRREGULAR, REGULAR } from "./verbs-es.source.mts";

let failures = 0;
for (const spec of [...IRREGULAR, ...REGULAR]) {
  try {
    glossForVerb(spec.inf, spec.pl);
  } catch (error) {
    failures += 1;
    console.log(`${spec.inf} (${spec.pl}): ${String(error)}`);
  }
}
console.log(`${failures} of ${IRREGULAR.length + REGULAR.length} need an override`);
