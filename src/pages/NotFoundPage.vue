<script setup>
import { House, OctagonAlert } from 'lucide-vue-next'
</script>

<template>
  <div class="flex items-center gap-2">
    <OctagonAlert :size="24" />
    <House :size="24" />
    <span class="font-bold text-3xl text-brand">Sorry, this page does not exist.</span>
  </div>
</template>

<script setup>

</script>