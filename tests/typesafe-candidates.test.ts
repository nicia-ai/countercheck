import { describe, expect, it, vi } from "vitest";
import {
  createTypesafeCandidateProvider,
  typesafeCandidateSchema,
} from "../eval/typesafe-candidates.js";
import { evaluationProvider } from "../eval/providers.js";
import { MODEL_IDS } from "../src/contracts/models.js";
import { JEV_URL } from "../src/providers/jev.js";
import type { DecisionPayload } from "../src/providers/types.js";

const MODEL = "jev-1.16.0";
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

describe("TypeSafe candidate evaluation adapter", () => {
  it("stays out of the API catalog and refuses the floating preview alias", () => {
    expect(MODEL_IDS as readonly string[]).not.toContain(MODEL);
    expect(typesafeCandidateSchema.options).toEqual([MODEL]);
    expect(() => typesafeCandidateSchema.parse("jev-preview")).toThrow();
  });

  it("sends the payload to TypeSafe with the pinned candidate", async () => {
    const send = vi.fn<typeof fetch>(async () => Response.json(result(MODEL)));
    const provider = createTypesafeCandidateProvider({
      apiKey: "synthetic",
      model: MODEL,
      fetch: send,
    });
    expect(provider).toMatchObject({ id: "typesafe", model: MODEL });
    expect(await provider.classify(payload, signal())).toEqual(result(MODEL));
    const [url, init] = send.mock.calls[0]!;
    expect(url).toBe(JEV_URL);
    expect(JSON.parse(init?.body as string)).toEqual({ ...payload, model: MODEL });
  });

  it.each(["jev-preview", "jev-1.14.0", "jev-1.16.1", undefined])(
    "rejects missing or mismatched identity %s",
    async (identity) => {
      const send = vi.fn<typeof fetch>(async () => Response.json(result(identity)));
      await expect(
        createTypesafeCandidateProvider({
          apiKey: "synthetic",
          model: MODEL,
          fetch: send,
        }).classify(payload, signal()),
      ).rejects.toMatchObject({ code: "provider_invalid_response" });
    },
  );

  it("requires the TypeSafe credential and an explicit model", async () => {
    await expect(evaluationProvider("typesafe-candidate", {}, MODEL)).rejects.toThrow(
      "Missing TYPESAFE_API_KEY",
    );
    const env = { TYPESAFE_API_KEY: "synthetic" };
    await expect(evaluationProvider("typesafe-candidate", env)).rejects.toThrow();
    expect((await evaluationProvider("typesafe-candidate", env, MODEL))?.model).toBe(MODEL);
  });
});
