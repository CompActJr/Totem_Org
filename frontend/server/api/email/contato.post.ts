import { contatoSchema } from '~~/shared/schemas/email.schema'

export default defineEventHandler(async (event) => {
  const body = (await readValidatedBody(event, contatoSchema.safeParse)).data
  if (!body) {
    throw createError({ statusCode: 400, statusMessage: 'Dados do contato inválidos.' })
  }

  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  try {
    return await $fetch(`${baseURL}/emails/contato`, { method: 'POST', body })
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      const fetchError = error as { statusCode?: number; statusMessage?: string }
      throw createError({
        statusCode: fetchError.statusCode || 502,
        statusMessage: fetchError.statusMessage || 'Falha ao enviar o contato.',
      })
    }
    throw createError({ statusCode: 503, statusMessage: 'Serviço de e-mail indisponível.' })
  }
})
