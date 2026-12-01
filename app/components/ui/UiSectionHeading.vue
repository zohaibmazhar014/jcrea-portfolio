<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  accent?: string
  align?: 'left' | 'center'
  light?: boolean
}>(), {
  align: 'left',
  light: false
})
</script>

<template>
  <div :class="align === 'center' ? 'text-center' : 'text-left'">
    <p
      v-if="eyebrow"
      class="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand sm:text-sm"
    >
      {{ eyebrow }}
    </p>
    <h2
      :class="[
        'text-[clamp(1.75rem,4vw,3rem)] font-extrabold tracking-tight',
        light ? 'text-white' : 'text-ink'
      ]"
    >
      <slot>{{ title }}</slot>
      <span v-if="accent" class="text-brand"> {{ accent }}</span>
    </h2>
  </div>
</template>
