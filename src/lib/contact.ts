import { z } from "zod";

// The same rules as the API, so mistakes show before anything is sent
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name must be 60 characters or less"),
  email: z.string().trim().pipe(z.email("Enter a valid email")),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message must be 1000 characters or less"),
});

export type ContactValues = z.infer<typeof contactSchema>;
