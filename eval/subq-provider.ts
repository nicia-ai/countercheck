import { z } from "zod";
import type { DecisionProvider } from "../src/providers/types.js";
import { createPinnedSystemOneProvider } from "./pinned-systemone-provider.js";

// Evaluation only. `subq-snap-latest` and retired IDs must not enter model comparisons.
export const subqModelSchema = z.enum(["subq-snap-1.3"]);
export type SubqModel = z.infer<typeof subqModelSchema>;
export const SUBQ_SYSTEMONE_URL = "https://api.subq.ai/v1/systemone";

export function createSubqProvider(config: {
  apiKey: string;
  model: SubqModel;
  fetch?: typeof fetch;
}): DecisionProvider {
  return createPinnedSystemOneProvider({
    ...config,
    id: "subq",
    url: SUBQ_SYSTEMONE_URL,
    model: subqModelSchema.parse(config.model),
  });
}
