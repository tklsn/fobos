<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { IconChevronDown } from '../icons'
import { inputVariants, type InputVariants } from '../variants'

/** `<select>` nativo estilizado. Para um select rico, veja `SelectMenu`. */
defineOptions({ inheritAttrs: false })

const props = defineProps<{
  class?: HTMLAttributes['class']
  variant?: InputVariants['variant']
  size?: InputVariants['size']
}>()

const model = defineModel<string>()
</script>

<template>
  <div :class="cn('relative inline-flex w-full', props.class)">
    <select
      v-model="model"
      v-bind="$attrs"
      :class="cn(inputVariants({ variant, size }), 'cursor-pointer appearance-none pr-9')"
    >
      <slot />
    </select>
    <IconChevronDown class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
  </div>
</template>
