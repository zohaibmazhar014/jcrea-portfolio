<script setup lang="ts">
import { experience } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<template>
  <section
    id="experience"
    ref="root"
    class="scroll-mt-28 bg-white"
  >
    <div class="site-container section-space">
      <div class="mb-10 text-center md:mb-14" data-animate>
        <UiSectionHeading
          align="center"
          title="My Work"
          accent="Experience"
        />
      </div>

      <div class="mx-auto max-w-5xl">
        <article
          v-for="(item, index) in experience"
          :key="item.company"
          data-animate
          class="grid gap-3 border-b border-ink/6 py-7 last:border-b-0 sm:gap-4 md:grid-cols-[1fr_4.5rem_1.4fr] md:gap-8 md:py-10"
        >
          <div class="md:text-right">
            <h3 class="text-lg font-bold text-ink sm:text-xl">
              {{ item.company }}
            </h3>
            <p class="mt-1 text-sm text-muted">
              {{ item.dates }}
            </p>
          </div>

          <div class="relative hidden justify-center md:flex">
            <span
              v-if="index !== experience.length - 1"
              class="timeline-line absolute top-3 h-[calc(100%+2.5rem)] w-px"
            />
            <span class="relative z-10 mt-1 h-3.5 w-3.5 rounded-full bg-brand ring-4 ring-brand/20" />
          </div>

          <div>
            <div class="mb-2 flex items-center gap-2 md:hidden">
              <span class="h-2.5 w-2.5 rounded-full bg-brand" />
              <span class="text-xs font-semibold uppercase tracking-wider text-brand">Role</span>
            </div>
            <h4 class="text-lg font-bold text-ink sm:text-xl">
              {{ item.role }}
            </h4>
            <p class="mt-2 max-w-xl text-sm leading-7 text-muted sm:mt-3">
              {{ item.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
