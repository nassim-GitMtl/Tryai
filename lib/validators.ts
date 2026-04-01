import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["ORGANIZER", "PARTICIPANT"])
});

export const eventSchema = z.object({
  title: z.string().min(3),
  summary: z.string().min(10),
  description: z.string().min(20),
  city: z.string().min(2),
  address: z.string().min(5),
  category: z.string().min(2),
  tags: z.string().optional(),
  image: z.string().optional(),
  capacity: z.coerce.number().int().positive(),
  price: z.coerce.number().nonnegative(),
  publicationFee: z.coerce.number().positive(),
  startsAt: z.string(),
  endsAt: z.string()
});
