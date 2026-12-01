<script setup lang="ts">
import { navLinks } from '~/data/site'

const { activeId } = useActiveSection(['home', 'about', 'services', 'experience', 'portfolio', 'blog', 'contact'])
const open = ref(false)
const scrolled = ref(false)
const leftLinks = navLinks.slice(0, 3)
const rightLinks = navLinks.slice(3)

function isActive(href: string) {
  return activeId.value === href.replace('#', '')
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.body.style.overflow = ''
})

watch(open, (value) => {
  document.body.style.overflow = value ? 'hidden' : ''
})
</script>

<template>
  <header class="sticky top-0 z-50 bg-transparent pt-3 sm:pt-4">
    <div class="site-container">
      <div
        :class="[
          'flex items-center justify-between rounded-full bg-ink px-2 py-1.5 text-white transition-shadow duration-300 sm:py-2 lg:px-3',
          scrolled ? 'shadow-[0_12px_32px_rgba(0,0,0,0.22)]' : 'shadow-[0_8px_24px_rgba(0,0,0,0.12)]'
        ]"
      >
        <nav class="hidden flex-1 items-center justify-start gap-0.5 xl:flex">
          <a
            v-for="link in leftLinks"
            :key="link.href"
            :href="link.href"
            :class="[
              'rounded-full px-4 py-2.5 text-sm font-semibold 2xl:px-5',
              isActive(link.href) ? 'bg-brand text-white' : 'text-white hover:text-white/80'
            ]"
          >
            {{ link.label }}
          </a>
        </nav>

        <UiLogo light />

        <nav class="hidden flex-1 items-center justify-end gap-0.5 xl:flex">
          <a
            v-for="link in rightLinks"
            :key="link.href"
            :href="link.href"
            :class="[
              'rounded-full px-4 py-2.5 text-sm font-semibold 2xl:px-5',
              isActive(link.href) ? 'bg-brand text-white' : 'text-white hover:text-white/80'
            ]"
          >
            {{ link.label }}
          </a>
        </nav>

        <button
          class="mr-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 sm:h-11 sm:w-11 xl:hidden"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <UiIcon :name="open ? 'close' : 'menu'" class="h-5 w-5" />
        </button>
      </div>

      <div
        v-if="open"
        class="mt-3 rounded-[1.4rem] bg-ink p-3 text-white shadow-xl sm:rounded-[1.6rem] sm:p-4 xl:hidden"
      >
        <nav class="flex flex-col gap-1">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            :class="[
              'rounded-full px-4 py-3 text-sm font-semibold',
              isActive(link.href) ? 'bg-brand text-white' : 'text-white/85'
            ]"
            @click="open = false"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>
    </div>
  </header>
</template>
