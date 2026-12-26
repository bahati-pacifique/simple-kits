<script setup>
import { useRouter } from 'vue-router'
import { tools } from '@/data/tools'
import { useToolSearch } from '@/composables/useToolSearch'

const emit = defineEmits(['navigate'])
const router = useRouter()
const { query, filtered } = useToolSearch(tools)

function go(tool) {
  router.push(tool.path)
  emit('navigate')
}
</script>

<template>
  <div class="flex h-full flex-col">
    <!-- Search -->
    <div class="border-b border-brand-100 p-4">
      <div class="relative">
        <input
          v-model="query"
          type="search"
          placeholder="Search tools..."
          class="w-full rounded-lg border border-brand-200 bg-white py-2 pl-9 pr-3 text-sm text-brand-900 placeholder-brand-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <svg
          class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
        </svg>
      </div>
    </div>

    <!-- List -->
    <ul class="flex-1 overflow-y-auto p-2">
      <li v-if="filtered.length === 0" class="px-3 py-6 text-center text-sm text-brand-500">
        No tools match "{{ query }}"
      </li>

      <li v-for="tool in filtered" :key="tool.id">
        <button
          type="button"
          @click="go(tool)"
          class="group w-full rounded-lg p-3 text-left transition hover:bg-brand-50"
        >
          <div class="flex items-start justify-between gap-2">
            <span class="text-sm font-semibold text-brand-900 group-hover:text-brand-700">
              {{ tool.title }}
            </span>
            <span class="flex flex-wrap gap-1">
              <span
                v-for="p in tool.plan"
                :key="p"
                class="rounded-full px-2 py-0.5 text-[10px] font-medium"
                :class="p === 'Free'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700'"
              >
                {{ p }}
              </span>
            </span>
          </div>
          <p class="mt-1 line-clamp-2 text-xs text-brand-500">
            {{ tool.description }}
          </p>
          <p v-if="tool.meta?.category" class="mt-2 text-[11px] text-brand-400">
            {{ tool.meta.category }}
          </p>
        </button>
      </li>
    </ul>
  </div>
</template>