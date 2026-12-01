<script setup lang="ts">
import { testimonials } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<template>
  <section ref="root" class="testimonials-texture scroll-mt-28">
    <div class="site-container section-space">
      <div class="mb-10 max-w-2xl md:mb-12" data-animate>
        <UiSectionHeading
          light
          title="Testimonials that speak to my"
          accent="Results"
        />
      </div>
      <div class="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in testimonials"
          :key="item.name"
          data-animate
        >
          <TestimonialCard v-bind="item" />
        </div>
      </div>
    </div>
  </section>
</template>
