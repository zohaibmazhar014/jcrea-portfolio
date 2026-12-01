<script setup lang="ts">
import heroPortrait from '~/assets/images/hero-portrait.png'
import { stats } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<template>
  <section
    id="about"
    ref="root"
    class="scroll-mt-28 bg-canvas"
  >
    <div class="site-container section-space grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div class="relative mx-auto w-full max-w-md" data-animate>
        <div class="absolute left-1/2 top-[10%] h-64 w-64 -translate-x-1/2 rounded-full bg-brand sm:h-[20rem] sm:w-[20rem]" />
        <img
          :src="heroPortrait"
          alt="Jenny"
          class="relative z-10 mx-auto h-[22rem] w-auto object-contain object-bottom sm:h-[28rem] lg:h-[32rem]"
        >
      </div>

      <div>
        <div data-animate>
          <UiSectionHeading title="Why" accent="Hire me?" />
          <p class="mt-5 max-w-xl text-sm leading-8 text-muted sm:text-[15px]">
            I combine product thinking with a sharp visual craft. That means interfaces that look considered, feel intuitive, and support real business outcomes — not just moodboards.
          </p>
        </div>

        <div class="mt-8 grid max-w-md grid-cols-2 gap-6 sm:mt-10 sm:gap-8">
          <div
            v-for="stat in stats"
            :key="stat.label"
            data-animate
          >
            <p class="text-3xl font-extrabold text-ink sm:text-4xl md:text-5xl">
              {{ stat.value }}
            </p>
            <p class="mt-2 text-sm text-muted">
              {{ stat.label }}
            </p>
          </div>
        </div>

        <div class="mt-8 sm:mt-10" data-animate>
          <UiButton href="#contact" variant="outline" size="lg">
            Hire me
          </UiButton>
        </div>
      </div>
    </div>
  </section>
</template>
