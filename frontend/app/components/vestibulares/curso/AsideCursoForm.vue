<script lang="ts" setup>
import type { Organization, TurmaType } from '~~/shared/types/organization'

const props = defineProps<{ curso: TurmaType, unidade: Organization }>()
const {
  formDraft,
  enviarMatricula,
  enviando,
  mensagemEnvio,
} = useMatriculas()

const submit = () => enviarMatricula(props.unidade, props.curso)
</script>

<template>
  <aside class="border-t border-gray-100 bg-gray-50 p-6 md:p-8 lg:border-l lg:border-t-0">
    <p class="text-sm font-semibold uppercase tracking-widest text-orange-500">Pré-matrícula</p>
    <h2 class="mt-2 text-2xl font-bold text-gray-800">Matricule-se</h2>
    <p class="mt-2 text-sm text-gray-600">
      Unidade {{ props.unidade.city }} · {{ props.curso.titulo }}
    </p>

    <form class="mt-6 space-y-4" @submit.prevent="submit">
      <div>
        <label class="mb-2 block text-sm font-semibold text-gray-700" for="nome">Nome</label>
        <input id="nome" v-model="formDraft.nome" type="text" required class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
      </div>
      <div>
        <label class="mb-2 block text-sm font-semibold text-gray-700" for="email">E-mail</label>
        <input id="email" v-model="formDraft.email" type="email" required class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
      </div>
      <div>
        <label class="mb-2 block text-sm font-semibold text-gray-700" for="whatsapp">WhatsApp</label>
        <input id="whatsapp" v-model="formDraft.whatsapp" type="tel" required class="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
      </div>

      <p v-if="mensagemEnvio" class="rounded-lg bg-white px-4 py-3 text-sm text-gray-700">
        {{ mensagemEnvio }}
      </p>

      <button type="submit" :disabled="enviando" class="w-full rounded-full bg-orange-500 px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:bg-orange-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60">
        {{ enviando ? 'Enviando...' : 'Matricule-se' }}
      </button>
    </form>
  </aside>
</template>