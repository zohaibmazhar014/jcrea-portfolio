<script setup lang="ts">
import { services } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<template>
  <section
    id="services"
    ref="root"
    class="services-glow relative scroll-mt-28 overflow-hidden"
  >
    <div class="site-container section-space">
      <div class="mb-10 max-w-2xl md:mb-12" data-animate>
        <UiSectionHeading
          light
          title="My"
          accent="Services"
        />
        <p class="mt-4 max-w-lg text-sm leading-7 text-white/60 sm:text-[15px]">
          From research to high-fidelity UI, I help brands create digital products that look refined and work beautifully.
        </p>
      </div>

      <div class="grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="service in services"
          :key="service.title"
          data-animate
        >
          <ServiceCard v-bind="service" />
        </div>
      </div>
    </div>
  </section>
</template>
