<script setup lang="ts">
defineProps<{ title: string, description?: string, wide?: boolean }>()
</script>

<template>
  <CardBase
    as="section"
    class="flex-col"
    :class="{ 'lg:col-span-2': wide }"
  >
    <header class="flex flex-col gap-1 border-b border-border px-5 py-4">
      <h3 class="text-sm font-semibold">
        {{ title }}
      </h3>
      <p
        v-if="description"
        class="text-xs text-muted"
      >
        {{ description }}
      </p>
    </header>
    <div class="flex flex-1 flex-col gap-5 p-5">
      <slot />
    </div>
  </CardBase>
</template>
