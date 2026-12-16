import { z } from "zod";
import { JEV_URL } from "../src/providers/jev.js";
import type { DecisionProvider } from "../src/providers/types.js";
import { createPinnedSystemOneProvider } from "./pinned-systemone-provider.js";

// Evaluation only. The hosted route stays on its own pin; `jev-preview` floats and is not accepted.
export const typesafeCandidateSchema = z.enum(["jev-1.16.0"]);
export type TypesafeCandidate = z.infer<typeof typesafeCandidateSchema>;

export function createTypesafeCandidateProvider(config: {
  apiKey: string;
  model: TypesafeCandidate;
  fetch?: typeof fetch;
}): DecisionProvider {
  return createPinnedSystemOneProvider({
    ...config,
    id: "typesafe",
    url: JEV_URL,
    model: typesafeCandidateSchema.parse(config.model),
  });
}
