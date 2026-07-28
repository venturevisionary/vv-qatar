import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(100),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
