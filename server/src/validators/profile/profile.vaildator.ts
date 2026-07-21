import { z } from "zod";

export const candidateProfileSchema = z.object({
    title: z.string().min(8, "Title must be at least 8 characters"),
    bio: z.string().min(10, "Bio must be at least 10 characters"),
    skills: z.array(z.string()).min(1, "At least one skill is required"),
    experienceYears: z.number().min(0, "Experience must be at least 0"),
    resumeUrl: z.url().optional(),
    imageUrl: z.url().optional()
});

export const employerProfileSchema = z.object({

    companyName: z.string().min(3, "Company name must be at least 3 characters"),
    website: z.url().optional(),
    industry: z.string().min(3, "Industry must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    logoUrl: z.url().optional(),
});

export type CandidateProfileInput = z.infer<typeof candidateProfileSchema>;
export type EmployerProfileInput = z.infer<typeof employerProfileSchema>;