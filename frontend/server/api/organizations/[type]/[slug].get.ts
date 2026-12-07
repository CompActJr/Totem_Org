import { organizationSlugSchema, organizationTypeSchema } from '~~/shared/schemas/organization.schema'
import type { Organization } from '~~/shared/types/organization'

export default defineEventHandler(async (event) => {
  const type = organizationTypeSchema.safeParse(getRouterParam(event, 'type'))
  const slug = organizationSlugSchema.safeParse(getRouterParam(event, 'slug'))

  if (!type.success || !slug.success) {
    throw createError({ statusCode: 400, statusMessage: 'Tipo ou slug da unidade inválido.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  try {
    return await $fetch<Organization>(`${baseURL}/units/${type.data}/${encodeURIComponent(slug.data)}`)
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      const fetchError = error as { statusCode?: number; statusMessage?: string }
      throw createError({
        statusCode: fetchError.statusCode || 502,
        statusMessage: fetchError.statusMessage || 'Falha ao consultar a unidade.',
      })
    }
    throw createError({ statusCode: 503, statusMessage: 'Serviço de unidades indisponível.' })
  }
})
