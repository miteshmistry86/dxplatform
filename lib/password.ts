import { z } from "zod";

// Supabase Auth hashes passwords with bcrypt, which only uses the first 72 bytes.
export const PasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be at most 72 characters")
  .regex(/[a-z]/, "Password must include a lowercase letter")
  .regex(/[A-Z]/, "Password must include an uppercase letter")
  .regex(/\d/, "Password must include a number");

export const PASSWORD_HINT = "8+ characters with an uppercase letter, a lowercase letter and a number.";
