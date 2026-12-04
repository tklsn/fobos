<script setup lang="ts">
import { RadioGroupRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  disabled?: boolean
  name?: string
  /** Ocupa toda a largura, dividindo os itens igualmente. */
  block?: boolean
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
      'inline-flex h-9 w-fit items-center gap-0.5 rounded-lg bg-surface-muted p-0.5 ring-1 ring-border ring-inset dark:bg-black/20',
      block && 'flex w-full *:flex-1',
      props.class,
    )"
  >
    <slot />
  </RadioGroupRoot>
</template>
