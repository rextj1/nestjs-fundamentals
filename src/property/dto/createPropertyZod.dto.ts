import z from "zod/v3";

export const createPropertySchema = z.object({
    name: z.string(),
    description: z.string().min(5),
    area: z.number().positive()
}).required()

export type CreatePropertyZodDto =z.infer<typeof createPropertySchema>;