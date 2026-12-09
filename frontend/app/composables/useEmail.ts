import { agendamentoSchema, contatoSchema } from "~~/shared/schemas/email.schema"
import type { AgendamentoPayload, ContatoPayload } from "~~/shared/types/email"

export function useEmail() {
  async function enviarAgendamento(request: AgendamentoPayload) {
    const body = agendamentoSchema.parse(request)
    return await $fetch('/api/emails/matricula', {
      method: 'POST',
      body,
    })
  }

  async function enviarContato(request: ContatoPayload) {
    const body = contatoSchema.parse(request)
    return await $fetch('/api/emails/contato', {
      method: 'POST',
      body,
    })
  }

  return { enviarAgendamento, enviarContato }
}
