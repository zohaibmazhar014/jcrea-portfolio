<script setup lang="ts">
const root = ref<HTMLElement | null>(null)
useSectionReveal(root)

const email = ref('')
const sent = ref(false)

function submitIdea() {
  if (!email.value.trim()) return
  sent.value = true
  email.value = ''
}
</script>

<template>
  <section ref="root" class="scroll-mt-28 bg-white">
    <div class="site-container section-space text-center">
      <h2
        class="mx-auto max-w-3xl text-[clamp(1.75rem,4vw,3rem)] font-extrabold tracking-tight"
        data-animate
      >
        Have an Awesome Project Idea?
        <span class="text-brand">Let’s Discuss</span>
      </h2>

      <form
        class="mx-auto mt-8 flex max-w-2xl flex-col items-stretch gap-3 rounded-[1.5rem] border border-ink/10 bg-canvas p-2 sm:mt-10 sm:flex-row sm:items-center sm:rounded-full"
        data-animate
        @submit.prevent="submitIdea"
      >
        <input
          v-model="email"
          type="email"
          required
          placeholder="Enter Email Address"
          class="h-12 min-w-0 flex-1 rounded-full bg-transparent px-5 text-sm outline-none placeholder:text-muted"
        >
        <UiButton type="submit" class="w-full sm:w-auto">
          Send
        </UiButton>
      </form>
      <p v-if="sent" class="mt-4 text-sm font-medium text-brand">
        Thanks — I’ll get back to you shortly.
      </p>
    </div>
  </section>
</template>
