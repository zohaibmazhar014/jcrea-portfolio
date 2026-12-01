<script setup lang="ts">
defineProps<{
  title: string
  description: string
  image: string
  category: string
}>()
</script>

<template>
  <article class="group relative overflow-hidden rounded-[1.5rem] bg-ink sm:rounded-[2rem]">
    <img
      :src="image"
      :alt="title"
      class="h-[280px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[360px] lg:h-[420px]"
    >
    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
    <div class="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-[1.2rem] bg-black/50 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:gap-4 sm:rounded-[1.4rem] sm:p-5">
      <div class="min-w-0">
        <p class="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand sm:text-xs">
          {{ category }}
        </p>
        <h3 class="text-xl font-bold text-white sm:text-2xl">
          {{ title }}
        </h3>
        <p class="mt-2 line-clamp-2 text-sm leading-6 text-white/70">
          {{ description }}
        </p>
      </div>
      <UiArrowButton tone="brand" />
    </div>
  </article>
</template>
