// Kontrollerar att svenska och engelska översättningsfiler har exakt samma nycklar.
// Körs automatiskt före varje build ("prebuild" i package.json).
import { readFileSync } from "node:fs";

const load = (l) => JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
const keys = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

const sv = new Set(keys(load("sv")));
const en = new Set(keys(load("en")));
const missingInEn = [...sv].filter((k) => !en.has(k));
const missingInSv = [...en].filter((k) => !sv.has(k));

if (missingInEn.length || missingInSv.length) {
  console.error("Översättningarna skiljer sig åt:");
  if (missingInEn.length) console.error("  Saknas i en.json:", missingInEn.join(", "));
  if (missingInSv.length) console.error("  Saknas i sv.json:", missingInSv.join(", "));
  process.exit(1);
}
console.log(`Översättningar OK (${sv.size} nycklar).`);
