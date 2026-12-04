<script setup lang="ts">
import { Label, type LabelProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<LabelProps & {
  /** Exibe um asterisco de campo obrigatório. */
  required?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <Label
    :for="props.for"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'inline-flex items-center gap-1 text-sm leading-none font-medium text-foreground select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-60',
      props.class,
    )"
  >
    <slot />
    <span
      v-if="required"
      class="text-danger"
      aria-hidden="true"
    >*</span>
  </Label>
</template>
