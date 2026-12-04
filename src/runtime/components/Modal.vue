<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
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

const props = withDefaults(defineProps<{
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  /** Fecha ao clicar fora / apertar Esc. */
  dismissible?: boolean
  hideClose?: boolean
  class?: HTMLAttributes['class']
}>(), {
  size: 'md',
  dismissible: true,
})

const open = defineModel<boolean>('open', { default: false })

const { t } = useFobosLocale()

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[calc(100vw-2rem)]',
}

function preventIfLocked(event: Event) {
  if (!props.dismissible) event.preventDefault()
}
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
        class="fixed inset-0 z-50 bg-neutral-950/50 backdrop-blur-[2px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
      />
      <DialogContent
        v-bind="description ? {} : { 'aria-describedby': undefined }"
        :class="cn(
          'fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col',
          'rounded-xl border border-border bg-surface text-foreground shadow-2xl shadow-black/20 outline-hidden',
          'data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in',
          sizes[size],
          props.class,
        )"
        @escape-key-down="preventIfLocked"
        @pointer-down-outside="preventIfLocked"
        @interact-outside="preventIfLocked"
      >
        <header
          v-if="title || description"
          class="flex flex-col gap-1.5 px-6 pt-6 pr-14"
        >
          <DialogTitle
            v-if="title"
            class="font-serif text-xl leading-tight font-semibold tracking-tight"
          >
            {{ title }}
          </DialogTitle>
          <DialogDescription
            v-if="description"
            class="text-sm text-muted"
          >
            {{ description }}
          </DialogDescription>
        </header>
        <VisuallyHidden v-if="!title">
          <DialogTitle>{{ t('close') }}</DialogTitle>
        </VisuallyHidden>

        <div class="overflow-y-auto px-6 py-5 text-sm leading-relaxed">
          <slot />
        </div>

        <footer
          v-if="$slots.footer"
          class="flex flex-col-reverse gap-2 rounded-b-xl border-t border-border bg-surface-muted px-6 py-4 sm:flex-row sm:justify-end"
        >
          <slot name="footer" />
        </footer>

        <DialogClose
          v-if="!hideClose"
          :class="cn('absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-muted hover:text-foreground', focusRing)"
          :aria-label="t('close')"
        >
          <IconClose class="size-4" />
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
