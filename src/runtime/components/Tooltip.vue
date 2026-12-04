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
  align: 'center',
  sideOffset: 6,
  delayDuration: 150,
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
          :collision-padding="8"
          :class="cn(
            'z-50 max-w-xs rounded-md bg-neutral-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-md dark:bg-neutral-100 dark:text-neutral-900',
            'origin-(--reka-tooltip-content-transform-origin) data-[state=closed]:animate-pop-out data-[state=delayed-open]:animate-pop-in data-[state=instant-open]:animate-pop-in',
            props.class,
          )"
        >
          <slot name="content">
            {{ message }}
          </slot>
          <TooltipArrow
            class="fill-neutral-900 dark:fill-neutral-100"
            :width="10"
            :height="5"
          />
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
