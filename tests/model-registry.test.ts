import { describe, expect, it, vi } from "vitest";
import { modelsFor, registeredModels } from "../eval/model-registry.js";
import { createSystemOneProvider } from "../eval/systemone-provider.js";
import { evaluationProvider } from "../eval/providers.js";
import { MODEL_IDS } from "../src/contracts/models.js";
import {
  createOpenRouterProvider,
  type OpenRouterDecisionModel,
} from "../src/providers/decider.js";
import type { DecisionPayload } from "../src/providers/types.js";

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
  answers: { pair: { type: "choice", choice: "yes", probabilities: { yes: 0.9, no: 0.1 } } },
  usage: { input_tokens: 102, output_tokens: 0 },
});
const signal = () => new AbortController().signal;
const respond = (model: string | undefined) =>
  vi.fn<typeof fetch>(async () => Response.json(result(model)));

describe("model registry", () => {
  it("has unique IDs", () => {
    const ids = registeredModels.map((model) => model.id);
    expect(ids).toEqual([...new Set(ids)]);
  });

  it("lists exactly the API catalog as hosted", () => {
    expect(
      modelsFor("hosted")
        .map((model) => model.id)
        .sort(),
    ).toEqual([...MODEL_IDS].sort());
  });

  it.each(registeredModels.filter((model) => model.backend !== "hosted"))(
    "does not expose $id in the API catalog",
    ({ id }) => {
      expect(MODEL_IDS as readonly string[]).not.toContain(id);
    },
  );

  it.each(modelsFor("hosted").filter((model) => model.openrouter))(
    "agrees with the production route for $id",
    async ({ id, url, reports, openrouter }) => {
      const send = respond(reports);
      const provider = createOpenRouterProvider({
        apiKey: "synthetic",
        model: id as OpenRouterDecisionModel,
        fetch: send,
      });
      expect(provider.id).toBe(openrouter!.providerId);
      await provider.classify(payload, signal());
      const [sentUrl, init] = send.mock.calls[0]!;
      expect(sentUrl).toBe(url);
      expect(JSON.parse(init!.body as string).provider).toEqual({
        ...(openrouter!.only && { only: openrouter!.only }),
        allow_fallbacks: false,
      });
    },
  );
});

describe.each(modelsFor("systemone"))(
  "System One evaluation route for $id",
  ({ id, url, keyEnv, reports }) => {
    const env = { [keyEnv]: "synthetic" };

    it("sends the payload to the registered endpoint", async () => {
      const send = respond(reports);
      const provider = createSystemOneProvider({ model: id, env, fetch: send });
      expect(await provider.classify(payload, signal())).toEqual(result(reports));
      const [sentUrl, init] = send.mock.calls[0]!;
      expect(sentUrl).toBe(url);
      expect(init?.redirect).toBe("manual");
      expect(JSON.parse(init?.body as string)).toEqual({ ...payload, model: id });
    });

    it.each([`${id}-other`, "unexpected", undefined])(
      "rejects a response reporting %s",
      async (identity) => {
        const provider = createSystemOneProvider({ model: id, env, fetch: respond(identity) });
        await expect(provider.classify(payload, signal())).rejects.toMatchObject({
          code: "provider_invalid_response",
        });
      },
    );

    it("keeps HTTP error bodies private and never retries", async () => {
      const send = vi.fn<typeof fetch>(
        async () => new Response("secret upstream body", { status: 402 }),
      );
      const provider = createSystemOneProvider({ model: id, env, fetch: send });
      await expect(provider.classify(payload, signal())).rejects.toMatchObject({
        code: "provider_invalid_response",
      });
      expect(send).toHaveBeenCalledTimes(1);
    });

    it(`requires ${keyEnv}`, async () => {
      await expect(evaluationProvider("systemone", {}, id)).rejects.toThrow(`Missing ${keyEnv}`);
      expect((await evaluationProvider("systemone", env, id))?.model).toBe(id);
    });
  },
);

describe("System One route selection", () => {
  it.each(["jev-preview", "subq-snap-latest", "jev-1.14.0", undefined])(
    "refuses %s",
    async (model) => {
      await expect(evaluationProvider("systemone", {}, model)).rejects.toThrow();
    },
  );
});
