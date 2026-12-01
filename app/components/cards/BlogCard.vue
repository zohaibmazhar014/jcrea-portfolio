<script setup lang="ts">
defineProps<{
  title: string
  category: string
  date: string
  readTime: string
  image: string
  tone: string
}>()
</script>

<template>
  <article class="group">
    <div
      class="relative mb-4 overflow-hidden rounded-[1.5rem] sm:mb-5 sm:rounded-[1.8rem]"
      :style="{ background: tone }"
    >
      <img
        :src="image"
        :alt="title"
        class="h-48 w-full object-cover mix-blend-luminosity opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100 sm:h-56"
      >
      <div class="absolute right-3 top-3 sm:right-4 sm:top-4">
        <UiArrowButton tone="light" />
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-2 text-sm text-muted sm:gap-3">
      <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
        {{ category }}
      </span>
      <span>{{ date }}</span>
      <span>•</span>
      <span>{{ readTime }}</span>
    </div>
    <h3 class="mt-3 text-lg font-bold leading-snug text-ink transition group-hover:text-brand sm:text-xl">
      {{ title }}
    </h3>
  </article>
</template>
