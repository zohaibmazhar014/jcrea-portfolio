<script setup lang="ts">
import heroPortrait from '~/assets/images/hero-portrait.png'

const root = ref<HTMLElement | null>(null)
useHeroIntro(root)
</script>

<template>
  <section
    id="home"
    ref="root"
    class="relative scroll-mt-28 overflow-hidden bg-white"
  >
    <div class="site-container pb-10 pt-6 sm:pt-8 md:pb-14 md:pt-10">
      <!-- Title block: always fully visible, never under the photo -->
      <div class="relative z-30 mx-auto mb-2 flex max-w-3xl flex-col items-center text-center sm:mb-4">
        <div data-hero="badge" class="relative mb-4 sm:mb-5">
          <UiIcon name="doodle" class="absolute -right-8 -top-5 h-7 w-10 text-brand" />
          <span class="inline-flex rounded-full border border-ink bg-white px-5 py-1.5 text-sm font-semibold text-ink">
            Hello!
          </span>
        </div>

        <h1
          data-hero="title"
          class="flex flex-col items-center font-extrabold tracking-tight text-ink"
        >
          <span class="text-[clamp(2.15rem,6.5vw,4.25rem)] leading-[1.08]">
            I’m <span class="text-brand">Jenny</span>,
          </span>
          <span class="relative mt-1 text-[clamp(1.9rem,5.8vw,3.75rem)] leading-[1.08]">
            <UiIcon
              name="swoosh"
              class="absolute -left-11 top-1/2 hidden h-6 w-11 -translate-y-1/2 text-brand lg:block"
            />
            Product Designer
          </span>
        </h1>
      </div>

      <!-- Portrait row -->
      <div class="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[13rem_minmax(0,1fr)_13rem] lg:gap-6 xl:grid-cols-[15rem_minmax(0,1fr)_15rem]">
        <aside
          data-hero="side"
          class="hidden lg:block"
        >
          <UiIcon name="quote" class="mb-3 h-8 w-8 text-ink" />
          <p class="max-w-[13.5rem] text-[13px] font-medium leading-6 text-ink/70">
            Jenny’s Exceptional product design ensure our website’s success. Highly Recommended
          </p>
          <UiIcon name="doodle" class="mt-3 h-6 w-9 text-brand" />
        </aside>

        <div class="relative mx-auto w-full max-w-[28rem] sm:max-w-[32rem]">
          <div
            data-hero="arch"
            class="hero-arch absolute bottom-[6%] left-1/2 h-[min(70vw,20rem)] w-[min(70vw,20rem)] -translate-x-1/2 rounded-full sm:h-[24rem] sm:w-[24rem] md:h-[26rem] md:w-[26rem]"
          />

          <img
            data-hero="portrait"
            :src="heroPortrait"
            alt="Jenny, product designer"
            class="relative z-10 mx-auto h-[min(72vw,22rem)] w-auto max-w-full object-contain object-bottom sm:h-[28rem] md:h-[32rem]"
          >

          <div
            data-hero="cta"
            class="hero-cta absolute bottom-[7%] left-1/2 z-20 flex w-[min(100%-1.25rem,20.5rem)] -translate-x-1/2 items-center rounded-full border border-white/55 bg-white/25 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.14)] backdrop-blur-md"
          >
            <a
              href="#portfolio"
              class="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark sm:h-12 sm:px-5"
            >
              Portfolio
              <UiIcon name="arrow-up-right" class="h-4 w-4" />
            </a>
            <a
              href="#contact"
              class="inline-flex h-11 flex-1 items-center justify-center px-4 text-sm font-semibold text-white hover:text-white/85 sm:h-12 sm:px-5"
            >
              Hire me
            </a>
          </div>
        </div>

        <aside
          data-hero="side"
          class="hidden text-right lg:block"
        >
          <UiStars size="h-5 w-5" class="mb-2 justify-end" />
          <p class="text-2xl font-extrabold leading-none text-ink">
            10 Years
          </p>
          <p class="mt-1 text-sm text-muted">
            Experience
          </p>
        </aside>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:hidden">
        <div data-hero="side">
          <UiIcon name="quote" class="mb-2 h-7 w-7 text-ink" />
          <p class="max-w-sm text-sm leading-6 text-ink/70">
            Jenny’s Exceptional product design ensure our website’s success. Highly Recommended
          </p>
        </div>
        <div data-hero="side" class="sm:text-right">
          <UiStars class="mb-2 sm:justify-end" />
          <p class="text-xl font-extrabold text-ink">
            10 Years
          </p>
          <p class="text-sm text-muted">
            Experience
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
