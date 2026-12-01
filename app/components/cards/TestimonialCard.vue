<script setup lang="ts">
defineProps<{
  name: string
  role: string
  quote: string
  avatar: string
  rating: number
}>()
</script>

<template>
  <article class="relative h-full overflow-hidden rounded-[1.5rem] border border-white/8 bg-white/4 p-5 sm:rounded-[1.8rem] sm:p-7">
    <UiIcon name="quote" class="absolute right-5 top-5 h-8 w-8 text-brand/80 sm:right-6 sm:top-6 sm:h-10 sm:w-10" />
    <UiStars :count="rating" class="mb-4 sm:mb-5" />
    <p class="mb-6 text-sm leading-7 text-white/75 sm:mb-8 sm:text-[15px]">
      “{{ quote }}”
    </p>
    <div class="flex items-center gap-3">
      <img
        :src="avatar"
        :alt="name"
        class="h-11 w-11 rounded-full object-cover sm:h-12 sm:w-12"
      >
      <div>
        <p class="font-bold text-white">
          {{ name }}
        </p>
        <p class="text-sm text-white/50">
          {{ role }}
        </p>
      </div>
    </div>
  </article>
</template>
