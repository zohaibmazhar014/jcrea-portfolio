<script setup lang="ts">
import { footerNav, socials } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)

const email = ref('')
const subscribed = ref(false)

function subscribe() {
  if (!email.value.trim()) return
  subscribed.value = true
  email.value = ''
}
</script>

<template>
  <footer
    id="contact"
    ref="root"
    class="scroll-mt-28 bg-ink text-white"
  >
    <div class="site-container section-space">
      <div
        class="mb-12 flex flex-col items-start justify-between gap-5 border-b border-white/10 pb-10 sm:mb-16 sm:gap-6 sm:pb-12 md:flex-row md:items-center"
        data-animate
      >
        <h2 class="max-w-xl text-[clamp(2rem,5vw,3.75rem)] font-extrabold tracking-tight">
          Let’s Connect <span class="text-brand">there</span>
        </h2>
        <UiButton href="#contact" size="lg">
          Hire me
        </UiButton>
      </div>

      <div class="grid gap-10 sm:gap-12 md:grid-cols-2 xl:grid-cols-4">
        <div data-animate>
          <div class="mb-5">
            <UiLogo light />
          </div>
          <p class="mb-6 max-w-xs text-sm leading-7 text-white/60">
            Product designer helping teams turn complex ideas into clear, beautiful digital experiences.
          </p>
          <div class="flex items-center gap-3">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.href"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-white hover:bg-brand"
              :aria-label="social.name"
            >
              <UiIcon :name="social.name" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <div data-animate>
          <h3 class="mb-4 text-lg font-bold sm:mb-5">
            Navigation
          </h3>
          <ul class="space-y-3 text-sm text-white/65">
            <li v-for="item in footerNav.company" :key="item.href">
              <a :href="item.href" class="hover:text-brand">{{ item.label }}</a>
            </li>
          </ul>
        </div>

        <div data-animate>
          <h3 class="mb-4 text-lg font-bold sm:mb-5">
            Contact
          </h3>
          <ul class="space-y-4 text-sm text-white/65">
            <li class="flex items-center gap-3">
              <UiIcon name="phone" class="h-4 w-4 shrink-0 text-brand" />
              {{ footerNav.contact.phone }}
            </li>
            <li class="flex items-center gap-3">
              <UiIcon name="mail" class="h-4 w-4 shrink-0 text-brand" />
              <span class="break-all">{{ footerNav.contact.email }}</span>
            </li>
            <li class="flex items-center gap-3">
              <UiIcon name="pin" class="h-4 w-4 shrink-0 text-brand" />
              {{ footerNav.contact.address }}
            </li>
          </ul>
        </div>

        <div data-animate>
          <h3 class="mb-4 text-lg font-bold sm:mb-5">
            Get the latest information
          </h3>
          <form class="flex overflow-hidden rounded-full bg-white/8 p-1" @submit.prevent="subscribe">
            <input
              v-model="email"
              type="email"
              placeholder="Email address"
              class="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40"
            >
            <button
              type="submit"
              class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white"
              aria-label="Subscribe"
            >
              <UiIcon name="send" class="h-4 w-4" />
            </button>
          </form>
          <p v-if="subscribed" class="mt-3 text-sm text-brand">
            Thanks — you’re on the list.
          </p>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10 py-4 text-center text-xs text-white/45 sm:py-5 sm:text-sm">
      Copyright © {{ new Date().getFullYear() }} Jenny. All rights reserved.
    </div>
  </footer>
</template>
