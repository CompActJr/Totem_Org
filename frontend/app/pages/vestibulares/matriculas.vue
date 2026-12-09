<script setup lang="ts">
import Grid from '~/components/ui/cards/Grid.vue'
import CursoCard from '~/components/vestibulares/CursoCard.vue'
import SectionMatricula from './SectionMatricula.vue';
import PopUpCurso from '~/components/vestibulares/curso/PopUpCurso.vue';
import ChoiceCursos from '~/components/vestibulares/curso/ChoiceCursos.vue';

definePageMeta({ layout: 'vestibulares' })

const {
    fecharModal,
    cursoSelecionado,
    unidadeAtual,
    cursos,
} = useMatriculas();

</script>

<template>
    <SectionMatricula />
    <section class="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div class="mx-auto max-w-5xl text-center">
            <h2 class="text-xl font-light uppercase leading-tight text-gray-800 md:text-3xl">
                Seu foco é o Enem, UFRGS ou vestibulares das universidades particulares?
                Seu sonho é passar em Medicina?
            </h2>
            <p class="mx-auto pt-8  text-base leading-relaxed text-gray-600 md:text-lg">
                Escolha uma unidade para conferir todas as turmas disponíveis e encontrar o curso ideal para você.
            </p>

            <ChoiceCursos/>

            <p v-if="unidadeAtual" class="mt-6 text-sm font-semibold uppercase tracking-widest text-orange-500">
                Unidade selecionada: {{ unidadeAtual.city }}
            </p>
        </div>

        <div v-if="unidadeAtual" class="mt-10">
            <Grid>
                <CursoCard v-for="curso in cursos" :key="curso._id" :curso="curso" @abrir="cursoSelecionado = $event" />
            </Grid>
        </div>
    </section>

    <PopUpCurso
        v-if="cursoSelecionado && unidadeAtual"
        :curso="cursoSelecionado"
        :unidade="unidadeAtual"
        @fechar="fecharModal"
    />
</template>
