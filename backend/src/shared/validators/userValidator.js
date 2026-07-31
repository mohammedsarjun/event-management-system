import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(15, "Name cannot exceed 15 characters"),
});
