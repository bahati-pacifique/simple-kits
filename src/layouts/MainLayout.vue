<script setup>
import ToolPane from '@/components/ToolPane.vue'
import { useToolPane } from '@/composables/useToolPane'

const { open, toggle } = useToolPane()
</script>

<template>
  <div class="min-h-screen bg-white">
    <header class="sticky top-0 z-20 border-b border-brand-100 bg-white/80 backdrop-blur">
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="text-xl font-bold tracking-tight text-brand-900">
          Simple Kits
        </RouterLink>

        <div class="flex items-center gap-6 text-sm font-medium">
          <!-- <RouterLink to="/" class="text-brand-600 hover:text-brand-900">Home</RouterLink>
          <RouterLink to="/tools/image-editor" class="text-brand-600 hover:text-brand-900">
            Image Editor
          </RouterLink>
          <RouterLink to="/tools/color-picker" class="text-brand-600 hover:text-brand-900">
            Color Picker
          </RouterLink> -->

          <button
            @click="toggle"
            class="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            Tools
          </button>
        </div>
      </nav>
    </header>

    <!-- ✅ shift main based on the SAME `open` state that drives the pane -->
    <main :class="open ? 'md:mr-80' : ''" class="transition-[margin] duration-300">
      <RouterView />
    </main>

    <ToolPane v-model:open="open" />
  </div>
</template>