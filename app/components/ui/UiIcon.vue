<script setup lang="ts">
type IconName =
  | 'sparkle'
  | 'arrow-up-right'
  | 'star'
  | 'menu'
  | 'close'
  | 'quote'
  | 'plus'
  | 'send'
  | 'dribbble'
  | 'instagram'
  | 'linkedin'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'doodle'
  | 'swoosh'

defineProps<{
  name: IconName
}>()
</script>

<template>
  <svg
    v-if="name === 'sparkle'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0.8 14.6 9.4 23.2 12 14.6 14.6 12 23.2 9.4 14.6 0.8 12 9.4 9.4 12 0.8Z" />
  </svg>

  <svg
    v-else-if="name === 'arrow-up-right'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>

  <svg
    v-else-if="name === 'star'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="m12 2.4 2.7 6.3 6.9.6-5.2 4.5 1.6 6.7L12 16.9 5.99 20.5l1.62-6.7-5.21-4.5 6.9-.6L12 2.4Z" />
  </svg>

  <svg
    v-else-if="name === 'menu'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>

  <svg
    v-else-if="name === 'close'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>

  <svg
    v-else-if="name === 'quote'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M10.4 18.2H4.8c0-4.2 1.1-7.6 3.3-10.2.7-.8 1.7-1 2.6-.5.8.5 1.1 1.5.7 2.4-.3.6-.8 1-1.4 1.1-1.4.2-2.2 1.1-2.4 2.7h2.8v4.5Zm8.8 0h-5.6c0-4.2 1.1-7.6 3.3-10.2.7-.8 1.7-1 2.6-.5.8.5 1.1 1.5.7 2.4-.3.6-.8 1-1.4 1.1-1.4.2-2.2 1.1-2.4 2.7h2.8v4.5Z" />
  </svg>

  <svg
    v-else-if="name === 'plus'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.4"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>

  <svg
    v-else-if="name === 'send'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12 14-7-4 14-3-5-7-2Z" />
  </svg>

  <svg
    v-else-if="name === 'dribbble'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2Zm6.5 5.3a8.5 8.5 0 0 1 1.3 4.1 20.4 20.4 0 0 0-6.3-.2 31 31 0 0 0-1.4-3.5 12.2 12.2 0 0 0 6.4-.4ZM12 3.5c1.7 0 3.3.5 4.6 1.4-1.8.5-3.8 1.2-5.7 1.8A22 22 0 0 0 8.3 3.9 8.4 8.4 0 0 1 12 3.5ZM6.7 4.8a20.3 20.3 0 0 1 2.8 2.9A32 32 0 0 0 3.6 9.7 8.5 8.5 0 0 1 6.7 4.8ZM3.5 12c0-.3 0-.6.05-.9 2.7-.1 6.1-.8 9.1-2 .5 1 1 2.1 1.4 3.3-3.8 1-7.3 3.3-9.7 6.5A8.47 8.47 0 0 1 3.5 12Zm8.5 8.5a8.5 8.5 0 0 1-5.2-1.8c2.2-3 5.4-5.2 9.1-6.2.8 2.2 1.3 4.6 1.5 7.1a8.4 8.4 0 0 1-5.4.9Zm6.6-1.8c-.2-2.3-.7-4.5-1.5-6.6 2.1-.1 4.2.2 6.1.8a8.5 8.5 0 0 1-4.6 5.8Z" />
  </svg>

  <svg
    v-else-if="name === 'instagram'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="16" height="16" rx="5" />
    <circle cx="12" cy="12" r="3.4" />
    <circle cx="16.7" cy="7.3" r="0.8" fill="currentColor" stroke="none" />
  </svg>

  <svg
    v-else-if="name === 'linkedin'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M6.5 9.2H3.9V20h2.6V9.2ZM5.2 4a1.6 1.6 0 1 0 .02 3.2A1.6 1.6 0 0 0 5.2 4ZM20.1 20h-2.6v-5.6c0-1.7-.7-2.3-1.7-2.3s-1.8.8-1.8 2.4V20H11.4V9.2h2.5v1.5c.5-.9 1.7-1.8 3.4-1.8 2.3 0 3.8 1.5 3.8 4.6V20Z" />
  </svg>

  <svg
    v-else-if="name === 'phone'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M7.5 3.8h3.2l1.2 3-2 1.2a12.2 12.2 0 0 0 5.1 5.1l1.2-2 3 1.2v3.2a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 5.5 6a2 2 0 0 1 2-2.2Z" />
  </svg>

  <svg
    v-else-if="name === 'mail'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m5 8 7 5 7-5" />
  </svg>

  <svg
    v-else-if="name === 'pin'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21s6-5.2 6-10.2A6 6 0 0 0 6 10.8C6 15.8 12 21 12 21Z" />
    <circle cx="12" cy="10.8" r="2.1" />
  </svg>

  <svg
    v-else-if="name === 'doodle'"
    viewBox="0 0 42 28"
    fill="none"
    stroke="currentColor"
    stroke-width="2.6"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M8 24c3.5-7.5 6-16.5 3.5-22" />
    <path d="M21 24c1.8-8.5 1.6-16.5-0.5-22" />
    <path d="M34 24c-3-7-5.5-16-3-22" />
  </svg>

  <svg
    v-else-if="name === 'swoosh'"
    viewBox="0 0 90 28"
    fill="none"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M6 20c18-16 52-18 78-4" />
  </svg>
</template>
