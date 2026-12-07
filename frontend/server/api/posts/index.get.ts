// http://localhost:9000/api/posts

import { blogFiltersSchema } from '~~/shared/schemas/post.schema'
import type { Post } from '~~/shared/types/posts'


export default defineEventHandler(async (event, ) => {
  const parsed = blogFiltersSchema.safeParse(getQuery(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Filtros de posts inválidos.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  try {
    return await $fetch<Post[]>(`${baseURL}/posts`, {
      query: parsed.data,
    })
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      const fetchError = error as { statusCode?: number; statusMessage?: string }
      throw createError({
        statusCode: fetchError.statusCode || 502,
        statusMessage: fetchError.statusMessage || 'Falha ao listar posts.',
      })
    }
    throw createError({ statusCode: 503, statusMessage: 'Serviço de posts indisponível.' })
  }
})