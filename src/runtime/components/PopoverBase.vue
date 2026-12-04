<script setup lang="ts">
import {
  PopoverArrow,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { parsePlacement, type PopoverPlacement } from '../types'

/**
 * Popover: o slot `default` é o gatilho, o slot `content` é o conteúdo.
 * `tooltipMessage` mantém compatibilidade com o moon (conteúdo em texto).
 */
const props = withDefaults(defineProps<{
  tooltipMessage?: string
  placement?: PopoverPlacement
  sideOffset?: number
  arrow?: boolean
  modal?: boolean
  class?: HTMLAttributes['class']
}>(), {
  tooltipMessage: '',
  placement: 'top-start',
  sideOffset: 6,
})

const open = defineModel<boolean>('open')

const position = computed(() => parsePlacement(props.placement))
</script>

<template>
  <PopoverRoot
    v-model:open="open"
    :modal="modal"
  >
    <PopoverTrigger as-child>
      <slot />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        :side="position.side"
        :align="position.align"
        :side-offset="sideOffset"
        :class="cn(
          'z-20 outline-hidden data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in',
          !$slots.content && 'rounded-md bg-neutral-900 px-3 py-2 text-sm text-white',
          props.class,
        )"
      >
        <slot name="content">
          {{ tooltipMessage }}
        </slot>
        <PopoverArrow
          v-if="arrow"
          class="fill-neutral-900"
        />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
