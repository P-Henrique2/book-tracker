import { z } from "zod";

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(24, "Username must be 24 characters or fewer")
      .regex(/^[a-z0-9_]+$/, "Lowercase letters, numbers, and underscores only"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
  })
  .strict();

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const manualBookSchema = z.object({
  title: z.string().min(1, "Title is required").max(300),
  author: z.string().min(1, "Author is required").max(200),
  coverUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  pageCount: z.coerce.number().int().positive().optional(),
  description: z.string().max(2000).optional(),
});

export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  text: z.string().min(1, "Write something before saving").max(5000),
});

export const bookEntrySchema = z.object({
  status: z.enum(["WANT_TO_READ", "CURRENTLY_READING", "READ"]),
  isPublic: z.boolean().default(false),
});
