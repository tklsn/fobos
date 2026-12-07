<script setup lang="ts">
import { DropdownMenuContent, DropdownMenuPortal } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import type { Align, Side } from '../types'
import { floatingPanel } from '../variants'

const props = withDefaults(defineProps<{
  align?: Align
  side?: Side
  sideOffset?: number
  class?: HTMLAttributes['class']
}>(), {
  align: 'start',
  side: 'bottom',
  sideOffset: 4,
})
</script>

<template>
  <DropdownMenuPortal>
    <DropdownMenuContent
      :align="align"
      :side="side"
      :side-offset="sideOffset"
      :collision-padding="8"
      :class="cn(
        floatingPanel,
        'max-h-(--reka-dropdown-menu-content-available-height) min-w-40 origin-(--reka-dropdown-menu-content-transform-origin) overflow-y-auto p-1 text-sm outline-hidden data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in',
        props.class,
      )"
    >
      <slot />
    </DropdownMenuContent>
  </DropdownMenuPortal>
</template>
