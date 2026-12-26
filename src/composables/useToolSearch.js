import { computed, ref } from 'vue'

export function useToolSearch(tools) {
  const query = ref('')

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return tools
    return tools.filter((t) => {
      const haystack = [
        t.title,
        t.description,
        ...(t.plan || []),
        t.meta?.category || '',
        ...(t.meta?.tags || []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  })

  return { query, filtered }
}