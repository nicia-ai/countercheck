import { z } from "zod";
import type { DecisionPayload, DecisionProvider } from "../src/providers/types.js";
import { assertDecisionBodyFits, sendDecision } from "../src/providers/transport.js";
import {
  malformedProvider,
  payloadResponseSchema,
  validatePayloadResponse,
} from "../src/providers/response.js";

/** A System One endpoint that must report exactly the pinned model. No retries or fallbacks. */
export function createPinnedSystemOneProvider(config: {
  id: string;
  url: string;
  model: string;
  apiKey: string;
  fetch?: typeof fetch;
}): DecisionProvider {
  const { id, model } = config;
  const body = (payload: DecisionPayload) => ({ ...payload, model });
  const responseSchema = payloadResponseSchema.extend({ model: z.literal(model) });
  return {
    id,
    model,
    validateInput(payload) {
      assertDecisionBodyFits(body(payload));
    },
    async classify(payload, signal) {
      const raw = await sendDecision(
        config.fetch ?? fetch,
        config.url,
        config.apiKey,
        body(payload),
        signal,
      );
      const parsed = responseSchema.safeParse(raw);
      if (!parsed.success) throw malformedProvider();
      return validatePayloadResponse(parsed.data, payload);
    },
  };
}
