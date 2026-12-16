import { createOpenRouterRouteProvider } from "../src/providers/decider.js";
import type { DecisionProvider } from "../src/providers/types.js";
import { modelIdSchema, registeredModel } from "./model-registry.js";

// Evaluation only. Measuring a candidate here does not add it to the API catalog.
export const openRouterCandidateSchema = modelIdSchema("openrouter-candidate");

export function openRouterCandidateRoute(id: unknown) {
  const { id: model, reports, openrouter } = registeredModel("openrouter-candidate", id);
  if (!reports || !openrouter?.only)
    throw new Error(`${model} needs a reviewed snapshot and provider pin in eval/models.json`);
  return { model, reportedSnapshot: reports, ...openrouter, only: openrouter.only };
}

export function createOpenRouterCandidateProvider(config: {
  apiKey: string;
  model: unknown;
  fetch?: typeof fetch;
}): DecisionProvider {
  return createOpenRouterRouteProvider({
    ...config,
    route: openRouterCandidateRoute(config.model),
  });
}
