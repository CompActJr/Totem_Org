<script setup lang="ts">
import type { FaqType } from '~~/shared/types/organization'
import { useOrganizations } from '~/composables/useOrganizations'
import Faq from './Faq.vue'

const props = defineProps<{
  faqs?: FaqType[]
}>()

const hasProvidedFaqs = computed(() => props.faqs !== undefined)
const open = ref(false)
const slug = ref<'santa-maria' | 'santa-rosa' | 'ijui'>('santa-maria')
const { data: organization, pending, error } = useOrganizations(slug, 'vestibulares')
const displayedFaqs = computed(() => hasProvidedFaqs.value ? props.faqs ?? [] : organization.value?.faqs ?? [])

const units = [
  { slug: 'santa-maria', label: 'Santa Maria' },
  { slug: 'santa-rosa', label: 'Santa Rosa' },
  { slug: 'ijui', label: 'Ijuí' },
] as const
</script>

<template>
  <section id="faqs" class="fixed bottom-4 right-4 z-60 flex flex-col items-end sm:bottom-5 sm:right-8">
    <Transition name="chat">
      <div
        v-if="open"
        class="mb-3 flex max-h-[min(70vh,36rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-2xl sm:w-96"
        aria-label="Perguntas frequentes"
      >
        <header class="shrink-0 bg-orange-500 px-5 py-4 text-white">
          <div class="flex items-start justify-between gap-3">
            <div>
              <slot name="faqHeader">

              </slot>
            </div>
            <button class="rounded-full p-1 text-xl leading-none hover:bg-white/15" aria-label="Fechar perguntas frequentes" @click="open = false">×</button>
          </div>
        </header>

        <div v-if="!hasProvidedFaqs" class="shrink-0 border-b border-orange-100 px-4 py-3">
          <label for="faq-unit" class="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">Escolha uma unidade</label>
          <select id="faq-unit" v-model="slug" class="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100">
            <option v-for="unit in units" :key="unit.slug" :value="unit.slug">{{ unit.label }}</option>
          </select>
        </div>

        <div class="min-h-0 overflow-y-auto px-4">
          <p v-if="!hasProvidedFaqs && pending" class="py-6 text-center text-sm text-gray-500">Carregando perguntas…</p>
          <p v-else-if="!hasProvidedFaqs && error" class="py-6 text-center text-sm text-gray-500">Não foi possível carregar as perguntas desta unidade.</p>
          <p v-else-if="displayedFaqs.length === 0" class="py-6 text-center text-sm text-gray-500">Ainda não há perguntas frequentes disponíveis.</p>
          <Faq v-for="faq in displayedFaqs" :key="faq._id" :faq="faq" class="py-4" />
        </div>
      </div>
    </Transition>

    <button
      class="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition hover:scale-105 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-200 sm:h-16 sm:w-16"
      :aria-expanded="open"
      aria-label="Abrir perguntas frequentes"
      @click="open = !open"
    >
      <svg v-if="!open" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="h-7 w-7" aria-hidden="true">
        <path d="M5 5.75A2.75 2.75 0 0 1 7.75 3h8.5A2.75 2.75 0 0 1 19 5.75v6.5A2.75 2.75 0 0 1 16.25 15H11l-4.5 4v-4.2A2.75 2.75 0 0 1 5 12.25v-6.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M8.5 7.5h7M8.5 10.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>
      <span v-else class="text-3xl leading-none" aria-hidden="true">×</span>
    </button>
  </section>
</template>

<style scoped>
.chat-enter-active,
.chat-leave-active {
  transition: opacity .2s ease, transform .2s ease;
}
.chat-enter-from,
.chat-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
