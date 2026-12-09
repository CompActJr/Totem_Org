<script lang="ts" setup>
import type { Organization, TurmaType } from '~~/shared/types/organization'
import AsideCursoInfo from './AsideCursoInfo.vue';
import AsideCursoForm from './AsideCursoForm.vue';

const props = defineProps<{ curso: TurmaType, unidade: Organization }>()
const emit = defineEmits<{ fechar: [] }>()

const fecharComEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('fechar')
}

onMounted(() => window.addEventListener('keydown', fecharComEscape))
onBeforeUnmount(() => window.removeEventListener('keydown', fecharComEscape))
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    @click.self="emit('fechar')"
  >
    <div class="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
      <button
        type="button"
        class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl text-gray-700 shadow-md transition-colors hover:text-orange-500"
        aria-label="Fechar"
        @click="emit('fechar')"
      >
        ×
      </button>
      <div class="grid lg:grid-cols-[1.15fr_.85fr]">
        <AsideCursoInfo :curso="props.curso" />
        <AsideCursoForm :curso="props.curso" :unidade="props.unidade" />
      </div>
    </div>
  </div>
</template>