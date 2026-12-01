<script setup lang="ts">
defineProps<{
  title: string
  description: string
  accent: string
  image: string
}>()
</script>

<template>
  <article class="group relative h-full overflow-hidden rounded-[1.5rem] border border-white/8 bg-[#1b1b1b] p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 sm:rounded-[1.75rem] sm:p-7">
    <div
      class="mb-6 overflow-hidden rounded-[1.2rem] sm:mb-8 sm:rounded-[1.4rem]"
      :style="{ background: `${accent}22` }"
    >
      <img
        :src="image"
        :alt="`${title} preview`"
        class="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-36"
      >
    </div>
    <h3 class="mb-2 text-xl font-bold text-white sm:mb-3 sm:text-2xl">
      {{ title }}
    </h3>
    <p class="max-w-sm text-sm leading-7 text-white/60">
      {{ description }}
    </p>
    <div class="mt-6 flex justify-end sm:mt-8">
      <UiArrowButton tone="dark" />
    </div>
  </article>
</template>
