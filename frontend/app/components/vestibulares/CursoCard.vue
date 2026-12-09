<script setup lang="ts">
import Card from '~/components/ui/cards/Card.vue'
import type { TurmaType } from '~~/shared/types/organization'

const props = defineProps<{ curso: TurmaType }>()
const emit = defineEmits<{ abrir: [curso: TurmaType] }>()
</script>

<template>
  <Card
    class="group overflow-hidden p-0 border border-gray-100 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
  >
    <template #body>
      <NuxtImg
        :src="curso.imagem"
        :alt="curso.titulo"
        class="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div class="p-5 md:p-6">
        <h3 class="text-xl font-bold text-gray-800">{{ curso.titulo }}</h3>
        <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">{{ curso.descricao }}</p>
        <div class="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div class="rounded-lg bg-gray-50 px-3 py-2">
            <span class="block text-xs font-semibold uppercase text-orange-500">Início</span>
            <span class="mt-1 block text-gray-700">{{ curso.inicio }}</span>
          </div>
          <div class="rounded-lg bg-gray-50 px-3 py-2">
            <span class="block text-xs font-semibold uppercase text-orange-500">Até</span>
            <span class="mt-1 block text-gray-700">{{ curso.fim }}</span>
          </div>
        </div>
      </div>
    </template>
    <template #foot>
      <div class="px-5 pb-5 md:px-6 md:pb-6">
        <button
          type="button"
          class="w-full rounded-full bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm transition-all duration-300 hover:bg-orange-600 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
          @click="emit('abrir', curso)"
        >
          Saiba mais
        </button>
      </div>
    </template>
  </Card>
</template>
