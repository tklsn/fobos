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
import CardBase from './CardBase.vue'
import Icon from './Icon.vue'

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
        class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xl data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
      />
      <DialogContent
        :class="cn(
          'fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 outline-hidden data-[state=closed]:animate-zoom-out data-[state=open]:animate-zoom-in',
          sizes[size],
          props.class,
        )"
        v-bind="description ? {} : { 'aria-describedby': undefined }"
        @escape-key-down="preventIfLocked"
        @pointer-down-outside="preventIfLocked"
        @interact-outside="preventIfLocked"
      >
        <CardBase class="flex-col gap-4 p-5 text-foreground shadow-xl dark:text-background">
          <header
            v-if="title || !hideClose"
            class="flex items-start justify-between gap-5"
          >
            <div class="flex flex-col gap-1">
              <DialogTitle
                v-if="title"
                class="font-serif text-2xl font-bold"
              >
                {{ title }}
              </DialogTitle>
              <VisuallyHidden v-else>
                <DialogTitle>{{ t('close') }}</DialogTitle>
              </VisuallyHidden>
              <DialogDescription
                v-if="description"
                class="text-sm text-neutral-500 dark:text-neutral-300"
              >
                {{ description }}
              </DialogDescription>
            </div>
            <DialogClose
              v-if="!hideClose"
              class="rounded-md p-1 text-neutral-500 transition-colors hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-hidden"
              :aria-label="t('close')"
            >
              <Icon
                icon="mdi:close"
                width="20"
                height="20"
              />
            </DialogClose>
          </header>
          <slot />
          <footer
            v-if="$slots.footer"
            class="flex justify-end gap-2"
          >
            <slot name="footer" />
          </footer>
        </CardBase>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
