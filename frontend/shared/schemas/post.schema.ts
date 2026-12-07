import z from "zod";

export const createPostSchema = z.object({
  titulo: z.string().trim().min(1).max(200),
  resumo: z.string().trim().min(1).max(500),
  conteudo: z.string().trim().min(1).max(50_000),
  imagemUrl: z.string().trim().min(1).max(500).optional(),
  ativo: z.boolean(),
  destaque: z.boolean(),
  autor: z.string().trim().min(1).max(150),
  categoria: z.string().trim().min(1).max(100),
  unidades: z.array(z.string().trim().min(1).max(100)).min(1),
})

export type CreatePostSchema = z.infer<typeof createPostSchema>

export const updatePostSchema = createPostSchema.optional();

export type UpdatePostSchema = z.infer<typeof updatePostSchema>;

export const idSchema = z.coerce.number().int().positive();

export const blogFiltersSchema = z.object({
  categoria: z.string().trim().min(1).max(100).optional(),
  destaque: z.preprocess(
    (value) => value === 'true' ? true : value === 'false' ? false : undefined,
    z.boolean().optional(),
  ),
  ativo: z.preprocess(
    (value) => value === 'true' ? true : value === 'false' ? false : undefined,
    z.boolean().optional(),
  ),
  unidades: z.preprocess(
    (value) => Array.isArray(value)
      ? value
      : typeof value === 'string'
        ? value.split(',').map((slug) => slug.trim()).filter(Boolean)
        : undefined,
    z.array(z.enum(['ijui', 'cachoeira-do-sul', 'cruz-alta', 'santa-maria', 'santa-rosa'])).min(1).optional(),
  ),
})

export type BlogFiltersSchema = z.infer<typeof blogFiltersSchema>