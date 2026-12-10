
<script setup>
</script>

<template>
  <div class="min-h-screen bg-white">

    <header class="border-b border-brand-100">
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="text-xl font-bold text-brand-900">
          Simple Kits
        </RouterLink>

        <div class="flex items-center gap-6 text-sm font-medium">
          <RouterLink to="/" class="text-brand-600 hover:text-brand-900">
            Home
          </RouterLink>

          <RouterLink to="/tools/image-editor" class="text-brand-600 hover:text-brand-900">
            Image Editor
          </RouterLink>

          <RouterLink to="/tools/color-picker" class="text-brand-600 hover:text-brand-900">
            Color Picker
          </RouterLink>
        </div>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

  </div>
</template>