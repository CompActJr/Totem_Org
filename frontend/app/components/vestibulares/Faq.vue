<script lang="ts" setup>

const props = defineProps<{
    faq: FaqType
    class?: string
}>()


const faqClass = computed(() =>
    cn(
        "flex w-full items-center justify-between py-8 px-4 text-left transition-colors hover:bg-white",
        props.class,
    ),
);

const opened = ref<number | null>(0)

const toggle = (id: number) => {
    opened.value = opened.value === id ? null : id
}

</script>

<template>
    <div class="border-b border-white">
        <button :class="faqClass"
            @click="toggle(faq._id)">
            <h3 class="pr-8 text-lg font-semibold text-gray-900"> {{ faq.question }} </h3>
            <span class="text-3xl font-light text-orange-500 transition-transform duration-300"
                :class="opened === faq._id && 'rotate-45'">
                +
            </span>

        </button>

        <Transition name="faq">
            <div v-if="opened === faq._id" class="overflow-hidden pb-8">
                <div class="border-l-4 border-orange-500 pl-6">
                    <p class="whitespace-pre-line leading-8 mt-4 text-gray-600">
                        {{ faq.answer }}
                    </p>
                </div>
            </div>
        </Transition>
    </div>
</template>


<style scoped>
.faq-enter-active,
.faq-leave-active {
    transition: all .25s ease;
}

.faq-enter-from,
.faq-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}
</style>