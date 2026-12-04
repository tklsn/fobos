<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Agrupa label + campo. `hint` e `error` aparecem abaixo do campo. */
const props = defineProps<{
  hint?: string
  error?: string
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div :class="cn('flex flex-col gap-2', props.class)">
    <slot />
    <p
      v-if="error"
      class="text-xs font-medium text-danger"
      role="alert"
    >
      {{ error }}
    </p>
    <p
      v-else-if="hint"
      class="text-xs text-muted"
    >
      {{ hint }}
    </p>
  </div>
</template>
