<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = withDefaults(defineProps<{
  /** `flat` remove borda, fundo, sombra e cantos do contêiner interno. */
  variant?: 'card' | 'flat'
  class?: HTMLAttributes['class']
}>(), {
  variant: 'card',
})
</script>

<template>
  <nav :class="cn('sticky top-0 z-10 h-svh p-2 pr-0 md:flex print:hidden', props.class)">
    <div
      :class="props.variant === 'card'
        ? 'flex h-full w-64 flex-col gap-6 rounded-xl border border-border bg-surface p-4 shadow-xs'
        : 'flex h-full w-64 flex-col gap-6 p-4'"
    >
      <div
        v-if="$slots.top"
        class="flex min-h-9 items-center justify-between gap-2 px-1"
      >
        <slot name="top" />
      </div>
      <div class="-mx-1 flex flex-1 flex-col gap-1 overflow-y-auto px-1">
        <slot />
      </div>
      <div
        v-if="$slots.bottom"
        class="flex w-full items-center gap-2 border-t border-border pt-4"
      >
        <slot name="bottom" />
      </div>
    </div>
  </nav>
</template>
