<script lang="ts" setup>
import type { TurmaType } from '~~/shared/types/organization'

const props = defineProps<{ curso: TurmaType }>()
</script>


<template>
  <div>
    <NuxtImg :src="props.curso.imagem" :alt="props.curso.titulo" class="h-56 w-full object-cover lg:h-72" />
    <div class="p-6 md:p-8">
      <h2 class="text-3xl font-bold text-gray-800">{{ props.curso.titulo }}</h2>
      <p class="mt-4 leading-relaxed text-gray-600">{{ props.curso.descricao }}</p>

      <div class="mt-6 grid gap-4 sm:grid-cols-2">
        <div class="rounded-lg bg-gray-50 p-4">
          <span class="font-semibold text-orange-500">Início</span>
          <p class="mt-1 text-gray-700">{{ props.curso.inicio }}</p>
        </div>
        <div class="rounded-lg bg-gray-50 p-4">
          <span class="font-semibold text-orange-500">Término</span>
          <p class="mt-1 text-gray-700">{{ props.curso.fim }}</p>
        </div>
      </div>

      <div class="mt-6 space-y-5 text-sm text-gray-700">
        <div>
          <h3 class="font-bold text-gray-800">Horários</h3>
          <p class="mt-2 whitespace-pre-line leading-relaxed">{{ props.curso.horario }}</p>
        </div>
        <div v-if="props.curso.desconto">
          <h3 class="font-bold text-gray-800">Desconto</h3>
          <p class="mt-2">{{ props.curso.desconto }}</p>
        </div>
        <div v-if="props.curso.caracteristicas.length">
          <h3 class="font-bold text-gray-800">Características</h3>
          <ul class="mt-2 space-y-2">
            <li v-for="item in props.curso.caracteristicas" :key="item" class="flex gap-2">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
        <div v-if="props.curso.material">
          <h3 class="font-bold text-gray-800">Material</h3>
          <p class="mt-2">{{ props.curso.material }}</p>
        </div>
        <div v-if="props.curso.kit.length">
          <h3 class="font-bold text-gray-800">Kit</h3>
          <p class="mt-2">{{ props.curso.kit.join(', ') }}</p>
        </div>
        <div>
          <h3 class="font-bold text-gray-800">Documentos</h3>
          <p class="mt-2">{{ props.curso.documentos }}</p>
        </div>
      </div>
    </div>
  </div>
</template>