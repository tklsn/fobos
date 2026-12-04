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
import { floatingPanel } from '../variants'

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
  /** Remove o painel padrão (borda, fundo, sombra e padding). */
  unstyled?: boolean
  class?: HTMLAttributes['class']
}>(), {
  tooltipMessage: '',
  placement: 'top-start',
  sideOffset: 8,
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
        :collision-padding="8"
        :class="cn(
          'z-50 origin-(--reka-popover-content-transform-origin) outline-hidden data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in',
          !unstyled && [floatingPanel, 'max-w-sm p-4 text-sm'],
          props.class,
        )"
      >
        <slot name="content">
          {{ tooltipMessage }}
        </slot>
        <PopoverArrow
          v-if="arrow && !unstyled"
          class="fill-surface stroke-border"
          :width="12"
          :height="6"
        />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
