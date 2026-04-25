import { z } from "zod";

export const leadSchema = z.object({
    name: z.string().min(2, "Name must have at least 2 characters"),
    workEmail: z.string().email("Please enter a valid work email"),
    company: z.string().min(2, "Company must have at least 2 characters"),
    websiteUrl: z.string().url("Please enter a valid website URL"),
    goal: z.enum([
      "more-leads",
      "better-follow-up",
      "higher-conversion",
      "better-automation",
    ]),
});

export type LeadSchema = z.infer<typeof leadSchema>;