import z from 'zod'
import type { Post } from '~~/shared/types/posts'

export default defineEventHandler(async (event) => {
  const id = z.coerce.number().int().positive().safeParse(getRouterParam(event, 'id'))
  if (!id.success) {
    throw createError({ statusCode: 400, statusMessage: 'O ID precisa ser um número válido.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  try {
    return await $fetch<Post>(`${baseURL}/posts/${id.data}`)
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      const fetchError = error as { statusCode?: number; statusMessage?: string }
      throw createError({
        statusCode: fetchError.statusCode || 502,
        statusMessage: fetchError.statusMessage || 'Falha ao consultar o post.',
      })
    }
    throw createError({ statusCode: 503, statusMessage: 'Serviço de posts indisponível.' })
  }
})
