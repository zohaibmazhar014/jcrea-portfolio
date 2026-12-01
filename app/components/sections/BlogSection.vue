<script setup lang="ts">
import { blogPosts } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>

<template>
  <section
    id="blog"
    ref="root"
    class="scroll-mt-28 bg-white"
  >
    <div class="site-container section-space">
      <div
        class="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
        data-animate
      >
        <UiSectionHeading title="From my" accent="blog post" />
        <UiButton href="#blog" class="self-start sm:self-auto">
          View All
        </UiButton>
      </div>

      <div class="grid gap-7 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="post in blogPosts"
          :key="post.title"
          data-animate
        >
          <BlogCard v-bind="post" />
        </div>
      </div>
    </div>
  </section>
</template>
