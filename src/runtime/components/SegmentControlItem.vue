<script setup lang="ts">
import { RadioGroupItem } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  value: string
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <RadioGroupItem
    :value="value"
    :disabled="disabled"
    :class="cn(
      'cursor-pointer rounded-sm px-6 py-2 text-sm font-bold transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      'text-neutral-700 hover:bg-neutral-200 dark:text-neutral-200 dark:hover:bg-neutral-700',
      'data-[state=checked]:bg-primary-500 data-[state=checked]:text-white data-[state=checked]:ring-1 data-[state=checked]:ring-primary-600 dark:data-[state=checked]:bg-neutral-600 dark:data-[state=checked]:ring-neutral-700',
      props.class,
    )"
  >
    <slot />
  </RadioGroupItem>
</template>
