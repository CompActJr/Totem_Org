// /api/organizations
import { organizationSlugSchema, organizationTypeSchema } from '~~/shared/schemas/organization.schema'
import type { Organization } from '~~/shared/types/organization'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const slug = organizationSlugSchema.safeParse(query.slug)
  const type = organizationTypeSchema.optional().safeParse(query.type)

  if (!slug.success) {
    throw createError({ statusCode: 400, statusMessage: 'Slug da unidade inválido.' })
  }

  if (query.type !== undefined && (!type.success || !type.data)) {
    throw createError({ statusCode: 400, statusMessage: 'Tipo da unidade inválido.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')
  const search = type.data ? `?type=${encodeURIComponent(type.data)}` : ''

  try {
    return await $fetch<Organization>(`${baseURL}/units/${encodeURIComponent(slug.data)}${search}`)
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