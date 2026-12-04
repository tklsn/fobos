<script setup lang="ts">
import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import type { Align, Side } from '../types'

const props = withDefaults(defineProps<{
  message?: string
  side?: Side
  align?: Align
  sideOffset?: number
  delayDuration?: number
  disabled?: boolean
  class?: HTMLAttributes['class']
}>(), {
  side: 'top',
  align: 'start',
  sideOffset: 6,
  delayDuration: 0,
})

const open = defineModel<boolean>('open')
</script>

<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot
      v-model:open="open"
      :disabled="disabled"
    >
      <TooltipTrigger as-child>
        <slot />
      </TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          :side="side"
          :align="align"
          :side-offset="sideOffset"
          :class="cn(
            'z-50 rounded-md bg-neutral-900 px-3 py-2 text-sm text-white shadow-md data-[state=closed]:animate-fade-out data-[state=delayed-open]:animate-fade-in data-[state=instant-open]:animate-fade-in',
            props.class,
          )"
        >
          <slot name="content">
            {{ message }}
          </slot>
          <TooltipArrow class="fill-neutral-900" />
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
