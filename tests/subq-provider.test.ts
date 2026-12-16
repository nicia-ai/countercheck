import { describe, expect, it, vi } from "vitest";
import { createSubqProvider, subqModelSchema } from "../eval/subq-provider.js";
import { evaluationProvider } from "../eval/providers.js";
import { MODEL_IDS } from "../src/contracts/models.js";
import type { DecisionPayload } from "../src/providers/types.js";

const MODEL = "subq-snap-1.3";
const payload: DecisionPayload = {
  model: "caller-model-is-replaced",
  state: { claim: "Standard costs $49.", evidence: "Standard costs $79." },
  questions: {
    pair: {
      type: "choice",
      instructions: "Do they conflict?",
      criteria: { yes: "Conflict", no: "Compatible" },
    },
  },
};
const result = (model: string | undefined) => ({
  ...(model !== undefined && { model }),
  answers: {
    pair: {
      type: "choice",
      choice: "yes",
      probabilities: { yes: 0.9, no: 0.1 },
      confidence: 0.8,
    },
  },
  usage: { input_tokens: 102, output_tokens: 0 },
});
const signal = () => new AbortController().signal;

describe("SubQ evaluation adapter", () => {
  it("stays out of the API catalog and accepts only the pinned model", () => {
    expect(MODEL_IDS as readonly string[]).not.toContain(MODEL);
    expect(subqModelSchema.options).toEqual([MODEL]);
    expect(() => subqModelSchema.parse("subq-snap-latest")).toThrow();
  });

  it("sends the payload with the pinned model and validates the response", async () => {
    const send = vi.fn<typeof fetch>(async () => Response.json(result(MODEL)));
    const provider = createSubqProvider({ apiKey: "synthetic", model: MODEL, fetch: send });
    expect(provider).toMatchObject({ id: "subq", model: MODEL });
    expect(await provider.classify(payload, signal())).toEqual(result(MODEL));
    const [url, init] = send.mock.calls[0]!;
    expect(url).toBe("https://api.subq.ai/v1/systemone");
    expect(init?.redirect).toBe("manual");
    expect(JSON.parse(init?.body as string)).toEqual({ ...payload, model: MODEL });
  });

  it.each(["subq-snap-latest", "subq-snap-1.2", "unexpected", undefined])(
    "rejects missing or mismatched identity %s",
    async (identity) => {
      const send = vi.fn<typeof fetch>(async () => Response.json(result(identity)));
      await expect(
        createSubqProvider({ apiKey: "synthetic", model: MODEL, fetch: send }).classify(
          payload,
          signal(),
        ),
      ).rejects.toMatchObject({ code: "provider_invalid_response" });
    },
  );

  it("keeps HTTP error bodies private and never retries", async () => {
    const send = vi.fn<typeof fetch>(
      async () => new Response("secret upstream body", { status: 402 }),
    );
    await expect(
      createSubqProvider({ apiKey: "synthetic", model: MODEL, fetch: send }).classify(
        payload,
        signal(),
      ),
    ).rejects.toMatchObject({ code: "provider_invalid_response" });
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("requires its own credential and an explicit model", async () => {
    await expect(evaluationProvider("subq", {}, MODEL)).rejects.toThrow("Missing SUBQ_API_KEY");
    await expect(evaluationProvider("subq", { SUBQ_API_KEY: "synthetic" })).rejects.toThrow();
    expect((await evaluationProvider("subq", { SUBQ_API_KEY: "synthetic" }, MODEL))?.model).toBe(
      MODEL,
    );
  });
});
