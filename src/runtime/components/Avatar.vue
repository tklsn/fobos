<script setup lang="ts">
import { AvatarFallback, AvatarImage, AvatarRoot } from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = withDefaults(defineProps<{
  src?: string
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Atraso (ms) antes de mostrar as iniciais enquanto a imagem carrega. */
  delayMs?: number
  class?: HTMLAttributes['class']
}>(), {
  size: 'md',
  delayMs: undefined,
})

const sizes = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-lg',
  xl: 'size-20 text-2xl',
}

const initials = computed(() =>
  props.name
    .split(' ')
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join(''),
)
</script>

<template>
  <AvatarRoot
    :class="cn(
      'relative inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-full align-middle select-none',
      'bg-primary-100 ring-2 ring-surface dark:bg-primary-950',
      sizes[size],
      props.class,
    )"
    :title="name"
  >
    <AvatarImage
      v-if="src"
      :src="src"
      :alt="name"
      class="size-full object-cover"
    />
    <AvatarFallback
      :delay-ms="src ? delayMs : undefined"
      class="flex size-full items-center justify-center font-semibold tracking-wide text-primary-700 dark:text-primary-300"
    >
      {{ initials }}
    </AvatarFallback>
  </AvatarRoot>
</template>
