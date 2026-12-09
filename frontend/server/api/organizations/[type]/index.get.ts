import { organizationTypeSchema } from '~~/shared/schemas/organization.schema'
import type { Organization } from '~~/shared/types/organization'

export default defineEventHandler(async (event) => {
  const type = organizationTypeSchema.safeParse(getRouterParam(event, 'type'))

  if (!type.success) {
    throw createError({ statusCode: 400, statusMessage: 'Tipo da unidade inválido.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  try {
    setResponseHeader(event, 'Cache-Control', 'public, max-age=300, s-maxage=900')
    return await $fetch<Organization[]>(`${baseURL}/units?type=${encodeURIComponent(type.data)}`)
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      const fetchError = error as { statusCode?: number; statusMessage?: string }
      throw createError({
        statusCode: fetchError.statusCode || 502,
        statusMessage: fetchError.statusMessage || 'Falha ao listar as unidades.',
      })
    }
    throw createError({ statusCode: 503, statusMessage: 'Serviço de unidades indisponível.' })
  }
})
