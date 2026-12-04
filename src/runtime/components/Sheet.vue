<script setup lang="ts">
import {
  DialogClose,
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
import { useFobosLocale } from '../composables/useFobosLocale'
import { IconClose } from '../icons'
import { focusRing } from '../variants'

/** Painel lateral (drawer) baseado no Dialog do Reka UI. */
const props = withDefaults(defineProps<{
  side?: 'left' | 'right'
  title?: string
  /** Mostra o botão de fechar no canto do painel. */
  showClose?: boolean
  class?: HTMLAttributes['class']
}>(), {
  side: 'left',
  title: 'Menu',
})

const open = defineModel<boolean>('open', { default: false })

const { t } = useFobosLocale()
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
        class="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-[2px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
      />
      <DialogContent
        :aria-describedby="undefined"
        :class="cn(
          'fixed inset-y-0 z-50 flex h-svh w-80 max-w-[85vw] flex-col overflow-y-auto bg-surface text-foreground shadow-2xl outline-hidden',
          side === 'left'
            ? 'left-0 border-r border-border data-[state=closed]:animate-slide-out-left data-[state=open]:animate-slide-in-left'
            : 'right-0 border-l border-border data-[state=closed]:animate-slide-out-right data-[state=open]:animate-slide-in-right',
          props.class,
        )"
      >
        <VisuallyHidden>
          <DialogTitle>{{ title }}</DialogTitle>
        </VisuallyHidden>
        <slot :close="() => (open = false)" />
        <DialogClose
          v-if="showClose"
          :class="cn('absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-muted hover:text-foreground', focusRing)"
          :aria-label="t('close')"
        >
          <IconClose class="size-4" />
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
