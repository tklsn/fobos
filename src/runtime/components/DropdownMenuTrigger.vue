<script setup lang="ts">
import { DropdownMenuTrigger, type PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Gatilho do menu: use `as-child` para envolver um `Button`. */
const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes['class']
}>(), {
  as: 'button',
})
</script>

<template>
  <DropdownMenuTrigger
    :as="as"
    :as-child="asChild"
    :class="cn(props.class)"
  >
    <slot />
  </DropdownMenuTrigger>
</template>
