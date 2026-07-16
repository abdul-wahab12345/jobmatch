import { ROLES } from "../../constants/roles.js";
import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(5, "Name must be at least 5 characters"),
    phone: z.string().regex(/^\+?\d{10,15}$/, "Phone number must be between 10 and 15 digits"),
    email: z.email({ error: "Invalid Email" }),
    role: z.enum(ROLES).optional(),
    password: z.string().min(8, "Password must be at least 8 characters")
});

export const loginSchema = z.object({
    email: z.email({ error: "Invalid Email" }),
    password: z.string().min(1, "Password is required!")
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;