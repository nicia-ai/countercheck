import { z } from "zod";
import type { DecisionPayload, DecisionProvider } from "../src/providers/types.js";
import { assertDecisionBodyFits, sendDecision } from "../src/providers/transport.js";
import {
  malformedProvider,
  payloadResponseSchema,
  validatePayloadResponse,
} from "../src/providers/response.js";
import { registeredModel } from "./model-registry.js";

type Credentials = Readonly<Record<string, string | undefined>>;

/**
 * Evaluation-only System One models from eval/models.json. The response must report exactly the
 * registered model, so aliases cannot enter a comparison. No retries or fallbacks.
 */
export function createSystemOneProvider(config: {
  model: unknown;
  env: Credentials;
  fetch?: typeof fetch;
}): DecisionProvider {
  const { id: model, url, keyEnv, reports } = registeredModel("systemone", config.model);
  const apiKey = config.env[keyEnv];
  if (!apiKey) throw new Error(`Missing ${keyEnv}`);
  if (!reports) throw new Error(`${model} needs a reported model ID in eval/models.json`);
  const body = (payload: DecisionPayload) => ({ ...payload, model });
  const responseSchema = payloadResponseSchema.extend({ model: z.literal(reports) });
  return {
    id: "systemone",
    model,
    validateInput(payload) {
      assertDecisionBodyFits(body(payload));
    },
    async classify(payload, signal) {
      const raw = await sendDecision(config.fetch ?? fetch, url, apiKey, body(payload), signal);
      const parsed = responseSchema.safeParse(raw);
      if (!parsed.success) throw malformedProvider();
      return validatePayloadResponse(parsed.data, payload);
    },
  };
}
