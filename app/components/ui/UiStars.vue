<script setup lang="ts">
withDefaults(defineProps<{
  count?: number
  size?: string
}>(), {
  count: 5,
  size: 'h-4 w-4'
})
</script>

<template>
  <div class="flex items-center gap-1 text-brand" :aria-label="`${count} star rating`">
    <UiIcon
      v-for="star in count"
      :key="star"
      name="star"
      :class="size"
    />
  </div>
</template>
