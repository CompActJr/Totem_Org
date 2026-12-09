<script lang="ts" setup>
const {
  unidadeAtual,
  cursosVisiveis,
  unidades,
  selecionarUnidade
} = useMatriculas();
</script>


<template>
    <div class="relative mx-auto mt-8 max-w-xl">
                <button type="button"
                    class="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-5 py-4 text-left text-lg text-gray-600 shadow-sm transition-all duration-300 hover:border-orange-400 hover:shadow-md"
                    aria-haspopup="dialog" :aria-expanded="cursosVisiveis" @click="cursosVisiveis = !cursosVisiveis">
                    <span>{{ unidadeAtual?.city ?? 'Unidade em que deseja estudar' }}</span>
                    <svg class="h-5 w-5 text-orange-500 transition-transform duration-300"
                        :class="cursosVisiveis ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2">
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </button>

                <div v-if="cursosVisiveis"
                    class="absolute z-30 mt-3 w-full rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <button v-for="unidade in unidades" :key="unidade.slug" type="button"
                            class="group rounded-lg border border-gray-200 p-3 text-center transition-all duration-300 hover:border-orange-400 hover:bg-orange-50"
                            @click="selecionarUnidade(unidade.slug)">
                            <NuxtImg :src="unidade.image" :alt="unidade.city"
                                class="h-24 w-full rounded-md object-cover" />
                            <span class="mt-3 block font-semibold text-gray-700 group-hover:text-orange-600">
                                {{ unidade.city }}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
</template>