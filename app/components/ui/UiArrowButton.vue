<script setup lang="ts">
withDefaults(defineProps<{
  href?: string
  tone?: 'dark' | 'light' | 'brand'
}>(), {
  tone: 'dark'
})

const tones: Record<string, string> = {
  dark: 'border-white/15 bg-ink-soft text-white hover:bg-brand hover:border-brand',
  light: 'border-ink/10 bg-white text-ink hover:bg-brand hover:text-white hover:border-brand',
  brand: 'border-transparent bg-brand text-white hover:bg-brand-dark'
}
</script>

<template>
  <NuxtLink
    v-if="href"
    :to="href"
    :class="[
      'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-200',
      tones[tone]
    ]"
    aria-label="Open"
  >
    <UiIcon name="arrow-up-right" class="h-5 w-5" />
  </NuxtLink>
  <button
    v-else
    type="button"
    :class="[
      'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-200',
      tones[tone]
    ]"
    aria-label="Open"
  >
    <UiIcon name="arrow-up-right" class="h-5 w-5" />
  </button>
</template>
