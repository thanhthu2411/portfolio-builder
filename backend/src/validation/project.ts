import { z } from 'zod';

function isHttpUrl(value: string): boolean {
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

const httpUrl = z
    .string()
    .trim()
    .max(2048, 'URL is too long')
    .refine(isHttpUrl, 'Must be a valid link starting with http:// or https://');

export const newProjectSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, 'Title is required')
        .max(100, 'Title must be 100 characters or less'),

    description: z
        .string()
        .trim()
        .max(2000, 'Description must be 2000 characters or less')
        .optional(),

    tags: z
        .array(
            z.string()
                .trim()
                .toLowerCase()
                .min(1, 'Tags cannot be empty')
                .max(30, 'Each tag must be 30 characters or less')
        )
        .max(10, 'Use at most 10 tags')
        .transform((tags) => [...new Set(tags)])   // remove duplicates
        .default([]),

    links: z.array(httpUrl).max(5, 'Use at most 5 links').default([]),

    imageUrl: httpUrl.optional(),
});

export type NewProjectInput = z.infer<typeof newProjectSchema>;