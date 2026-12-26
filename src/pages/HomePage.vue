<script setup>
import { useRouter } from 'vue-router'
import { useToolPane } from '@/composables/useToolPane'

const router = useRouter()
const { show } = useToolPane()

function openTools() {
  show()
}

function goToImageEditor() {
  router.push('/tools/image-editor')
}
</script>

<template>
  <section class="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-6 py-20">
    <!-- Soft background glow -->
    <div
      class="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    >
      <div class="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/60 blur-3xl" />
      <div class="absolute right-1/4 bottom-1/4 h-[320px] w-[320px] rounded-full bg-brand-50 blur-3xl" />
    </div>

    <div class="mx-auto w-full max-w-3xl text-center">
      <!-- Eyebrow badge -->
      <span
        class="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-brand-500" />
        Simple tools. Better productivity.
      </span>

      <!-- Headline -->
      <h1 class="mt-8 text-balance text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl lg:text-6xl">
        Some things,
        <span class="text-brand-600">Made simple, </span>
        <span class="text-brand-300">and Free</span>
      </h1>

      <!-- Subheadline -->
      <p class="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-neutral-500">
        A collection of useful online tools designed to make everyday
        tasks easier — fast, free, and no sign-up required.
      </p>

      <!-- CTAs -->
      <div class="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          @click="openTools"
          class="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          Search Tools
          <svg
            class="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        <!-- <button
          type="button"
          @click="goToImageEditor"
          class="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-800 shadow-sm transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          Try Image Editor
        </button> -->
      </div>

      <!-- Trust / meta row -->
      <div class="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-400">
        <span class="inline-flex items-center gap-1.5">
          <svg class="h-4 w-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M5 13l4 4L19 7" />
          </svg>
          No account needed
        </span>
        <span class="inline-flex items-center gap-1.5">
          <svg class="h-4 w-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Fast & lightweight
        </span>
        <span class="inline-flex items-center gap-1.5">
          <svg class="h-4 w-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Works in your browser
        </span>
      </div>
    </div>
  </section>
</template>