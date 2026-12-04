<script setup lang="ts">
import {
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  VisuallyHidden,
} from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Painel lateral (drawer) baseado no Dialog do Reka UI. */
const props = withDefaults(defineProps<{
  side?: 'left' | 'right'
  title?: string
  class?: HTMLAttributes['class']
}>(), {
  side: 'left',
  title: 'Menu',
})

const open = defineModel<boolean>('open', { default: false })
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger
      v-if="$slots.trigger"
      as-child
    >
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-40 bg-black/20 backdrop-blur-xl data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
      />
      <DialogContent
        :aria-describedby="undefined"
        :class="cn(
          'fixed inset-y-0 z-50 flex h-svh max-w-full overflow-auto outline-hidden',
          side === 'left'
            ? 'left-0 data-[state=closed]:animate-slide-out-left data-[state=open]:animate-slide-in-left'
            : 'right-0 data-[state=closed]:animate-slide-out-right data-[state=open]:animate-slide-in-right',
          props.class,
        )"
      >
        <VisuallyHidden>
          <DialogTitle>{{ title }}</DialogTitle>
        </VisuallyHidden>
        <slot :close="() => (open = false)" />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
