import { z } from 'zod';

// NOTE: This ensures type-safe environment variables
export const env = z
  .object({
    SERVER_PORT: z.coerce.number(),
  })
  .parse(process.env);
