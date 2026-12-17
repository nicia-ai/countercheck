import { z } from "zod";
import registryFile from "./models.json" with { type: "json" };

const modelSchema = z.strictObject({
  id: z.string().min(1),
  name: z.string().min(1),
  status: z.enum(["current", "superseded", "retired", "held"]),
  backend: z.enum([
    "hosted",
    "systemone",
    "openrouter-candidate",
    "nace",
    "fastino",
    "clef",
    "none",
  ]),
  protocol: z.enum(["systemone", "workers-ai", "openai-decisions"]),
  url: z.url({ protocol: /^https$/ }),
  keyEnv: z.string().regex(/^[A-Z_]+$/),
  reports: z.string().min(1).optional(),
  openrouter: z
    .strictObject({
      providerId: z.string().min(1),
      only: z.array(z.string().min(1)).min(1).optional(),
    })
    .optional(),
});
export type RegisteredModel = z.infer<typeof modelSchema>;
export type ModelBackend = RegisteredModel["backend"];

export const registeredModels: readonly RegisteredModel[] = z
  .array(modelSchema)
  .parse(registryFile.models);

export function modelsFor(backend: ModelBackend): readonly RegisteredModel[] {
  return registeredModels.filter((model) => model.backend === backend);
}

export function modelIdSchema(backend: ModelBackend) {
  return z.enum(modelsFor(backend).map((model) => model.id));
}

export function registeredModel(backend: ModelBackend, id: unknown): RegisteredModel {
  const parsed = modelIdSchema(backend).parse(id);
  return modelsFor(backend).find((model) => model.id === parsed)!;
}
