<script setup>
import { ref, watch } from 'vue'
import ToolList from './ToolList.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['update:open'])

function close() {
  emit('update:open', false)
}

// Close on route navigation is handled by ToolList emitting 'navigate'
// Here we also close if `open` becomes false
watch(() => props.open, (v) => {
  if (v) document.body.style.overflow = 'hidden'
  else document.body.style.overflow = ''
})
</script>

<template>
  <!-- Desktop slide-in right pane (md+) -->
  <aside
    class="fixed right-0 top-0 z-30 hidden h-screen w-80 border-l border-brand-100 bg-white shadow-xl transition-transform duration-300 md:block"
    :class="open ? 'translate-x-0' : 'translate-x-full'"
  >
    <div class="flex h-14 items-center justify-between border-b border-brand-100 px-4">
      <span class="text-sm font-semibold text-brand-900">Tools</span>
      <button
        @click="close"
        class="rounded p-1 text-brand-500 hover:bg-brand-50 hover:text-brand-900"
        aria-label="Close tools"
      >
        ✕
      </button>
    </div>
    <div class="h-[calc(100%-3.5rem)]">
      <ToolList @navigate="close" />
    </div>
  </aside>

  <!-- Mobile modal (below md) -->
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-40 flex items-end md:hidden"
      role="dialog"
      aria-modal="true"
    >
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/40" @click="close" />

      <!-- Sheet -->
      <div class="relative z-10 flex h-[85vh] w-full flex-col rounded-t-2xl bg-white shadow-2xl">
        <div class="flex h-14 items-center justify-between border-b border-brand-100 px-4">
          <span class="text-sm font-semibold text-brand-900">Tools</span>
          <button
            @click="close"
            class="rounded p-1 text-brand-500 hover:bg-brand-50 hover:text-brand-900"
            aria-label="Close tools"
          >
            ✕
          </button>
        </div>
        <div class="flex-1 overflow-hidden">
          <ToolList @navigate="close" />
        </div>
      </div>
    </div>
  </Teleport>
</template>