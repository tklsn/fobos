<script setup lang="ts">
import { RadioGroupRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  disabled?: boolean
  name?: string
  class?: HTMLAttributes['class']
}>()

const model = defineModel<string>()
</script>

<template>
  <RadioGroupRoot
    v-model="model"
    orientation="horizontal"
    :disabled="disabled"
    :name="name"
    :class="cn(
      'inline-flex gap-1 rounded-md border border-foreground/25 bg-neutral-300 p-1 dark:border-background/25 dark:bg-neutral-900',
      props.class,
    )"
  >
    <slot />
  </RadioGroupRoot>
</template>
