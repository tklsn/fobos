<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** `<select>` nativo estilizado. Para um select rico, veja `SelectMenu`. */
const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const model = defineModel<string>()
</script>

<template>
  <select
    v-model="model"
    :class="cn('rounded-md border-2 border-primary px-2.5 py-1.5 text-lg outline-hidden focus:border-primary-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-800', props.class)"
  >
    <slot />
  </select>
</template>
