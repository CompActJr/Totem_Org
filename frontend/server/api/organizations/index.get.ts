import { organizationSlugSchema, organizationTypeSchema } from '~~/shared/schemas/organization.schema'
import type { Organization } from '~~/shared/types/organization'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const type = organizationTypeSchema.safeParse(query.type)

  if (!type.success) {
    throw createError({ statusCode: 400, statusMessage: 'Tipo da unidade inválido.' })
  }

  const slug = query.slug === undefined
    ? undefined
    : organizationSlugSchema.safeParse(query.slug)

  if (slug && !slug.success) {
    throw createError({ statusCode: 400, statusMessage: 'Slug da unidade inválido.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  try {
    if (slug?.success) {
      return await $fetch<Organization>(
        `${baseURL}/units/${encodeURIComponent(type.data)}/${encodeURIComponent(slug.data)}`,
      )
    }

    setResponseHeader(event, 'Cache-Control', 'public, max-age=300, s-maxage=900')
    return await $fetch<Organization[]>(
      `${baseURL}/units?type=${encodeURIComponent(type.data)}`,
    )
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      const fetchError = error as { statusCode?: number; statusMessage?: string }
      throw createError({
        statusCode: fetchError.statusCode || 502,
        statusMessage: fetchError.statusMessage || 'Falha ao consultar as unidades.',
      })
    }
    throw createError({ statusCode: 503, statusMessage: 'Serviço de unidades indisponível.' })
  }
})