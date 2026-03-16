import { z } from "zod";

// --- Post schemas ---

export const createPostSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(200, "Title must be 200 characters or less"),
  content: z
    .string()
    .trim()
    .min(1, "Content is required")
    .max(10000, "Content must be 10,000 characters or less"),
});

export const updatePostSchema = createPostSchema;

// --- Auth schemas ---

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .max(100, "Name must be 100 characters or less")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
