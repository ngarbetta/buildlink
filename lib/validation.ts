import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(160),
  password: z.string().min(8).max(120),
  nativeLanguage: z.enum(["AR", "EN"])
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const translationInputSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  exampleSentence: z.string().min(1)
});

export const importContentSchema = z.object({
  type: z.enum(["OBJECT", "ACTION", "SITUATION", "RISK", "PHRASE", "SIGN"]),
  level: z.string().min(1).default("A1"),
  status: z.enum(["DRAFT", "REVIEW", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  category: z.string().min(1),
  pronunciation: z.string().optional(),
  safetyNote: z.string().optional(),
  translations: z.object({
    it: translationInputSchema,
    en: translationInputSchema,
    ar: translationInputSchema
  }),
  professions: z.array(z.string().min(1)).default([]),
  tags: z.array(z.string().min(1)).default([]),
  relatedTitles: z.array(z.string().min(1)).optional(),
  media: z
    .array(
      z.object({
        type: z.enum(["IMAGE", "VIDEO", "AUDIO"]),
        source: z.enum(["GENERATED", "OWNED", "STOCK", "EXTERNAL"]),
        url: z.string().min(1),
        externalUrl: z.string().optional(),
        license: z.string().optional(),
        attribution: z.string().optional(),
        generationPrompt: z.string().optional()
      })
    )
    .default([])
});

export const contentUpsertSchema = importContentSchema.extend({
  id: z.string().optional()
});

export const progressSchema = z.object({
  contentId: z.string().min(1),
  status: z.enum(["NEW", "VIEWED", "LEARNED"]).optional(),
  isFavourite: z.boolean().optional()
});
