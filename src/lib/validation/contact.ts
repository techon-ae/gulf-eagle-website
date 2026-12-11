import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+()\d\s-]*$/, "Use digits, spaces, + ( ) and - only")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more (10+ characters)").max(5000),
  // Honeypot: real users never fill this hidden field.
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
