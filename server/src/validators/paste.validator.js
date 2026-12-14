import { z } from "zod";

export const createPasteSchema = z.object({
  body: z
    .object({
      content: z
        .string()
        .min(1, "Paste content is required")
        .refine(
          (value) => value.trim().length > 0,
          "Paste content cannot contain only whitespace",
        ),

      ttl: z
        .number()
        .int("TTL must be an integer")
        .positive("TTL must be greater than zero")
        .optional(),

      maxViews: z
        .number()
        .int("Maximum views must be an integer")
        .positive("Maximum views must be greater than zero")
        .optional(),
    })
    .strict(),

  params: z.object({}),
  query: z.object({}),
});
