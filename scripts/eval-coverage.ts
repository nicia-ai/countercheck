import { readFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { loadScreenConfig } from "../eval/measurement.js";
import { registeredModels } from "../eval/model-registry.js";

const config = await loadScreenConfig();
const measured = new Map<string, Set<string>>();
for (const cohort of config.cohorts)
  for (const source of cohort.sources)
    for (const line of gunzipSync(await readFile(source))
      .toString("utf8")
      .split("\n")) {
      if (!line) continue;
      const { model } = JSON.parse(line) as { model: string };
      measured.set(model, (measured.get(model) ?? new Set()).add(cohort.id));
    }

const current = registeredModels.filter((model) => model.status === "current");
const width = Math.max(...current.map((model) => model.id.length));
let gaps = 0;
for (const { id } of current) {
  const missing = config.cohorts.filter((cohort) => !measured.get(id)?.has(cohort.id));
  gaps += missing.length > 0 ? 1 : 0;
  const detail = missing.length
    ? `missing ${missing.map((cohort) => cohort.id).join(", ")}`
    : "measured";
  console.log(`${id.padEnd(width)}  ${detail}`);
}
console.log(`\n${current.length} current models, ${gaps} with missing cohorts.`);
