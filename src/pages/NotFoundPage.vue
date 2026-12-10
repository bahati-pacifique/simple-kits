<script setup>
import { House, OctagonAlert } from 'lucide-vue-next'
</script>

<template>
  <div class="flex items-center gap-2">
    <OctagonAlert :size="24" />
    <House :size="24" />
    <span>Sorry, this page does not exist.</span>
  </div>
</template>