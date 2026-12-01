<script setup lang="ts">
import { portfolioFilters, projects } from '~/data/site'

const root = ref<HTMLElement | null>(null)
useSectionReveal(root)

const activeFilter = ref('All')
const activeIndex = ref(0)
const isMobileView = ref(false)

const filteredProjects = computed(() => {
  if (activeFilter.value === 'All') return projects
  return projects.filter(project => project.category === activeFilter.value)
})

const visibleProjects = computed(() => {
  const list = filteredProjects.value
  if (!list.length) return []

  if (isMobileView.value) {
    return [list[activeIndex.value % list.length]]
  }

  const first = list[activeIndex.value % list.length]
  const second = list[(activeIndex.value + 1) % list.length]
  return list.length === 1 ? [first] : [first, second]
})

onMounted(() => {
  const sync = () => {
    isMobileView.value = window.matchMedia('(max-width: 1023px)').matches
  }
  sync()
  window.addEventListener('resize', sync, { passive: true })
  onUnmounted(() => window.removeEventListener('resize', sync))
})

watch(activeFilter, () => {
  activeIndex.value = 0
})

function next() {
  activeIndex.value = (activeIndex.value + 1) % filteredProjects.value.length
}

function prev() {
  const total = filteredProjects.value.length
  activeIndex.value = (activeIndex.value - 1 + total) % total
}
</script>

<template>
  <section
    id="portfolio"
    ref="root"
    class="scroll-mt-28 bg-white"
  >
    <div class="site-container section-space">
      <div
        class="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between"
        data-animate
      >
        <UiSectionHeading title="Let’s have a look at my" accent="Portfolio" />
        <UiButton href="#portfolio" class="self-start sm:self-auto">
          View All
        </UiButton>
      </div>

      <div class="mb-6 flex gap-2 overflow-x-auto pb-1 sm:mb-8 sm:flex-wrap sm:gap-3" data-animate>
        <button
          v-for="filter in portfolioFilters"
          :key="filter"
          type="button"
          :class="[
            'shrink-0 rounded-full px-4 py-2 text-sm font-semibold sm:px-5',
            activeFilter === filter ? 'bg-brand text-white' : 'bg-canvas text-ink hover:bg-brand-soft'
          ]"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>

      <div class="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <div
          v-for="project in visibleProjects"
          :key="project.title"
          data-animate
        >
          <PortfolioCard v-bind="project" />
        </div>
      </div>

      <div class="mt-8 flex items-center justify-center gap-3" data-animate>
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink hover:bg-ink hover:text-white"
          aria-label="Previous project"
          @click="prev"
        >
          ‹
        </button>
        <span
          v-for="(_, index) in filteredProjects"
          :key="index"
          :class="[
            'h-2.5 rounded-full transition-all',
            index === activeIndex ? 'w-8 bg-brand' : 'w-2.5 bg-ink/15'
          ]"
        />
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink hover:bg-ink hover:text-white"
          aria-label="Next project"
          @click="next"
        >
          ›
        </button>
      </div>
    </div>
  </section>
</template>
