import z from "zod";

export const uploadImageSchema = z.object({
  nome: z.string().trim().min(1).max(150),
  base64: z.string().trim().min(4),
});
