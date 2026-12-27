import {z} from "zod";

export const RESERVED_USERNAMES = ['login', 'signup', 'logout', 'settings', 'projects', 'api', 'admin', 'new', 'about', 'contact', 'dashboard']

export const registerSchema = z.object({
    username: z.string().trim().toLowerCase()
                .min(3, "Username must be at least 3 characters") 
                .max(20, "Username must be at most 20 characters")
        .regex(/^[a-z0-9-]+$/,
            "Username can only contain lowercase letters, numbers, and hyphens")
        .refine(
            (val) => !RESERVED_USERNAMES.includes(val as (typeof RESERVED_USERNAMES)[number]),
            "That username is reserved"
        )
    /* trim, lowercase, 3-20 chars, regex letters/numbers/hyphen, not in RESERVED_USERNAMES */,
    email: z.string().trim().toLowerCase().email("Please enter a valid email") /* trim, lowercase, valid email */,
    password: z.string().min(8, "Password must be at least 8 characters") /* min 8 chars */,
})

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters")
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>