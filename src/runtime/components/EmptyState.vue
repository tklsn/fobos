<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Estado vazio: título, descrição, ícone opcional e ação. */
const props = defineProps<{
  title: string
  description?: string
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    :class="cn(
      'flex flex-col items-center gap-3 rounded-xl border border-dashed border-border-strong bg-surface-muted px-6 py-10 text-center',
      props.class,
    )"
  >
    <div
      v-if="$slots.icon"
      class="flex size-12 items-center justify-center rounded-full bg-surface text-muted [&_svg]:size-6"
    >
      <slot name="icon" />
    </div>
    <h3 class="text-sm font-semibold text-foreground">
      {{ title }}
    </h3>
    <p
      v-if="description"
      class="max-w-sm text-sm text-muted"
    >
      {{ description }}
    </p>
    <div v-if="$slots.action">
      <slot name="action" />
    </div>
  </div>
</template>
