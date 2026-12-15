import { z } from "zod";
import type { DecisionPayload, DecisionProvider } from "../src/providers/types.js";
import { assertDecisionBodyFits, sendDecision } from "../src/providers/transport.js";
import {
  malformedProvider,
  payloadResponseSchema,
  validatePayloadResponse,
} from "../src/providers/response.js";

// Evaluation only. `subq-snap-latest` and retired IDs must not enter model comparisons.
export const subqModelSchema = z.enum(["subq-snap-1.3"]);
export type SubqModel = z.infer<typeof subqModelSchema>;
export const SUBQ_SYSTEMONE_URL = "https://api.subq.ai/v1/systemone";

export function createSubqProvider(config: {
  apiKey: string;
  model: SubqModel;
  fetch?: typeof fetch;
}): DecisionProvider {
  const model = subqModelSchema.parse(config.model);
  const body = (payload: DecisionPayload) => ({ ...payload, model });
  const responseSchema = payloadResponseSchema.extend({ model: z.literal(model) });
  return {
    id: "subq",
    model,
    validateInput(payload) {
      assertDecisionBodyFits(body(payload));
    },
    async classify(payload, signal) {
      const raw = await sendDecision(
        config.fetch ?? fetch,
        SUBQ_SYSTEMONE_URL,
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
