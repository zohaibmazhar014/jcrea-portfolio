<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'outline' | 'light' | 'ghost' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  type?: 'button' | 'submit'
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button'
})

const variants: Record<string, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-[0_10px_24px_rgba(253,133,58,0.28)]',
  outline: 'border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-brand-soft',
  ghost: 'border border-white/70 bg-white/10 text-white hover:bg-white hover:text-ink',
  dark: 'bg-ink text-white hover:bg-black'
}

const sizes: Record<string, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-7 text-[15px]',
  lg: 'h-14 px-8 text-base'
}
</script>

<template>
  <NuxtLink
    v-if="href"
    :to="href"
    :class="[
      'inline-flex items-center justify-center rounded-full font-semibold tracking-wide',
      variants[variant],
      sizes[size]
    ]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :class="[
      'inline-flex items-center justify-center rounded-full font-semibold tracking-wide',
      variants[variant],
      sizes[size]
    ]"
  >
    <slot />
  </button>
</template>
