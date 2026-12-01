<script setup lang="ts">
withDefaults(defineProps<{
  light?: boolean
}>(), {
  light: false
})
</script>

<template>
  <a href="#home" class="inline-flex items-center gap-2.5">
    <span class="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand text-[11px] font-extrabold tracking-wide text-white">
      JC
    </span>
    <span
      :class="[
        'text-[17px] font-extrabold tracking-[0.16em]',
        light ? 'text-white' : 'text-ink'
      ]"
    >
      JCREA
    </span>
  </a>
</template>
