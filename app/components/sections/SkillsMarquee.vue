<script setup lang="ts">
import { marqueeItems } from '~/data/site'

const looped = [...marqueeItems, ...marqueeItems]
</script>

<template>
  <section class="overflow-hidden bg-brand py-4 sm:py-5" aria-hidden="true">
    <div class="marquee-track flex items-center gap-6 whitespace-nowrap sm:gap-8">
      <span
        v-for="(item, index) in looped"
        :key="`${item}-${index}`"
        class="flex items-center gap-6 text-xl font-extrabold tracking-wide text-white sm:gap-8 sm:text-2xl md:text-4xl"
      >
        {{ item }}
        <UiIcon name="plus" class="h-5 w-5 opacity-80 sm:h-6 sm:w-6" />
      </span>
    </div>
  </section>
</template>
