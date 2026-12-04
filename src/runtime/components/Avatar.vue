<script setup lang="ts">
import { AvatarFallback, AvatarImage, AvatarRoot } from 'reka-ui'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = withDefaults(defineProps<{
  src?: string
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Atraso (ms) antes de mostrar as iniciais enquanto a imagem carrega. */
  delayMs?: number
  class?: HTMLAttributes['class']
}>(), {
  size: 'md',
  delayMs: undefined,
})

const sizes = {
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
      'inline-flex aspect-square shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-primary-500 bg-neutral-900 align-middle transition-all select-none hover:border-2 active:border-4',
      sizes[size],
      props.class,
    )"
  >
    <AvatarImage
      v-if="src"
      :src="src"
      :alt="name"
      class="size-full object-cover"
    />
    <AvatarFallback
      :delay-ms="src ? delayMs : undefined"
      class="flex size-full items-center justify-center font-medium text-white"
    >
      {{ initials }}
    </AvatarFallback>
  </AvatarRoot>
</template>
