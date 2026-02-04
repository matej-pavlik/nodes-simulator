import z from 'zod';

export const clientEnv = z.object({ VITE_API_URL: z.url() }).parse(import.meta.env);
