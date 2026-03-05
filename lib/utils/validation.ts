import { z } from "zod";

export const MovieInputSchema = z.object({
    imdbId: z.string()
        .nonempty("IMDb ID is required")
        .regex(/^tt\d{7,10}$/, "Invalid IMDb ID format (must start with 'tt' followed by 7+ digits)"),
});

export type MovieInput = z.infer<typeof MovieInputSchema>;
